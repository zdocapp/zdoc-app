[中文](https://zdoc.app/zh/jae-jae/searxng-mul-mcp) |
[Deutsch](https://zdoc.app/de/jae-jae/searxng-mul-mcp) |
[English](https://zdoc.app/en/jae-jae/searxng-mul-mcp) |
[Español](https://zdoc.app/es/jae-jae/searxng-mul-mcp) |
[français](https://zdoc.app/fr/jae-jae/searxng-mul-mcp) |
[日本語](https://zdoc.app/ja/jae-jae/searxng-mul-mcp) |
[한국어](https://zdoc.app/ko/jae-jae/searxng-mul-mcp) |
[Português](https://zdoc.app/pt/jae-jae/searxng-mul-mcp) |
[Русский](https://zdoc.app/ru/jae-jae/searxng-mul-mcp)

# SearXNG Mul MCP

Un servidor de Model Context Protocol (MCP) para la integración con el metabuscador SearXNG, compatible con búsqueda paralela de múltiples consultas mediante los protocolos de transporte stdio y HTTP.

> 🌟 **Recomendado**: [OllaMan](https://ollaman.com/) - Potente gestor de modelos de IA de Ollama.

## Características

- ✅ **Búsqueda paralela de múltiples consultas**: Ejecuta múltiples consultas de búsqueda simultáneamente para mejorar la eficiencia
- ✅ **Soporte de transporte dual**: Compatible con los protocolos de transporte MCP stdio y HTTP
- ✅ **Integración con la API de SearXNG**: Integración directa con la API REST de SearXNG sin automatización de navegador
- ✅ **Autenticación básica**: Soporte para servidores SearXNG con protección Basic Auth
- ✅ **Despliegue con Docker**: Contenerización completa con Docker y Docker Compose
- ✅ **Configuración por entorno**: Gestión flexible de la configuración mediante variables de entorno

## Inicio rápido

### Uso con NPM

#### Modo Stdio (predeterminado)

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp
```

#### Modo HTTP

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp --transport=http --host=0.0.0.0 --port=3000
```

### Variables de entorno

```bash
# Required: SearXNG server URL
SEARXNG_URL=https://your.searxng.com

# Optional: Basic Auth credentials
USERNAME=your_username
PASSWORD=your_password

# Optional: Transport configuration (can also use CLI flags)
TRANSPORT=stdio|http
HOST=0.0.0.0        # HTTP mode only
PORT=3000           # HTTP mode only

# Optional: Debug mode
DEBUG=false
```

## Configuración

### Configuración de Claude Desktop

Añade la siguiente configuración a tu archivo `claude_desktop_config.json` de Claude Desktop:

modo stdio:

```json
{
  "mcpServers": {
    "searxng-mul-mcp": {
      "command": "npx",
      "args": ["-y", "searxng-mul-mcp"],
      "env": {
        "SEARXNG_URL": "https://your.searxng.com",
        "USERNAME": "your_username",
        "PASSWORD": "your_password"
      }
    }
  }
}
```

### Configuración del servidor SearXNG

Este servidor MCP requiere acceso a una instancia de SearXNG. Puedes:

1. Usar una instancia pública de SearXNG (como `https://your.searxng.com`)
2. Desplegar tu propio servidor SearXNG
3. Usar una instancia privada de SearXNG con Basic Auth

### Autenticación básica

Si tu servidor SearXNG requiere Basic Auth:

```bash
export USERNAME=your_username
export PASSWORD=your_password
```

### Protocolos de transporte

#### Transporte Stdio

- Modo predeterminado para la integración de clientes MCP
- Utiliza entrada/salida estándar para la comunicación
- Adecuado para conexiones directas de clientes MCP

#### Transporte HTTP

- Proporciona una interfaz JSON-RPC StreamableHTTP (versión de protocolo 2025-03-26)
- Incluye un endpoint de comprobación de estado en `/health`
- Endpoint MCP en `/mcp` para la comunicación con el cliente
- Soporta gestión de sesiones con limpieza automática
- Soporte completo de CORS para solicitudes de origen cruzado
- Adecuado para integraciones basadas en web y clientes MCP modernos

## Instalación

### Desde el código fuente

```bash
git clone <repository-url>
cd searxng-mul-mcp
npm install
npm run build
npm start
```

### Despliegue con Docker

Crea un archivo `docker-compose.yml`:

```yaml
services:
  searxng-mul-mcp:
    image: ghcr.io/jae-jae/searxng-mul-mcp:latest
    environment:
      - SEARXNG_URL=https://your.searxng.com
      # Optional: Basic Auth
      # - USERNAME=your_username
      # - PASSWORD=your_password
    ports:
      - "3000:3000"
```

Ejecuta con:

```bash
docker-compose up -d
```

## Uso de la herramienta MCP

El servidor proporciona una única herramienta `search` que acepta los siguientes parámetros:

#### Parámetros

- **queries** (obligatorio): Array de cadenas de consulta de búsqueda para ejecutar en paralelo
- **engines** (opcional): Motores de búsqueda específicos a utilizar (p. ej., "google", "bing", "duckduckgo")
- **categories** (opcional): Categorías de búsqueda para filtrar los resultados (p. ej., "general", "images", "news")
- **safesearch** (opcional): Nivel de búsqueda segura (0=desactivado, 1=moderado, 2=estricto)
- **language** (opcional): Código de idioma de búsqueda (p. ej., "en", "zh", "es")

## Desarrollo

### Requisitos previos

- Node.js 18 o superior
- npm o yarn
- TypeScript

### Comandos de compilación

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Start development server
npm run dev

# Run in production
npm start

# Clean build directory
npm run clean

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

### Estructura del proyecto

```
searxng-mul-mcp/
├── src/
│   ├── index.ts                 # Application entry point
│   ├── server.ts               # MCP server core logic
│   ├── config/
│   │   └── index.ts            # Configuration management
│   ├── tools/
│   │   ├── index.ts            # Tool definitions
│   │   └── searxng.ts          # SearXNG search tool implementation
│   ├── transports/
│   │   ├── index.ts            # Transport factory
│   │   ├── stdio.ts            # Stdio transport implementation
│   │   ├── http.ts             # HTTP transport implementation
│   │   └── types.ts            # Transport type definitions
│   ├── services/
│   │   └── searxng-api.ts      # SearXNG API client
│   └── utils/
│       └── logger.ts           # Logging utilities
├── build/                      # TypeScript compilation output
├── package.json               # Project dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── Dockerfile                 # Docker image build
├── docker-compose.yml         # Docker Compose configuration
└── README.md                  # This file
```

## Referencia de la API

### Integración con la API de SearXNG

Este servidor se integra con la API de búsqueda de SearXNG. Para más información sobre las capacidades de la API de SearXNG, consulta: https://docs.searxng.org/dev/search_api.html

### Manejo de errores

El servidor implementa un manejo de errores integral:

- **Errores de red**: Mecanismo de reintento automático (hasta 3 intentos)
- **Errores de autenticación**: Mensajes de error claros para fallos de autenticación
- **Limitación de tasa de la API**: Degradación elegante e informe de errores
- **Manejo de tiempos de espera**: Tiempo de espera de solicitud configurable (predeterminado: 30 segundos)

## Monitorización

### Comprobaciones de estado

El modo HTTP proporciona un endpoint de comprobación de estado:

```bash
curl http://localhost:3000/health
```

Respuesta:

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

### Registro (Logging)

El servidor proporciona registro estructurado con niveles configurables:

- **ERROR**: Errores críticos y fallos
- **WARN**: Mensajes de advertencia y funcionalidad degradada
- **INFO**: Información operativa general
- **DEBUG**: Información detallada de depuración (activar con `DEBUG=true`)

## Solución de problemas

### Problemas comunes

1. **Error de conexión**: Comprueba tu `SEARXNG_URL` y la conectividad de red
2. **Error de autenticación**: Verifica `USERNAME` y `PASSWORD` para Basic Auth
3. **Puerto ya en uso**: Cambia la variable de entorno `PORT` para el modo HTTP
4. **Tiempo de espera de búsqueda agotado**: Aumenta el tiempo de espera o comprueba el rendimiento del servidor SearXNG

### Modo de depuración

Activa el registro de depuración para una solución de problemas detallada:

```bash
DEBUG=true npx searxng-mul-mcp
```

## Licencia

Licencia MIT - consulta el archivo LICENSE para más detalles.

## Contribución

1. Haz un fork del repositorio
2. Crea una rama de funcionalidad
3. Realiza tus cambios
4. Añade pruebas si corresponde
5. Envía un pull request

## Soporte

Para incidencias y preguntas:

1. Consulta la sección de solución de problemas
2. Revisa la documentación de SearXNG
3. Abre un issue en GitHub
