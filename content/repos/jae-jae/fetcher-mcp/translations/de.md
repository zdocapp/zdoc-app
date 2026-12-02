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

MCP-Server zum Abrufen von Webseiteninhalten mit dem Headless-Browser Playwright.

> 🌟 **Empfohlen**: [OllaMan](https://ollaman.com/) – Leistungsstarker Ollama-KI-Modellmanager.

## Sponsoren

<a href="https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships"><img src="byteful-banner.png" alt="Byteful — Ethical Residential, Mobile, ISP & Datacenter Proxies" width="100%"></a>

[Byteful](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships) bietet ethische Residential-, Mobil-, ISP- und Rechenzentrum-Proxies sowie Scraping- und KI-Automatisierungstools.

Verwenden Sie den Code `JAEJAE`: 10% Rabatt auf Residential-Proxies. [Holen Sie sich jetzt Ihre Proxies →](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships)

## Vorteile

- **JavaScript-Unterstützung**: Im Gegensatz zu herkömmlichen Web-Scrapern verwendet Fetcher MCP Playwright zur Ausführung von JavaScript und kann so dynamische Webinhalte und moderne Webanwendungen verarbeiten.

- **Intelligente Inhaltsextraktion**: Der integrierte Readability-Algorithmus extrahiert automatisch den Hauptinhalt von Webseiten und entfernt Werbung, Navigation und andere unwesentliche Elemente.

- **Flexibles Ausgabeformat**: Unterstützt sowohl HTML- als auch Markdown-Ausgabeformate und lässt sich dadurch leicht in verschiedene nachgelagerte Anwendungen integrieren.

- **Parallele Verarbeitung**: Das Tool `fetch_urls` ermöglicht das gleichzeitige Abrufen mehrerer URLs und steigert die Effizienz bei Batch-Vorgängen erheblich.

- **Ressourcenoptimierung**: Blockiert automatisch unnötige Ressourcen (Bilder, Stylesheets, Schriftarten, Medien), um Bandbreitenverbrauch zu senken und die Leistung zu verbessern.

- **Robuste Fehlerbehandlung**: Umfassende Fehlerbehandlung und Protokollierung gewährleisten einen zuverlässigen Betrieb auch bei problematischen Webseiten.

- **Konfigurierbare Parameter**: Feingranulare Steuerung von Timeouts, Inhaltsextraktion und Ausgabeformatierung für unterschiedliche Anwendungsfälle.

## Schnellstart

Direkt mit npx ausführen:

```bash
npx -y fetcher-mcp
```

Ersteinrichtung – installieren Sie den benötigten Browser mit folgendem Befehl im Terminal:

```bash
npx playwright install chromium
```

### HTTP- und SSE-Transport

Verwenden Sie den Parameter `--transport=http`, um sowohl den Streamable-HTTP-Endpunkt als auch den SSE-Endpunkt gleichzeitig zu starten:

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

Nach dem Start stellt der Server folgende Endpunkte bereit:

- `/mcp` – Streamable-HTTP-Endpunkt (modernes MCP-Protokoll)
- `/sse` – SSE-Endpunkt (älteres MCP-Protokoll)
- `/openapi.json` – OpenAPI-3.1-Spezifikation für die REST-Tool-API (nur im HTTP-Modus)
- `POST /tools/{name}` – REST-Endpunkt für jedes Tool (`fetch_url`, `fetch_urls`, `browser_install`)

Clients können je nach Bedarf die passende Verbindungsmethode wählen. Der Stdio-Modus stellt keine HTTP-, SSE- oder REST-Routen bereit.

> **Keine Authentifizierung.** `/openapi.json` und `POST /tools/{name}` authentifizieren keine Aufrufer. Das schließt `browser_install` ein, das einen Browser auf dem Host installiert. Verwenden Sie diese Endpunkte nur auf `localhost` oder in einem vertrauenswürdigen internen Netzwerk. Stellen Sie sie nicht in einem nicht vertrauenswürdigen Netzwerk bereit (z. B. durch Binden an `--host=0.0.0.0`, wenn der Port von außerhalb dieses Netzwerks erreichbar ist).

### Debug-Modus

Mit der Option `--debug` ausführen, um das Browserfenster zum Debuggen anzuzeigen:

```bash
npx -y fetcher-mcp --debug
```

## MCP-Konfiguration

Konfigurieren Sie diesen MCP-Server in Claude Desktop:

Unter macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`

Unter Windows: `%APPDATA%/Claude/claude_desktop_config.json`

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

## Docker-Bereitstellung

### Mit Docker ausführen

```bash
docker run -p 3000:3000 ghcr.io/jae-jae/fetcher-mcp:latest
```

### Bereitstellung mit Docker Compose

Erstellen Sie eine Datei `docker-compose.yml`:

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

Anschließend ausführen:

```bash
docker-compose up -d
```

## Funktionen

- `fetch_url` – Webseiteninhalt von einer angegebenen URL abrufen

  - Verwendet den Headless-Browser Playwright zum Parsen von JavaScript
  - Unterstützt die intelligente Extraktion des Hauptinhalts und die Konvertierung nach Markdown
  - Unterstützt folgende Parameter:
    - `url`: Die abzurufende URL der Webseite (Pflichtparameter)
    - `timeout`: Timeout für das Laden der Seite in Millisekunden, Standard ist 30000 (30 Sekunden)
    - `waitUntil`: Legt fest, wann die Navigation als abgeschlossen gilt; Optionen: 'load', 'domcontentloaded', 'networkidle', 'commit', Standard ist 'load'
    - `extractContent`: Ob der Hauptinhalt intelligent extrahiert werden soll, Standard ist true
    - `maxLength`: Maximale Länge des zurückgegebenen Inhalts (in Zeichen), Standard ist unbegrenzt
    - `returnHtml`: Ob HTML-Inhalt statt Markdown zurückgegeben werden soll, Standard ist false
    - `returnText`: Ob Klartext (`innerText` des Seiten-Body) statt Markdown zurückgegeben werden soll. Überspringt Readability-Extraktion und Markdown-Konvertierung. Standard ist false. Wenn weggelassen, entspricht die Antwort der bisherigen Markdown-Ausgabe
    - `waitForNavigation`: Ob nach dem initialen Laden der Seite auf weitere Navigation gewartet werden soll (nützlich bei Websites mit Anti-Bot-Prüfung), Standard ist false
    - `navigationTimeout`: Maximale Wartezeit auf weitere Navigation in Millisekunden, Standard ist 10000 (10 Sekunden)
    - `disableMedia`: Ob Medienressourcen (Bilder, Stylesheets, Schriftarten, Medien) deaktiviert werden sollen, Standard ist true
    - `debug`: Ob der Debug-Modus (Anzeigen des Browserfensters) aktiviert werden soll; überschreibt bei Angabe das Befehlszeilen-Flag --debug

- `fetch_urls` – Webseiteninhalte mehrerer URLs parallel im Batch abrufen
  - Nutzt paralleles Abrufen in mehreren Tabs für höhere Leistung
  - Gibt kombinierte Ergebnisse mit klarer Trennung zwischen den Webseiten zurück
  - Unterstützt folgende Parameter:
    - `urls`: Array der abzurufenden URLs (Pflichtparameter)
    - Weitere Parameter entsprechen denen von `fetch_url`

- `browser_install` – Playwright-Chromium-Browser-Binary automatisch installieren

  - Installiert das erforderliche Chromium-Browser-Binary, wenn es nicht verfügbar ist
  - Wird automatisch vorgeschlagen, wenn Fehler bei der Browserinstallation auftreten
  - Unterstützt folgende Parameter:
    - `withDeps`: Für den Chromium-Browser erforderliche Systemabhängigkeiten installieren, Standard ist false
    - `force`: Installation erzwingen, auch wenn Chromium bereits installiert ist, Standard ist false

## Tipps

### Umgang mit besonderen Website-Szenarien

#### Umgang mit Anti-Crawler-Mechanismen

- **Auf vollständiges Laden warten**: Für Websites mit CAPTCHA, Weiterleitungen oder anderen Prüfmechanismen fügen Sie Ihrem Prompt hinzu:

  ```
  Please wait for the page to fully load
  ```

  Dadurch wird der Parameter `waitForNavigation: true` verwendet.

- **Timeout-Dauer erhöhen**: Für langsam ladende Websites:
  ```
  Please set the page loading timeout to 60 seconds
  ```
  Dadurch werden sowohl `timeout` als auch `navigationTimeout` entsprechend angepasst.

#### Anpassungen beim Abrufen von Inhalten

- **Ursprüngliche HTML-Struktur beibehalten**: Wenn die Inhaltsextraktion fehlschlagen könnte:

  ```
  Please preserve the original HTML content
  ```

  Setzt `extractContent: false` und `returnHtml: true`.

- **Vollständigen Seiteninhalt abrufen**: Wenn der extrahierte Inhalt zu stark gekürzt ist:

  ```
  Please fetch the complete webpage content instead of just the main content
  ```

  Setzt `extractContent: false`.

- **Inhalt als HTML zurückgeben**: Wenn statt des standardmäßigen Markdown das HTML-Format benötigt wird:
  ```
  Please return the content in HTML format
  ```
  Setzt `returnHtml: true`.

- **Nur sichtbaren Text zurückgeben**: Wenn Markdown-Auszeichnung nicht erforderlich ist:
  ```
  Please return only the visible text
  ```
  Setzt `returnText: true`.

### Anfrageziele

`fetch_url` und `fetch_urls` akzeptieren nur `http:`- und `https:`-URLs. Loopback-, private, Link-Local- und Cloud-Metadatenziele sind standardmäßig blockiert, einschließlich numerischer IP-Schreibweisen (dezimal, hexadezimal, oktal und Kurzformen) sowie Namen wie `localhost` und `metadata.google.internal`. Setzen Sie `FETCHER_MCP_ALLOW_PRIVATE_IPS=true`, um diese Ziele einschließlich blockierter Hostnamen zuzulassen.

Ein Hostname, der selbst nicht auf der Sperrliste steht, wird vor dem Abruf durch den Browser nicht aufgelöst, und Weiterleitungen werden nicht erneut geprüft. Ein Name, der auf eine private Adresse auflöst, oder eine Weiterleitung auf eine interne Adresse kann diese Adresse weiterhin erreichen.

### Debugging und Authentifizierung

#### Debug-Modus aktivieren

- **Dynamische Debug-Aktivierung**: Um das Browserfenster während eines bestimmten Abrufvorgangs anzuzeigen:
  ```
  Please enable debug mode for this fetch operation
  ```
  Dadurch wird `debug: true` gesetzt, selbst wenn der Server ohne das Flag `--debug` gestartet wurde.

#### Benutzerdefinierte Cookies zur Authentifizierung verwenden

- **Manuelle Anmeldung**: Um sich mit Ihren eigenen Zugangsdaten anzumelden:

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  Setzt `debug: true` oder verwendet das Flag `--debug` und lässt das Browserfenster für die manuelle Anmeldung geöffnet.

- **Interaktion mit dem Debug-Browser**: Wenn der Debug-Modus aktiviert ist:

  1. Das Browserfenster bleibt geöffnet
  2. Sie können sich manuell mit Ihren Zugangsdaten auf der Website anmelden
  3. Nach Abschluss der Anmeldung wird der Inhalt mit Ihrer authentifizierten Sitzung abgerufen

- **Debug für bestimmte Anfragen aktivieren**: Auch wenn der Server bereits läuft, können Sie den Debug-Modus für eine einzelne Anfrage aktivieren:
  ```
  Please enable debug mode for this authentication step
  ```
  Setzt `debug: true` nur für diese spezifische Anfrage und öffnet das Browserfenster für die manuelle Anmeldung.

## Entwicklung

### Abhängigkeiten installieren

```bash
npm install
```

### Playwright-Browser installieren

Installieren Sie die für Playwright benötigten Browser:

```bash
npm run install-browser
```

### Server bauen

```bash
npm run build
```

## Debugging

Verwenden Sie den MCP Inspector zum Debuggen:

```bash
npm run inspector
```

Sie können zum Debuggen auch den sichtbaren Browsermodus aktivieren:

```bash
node build/index.js --debug
```

## Verwandte Projekte

- [g-search-mcp](https://github.com/jae-jae/g-search-mcp): Ein leistungsstarker MCP-Server für die Google-Suche, der parallele Suchen mit mehreren Schlüsselwörtern gleichzeitig ermöglicht. Ideal für Batch-Suchvorgänge und Datenerfassung.

## Lizenz

Lizenziert unter der [MIT License](https://choosealicense.com/licenses/mit/)

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
