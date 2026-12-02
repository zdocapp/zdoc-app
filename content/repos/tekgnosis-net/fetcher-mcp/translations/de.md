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

MCP-Server zum Abrufen von Webseiteninhalten und für Multi-Query-Google-Suchen mit einem Headless-Playwright-Browser.

> Dieses Projekt erweitert das ursprüngliche fetcher-mcp um Google-Search-Automatisierung sowie eine Reihe von Leistungs- und Stabilitätsverbesserungen für Docker-Bereitstellungen.

## Vorteile

- **JavaScript-Unterstützung**: Im Gegensatz zu herkömmlichen Web-Scrapern verwendet Fetcher MCP Playwright zur Ausführung von JavaScript und kann dadurch dynamische Webinhalte sowie moderne Webanwendungen verarbeiten.

- **Intelligente Inhaltsextraktion**: Der integrierte Readability-Algorithmus extrahiert automatisch den Hauptinhalt von Webseiten und entfernt Werbung, Navigation und andere unwesentliche Elemente.

- **Flexibles Ausgabeformat**: Unterstützt sowohl HTML- als auch Markdown-Ausgabeformate und lässt sich so einfach in verschiedene nachgelagerte Anwendungen integrieren.

- **Parallele Verarbeitung**: Das Tool `fetch_urls` ruft mehrere URLs gleichzeitig ab (begrenzt auf 5 gleichzeitige Seiten), um Durchsatz und Speicherverbrauch auszubalancieren.

- **Google-Search-Automatisierung**: Das Tool `search` verwendet Stealth-Browsersitzungen wieder, um Google-Abfragen mit mehreren Schlüsselwörtern parallel auszuführen, und speichert den Fingerprint-Status, um CAPTCHAs zu reduzieren.

- **Ressourcenoptimierung**: Blockiert automatisch unnötige Ressourcen (Bilder, Stylesheets, Schriftarten, Medien), um Bandbreitenverbrauch zu reduzieren und die Leistung zu verbessern.

- **Robuste Fehlerbehandlung**: Umfassende Fehlerbehandlung und Protokollierung gewährleisten einen zuverlässigen Betrieb selbst bei problematischen Webseiten. Bei einer Navigationszeitüberschreitung werden dennoch Teilinhalte der Seite extrahiert und zurückgegeben.

- **Konfigurierbare Parameter**: Feingranulare Steuerung von Timeouts, Inhaltsextraktion und Ausgabeformatierung für unterschiedliche Anwendungsfälle.

- **Absturzsichere Docker-Bereitstellung**: Wird mit gehärteten Chromium-Startflags (`--disable-gpu`, `--no-zygote`, `--disable-software-rasterizer`) ausgeliefert und erfordert `shm_size: '2g'`, um Renderer-Abstürze bei JavaScript-lastigen Seiten zu verhindern.

## Schnellstart

Direkt mit npx ausführen:

```bash
npx -y fetcher-mcp
```

Ersteinrichtung – installieren Sie den erforderlichen Browser, indem Sie folgenden Befehl in Ihrem Terminal ausführen:

```bash
npx playwright install chromium
```

### HTTP- und SSE-Transport

Verwenden Sie den Parameter `--transport=http`, um gleichzeitig den Streamable-HTTP-Endpunkt und den SSE-Endpunkt zu starten:

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

Nach dem Start stellt der Server folgende Endpunkte bereit:

- `/mcp` - Streamable-HTTP-Endpunkt (modernes MCP-Protokoll)
- `/sse` - SSE-Endpunkt (älteres MCP-Protokoll)

Clients können je nach Bedarf auswählen, welche Verbindungsmethode sie verwenden möchten.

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
docker run -p 3000:3000 ghcr.io/tekgnosis-net/fetcher-mcp:latest
```

### Mit Docker Compose bereitstellen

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

Anschließend ausführen:

```bash
docker compose up -d
```

> **Wichtig:** Der Schlüssel `shm_size: '2g'` ist **erforderlich**. Wird er weggelassen, stürzen Chromium-Renderer-Prozesse auf JavaScript-lastigen Seiten sofort ab und erzeugen `page.goto: Page crashed`-Fehler in den Logs. Das Chromium-Flag `--disable-dev-shm-usage` allein reicht für komplexe SPAs und medienreiche Seiten nicht aus.

## Funktionen

- `fetch_url` - Webseiteninhalte von einer angegebenen URL abrufen

  - Verwendet einen Headless-Playwright-Browser zum Parsen von JavaScript
  - Unterstützt intelligente Extraktion des Hauptinhalts und Konvertierung in Markdown
  - Unterstützt die folgenden Parameter:
    - `url`: Die URL der abzurufenden Webseite (erforderlicher Parameter)
    - `timeout`: Timeout für das Laden der Seite in Millisekunden, Standard ist 30000 (30 Sekunden)
    - `waitUntil`: Legt fest, wann die Navigation als abgeschlossen gilt; Optionen: 'load', 'domcontentloaded', 'networkidle', 'commit', Standard ist 'load'
    - `extractContent`: Ob der Hauptinhalt intelligent extrahiert werden soll, Standard ist true
    - `maxLength`: Maximale Länge des zurückgegebenen Inhalts (in Zeichen), Standard ist unbegrenzt
    - `returnHtml`: Ob HTML-Inhalt statt Markdown zurückgegeben werden soll, Standard ist false
    - `waitForNavigation`: Ob nach dem initialen Laden der Seite auf weitere Navigation gewartet werden soll (nützlich für Websites mit Anti-Bot-Prüfung), Standard ist false
    - `navigationTimeout`: Maximale Wartezeit für zusätzliche Navigation in Millisekunden, Standard ist 10000 (10 Sekunden)
    - `disableMedia`: Ob Medienressourcen (Bilder, Stylesheets, Schriftarten, Medien) deaktiviert werden sollen, Standard ist true
    - `debug`: Ob der Debug-Modus (Anzeigen des Browserfensters) aktiviert werden soll; überschreibt bei Angabe das Befehlszeilen-Flag --debug

- `fetch_urls` - Webseiteninhalte mehrerer URLs im Batch parallel abrufen
  - Verwendet parallelen Abruf über mehrere Tabs für bessere Leistung
  - Gibt kombinierte Ergebnisse mit klarer Trennung zwischen den Webseiten zurück
  - Unterstützt die folgenden Parameter:
    - `urls`: Array der abzurufenden URLs (erforderlicher Parameter)
    - Weitere Parameter entsprechen `fetch_url`

- `search` - Google-Suchen für eine oder mehrere Abfragen mit Anti-Bot-Schutz durchführen
  - Teilt sich eine einzelne Chromium-Sitzung für Multi-Query-Läufe, um menschliches Verhalten nachzuahmen
  - Speichert Fingerprint und Speicherstatus pro Abfrage, um CAPTCHAs und Rate-Limits zu reduzieren
  - Unterstützt die folgenden Parameter:
    - `queries`: Array auszuführender Suchbegriffe (erforderlicher Parameter)
    - `limit`: Maximale Anzahl von Ergebnissen pro Abfrage (Standard 10)
    - `timeout`: Timeout für das Laden der Seite in Millisekunden (Standard 60000)
    - `noSaveState`: Deaktiviert das Schreiben von Fingerprint-/Statusdateien, wenn auf true gesetzt
    - `locale`: Sprach-/Gebietsschema-Hinweis zur Personalisierung der Ergebnisse (Standard `en-US`)
    - `debug`: Aktiviert den sichtbaren Playwright-Modus für manuelle CAPTCHA-Bearbeitung

- `browser_install` - Playwright-Chromium-Browser-Binary automatisch installieren

  - Installiert die erforderliche Chromium-Browser-Binary, wenn sie nicht verfügbar ist
  - Wird automatisch vorgeschlagen, wenn Fehler bei der Browserinstallation auftreten
  - Unterstützt die folgenden Parameter:
    - `withDeps`: Systemabhängigkeiten installieren, die vom Chromium-Browser benötigt werden, Standard ist false
    - `force`: Installation erzwingen, auch wenn Chromium bereits installiert ist, Standard ist false

## Tipps

### Umgang mit speziellen Website-Szenarien

#### Umgang mit Anti-Crawler-Mechanismen

- **Auf vollständiges Laden warten**: Für Websites mit CAPTCHA, Weiterleitungen oder anderen Prüfmechanismen fügen Sie in Ihren Prompt ein:

  ```
  Please wait for the page to fully load
  ```

  Dadurch wird der Parameter `waitForNavigation: true` verwendet.

- **Timeout-Dauer erhöhen**: Für Websites, die langsam laden:
  ```
  Please set the page loading timeout to 60 seconds
  ```
  Dies passt sowohl `timeout` als auch `navigationTimeout` entsprechend an.

#### Anpassungen beim Inhaltsabruf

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

- **Inhalt als HTML zurückgeben**: Wenn das HTML-Format statt des standardmäßigen Markdown benötigt wird:
  ```
  Please return the content in HTML format
  ```
  Setzt `returnHtml: true`.

### Debugging und Authentifizierung

#### Debug-Modus aktivieren

- **Dynamische Debug-Aktivierung**: Um das Browserfenster während eines bestimmten Abrufvorgangs anzuzeigen:
  ```
  Please enable debug mode for this fetch operation
  ```
  Dies setzt `debug: true`, selbst wenn der Server ohne das Flag `--debug` gestartet wurde.

#### Benutzerdefinierte Cookies zur Authentifizierung verwenden

- **Manuelle Anmeldung**: Um sich mit Ihren eigenen Zugangsdaten anzumelden:

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  Setzt `debug: true` oder verwendet das Flag `--debug`, sodass das Browserfenster für die manuelle Anmeldung geöffnet bleibt.

- **Interaktion mit dem Debug-Browser**: Wenn der Debug-Modus aktiviert ist:

  1. Das Browserfenster bleibt geöffnet
  2. Sie können sich mit Ihren Zugangsdaten manuell auf der Website anmelden
  3. Nach Abschluss der Anmeldung wird der Inhalt mit Ihrer authentifizierten Sitzung abgerufen

- **Debug für bestimmte Anfragen aktivieren**: Auch wenn der Server bereits läuft, können Sie den Debug-Modus für eine bestimmte Anfrage aktivieren:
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

- [g-search-mcp](https://github.com/tekgnosis-net/g-search-mcp): Ein leistungsstarker MCP-Server für die Google-Suche, der parallele Suchen mit mehreren Schlüsselwörtern gleichzeitig ermöglicht. Ideal für Batch-Suchvorgänge und Datenerfassung.

## Lizenz

Lizenziert unter der [MIT-Lizenz](https://choosealicense.com/licenses/mit/)

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
