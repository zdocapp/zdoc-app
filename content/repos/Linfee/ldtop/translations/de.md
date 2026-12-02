<div align="center">
<h3 align="center">ldtop</h3>

[中文](https://www.readme-i18n.com/linfee/ldtop?lang=zh) |
[Español](https://www.readme-i18n.com/linfee/ldtop?lang=es) |
[Deutsch](https://www.readme-i18n.com/linfee/ldtop?lang=de) |
[français](https://www.readme-i18n.com/linfee/ldtop?lang=fr) |
[Português](https://www.readme-i18n.com/linfee/ldtop?lang=pt) |
[Русский](https://www.readme-i18n.com/linfee/ldtop?lang=ru) |
[日本語](https://www.readme-i18n.com/linfee/ldtop?lang=ja) |
[한국어](https://www.readme-i18n.com/linfee/ldtop?lang=ko)

</div>

**ldtop** (gesprochen „el-dee-top“) ist ein Terminal User Interface (TUI) im k9s-Stil zur Verwaltung von macOS-launchd-Diensten (LaunchAgents & LaunchDaemons). Inspiriert vom Interaktionsstil von `htop` und fokussiert auf die Verwaltung von `launchd`-Domains.

## ✨ Funktionen

- 🚀 **Echtzeit-Diensterkennung** - Automatischer Scan aller Standard-launchd-Verzeichnisse
- 🎯 **Intuitive TUI-Oberfläche** - Navigation und Steuerung im k9s/htop-Stil
- 🔍 **Leistungsstarke Suche & Filterung** - Dienste nach Label, Programm oder Pfad filtern
- ⚡ **Schnelle Dienstverwaltung** - Dienste per Tastenkürzel starten, stoppen, aktivieren, deaktivieren und neu starten
- 📊 **Statusüberwachung** - Dienststatus, PID und Exit-Codes in Echtzeit anzeigen
- 📋 **Plist-Vorschau** - Dienstkonfigurationsdateien in der Vorschau anzeigen und bearbeiten
- 📝 **Protokollanzeige** - Zugriff auf Dienstprotokolle (stdout/stderr) und Systemprotokolle
- 🎨 **Farbcodierter Status** - Visuelle Indikatoren für Dienstzustände (laufend/gestoppt/Fehler)
- 🔐 **Sudo-Unterstützung** - Verwaltung von Daemons auf Systemebene mit ordnungsgemäßer Rechteerweiterung

## 🚀 Schnellstart

### Installation

#### 🌟 Über GitHub testen (Empfohlen für die frühe Phase)

Da sich ldtop noch in einer frühen Entwicklungsphase befindet, empfehlen wir, es direkt über GitHub zu testen:

```bash
# Run directly without installation (latest from main branch)
uvx --from git+https://github.com/linfee/ldtop.git ldtop

# Or install the latest development version
uv tool install --from git+https://github.com/linfee/ldtop.git ldtop
ldtop
```

#### Mit uv (nach Veröffentlichung)

```bash
# Run directly without installation
uvx ldtop

# Or install as a tool
uv tool install ldtop
ldtop
```

#### Über PyPI (nach Veröffentlichung)

```bash
pip install ldtop
ldtop
```

#### Aus dem Quellcode

```bash
git clone https://github.com/linfee/ldtop.git
cd ldtop
uv run ldtop
```

### Grundlegende Verwendung

Starten Sie ldtop und verwalten Sie Ihre launchd-Dienste:

```bash
ldtop                    # Start TUI interface
ldtop --help             # Show help
ldtop --log-level DEBUG  # Enable debug logging
```

## 📱 Oberflächenübersicht

```
┌─────────────────────────────────────────────────────────────────────────┐
│ Filter: [All]  Search: /…       Help: ?   Reload: R   Quit: q          │
├─────────────────────────────────────────────────────────────────────────┤
│ Label                          T  Scope   Status   PID   Program       │
│ com.example.sync               A  User    running  9321  /usr/bin/rsync│
│ homebrew.mxcl.redis            D  Local   stopped  -     /opt/.../redis│
│ com.apple.mDNSResponder        D  System  running  128   /usr/sbin/... │
│ …                                                                    … │
├─────────────────────────────────────────────────────────────────────────┤
│ [Details / Logs / Prompt Panel]                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## ⌨️ Tastenkürzel

### Navigation
- `↑↓` oder `j/k` - Cursor nach oben/unten bewegen
- `PgUp/PgDn` oder `Ctrl+U/Ctrl+D` - Seitenweise scrollen
- `/` - Suche starten
- `Esc` - Suche leeren
- `Tab` - Zwischen Tabelle und Detailbereich wechseln
- `Enter` - Dienstdetails anzeigen

### Dienstverwaltung
- `s` - Dienst starten (`launchctl kickstart`)
- `t` - Dienst stoppen (`launchctl kill`)
- `e` - Dienst aktivieren (`launchctl bootstrap`)
- `d` - Dienst deaktivieren (`launchctl bootout`)
- `r` - Dienst neu starten

### Dateioperationen
- `o` - Plist in `$EDITOR` öffnen
- `c` - Plist-Pfad in die Zwischenablage kopieren

### Ansichtssteuerung
- `f/n` - Nächster Bereichsfilter
- `p` - Vorheriger Bereichsfilter
- `1/2/3/4` - Filtern: Alle/Benutzer/Lokal/System
- `l` - Dienstprotokolle anzeigen
- `R/Ctrl+R` - Dienstliste aktualisieren

### Allgemein
- `?` - Hilfe anzeigen
- `q/Ctrl+C` - Beenden

## 📁 Gescannte Verzeichnisse

ldtop scannt automatisch diese Standard-launchd-Verzeichnisse:

- `~/Library/LaunchAgents` - Benutzer-Agents (Lesen/Schreiben)
- `/Library/LaunchAgents` - Lokale Agents (Lesen, Sudo zum Schreiben)
- `/Library/LaunchDaemons` - System-Daemons (Lesen, Sudo zum Schreiben)
- `/System/Library/LaunchAgents` - System-Agents (schreibgeschützt)
- `/System/Library/LaunchDaemons` - System-Daemons (schreibgeschützt)

## 🔐 Berechtigungsmodell

- **Benutzerverzeichnis** (`~/Library/LaunchAgents`): Vollständiger Lese-/Schreibzugriff
- **Lokale Verzeichnisse** (`/Library/Launch*`): Lesezugriff, Sudo für Änderungen erforderlich
- **Systemverzeichnisse** (`/System/Library/Launch*`): Schreibgeschützt (durch SIP geschützt)

## 🛠️ Entwicklung

### Einrichtung der Umgebung

```bash
# Clone repository
git clone https://github.com/linfee/ldtop.git
cd ldtop

# Install dependencies
uv sync

# Run in development mode
uv run ldtop
```

### Tests ausführen

```bash
# Run all tests
uv run pytest

# Run with coverage
uv run pytest --cov=ldtop

# Run specific test file
uv run pytest tests/test_scan.py
```

### Codequalität

```bash
# Lint code
uv run ruff check

# Format code
uv run ruff format

# Type checking
uv run pyright
```

## 📋 Voraussetzungen

- **Betriebssystem**: macOS 10.15+ (Catalina oder neuer empfohlen)
- **Python**: 3.11 oder höher
- **Abhängigkeiten**:
  - `textual>=0.80.0` - TUI-Framework
  - `rich>=13.0.0` - Rich Text und ansprechende Formatierung

## 🏗️ Projektstruktur

```
ldtop/
├── __init__.py
├── __main__.py          # CLI entry point
├── app.py               # Main Textual application
├── table.py             # Service table component
├── footer.py            # Status footer
├── help.py              # Help screen
├── clipboard.py         # Clipboard utilities
├── plist_utils.py       # Plist formatting utilities
├── core/                # Core functionality
│   ├── model.py         # Service data model
│   ├── scan.py          # Service scanning
│   ├── status.py        # Status parsing
│   ├── launchctl.py     # launchctl command wrapper
│   └── __init__.py
├── panels/              # UI panels
│   └── plist_preview.py # Plist preview screen
└── tests/               # Test suite
    ├── test_scan.py
    ├── test_status.py
    └── ...
```

## 🤝 Mitwirken

Beiträge sind willkommen! Sie können gerne einen Pull Request einreichen. Bei größeren Änderungen öffnen Sie bitte zuerst ein Issue, um zu besprechen, was Sie ändern möchten.

### Entwicklungsworkflow

1. Repository forken
2. Feature-Branch erstellen (`git checkout -b feature/amazing-feature`)
3. Änderungen vornehmen
4. Tests ausführen und Codequalität sicherstellen (`uv run pytest && uv run ruff check`)
5. Änderungen committen (`git commit -m 'Add amazing feature'`)
6. Branch pushen (`git push origin feature/amazing-feature`)
7. Pull Request öffnen

## 📄 Lizenz

Dieses Projekt steht unter der MIT-Lizenz – Details finden Sie in der Datei [LICENSE](LICENSE).

## 🙏 Danksagungen

- **k9s** - Inspiration für das TUI-Interaktionsmodell
- **htop** - Inspiration für das klare, effiziente Oberflächendesign
- **Textual** - Das großartige Python-TUI-Framework, das dies ermöglicht
- **launchctl** - Das zugrunde liegende macOS-Tool, das alle Dienstoperationen antreibt

## 📞 Support

- 📖 [Dokumentation](https://github.com/linfee/ldtop/wiki)
- 🐛 [Issue-Tracker](https://github.com/linfee/ldtop/issues)
- 💬 [Diskussionen](https://github.com/linfee/ldtop/discussions)
