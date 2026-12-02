# LangMap

LangMap ist eine quelloffene, von der Community betriebene Sprachkarten-Plattform, die Redewendungen und Ausdrücke aus Sprachen der ganzen Welt sammelt, Unterschiede zwischen Sprachen sichtbar macht und eine wertvolle Lernressource für Sprachbegeisterte bietet.

**[→ Jetzt auf langmap.io starten](https://langmap.io/)**

<!-- Keep these links. Translations will automatically update with the README. -->
中文 |
[English](https://zdoc.app/en/tsunhua/langmap) | 
[日本語](https://zdoc.app/ja/tsunhua/langmap) | 
[Español](https://zdoc.app/es/tsunhua/langmap) | 
[français](https://zdoc.app/fr/tsunhua/langmap) | 
[Deutsch](https://zdoc.app/de/tsunhua/langmap) | 
[한국어](https://zdoc.app/ko/tsunhua/langmap) | 
[Português](https://zdoc.app/pt/tsunhua/langmap) | 
[Русский](https://zdoc.app/ru/tsunhua/langmap)


## Hauptfunktionen

- **Sprachkarte** — Heatmap auf der Startseite zur Visualisierung der weltweiten Verbreitung und Korpusfülle jeder Sprache (Leaflet + OpenStreetMap)
- **Eintragssuche** — Unterstützt mehrdimensionale Suche und Filterung nach Stichwort, Sprache, Region usw., um Übersetzungen verschiedener Sprachen innerhalb einer Ausdrucksgruppe (Expression Group) zu vergleichen
- **Ausdrücke beitragen** — Benutzer können neue Ausdrücke oder mehrsprachige Ausdrücke derselben Bedeutung gesammelt einreichen; das System ordnet sie automatisch einer Ausdrucksgruppe zu
- **Lernhandbuch (Handbook)** — Strukturierte Lernnotizen auf Markdown-Basis; eingebettete Ausdrucksgruppen schalten die Zielsprache dynamisch um und rendern Übersetzungen in Echtzeit
- **Sammlungen** — Öffentliche oder private Ausdruckssammlungen erstellen, um Inhalte bequem zu ordnen und zu teilen
- **Sprachliste** — Alle Einträge nach Sprache durchsuchen und Korpusstatistiken für jede Sprache anzeigen
- **Mehrsprachige Benutzeroberfläche** — Unterstützt dynamisches Umschalten der UI-Sprache; die Community kann Übersetzungen online beitragen

> Detaillierte Funktionsplanungen finden Sie im [PRD](./docs/specs/PRD.md), die technische Architektur im [Systemarchitektur-Design](./docs/design/system/architecture.md).

## Tech-Stack

| Ebene | Technologie |
|------|------|
| Frontend | Vue 3 + Vite + Tailwind CSS + vue-i18n + Leaflet |
| Backend | Hono + TypeScript + Cloudflare Workers |
| Datenbank | PostgreSQL + R2 (Objektspeicher) |
| Deployment | Cloudflare Workers + Assets |

## Mitwirken an der Entwicklung

### Voraussetzungen

- Node.js >= 22
- npm

### Frontend-Entwicklung

```bash
cd web
npm install
npm run dev
```

### Backend-Entwicklung

```bash
cd backend
npm install
npm run dev
```

Das Backend läuft lokal mit Wrangler und verbindet sich über `DATABASE_URL` mit einer lokalen oder Test-PostgreSQL-Instanz; R2 nutzt eine lokale Emulation. Übersetzungen rufen über das offizielle `openai`-SDK auf Worker-Serverseite die OpenAI-kompatible API von Cloudflare Workers AI auf.

### Lokale Full-Stack-Entwicklung

```bash
./dev.sh
```

`./dev.sh` startet Frontend und Worker und prüft `DATABASE_URL` in `backend/.dev.vars` oder den Umgebungsvariablen. Datenbank-Schemas und Migrationen werden von `scripts/postgres/manage.py` verwaltet und im Dev-Skript nicht neu erstellt oder gelöscht.

- `./dev.sh`: Lokale Full-Stack-Dienste starten.
- `./dev.sh --port=8790`: Lokale API an einen bestimmten Port binden; das Frontend leitet weiterhin an diesen Port weiter.
- Unter macOS kann PostgreSQL über Homebrew installiert werden; Anwendung und Importer sind weder von Homebrew noch von `psql` abhängig.

Für Übersetzungen müssen Cloudflare-Zugangsdaten in `backend/.dev.vars` konfiguriert werden (diese Datei wird nicht committet):

```dotenv
CLOUDFLARE_ACCOUNT_ID="your-account-id"
CLOUDFLARE_API_TOKEN="your-workers-ai-token"
```

Lokales Wrangler lädt `.dev.vars` automatisch in den Worker; Tokens ohne das Präfix `VITE_` werden nicht über Vites `import.meta.env` an den Browser weitergegeben. Beim Deployment auf Cloudflare ist die Konto-ID bereits in `backend/wrangler.jsonc` hinterlegt; legen Sie das API-Token als Worker-Secret fest:

```bash
cd backend
npx wrangler secret put CLOUDFLARE_API_TOKEN
```

### Vollständiger Build

```bash
./build.sh
```

Dieses Skript installiert Frontend-Abhängigkeiten, baut die Frontend-Anwendung und kopiert die Build-Artefakte in das Verzeichnis `backend/public`.

### Datenbank-Konfiguration

Initialisieren Sie nach dem Erstellen einer leeren PostgreSQL-Datenbank die Baseline mit `DATABASE_URL`:

```bash
python3 scripts/postgres/manage.py init
python3 scripts/postgres/manage.py migrate
```

Unter macOS können Sie lokales PostgreSQL mit Homebrew installieren und starten:

```bash
brew install postgresql@17
brew services start postgresql@17
createdb langmap
```

Lokales `.dev.vars` benötigt mindestens:

```dotenv
DATABASE_URL="postgresql:///langmap"
SECRET_KEY="local-development-secret"
```

Kanonische Wörterbuch-CSVs werden zuerst mit `--check` validiert und dann mit derselben `DATABASE_URL` über `--apply` angewendet; Einstiegspunkte und Feldverträge sind im [Skript-Inventar](./docs/runbooks/scripts-inventory.md) dokumentiert.

### Beitragsrichtlinien

1. Dieses Repository forken
2. Feature-Branch erstellen (`git checkout -b feat/your-feature`)
3. Änderungen committen (`git commit -m 'feat: add your feature'`)
4. Branch pushen (`git push origin feat/your-feature`)
5. Pull Request erstellen

## Deployment

Nach dem Pushen von Code in den Branch `main` baut und deployt Cloudflare automatisch, ohne manuelles Eingreifen.

Für manuelles Deployment:

```bash
./deploy.sh
```

Dieser Befehl baut zuerst das Frontend und deployt dann mit Wrangler sowohl die statischen Frontend-Assets (über Cloudflare Assets) als auch die Backend-API (über Cloudflare Workers) in das Edge-Netzwerk von Cloudflare.

Nur Deployment-Inhalte prüfen, ohne live zu schalten:

```bash
./deploy.sh --dry-run
```

Wenn das Backend unverändert ist, kann der Frontend-Build übersprungen werden:

```bash
./deploy.sh --skip-build
```

## Dokumentation

- [Business Requirements Document (BRD)](./docs/specs/BRD.md)
- [Product Requirements Document (PRD)](./docs/specs/PRD.md)
- [Systemarchitektur-Design](./docs/design/system/architecture.md)
- [API-Dokumentation](./docs/api/)
- [Design der Funktionsmodule](./docs/design/features/)

## Lizenz

[Apache-2.0](./LICENSE)
