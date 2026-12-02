[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/filereader-mcp-server/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/filereader-mcp-server/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/filereader-mcp-server)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/filereader-mcp-server)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/filereader-mcp-server)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/filereader-mcp-server) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/filereader-mcp-server)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/filereader-mcp-server)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/filereader-mcp-server)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/filereader-mcp-server)

# Überblick

Der MCP-Server zum Durchsuchen und Lesen von Excel-, Word-, PowerPoint-, PDF- und Textdateien.

Für die Nutzung dieses MCP-Servers muss Office 2016 oder eine neuere Version installiert sein.

# Verwendung

[Laden Sie die neueste Version herunter](https://github.com/ecator/filereader-mcp-server/releases) und entpacken Sie sie an einen beliebigen Ort.

Fügen Sie anschließend die folgende Konfiguration zu Ihrer MCP-Server-Konfiguration hinzu.

```json
{
  "mcpServers": {
    "filereader": {
      "command": "DRIVER:\\PATH\\TO\\filereader-mcp-server.exe",
      "args": ["path1", "path2", "path3", "..."],
      "env": {
        "LANGUAGE": "zh",
        "TIMEOUT": "60",
        "EXCLUDE": "Tools\\.xlsm|SharePoint|OneDrive"
      }
    }
  }
}
```

Wenn Sie [Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration) verwenden, beachten Sie bitte Folgendes:

> `%USERPROFILE%\.codex\config.toml`

```toml
[mcp_servers.filereader]
command = 'cmd'
args = [
    "/c",
    'DRIVER:\PATH\TO\filereader-mcp-server.exe',
    'path1','path2','path3', '...',
]
env = { SystemRoot = 'C:\Windows', LANGUAGE = 'zh', TIMEOUT = '60', EXCLUDE = 'Tools\.xlsm|SharePoint|OneDrive' }
startup_timeout_sec = 300
tool_timeout_sec = 300
enabled = true
```

> **Beachten Sie, dass dies nur unter Windows mit installiertem Office 2016 (64-Bit-Version) oder höher unterstützt wird!**

# Befehlszeilenargumente

Der Server akzeptiert einen oder mehrere Verzeichnispfade als Argumente. Diese definieren den **zulässigen Bereich** für den Server.
- **Zulässige Verzeichnisse**: Es können nur Dateien innerhalb dieser Verzeichnisse (und ihrer Unterverzeichnisse) durchsucht oder gelesen werden. Jeder Versuch, auf Dateien außerhalb dieser Pfade zuzugreifen, führt zu einem Fehler.
- **Absolute Pfade**: Es wird dringend empfohlen, absolute Pfade zu verwenden, um Mehrdeutigkeiten zu vermeiden.

# Umgebungsvariablen

- `LANGUAGE`: Auf `en`, `zh` oder `ja` setzen, um die Hauptsprache für die Such-Tokenisierung festzulegen. Standard ist `en`.
  - **Achtung:** Dies sollte entsprechend dem tatsächlichen Inhalt der Dateien in den **zulässigen Verzeichnissen** eingestellt werden.
- `TIMEOUT`: Timeout in Sekunden für das Tool `search_files`. Standard ist `180`.
  - **Hinweis:** Bei einer großen Anzahl von Dateien oder sehr großen Dokumenten müssen Sie diesen Wert möglicherweise erhöhen.
- `EXCLUDE`: Regulärer Ausdruck zum Ausschließen von Dateien aus der Suche. Standard ist `""`. 
  - **Hinweis:** Der reguläre Ausdruck wird gegen den **vollständigen Pfad** der Datei geprüft (ohne Berücksichtigung der Groß-/Kleinschreibung).
  - Beispiel: `"Tools\\.xlsm|SharePoint|OneDrive"`.
    - Dies trifft auf „Tools.xlsm“, „SharePoint“ und „OneDrive“ an beliebiger Stelle im vollständigen Pfad zu.

# Cache

Zur Leistungsverbesserung speichert der Server den Inhalt gelesener Dateien im Cache.
- **Mechanismus**: Beim Zugriff auf eine Datei prüft der Server den Zeitpunkt der letzten Änderung. Hat sich die Datei seit dem letzten Caching nicht geändert, liest der Server den Inhalt direkt aus dem Cache. Dies beschleunigt nachfolgende Suchen und Lesevorgänge erheblich, insbesondere bei großen Office-Dokumenten und PDFs.
- **Cache-Pfad**: `%USERPROFILE%\.filereader-mcp-server\.cache`
- **Verwaltung**: Sie können diesen Ordner jederzeit bedenkenlos löschen, um den Cache zu leeren. Der Server baut ihn beim Zugriff auf Dateien automatisch neu auf.

# Tools
> Generiert von [list-tools.ps1](scripts/list-tools.ps1)

Der FileReader MCP-Server stellt 21 Tools zur Verfügung.

## get_excel_sheets
Alle Blattnamen der angegebenen Excel-Datei abrufen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Ja | - | Der absolute Pfad der Excel-Datei. |

## get_pdf_pages
Die Gesamtanzahl der Seiten in einer PDF-Datei abrufen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Ja | - | Der absolute Pfad der PDF-Datei. |

## get_ppt_slides
Die Gesamtanzahl der Folien in einer PowerPoint-Datei abrufen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Ja | - | Der absolute Pfad der PowerPoint-Datei. |

## get_text_lines
Die Gesamtanzahl der Zeilen in einer Textdatei abrufen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Ja | - | Der absolute Pfad der Textdatei. |

## get_word_pages
Die Gesamtanzahl der Seiten in einem Word-Dokument abrufen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Ja | - | Der absolute Pfad der Word-Datei. |

## grep_excel_files
Nach einem Regex-Muster in Zellen mehrerer Excel-Dateien suchen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Ja | - | Eine Liste absoluter Pfade zu den zu durchsuchenden Excel-Dateien. |
| `pattern` | string | Ja | - | Das reguläre Ausdrucksmuster für den Abgleich mit jeder Zelle. |
| `max` | integer | Nein | `1000` | Die maximale Anzahl übereinstimmender Zellen, die über alle Dateien hinweg zurückgegeben werden. |

## grep_pdf_files
Nach einem Regex-Muster in mehreren PDF-Dateien suchen und übereinstimmende Seiten zurückgeben.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Ja | - | Eine Liste absoluter Pfade zu den zu durchsuchenden PDF-Dateien. |
| `pattern` | string | Ja | - | Das reguläre Ausdrucksmuster für den Abgleich mit jeder Seite. |
| `max` | integer | Nein | `100` | Die maximale Anzahl übereinstimmender Seiten, die über alle Dateien hinweg zurückgegeben werden. |

## grep_ppt_files
Nach einem Regex-Muster in mehreren PowerPoint-Dateien suchen und übereinstimmende Folien zurückgeben.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Ja | - | Eine Liste absoluter Pfade zu den zu durchsuchenden PowerPoint-Dateien. |
| `pattern` | string | Ja | - | Das reguläre Ausdrucksmuster für den Abgleich mit jeder Folie. |
| `max` | integer | Nein | `100` | Die maximale Anzahl übereinstimmender Folien, die über alle Dateien hinweg zurückgegeben werden. |

## grep_text_files
Nach einem Regex-Muster in Zeilen mehrerer Textdateien suchen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Ja | - | Eine Liste absoluter Pfade zu den zu durchsuchenden Textdateien. |
| `pattern` | string | Ja | - | Das reguläre Ausdrucksmuster für den Abgleich mit jeder Zeile. |
| `max` | integer | Nein | `1000` | Die maximale Anzahl übereinstimmender Zeilen, die über alle Dateien hinweg zurückgegeben werden. |

## grep_word_files
Nach einem Regex-Muster in mehreren Word-Dokumenten suchen und übereinstimmende Seiten zurückgeben.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Ja | - | Eine Liste absoluter Pfade zu den zu durchsuchenden Word-Dateien. |
| `pattern` | string | Ja | - | Das reguläre Ausdrucksmuster für den Abgleich mit jeder Seite. |
| `max` | integer | Nein | `100` | Die maximale Anzahl übereinstimmender Seiten, die über alle Dateien hinweg zurückgegeben werden. |

## list_allowed_directories
Alle zulässigen Verzeichnisse abrufen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| (keine) | | | | |

## list_allowed_extensions
Alle zulässigen Dateierweiterungen abrufen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| (keine) | | | | |

## list_directory_tree
Die Verzeichnisbaumstruktur bis zu einer angegebenen Tiefe auflisten.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | Ja | - | Das Basisverzeichnis, ab dem die Auflistung beginnt. |
| `maxDepth` | integer | Nein | `5` | Die maximale Tiefe des auszugebenden Verzeichnisbaums. |

## list_files
Dateien in einem Verzeichnis mithilfe von BM25-Suche auf Dateinamen mit Schlüsselwort-Fallback auflisten und ranken.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | Ja | - | Der Verzeichnispfad, aus dem Dateien aufgelistet werden sollen. |
| `keywords` | array / null | Nein | - | Optionales Array von Schlüsselwörtern zum Filtern und Ranken von Dateien nach Datei- und Verzeichnisnamen. Wenn nicht angegeben, werden alle Dateien einbezogen. |
| `extensions` | array / null | Nein | - | Optionales Array einzubeziehender Dateierweiterungen (z. B. 'xlsx', 'txt'). Wenn nicht angegeben, werden alle zulässigen Erweiterungen einbezogen. Sie können `list_allowed_extensions` aufrufen, um alle zulässigen Erweiterungen anzuzeigen. |
| `recurse` | boolean | Nein | `False` | Ob rekursiv in allen Unterverzeichnissen gesucht werden soll. |
| `top` | integer | Nein | `10` | Die maximale Anzahl zurückzugebender Dateien. |

## read_excel
Den Wert einer Zelle oder eines Zellbereichs aus dem angegebenen Arbeitsblatt im YAML-Format lesen.
Wenn eine Zelle leer ist, wird sie nicht in das zurückgegebene Ergebnis aufgenommen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Ja | - | Der absolute Pfad der Excel-Datei. |
| `sheetName` | string | Ja | - | Der Blattname der Excel-Datei. |
| `startColumn` | string | Nein | `A` | Der Buchstabe der Startspalte (z. B. 'A'). |
| `startRow` | integer | Nein | `1` | Die erste Zeilennummer. |
| `endColumn` | string / null | Nein | - | Der Buchstabe der Endspalte (z. B. 'Z'). Wenn leer, wird bis zur letzten verwendeten Spalte in der Zeile gelesen. |
| `endRow` | integer / null | Nein | - | Die letzte zu lesende Zeilennummer. Wenn leer, wird bis zur letzten verwendeten Zeile in der Spalte gelesen. |

## read_excel_used_range
Den Wert des verwendeten Zellbereichs aus dem angegebenen Arbeitsblatt im YAML-Format lesen.
Wenn eine Zelle leer ist, wird sie nicht in das zurückgegebene Ergebnis aufgenommen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Ja | - | Der absolute Pfad der Excel-Datei. |
| `sheetName` | string | Ja | - | Der Blattname der Excel-Datei. |

## read_pdf
Textinhalt aus einer PDF-Datei ab einer bestimmten Seite lesen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Ja | - | Der absolute Pfad der PDF-Datei. |
| `fromPage` | integer | Nein | `1` | Die Startseitennummer (1-basiert) zum Lesen. |
| `count` | integer / null | Nein | `10` | Die Anzahl der zu lesenden Seiten. |

## read_ppt
Textinhalt aus einer PowerPoint-Datei ab einer bestimmten Folie lesen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Ja | - | Der absolute Pfad der PowerPoint-Datei. |
| `fromSlide` | integer | Nein | `1` | Die Startfoliennummer zum Lesen. |
| `count` | integer / null | Nein | `10` | Die Anzahl der zu lesenden Folien. |

## read_text
Inhalt aus einer Textdatei lesen, optional ab einer bestimmten Zeile und für eine bestimmte Zeilenanzahl.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Ja | - | Der absolute Pfad der zu lesenden Textdatei. |
| `startLine` | integer | Nein | `1` | Die Startzeilennummer (1-basiert). |
| `count` | integer | Nein | `1000` | Die Anzahl der zu lesenden Zeilen. |

## read_word
Textinhalt aus einem Word-Dokument ab einer bestimmten Seite lesen.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Ja | - | Der absolute Pfad der Word-Datei. |
| `fromPage` | integer | Nein | `1` | Die Startseitennummer (1-basiert) zum Lesen. |
| `count` | integer / null | Nein | `10` | Die Anzahl der zu lesenden Seiten. |

## search_files
Volltextsuche über Dateien in einem Verzeichnis mithilfe von BM25-Ranking mit Schlüsselwort-Fallback.

### Parameter

| Name | Typ | Erforderlich | Standard | Beschreibung |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | Ja | - | Der Verzeichnispfad, in dem Dateien durchsucht werden sollen. |
| `keywords` | array | Ja | - | Schlüsselwörter für den Abgleich mit dem Dateiinhalt. |
| `extensions` | array / null | Nein | - | Optionales Array einzubeziehender Dateierweiterungen (z. B. 'xlsx', 'txt'). Wenn nicht angegeben, werden alle zulässigen Erweiterungen einbezogen. |
| `recurse` | boolean | Nein | `False` | Ob rekursiv in allen Unterverzeichnissen gesucht werden soll. |
| `top` | integer | Nein | `10` | Die maximale Anzahl zurückzugebender passender Dokumente. |
