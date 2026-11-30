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

Ein Model Context Protocol (MCP)-Server für die Integration der SearXNG-Metasuchmaschine, der parallele Mehrfachabfragen sowohl über das Stdio- als auch über das HTTP-Transportprotokoll unterstützt.

> 🌟 **Empfohlen**: [OllaMan](https://ollaman.com/) - Leistungsstarker Ollama AI Model Manager.

## Funktionen

- ✅ **Parallele Mehrfachabfragen**: Mehrere Suchanfragen gleichzeitig ausführen für höhere Effizienz
- ✅ **Duale Transportunterstützung**: Kompatibel sowohl mit dem Stdio- als auch mit dem HTTP-MCP-Transportprotokoll
- ✅ **SearXNG-API-Integration**: Direkte Integration mit der SearXNG-REST-API ohne Browser-Automatisierung
- ✅ **Basic Authentication**: Unterstützung für SearXNG-Server mit Basic-Auth-Schutz
- ✅ **Docker-Bereitstellung**: Vollständige Containerisierung mit Docker und Docker Compose
- ✅ **Umgebungskonfiguration**: Flexible Konfigurationsverwaltung über Umgebungsvariablen

## Schnellstart

### NPM-Verwendung

#### Stdio-Modus (Standard)

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp
```

#### HTTP-Modus

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp --transport=http --host=0.0.0.0 --port=3000
```

### Umgebungsvariablen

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

## Konfiguration

### Claude Desktop-Konfiguration

Fügen Sie die folgende Konfiguration zu Ihrer Claude Desktop-Datei `claude_desktop_config.json` hinzu:

Stdio-Modus:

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

### SearXNG-Server-Einrichtung

Dieser MCP-Server erfordert Zugriff auf eine SearXNG-Instanz. Sie können:

1. Eine öffentliche SearXNG-Instanz verwenden (wie `https://your.searxng.com`)
2. Ihren eigenen SearXNG-Server bereitstellen
3. Eine private SearXNG-Instanz mit Basic Auth verwenden

### Basic Authentication

Wenn Ihr SearXNG-Server Basic Auth erfordert:

```bash
export USERNAME=your_username
export PASSWORD=your_password
```

### Transportprotokolle

#### Stdio-Transport

- Standardmodus für die MCP-Client-Integration
- Verwendet Standard-Eingabe/-Ausgabe für die Kommunikation
- Geeignet für direkte MCP-Client-Verbindungen

#### HTTP-Transport

- Bietet eine StreamableHTTP JSON-RPC-Schnittstelle (Protokollversion 2025-03-26)
- Enthält einen Health-Check-Endpunkt unter `/health`
- MCP-Endpunkt unter `/mcp` für die Client-Kommunikation
- Unterstützt Sitzungsverwaltung mit automatischer Bereinigung
- Vollständige CORS-Unterstützung für Cross-Origin-Anfragen
- Geeignet für webbasierte Integrationen und moderne MCP-Clients

## Installation

### Aus dem Quellcode

```bash
git clone <repository-url>
cd searxng-mul-mcp
npm install
npm run build
npm start
```

### Docker-Bereitstellung

Erstellen Sie eine Datei `docker-compose.yml`:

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

Ausführen mit:

```bash
docker-compose up -d
```

## Verwendung des MCP-Tools

Der Server stellt ein einzelnes `search`-Tool bereit, das die folgenden Parameter akzeptiert:

#### Parameter

- **queries** (erforderlich): Array von Suchanfrage-Zeichenketten, die parallel ausgeführt werden
- **engines** (optional): Spezifische zu verwendende Suchmaschinen (z. B. "google", "bing", "duckduckgo")
- **categories** (optional): Suchkategorien zum Filtern der Ergebnisse (z. B. "general", "images", "news")
- **safesearch** (optional): SafeSearch-Stufe (0=aus, 1=moderat, 2=strikt)
- **language** (optional): Suchsprachcode (z. B. "en", "zh", "es")

## Entwicklung

### Voraussetzungen

- Node.js 18 oder höher
- npm oder yarn
- TypeScript

### Build-Befehle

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

### Projektstruktur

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

## API-Referenz

### SearXNG-API-Integration

Dieser Server integriert die SearXNG-Such-API. Weitere Informationen zu den Funktionen der SearXNG-API finden Sie unter: https://docs.searxng.org/dev/search_api.html

### Fehlerbehandlung

Der Server implementiert eine umfassende Fehlerbehandlung:

- **Netzwerkfehler**: Automatischer Wiederholungsmechanismus (bis zu 3 Versuche)
- **Authentifizierungsfehler**: Klare Fehlermeldungen bei Auth-Fehlern
- **API-Ratenbegrenzung**: Kontrollierte Degradierung und Fehlerberichterstattung
- **Timeout-Behandlung**: Konfigurierbares Anfrage-Timeout (Standard: 30 Sekunden)

## Überwachung

### Health Checks

Der HTTP-Modus bietet einen Health-Check-Endpunkt:

```bash
curl http://localhost:3000/health
```

Antwort:

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

### Protokollierung

Der Server bietet strukturierte Protokollierung mit konfigurierbaren Stufen:

- **ERROR**: Kritische Fehler und Ausfälle
- **WARN**: Warnmeldungen und eingeschränkte Funktionalität
- **INFO**: Allgemeine Betriebsinformationen
- **DEBUG**: Detaillierte Debugging-Informationen (aktivierbar mit `DEBUG=true`)

## Fehlerbehebung

### Häufige Probleme

1. **Verbindung fehlgeschlagen**: Überprüfen Sie Ihre `SEARXNG_URL` und die Netzwerkkonnektivität
2. **Authentifizierungsfehler**: Überprüfen Sie `USERNAME` und `PASSWORD` für Basic Auth
3. **Port bereits belegt**: Ändern Sie die Umgebungsvariable `PORT` für den HTTP-Modus
4. **Such-Timeout**: Erhöhen Sie das Timeout oder überprüfen Sie die Leistung des SearXNG-Servers

### Debug-Modus

Aktivieren Sie die Debug-Protokollierung für detaillierte Fehlerbehebung:

```bash
DEBUG=true npx searxng-mul-mcp
```

## Lizenz

MIT-Lizenz - siehe LICENSE-Datei für Details.

## Mitwirken

1. Forken Sie das Repository
2. Erstellen Sie einen Feature-Branch
3. Nehmen Sie Ihre Änderungen vor
4. Fügen Sie ggf. Tests hinzu
5. Reichen Sie einen Pull Request ein

## Support

Bei Problemen und Fragen:

1. Lesen Sie den Abschnitt zur Fehlerbehebung
2. Konsultieren Sie die SearXNG-Dokumentation
3. Öffnen Sie ein Issue auf GitHub
