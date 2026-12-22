# GitHub RepoVault

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/densw/github_repovault">Deutsch</a> |
<a href="https://zdoc.app/en/densw/github_repovault">English</a> |
<a href="https://zdoc.app/es/densw/github_repovault">Español</a> |
<a href="https://zdoc.app/fr/densw/github_repovault">français</a> |
<a href="https://zdoc.app/ja/densw/github_repovault">日本語</a> |
<a href="https://zdoc.app/ko/densw/github_repovault">한국어</a> |
<a href="https://zdoc.app/pt/densw/github_repovault">Português</a> |
<a href="https://zdoc.app/ru/densw/github_repovault">Русский</a> |
<a href="https://zdoc.app/zh/densw/github_repovault">中文</a>

RepoVault ist eine lokal betriebene Lesezeichen-Sammlung für Open-Source-Projekte. Füge einfach einen GitHub-Link ein oder synchronisiere deine eigenen GitHub-Stars. Wenn du einen Repository-Namen vergessen hast, suche nach Einsatzzweck, Tags und eigenen Notizen. Falls ein Projekt gelöscht werden könnte, aktiviere das Quellcode-Backup, um lokal eine ZIP-Kopie aufzubewahren.

![RepoVault Desktop-Sammlung mit Beispieldaten](docs/images/home.png)

## Täglicher Einsatz

1. **Sammeln** — Füge Repository-, Datei-, README- oder Issue-Links zeilenweise in das Eingabefeld auf der Startseite ein. Für gespeicherte Links ist kein Star nötig. Dasselbe Repository aus verschiedenen Quellen wird zusammengeführt; konkrete Seitenlinks bleiben in der Detailansicht erhalten.
2. **Ordnen** — Beschreibe den Zweck mit Kategorien und Tags. Markiere häufig genutzte Projekte als Favoriten und notiere dein Einsatzszenario. Projekte aus Watching, Fork oder dem Browserverlauf lassen sich ebenfalls manuell importieren.
3. **Wiederfinden** — Suche etwa nach „Bildschirmaufnahme GIF“. Mehrere Begriffe können auf verschiedene Felder verteilt sein. Zusätzlich kannst du nach Kategorie, Quelle oder Speicherzeit filtern oder lokale READMEs durchsuchen.
4. **Quellcode sichern** — Aktiviere für wichtige Projekte das Quellcode-Backup und prüfe die lokale Datei nach dem ersten erfolgreichen Download. Favoriten-Markierung und Quellcode-Backup sind unabhängig voneinander steuerbar.

## Synchronisierung & Updates

| Aufgabe | Standardintervall | Verhalten |
| --- | --- | --- |
| Meine Stars synchronisieren | Standardmäßig aus; aktiviert: Prüfung beim Start, stündlich neue Einträge, täglich vollständiger Abgleich | Benötigt ein GitHub-Token mit Leserecht für eigene Stars. Der erste Sync lädt stapelweise alle Einträge; das Entfernen eines Stars wird erst nach erfolgreichem Vollabgleich markiert |
| Gespeicherte Daten aktualisieren | Täglich (umstellbar auf wöchentlich) | Prüft Beschreibung und README aller aktiven GitHub-Einträge, einschließlich reiner Link-Lesezeichen |
| Wichtige Projekte sichern | Sofortiger Download beim Aktivieren, danach mit den Datenprüfungen | Lädt bei neuen Commits auf dem Standard-Branch ein neues ZIP herunter, prüft es und ersetzt die lokale Datei erst bei Erfolg |

Während der Dienst gestoppt ist, laufen keine geplanten Aufgaben; überfällige Prüfungen werden nach dem Neustart nachgeholt. Betreibe möglichst nur einen Dienstprozess, um parallele Hintergrundjobs zu vermeiden. Das Entfernen eines Stars löscht keine lokalen Einträge; das Verschieben in den Papierkorb pausiert Updates.

**Für jedes wichtige Projekt wird nur das letzte erfolgreiche Quellcode-Backup aufbewahrt.** Ist das Upstream-Repository nicht erreichbar oder schlägt die Prüfung fehl, bleibt die lokale Datei erhalten. Das Deaktivieren des Backups stoppt nur künftige Aktualisierungen. Achte beim endgültigen Löschen darauf, ob das ZIP mitgelöscht werden soll. Das Backup enthält weder vollständige Git-Historie noch andere Branches, Submodule oder Release-Anhänge. Verlasse dich nicht darauf für große Git-LFS-Dateien oder externe Abhängigkeiten. Für ältere Stände oder Schutz vor Festplattenausfall lege separate Backups an.

## Schnellstart

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

python -m pip install -U pip
python -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

Öffne [Lokale Sammlung](http://127.0.0.1:8011) im Browser.

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

Öffne [Lokale Sammlung](http://127.0.0.1:8011) im Browser.

## Docker-Start

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault
cp .env.example .env
docker compose up --build
```

Standard-Serviceadresse:

```text
http://127.0.0.1:8011
```

Docker bindet Laufzeitdaten auf den Host ein:

```text
./.env   本地配置和密钥
./data   SQLite 数据库、定期更新的 README、源码 ZIP 和检查状态
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

Diese Verzeichnisse sind lokale Laufzeitartefakte und sollten nicht in öffentliche Repositories committet werden.

## Konfiguration

Kopiere `.env.example` nach `.env` und fülle die gewünschten Felder aus:

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=disabled
```

Häufige Einstellungen:

| Einstellung | Beschreibung |
| --- | --- |
| `DEEPSEEK_API_KEY` | DeepSeek-API-Key für KI-Klassifizierung oder Übersetzungs-Fallback |
| `OPENAI_API_KEY` | OpenAI-API-Key für KI-Klassifizierung oder Übersetzungs-Fallback |
| `GITHUB_TOKEN` | GitHub Personal Access Token für höhere API-Limits |
| `GITHUB_API_BASE_URL` | GitHub-API-Basis-URL, Standard `https://api.github.com` |
| `TRANSLATION_PROVIDER` | Quelle für chinesische READMEs: `zdoc`, `api`, `disabled` |

Neuinstallationen nutzen standardmäßig lokale Regelklassifizierung und deaktivierte externe Übersetzung. Zum Sammeln öffentlicher Projekte ist kein KI-Key erforderlich. Bei aktivierter Online-Klassifizierung oder -Übersetzung werden die benötigten Inhalte an den gewählten Dienst gesendet. Prüfe beim Upgrade bestehender Instanzen deine Einstellungen und `.env`, um unbeabsichtigte externe Aufrufe zu vermeiden. GitHub-Abrufe erfordern weiterhin Internetzugang; gespeicherte Inhalte sind offline einsehbar.

## Lokaler Speicher

Sichere vor einem Upgrade vorhandene Daten und behalte deine `.env`. Fehlende Datenbankspalten werden beim Start automatisch ergänzt. Standardpfade:

| Pfad | Inhalt |
| --- | --- |
| `data/knowledge.db` | SQLite-Sammlungsdaten, Kategorien, Tags, persönliche Notizen und Einstellungen |
| `data/backups/<id>.zip` | Das einzige automatische Quellcode-Backup für ein wichtiges Projekt |
| `data/backups/<id>.md`, `<id>.json` | Zuletzt abgerufenes README und Prüfstatus |
| `vault/` | Projektnotizen und Indizes für Obsidian |
| `repos/` | Arbeitsverzeichnis für manuelles Git-Klonen/Aktualisieren, unabhängig vom ZIP-Backup |

## API-Übersicht

| Methode | Pfad | Beschreibung |
| --- | --- | --- |
| `POST` | `/api/links` | Einen oder mehrere Links einreichen |
| `POST` | `/api/stars` | Eigene Stars vollständig synchronisieren und nach Quelle zusammenführen |
| `POST` | `/api/check` | Alle aktiven GitHub-Einträge sofort prüfen |
| `POST` | `/api/items/{id}/check` | Einzelnes Repository prüfen |
| `GET` | `/api/items/{id}/zip` | Gespeichertes Quellcode-Archiv herunterladen |
| `POST` | `/api/categories` | Kategorien anlegen oder anpassen |
| `GET` | `/api/items` | Ressourcenliste abfragen |
| `PATCH` | `/api/items/{id}` | Ressourceninformationen bearbeiten |
| `DELETE` | `/api/items/{id}` | In den Papierkorb verschieben |
| `POST` | `/api/items/{id}/restore` | Aus dem Papierkorb wiederherstellen |
| `DELETE` | `/api/items/{id}/permanent` | Eintrag im Papierkorb endgültig löschen; nur mit explizitem `?delete_zip=true` wird auch das ZIP entfernt |
| `POST` | `/api/items/{id}/reclassify` | Neu klassifizieren |
| `POST` | `/api/import/browser-history` | GitHub-Repositories aus dem Browserverlauf importieren |
| `POST` | `/api/import/github` | Aus GitHub Star / Watching / Fork importieren |
| `POST` | `/api/git/update/{id}` | Einzelnes Repository aktualisieren und README synchronisieren |
| `POST` | `/api/git/update-all` | Alle GitHub-Repositories aktualisieren |
| `POST` | `/api/readme/backfill` | Fehlende READMEs im Stapel nachsynchronisieren |
| `GET` | `/api/settings` | Öffentliche Konfiguration anzeigen |
| `PUT` | `/api/settings` | Lokale Konfiguration aktualisieren |
| `POST` | `/api/github/token` | GitHub-Token für den laufenden Prozess setzen |
| `DELETE` | `/api/github/token` | GitHub-Token aus dem laufenden Prozess entfernen |

Die Batch-Import-Endpunkte für Browserverlauf und GitHub unterstützen `?wait=1`. Mit `PATCH /api/items/{id}` und `{"backup_enabled":true}` aktivierst du das Quellcode-Backup. Mit `PUT /api/settings` und `{"refresh_days":"7","sync_stars":"1"}` stellst du auf wöchentliche Prüfungen um und aktivierst die Star-Synchronisierung.

## Entwicklung & Tests

Die Anwendung nutzt Python 3.10+, FastAPI, SQLite, Jinja2 sowie natives JavaScript/CSS – ganz ohne Frontend-Build.

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

Projektkonventionen:

- Das Backend bleibt FastAPI-basiert und lokal-dateisystemorientiert.
- Das Frontend nutzt natives JavaScript ohne Node-Build-Toolchain.
- Bei neuen Optionen `.env.example` und README synchron aktualisieren.
- Für neue Endpunkte oder Kernfunktionen pytest-Tests ergänzen.
- Niemals `.env`, Datenbanken, persönliche Vaults, geklonte Repositories oder Cache-Verzeichnisse committen.

## Sicherheitshinweise

Folgendes nicht committen:

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- API-Keys, GitHub-Tokens, private Schlüssel, Cookies oder Browserverlauf-Datenbanken

`.env.example` im Repository enthält nur leere Felder; echte Geheimnisse gehören ausschließlich in die lokale `.env` oder System-Umgebungsvariablen.

Für GitHub-Tokens gilt das Prinzip der minimalen Rechte. Für die README-Synchronisierung öffentlicher Repositories genügt Lesezugriff auf öffentliche Inhalte; für private Repositories vergib nur die nötigen Leserechte.

## Häufige Fragen

### GitHub API 403 oder erschöpftes Rate-Limit

Setze `GITHUB_TOKEN` in `.env` oder füge auf der Einstellungsseite vorübergehend ein GitHub Personal Access Token ein und versuche es erneut.

### Kein chinesisches README erstellt

Prüfe `TRANSLATION_PROVIDER`:

- `zdoc`: Ruft Übersetzungen von indexierten öffentlichen Repository-Seiten ab. Wähle unter „Einstellungen → Klassifizierung & Übersetzung → README-Übersetzung“ `zdoc`, speichere und klicke auf der Projektdetailseite auf „Jetzt prüfen“. Auch geplante Prüfungen aktualisieren die Übersetzung. Die chinesische Datei `README_ZH.md` liegt neben den lokalen Projektnotizen und kann in der Detailansicht geöffnet oder heruntergeladen werden. Sie wird weder ins Upstream-Repository gepusht noch in das Quellcode-ZIP geschrieben. Ist ein Repo nicht indexiert oder schlägt der Abruf fehl, bleibt die vorhandene Datei erhalten.
- `api`: Nutzt das konfigurierte DeepSeek oder OpenAI zur Übersetzung.
- `disabled`: Speichert nur das ursprüngliche Upstream-README und im Repository vorhandene chinesische READMEs.

## Lizenz

Dieses Projekt steht unter der [MIT License](LICENSE). Du darfst den Code frei nutzen, kopieren, verändern und weitergeben, sofern der ursprüngliche Urheberrechtsvermerk und Lizenztext erhalten bleiben.
