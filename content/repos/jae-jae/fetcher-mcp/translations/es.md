<div align="center">
  <img src="https://raw.githubusercontent.com/jae-jae/fetcher-mcp/refs/heads/main/icon.svg" width="100" height="100" alt="Fetcher MCP Icon" />
</div>

[中文](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=zh) |
[Deutsch](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=de) |
[Español](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=es) |
[français](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=fr) |
[日本語](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ja) |
[한국어](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ko) |
[Português](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=pt) |
[Русский](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ru)

# Fetcher MCP

Servidor MCP para obtener contenido de páginas web usando el navegador headless Playwright.

> 🌟 **Recomendado**: [OllaMan](https://ollaman.com/) - Potente gestor de modelos de IA Ollama.

## Patrocinadores

<a href="https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships"><img src="byteful-banner.png" alt="Byteful — Ethical Residential, Mobile, ISP & Datacenter Proxies" width="100%"></a>

[Byteful](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships) suministra proxies éticos residenciales, móviles, de ISP y de centros de datos, además de herramientas de scraping y automatización con IA.

Usa el código `JAEJAE`: 10% de descuento en proxies residenciales. [Consigue tus proxies ahora →](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships)

## Ventajas

- **Compatibilidad con JavaScript**: A diferencia de los scrapers web tradicionales, Fetcher MCP utiliza Playwright para ejecutar JavaScript, lo que le permite manejar contenido web dinámico y aplicaciones web modernas.

- **Extracción inteligente de contenido**: El algoritmo Readability integrado extrae automáticamente el contenido principal de las páginas web, eliminando anuncios, navegación y otros elementos no esenciales.

- **Formato de salida flexible**: Admite formatos de salida tanto HTML como Markdown, lo que facilita su integración con diversas aplicaciones posteriores.

- **Procesamiento en paralelo**: La herramienta `fetch_urls` permite obtener múltiples URLs de forma concurrente, mejorando significativamente la eficiencia en operaciones por lotes.

- **Optimización de recursos**: Bloquea automáticamente recursos innecesarios (imágenes, hojas de estilo, fuentes, medios) para reducir el consumo de ancho de banda y mejorar el rendimiento.

- **Manejo robusto de errores**: Un manejo integral de errores y registros garantiza una operación fiable incluso al tratar con páginas web problemáticas.

- **Parámetros configurables**: Control granular sobre tiempos de espera, extracción de contenido y formato de salida para adaptarse a distintos casos de uso.

## Inicio rápido

Ejecutar directamente con npx:

```bash
npx -y fetcher-mcp
```

Configuración inicial: instala el navegador necesario ejecutando el siguiente comando en tu terminal:

```bash
npx playwright install chromium
```

### Transporte HTTP y SSE

Usa el parámetro `--transport=http` para iniciar simultáneamente los servicios de endpoint Streamable HTTP y endpoint SSE:

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

Tras iniciarse, el servidor proporciona los siguientes endpoints:

- `/mcp` - Endpoint Streamable HTTP (protocolo MCP moderno)
- `/sse` - Endpoint SSE (protocolo MCP heredado)
- `/openapi.json` - Especificación OpenAPI 3.1 para la API REST de herramientas (solo en modo HTTP)
- `POST /tools/{name}` - Endpoint REST para cada herramienta (`fetch_url`, `fetch_urls`, `browser_install`)

Los clientes pueden elegir qué método usar para conectarse según sus necesidades. El modo stdio no expone las rutas HTTP, SSE ni REST.

> **Sin autenticación.** `/openapi.json` y `POST /tools/{name}` no autentican a quienes realizan las llamadas. Esto incluye `browser_install`, que instala un navegador en el host. Usa estos endpoints únicamente en localhost o en una red interna de confianza. No los expongas en una red no confiable (por ejemplo, vinculando `--host=0.0.0.0` donde el puerto sea accesible desde fuera de esa red).

### Modo de depuración

Ejecuta con la opción `--debug` para mostrar la ventana del navegador para depuración:

```bash
npx -y fetcher-mcp --debug
```

## Configuración de MCP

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
docker run -p 3000:3000 ghcr.io/jae-jae/fetcher-mcp:latest
```

### Despliegue con Docker Compose

Crea un archivo `docker-compose.yml`:

```yaml
version: "3.8"

services:
  fetcher-mcp:
    image: ghcr.io/jae-jae/fetcher-mcp:latest
    container_name: fetcher-mcp
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    # Using host network mode on Linux hosts can improve browser access efficiency
    # network_mode: "host"
    volumes:
      # For Playwright, may need to share certain system paths
      - /tmp:/tmp
    # Health check
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

Luego ejecuta:

```bash
docker-compose up -d
```

## Funcionalidades

- `fetch_url` - Obtener contenido de página web desde una URL especificada

  - Usa el navegador headless Playwright para analizar JavaScript
  - Admite extracción inteligente del contenido principal y conversión a Markdown
  - Admite los siguientes parámetros:
    - `url`: La URL de la página web a obtener (parámetro obligatorio)
    - `timeout`: Tiempo de espera de carga de página en milisegundos, por defecto 30000 (30 segundos)
    - `waitUntil`: Especifica cuándo se considera completada la navegación, opciones: 'load', 'domcontentloaded', 'networkidle', 'commit', por defecto 'load'
    - `extractContent`: Si se debe extraer de forma inteligente el contenido principal, por defecto true
    - `maxLength`: Longitud máxima del contenido devuelto (en caracteres), por defecto sin límite
    - `returnHtml`: Si se debe devolver contenido HTML en lugar de Markdown, por defecto false
    - `returnText`: Si se debe devolver texto plano (`innerText` del cuerpo de la página) en lugar de Markdown. Omite la extracción con Readability y la conversión a Markdown. Por defecto false. Si se omite, la respuesta es la misma salida Markdown de siempre
    - `waitForNavigation`: Si se debe esperar a una navegación adicional tras la carga inicial de la página (útil para sitios con verificación antibots), por defecto false
    - `navigationTimeout`: Tiempo máximo de espera para navegación adicional en milisegundos, por defecto 10000 (10 segundos)
    - `disableMedia`: Si se deben desactivar recursos multimedia (imágenes, hojas de estilo, fuentes, medios), por defecto true
    - `debug`: Si se debe habilitar el modo de depuración (mostrar ventana del navegador), sobrescribe la bandera --debug de línea de comandos si se especifica

- `fetch_urls` - Obtener contenido de páginas web de múltiples URLs en paralelo por lotes
  - Usa obtención paralela en múltiples pestañas para mejorar el rendimiento
  - Devuelve resultados combinados con clara separación entre páginas web
  - Admite los siguientes parámetros:
    - `urls`: Arreglo de URLs a obtener (parámetro obligatorio)
    - Los demás parámetros son los mismos que en `fetch_url`

- `browser_install` - Instalar automáticamente el binario del navegador Chromium de Playwright

  - Instala el binario de navegador Chromium necesario cuando no está disponible
  - Se sugiere automáticamente cuando ocurren errores de instalación del navegador
  - Admite los siguientes parámetros:
    - `withDeps`: Instalar dependencias del sistema requeridas por el navegador Chromium, por defecto false
    - `force`: Forzar la instalación incluso si Chromium ya está instalado, por defecto false

## Consejos

### Manejo de escenarios especiales de sitios web

#### Manejo de mecanismos anti-crawler

- **Esperar a la carga completa**: Para sitios web que usan CAPTCHA, redirecciones u otros mecanismos de verificación, incluye en tu prompt:

  ```
  Please wait for the page to fully load
  ```

  Esto utilizará el parámetro `waitForNavigation: true`.

- **Aumentar la duración del tiempo de espera**: Para sitios web que cargan lentamente:
  ```
  Please set the page loading timeout to 60 seconds
  ```
  Esto ajusta en consecuencia tanto el parámetro `timeout` como `navigationTimeout`.

#### Ajustes de recuperación de contenido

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

- **Devolver solo texto visible**: Cuando el marcado Markdown sea innecesario:
  ```
  Please return only the visible text
  ```
  Establece `returnText: true`.

### Destinos de solicitud

`fetch_url` y `fetch_urls` aceptan únicamente URLs `http:` y `https:`. Los destinos de loopback, privados, link-local y de metadatos en la nube están bloqueados por defecto, incluidas las grafías numéricas de IP (decimal, hexadecimal, octal y formas cortas) y nombres como `localhost` y `metadata.google.internal`. Establece `FETCHER_MCP_ALLOW_PRIVATE_IPS=true` para permitir esos destinos, incluidos los nombres de host bloqueados.

Un nombre de host que no esté por sí mismo en la lista de bloqueo no se resuelve antes de que el navegador lo obtenga, y las redirecciones no se vuelven a comprobar. Un nombre que resuelva a una dirección privada, o una redirección hacia una dirección interna, aún puede alcanzar esa dirección.

### Depuración y autenticación

#### Habilitar el modo de depuración

- **Activación dinámica de depuración**: Para mostrar la ventana del navegador durante una operación de obtención específica:
  ```
  Please enable debug mode for this fetch operation
  ```
  Esto establece `debug: true` incluso si el servidor se inició sin la bandera `--debug`.

#### Usar cookies personalizadas para autenticación

- **Inicio de sesión manual**: Para iniciar sesión con tus propias credenciales:

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  Establece `debug: true` o usa la bandera `--debug`, manteniendo abierta la ventana del navegador para el inicio de sesión manual.

- **Interacción con el navegador de depuración**: Cuando el modo de depuración está habilitado:

  1. La ventana del navegador permanece abierta
  2. Puedes iniciar sesión manualmente en el sitio web con tus credenciales
  3. Una vez completado el inicio de sesión, el contenido se obtendrá con tu sesión autenticada

- **Habilitar depuración para solicitudes específicas**: Incluso si el servidor ya está en ejecución, puedes habilitar el modo de depuración para una solicitud específica:
  ```
  Please enable debug mode for this authentication step
  ```
  Establece `debug: true` solo para esta solicitud específica, abriendo la ventana del navegador para el inicio de sesión manual.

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

- [g-search-mcp](https://github.com/jae-jae/g-search-mcp): Un potente servidor MCP para búsqueda en Google que permite realizar búsquedas en paralelo con múltiples palabras clave simultáneamente. Ideal para operaciones de búsqueda por lotes y recopilación de datos.

## Licencia

Licenciado bajo la [MIT License](https://choosealicense.com/licenses/mit/)

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
