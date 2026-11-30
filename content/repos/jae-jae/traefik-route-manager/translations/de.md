[中文](https://zdoc.app/zh/jae-jae/traefik-route-manager) | 
[Deutsch](https://zdoc.app/de/jae-jae/traefik-route-manager) | 
[English](https://zdoc.app/en/jae-jae/traefik-route-manager) | 
[Español](https://zdoc.app/es/jae-jae/traefik-route-manager) | 
[français](https://zdoc.app/fr/jae-jae/traefik-route-manager) | 
[日本語](https://zdoc.app/ja/jae-jae/traefik-route-manager) | 
[한국어](https://zdoc.app/ko/jae-jae/traefik-route-manager) | 
[Português](https://zdoc.app/pt/jae-jae/traefik-route-manager) | 
[Русский](https://zdoc.app/ru/jae-jae/traefik-route-manager)


# Traefik Route Manager

Eine leichtgewichtige, datenbankfreie Web-Oberfläche zur Verwaltung von Traefik-File-Provider-Routen. Man kann es sich als minimalen Nginx Proxy Manager für Traefik vorstellen.

> 🌟 **Empfohlen**: [OllaMan](https://ollaman.com/) - Leistungsstarker Ollama AI Model Manager.

![Dashboard Screenshot](docs/screenshot.png)
![Dashboard Screenshot](docs/screenshot2.png)
![Dashboard Screenshot](docs/screenshot3.png)

## Warum es dieses Projekt gibt

Der File Provider von Traefik ist leistungsstark, aber das manuelle Bearbeiten von YAML-Dateien ist mühsam. Bestehende Lösungen wie Nginx Proxy Manager sind großartig, erfordern jedoch eine Datenbank und sind für Nginx konzipiert.

**Traefik Route Manager** schließt diese Lücke:
- **Keine Abhängigkeiten** - Keine Datenbank, kein Redis, keine externen Dienste
- **Dateibasiert** - Jede Route ist eine einzelne YAML-Datei, menschenlesbar und versionierbar
- **Traefik-nativ** - Gibt standardkonforme dynamische Traefik-Konfigurationen aus

## Funktionen

- 🗂️ **Eine Domain, eine Datei** - Routen werden als `trm-{domain}.yml` in Ihrem Konfigurationsverzeichnis gespeichert
- 🔐 **HTTPS & Weiterleitungen** - HTTPS und HTTP→HTTPS-Weiterleitungen pro Route umschalten
- 🤖 **Bereit für KI-Agenten** - Integrierter Skill für KI-Assistenten zur Verwaltung von Routen über natürliche Sprache
- 🪶 **Einzelnes Binary** - Go-Backend + eingebettetes React-Frontend, ~15 MB Image
- 🔑 **Token-Authentifizierung** - Einfache Authentifizierung über geteilten Token
- 📱 **Mobilfreundlich** - Responsives UI, funktioniert hervorragend auf Smartphones

## KI-Agenten-Integration

Lassen Sie KI-Assistenten Ihre Routen mit Befehlen in natürlicher Sprache verwalten, wie z. B. „Add a route for my Plex server“.

```
Install this skill: https://raw.githubusercontent.com/jae-jae/traefik-route-manager/main/SKILL.md
```

Die vollständige API-Dokumentation finden Sie in [SKILL.md](SKILL.md).

## Schnellstart

### Docker

```bash
docker run -d \
  --name traefik-route-manager \
  -p 8892:8892 \
  -v /path/to/traefik/dynamic:/data \
  -e AUTH_TOKEN=your-secret-token \
  -e CONFIG_DIR=/data \
  ghcr.io/jae-jae/traefik-route-manager:main
```

### Docker Compose

```yaml
services:
  traefik-route-manager:
    image: ghcr.io/jae-jae/traefik-route-manager:main
    ports:
      - "8892:8892"
    volumes:
      - ./data:/data
    environment:
      - AUTH_TOKEN=your-secret-token
      - CONFIG_DIR=/data
```

### Mit Traefik

Konfigurieren Sie Traefik so, dass dasselbe Verzeichnis überwacht wird:

```yaml
# traefik.yml
providers:
  file:
    directory: /etc/traefik/dynamic
    watch: true
```

Binden Sie dasselbe Volume in beiden Containern ein:

```yaml
services:
  traefik:
    image: traefik
    volumes:
      - ./dynamic:/etc/traefik/dynamic

  traefik-route-manager:
    image: ghcr.io/jae-jae/traefik-route-manager:main
    volumes:
      - ./dynamic:/data
    environment:
      - AUTH_TOKEN=your-secret-token
      - CONFIG_DIR=/data
```

## Konfiguration

| Variable | Erforderlich | Standard | Beschreibung |
|----------|----------|---------|-------------|
| `AUTH_TOKEN` | Ja | - | Token für Anmeldung und API-Authentifizierung |
| `CONFIG_DIR` | Ja | - | Verzeichnis zum Speichern der Routen-YAML-Dateien |
| `ADDR` | Nein | `:8892` | Listen-Adresse des Servers |

## Generiertes YAML

Jede Route erstellt eine Datei wie `trm-plex.example.com.yml`:

```yaml
http:
  routers:
    plex-example-com:
      rule: "Host(`plex.example.com`)"
      service: plex-example-com-service
      entryPoints:
        - websecure
      tls: {}
    plex-example-com-redirect:  # If redirectHttps is enabled
      rule: "Host(`plex.example.com`)"
      service: plex-example-com-service
      entryPoints:
        - web
      middlewares:
        - plex-example-com-redirect-https
  services:
    plex-example-com-service:
      loadBalancer:
        servers:
          - url: http://192.168.1.100:32400
  middlewares:  # Only if redirectHttps is enabled
    plex-example-com-redirect-https:
      redirectScheme:
        scheme: https
        permanent: true
```

## Lokale Entwicklung

```bash
# Backend
export AUTH_TOKEN=dev-token
export CONFIG_DIR=$(pwd)/data
go run .

# Frontend (in another terminal)
cd web
bun install
bun run dev
```

## Tech Stack

- **Backend**: Go, Gin-kompatible API
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Bereitstellung**: Docker Multi-Stage-Build

## Lizenz

MIT
