[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/cs-office-mcp-server/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/cs-office-mcp-server/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/cs-office-mcp-server)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/cs-office-mcp-server)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/cs-office-mcp-server)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/cs-office-mcp-server) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/cs-office-mcp-server)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/cs-office-mcp-server)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/cs-office-mcp-server)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/cs-office-mcp-server)

# Überblick

Der MCP-Server zur Bearbeitung von Office-Dateien wie Excel, Word, PowerPoint, Outlook und PDF.

Für die Nutzung dieses MCP-Servers muss Office 2016 oder eine neuere Version installiert sein.

# Verwendung

[Lade die neueste Version herunter](https://github.com/ecator/cs-office-mcp-server/releases) und entpacke sie an einem beliebigen Ort.

Füge anschließend die folgende Konfiguration zur MCP-Server-Konfiguration hinzu.

```json
{
  "mcpServers": {
    "office": {
      "command": "DRIVER:\\PATH\\TO\\cs-office-mcp-server.exe",
      "args": [],
      "env": {}
    }
  }
}
```

Wenn du [Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration) verwendest, beachte bitte Folgendes.

> `%USERPROFILE%\.codex\config.toml`

```toml
[mcp_servers.office]
command = 'cmd'
args = [
    "/c",
    'DRIVER:\PATH\TO\cs-office-mcp-server.exe',
]
env = { SystemRoot = 'C:\Windows' }
startup_timeout_sec = 300
tool_timeout_sec = 300
enabled = true
```

Beachte, dass dies nur unter Windows mit installiertem Office 2016 (64-Bit-Version) oder neuer unterstützt wird!

# Werkzeuge
## Excel

### `excel_run_macro`
Führt ein Makro der angegebenen Excel-Datei aus.
#### Parameter
- `fullName*`: Der vollständige Pfad der Excel-Datei.
- `macroName*`: Der Name des Makros.
- `macroParameters`: Die Parameter des Makros. Die maximale Anzahl beträgt 30.
- `save`: Speichert die Datei nach Ausführung des Makros.
- `password`: Das Passwort der Excel-Datei, falls vorhanden.

### `excel_read_used_range`
Liest die Werte des verwendeten Zellbereichs aus dem angegebenen Arbeitsblatt. Leere Zellen werden nicht in die zurückgegebene Ergebnismenge aufgenommen.
#### Parameter
- `fullName*`: Der vollständige Pfad der Excel-Datei.
- `sheetName*`: Der Blattname der Excel-Datei.
- `password`: Das Passwort der Excel-Datei, falls vorhanden.

### `excel_get_sheets`
Ruft alle Blattnamen der angegebenen Excel-Datei ab.
#### Parameter
- `fullName*`: Der vollständige Pfad der Excel-Datei.
- `password`: Das Passwort der Excel-Datei, falls vorhanden.

### `excel_write`
Schreibt Daten in eine Zelle oder einen Zellbereich des angegebenen Arbeitsblatts in einer Excel-Datei.
#### Parameter
- `fullName*`: Der vollständige Pfad der Excel-Datei. Wird erstellt, falls nicht vorhanden.
- `sheetName`: Der Blattname der Excel-Datei. Wird erstellt, falls nicht vorhanden.
- `data`: Die zu schreibenden Daten.
- `startColumn`: Die erste Spalte als Buchstabe, in die geschrieben wird (z. B. A).
- `startRow`: Die erste Zeilennummer, in die geschrieben wird.
- `password`: Das Passwort der Excel-Datei, falls vorhanden.
- `forceOverwriteFile`: Erzwingt das Überschreiben, um eine neue Datei zu erstellen, wenn die Datei bereits existiert.
- `forceOverwriteSheet`: Erzwingt das Überschreiben, um ein neues Blatt zu erstellen, wenn das Blatt bereits existiert.

### `excel_rename_sheet`
Ändert den Namen des Arbeitsblatts der angegebenen Excel-Datei.
#### Parameter
- `fullName*`: Der vollständige Pfad der Excel-Datei.
- `oldSheetName*`: Der alte Blattname der Excel-Datei.
- `newSheetName*`: Der neue Blattname der Excel-Datei.
- `password`: Das Passwort der Excel-Datei, falls vorhanden.

### `excel_copy_sheet`
Kopiert das Arbeitsblatt der angegebenen Excel-Datei.
#### Parameter
- `fullName*`: Der vollständige Pfad der Excel-Datei.
- `sourceSheetName*`: Der Quellblattname der Excel-Datei.
- `targetSheetName*`: Der Zielblattname der Excel-Datei.
- `deleteTargetIfExists`: Wenn das Zielblatt existiert, wird es zuerst gelöscht.
- `beforeSourceSheet`: Verschiebt das Zielblatt nach dem Kopieren links neben das Quellblatt, andernfalls rechts neben das Quellblatt.
- `password`: Das Passwort der Excel-Datei, falls vorhanden.

### `excel_get_tables`
Ruft alle Tabellennamen der angegebenen Excel-Datei ab.
#### Parameter
- `fullName*`: Der vollständige Pfad der Excel-Datei.
- `password`: Das Passwort der Excel-Datei, falls vorhanden.

### `excel_delete_sheet`
Löscht das Arbeitsblatt der angegebenen Excel-Datei.
#### Parameter
- `fullName*`: Der vollständige Pfad der Excel-Datei.
- `sheetName*`: Der Blattname der Excel-Datei.
- `password`: Das Passwort der Excel-Datei, falls vorhanden.

### `excel_get_table_content`
Ruft den Inhalt einer Tabelle der angegebenen Excel-Datei ab.
#### Parameter
- `fullName*`: Der vollständige Pfad der Excel-Datei.
- `tableName*`: Der Tabellenname der Excel-Datei.
- `password`: Das Passwort der Excel-Datei, falls vorhanden.

### `excel_find`
Sucht einen Wert in Excel-Dateien.
#### Parameter
- `fullNameList*`: Liste der vollständigen Pfade der zu durchsuchenden Excel-Dateien.
- `searchValue*`: Der zu suchende Wert; unterstützt Platzhalterzeichen wie `?` (ein beliebiges einzelnes Zeichen), `*` (beliebig viele Zeichen), `~` gefolgt von `?`, `*` oder `~` (Fragezeichen, Sternchen oder Tilde).
- `matchPart`: Bei `true` wird gegen beliebige Teile des Suchtexts abgeglichen. Bei `false` gegen den gesamten Suchtext.
- `ignoreCase`: Bei `true` wird Groß-/Kleinschreibung ignoriert. Bei `false` wird Groß-/Kleinschreibung berücksichtigt.
- `password`: Das Passwort der Excel-Dateien, falls vorhanden und für alle identisch.

### `excel_read`
Liest den Wert einer Zelle oder eines Zellbereichs aus dem angegebenen Arbeitsblatt. Leere Zellen werden nicht in die zurückgegebene Ergebnismenge aufgenommen.
#### Parameter
- `fullName*`: Der vollständige Pfad der Excel-Datei.
- `sheetName*`: Der Blattname der Excel-Datei.
- `startColumn`: Die erste Spalte als Buchstabe (z. B. A).
- `startRow`: Die erste Zeilennummer.
- `endColumn`: Die letzte Spalte als Buchstabe (z. B. Z). Falls leer, wird `xlToRight` relativ zu `startColumn` verwendet.
- `endRow`: Die letzte Zeilennummer. Falls leer, wird `xlDown` relativ zu `startRow` verwendet.
- `password`: Das Passwort der Excel-Datei, falls vorhanden.

### `excel_clear`
Löscht den Wert einer Zelle oder eines Zellbereichs aus dem angegebenen Arbeitsblatt.
Löscht das gesamte Blatt, wenn `startColumn` oder `startRow` `null` ist.
#### Parameter
- `fullName*`: Der vollständige Pfad der Excel-Datei.
- `sheetName*`: Der Blattname der Excel-Datei.
- `startColumn`: Die erste Spalte als Buchstabe (z. B. A).
- `startRow`: Die erste Zeilennummer.
- `endColumn`: Die letzte Spalte als Buchstabe (z. B. Z). Falls leer, wird `xlToRight` relativ zu `startColumn` verwendet.
- `endRow`: Die letzte Zeilennummer. Falls leer, wird `xlDown` relativ zu `startRow` verwendet.
- `password`: Das Passwort der Excel-Datei, falls vorhanden.


## Word

### `word_run_macro`
Führt ein Makro der angegebenen Word-Datei aus.
#### Parameter
- `fullName*`: Der vollständige Pfad der Word-Datei.
- `macroName*`: Der Name des Makros.
- `macroParameters`: Die Parameter des Makros. Die maximale Anzahl beträgt 30.
- `save`: Speichert die Datei nach Ausführung des Makros.
- `password`: Das Passwort der Word-Datei, falls vorhanden.

### `word_clear`
Löscht den gesamten Inhalt der angegebenen Word-Datei.
#### Parameter
- `fullName*`: Der vollständige Pfad der Word-Datei.
- `password`: Das Passwort der Word-Datei, falls vorhanden.

### `word_read`
Ruft den Textinhalt der angegebenen Word-Datei ab.
#### Parameter
- `fullName*`: Der vollständige Pfad der Word-Datei.
- `fromPage`: Die Startseitennummer zum Lesen.
- `toPage`: Die Endseitennummer zum Lesen. Falls leer, wird bis zur letzten Seite gelesen.
- `password`: Das Passwort der Word-Datei, falls vorhanden.

### `word_write`
Schreibt Daten in eine Word-Datei.
#### Parameter
- `fullName*`: Der vollständige Pfad der Word-Datei. Wird erstellt, falls nicht vorhanden.
- `data`: Die zu schreibenden Daten.
- `insertAfter`: Bei `true` wird am Ende des Dokuments angehängt. Bei `false` am Anfang des Dokuments eingefügt.
- `insertNewline`: Fügt beim Schreiben in eine vorhandene Datei einen Zeilenumbruch hinzu, wenn diese Option `true` ist. Beim Anhängen am Ende wird vor den Daten ein Zeilenumbruch eingefügt; beim Voranstellen am Anfang nach den Daten.
- `password`: Das Passwort der Word-Datei, falls vorhanden.
- `forceOverwriteFile`: Erzwingt das Überschreiben, um eine neue Datei zu erstellen, wenn die Datei bereits existiert.

### `word_find`
Sucht einen Wert in Word-Dateien.
#### Parameter
- `fullNameList*`: Liste der vollständigen Pfade der zu durchsuchenden Word-Dateien.
- `searchValue*`: Der zu suchende Wert; unterstützt Platzhalterzeichen wie `?` (ein beliebiges einzelnes Zeichen), `*` (beliebig viele Zeichen), `\` gefolgt von `?`, `*` oder `\` (Fragezeichen, Sternchen oder Backslash).
- `matchPart`: Bei `true` wird gegen beliebige Teile eines größeren Wortes abgeglichen. Bei `false` gegen ganze Wörter des Suchtexts.
- `ignoreCase`: Bei `true` wird Groß-/Kleinschreibung ignoriert. Bei `false` wird Groß-/Kleinschreibung berücksichtigt.
- `password`: Das Passwort der Word-Dateien, falls vorhanden und für alle identisch.

### `word_get_page_count`
Ruft die Gesamtanzahl der Seiten der angegebenen Word-Datei ab.
#### Parameter
- `fullName*`: Der vollständige Pfad der Word-Datei.
- `password`: Das Passwort der Word-Datei, falls vorhanden.

### `word_replace`
Ersetzt einen Wert in Word-Dateien.
#### Parameter
- `fullNameList*`: Liste der vollständigen Pfade der zu durchsuchenden Word-Dateien.
- `oldValue*`: Der zu suchende Wert; unterstützt Platzhalterzeichen wie `?` (ein beliebiges einzelnes Zeichen), `*` (beliebig viele Zeichen), `\` gefolgt von `?`, `*` oder `\` (Fragezeichen, Sternchen oder Backslash).
- `newValue*`: Der neue Ersatzwert.
- `matchPart`: Bei `true` wird gegen beliebige Teile eines größeren Wortes abgeglichen. Bei `false` gegen ganze Wörter des Suchtexts.
- `ignoreCase`: Bei `true` wird Groß-/Kleinschreibung ignoriert. Bei `false` wird Groß-/Kleinschreibung berücksichtigt.
- `replaceAll`: Bei `true` werden alle Treffer ersetzt. Bei `false` nur der erste Treffer.
- `password`: Das Passwort der Word-Dateien, falls vorhanden und für alle identisch.

## PowerPoint

### `powerpoint_run_macro`
Führt ein Makro der angegebenen PowerPoint-Datei aus.
#### Parameter
- `fullName*`: Der vollständige Pfad der PowerPoint-Datei.
- `macroName*`: Der Name des Makros.
- `macroParameters`: Die Parameter des Makros. Die maximale Anzahl beträgt 30.
- `save`: Speichert die Datei nach Ausführung des Makros.
- `password`: Das Passwort der PowerPoint-Datei, falls vorhanden.

### `powerpoint_read`
Ruft den Textinhalt der angegebenen PowerPoint-Datei ab.
#### Parameter
- `fullName*`: Der vollständige Pfad der PowerPoint-Datei.
- `fromSlide`: Die Startfoliennummer zum Lesen.
- `toSlide`: Die Endfoliennummer zum Lesen. Falls leer, wird bis zur letzten Folie gelesen.
- `password`: Das Passwort der PowerPoint-Datei, falls vorhanden.

### `powerpoint_find`
Sucht einen Wert in PowerPoint-Dateien.
#### Parameter
- `fullNameList*`: Liste der vollständigen Pfade der zu durchsuchenden PowerPoint-Dateien.
- `searchValue*`: Der zu suchende Wert.
- `matchPart`: Bei `true` wird gegen beliebige Teile eines größeren Wortes abgeglichen. Bei `false` gegen ganze Wörter des Suchtexts.
- `ignoreCase`: Bei `true` wird Groß-/Kleinschreibung ignoriert. Bei `false` wird Groß-/Kleinschreibung berücksichtigt.
- `password`: Das Passwort der PowerPoint-Dateien, falls vorhanden und für alle identisch.

### `powerpoint_get_slide_count`
Ruft die Gesamtanzahl der Folien der angegebenen PowerPoint-Datei ab.
#### Parameter
- `fullName*`: Der vollständige Pfad der PowerPoint-Datei.
- `password`: Das Passwort der PowerPoint-Datei, falls vorhanden.


## Outlook

### `outlook_read_appointments`
Liest die Inhalte der Termine im Outlook-Kalender.
#### Parameter
- `withinDays`: Der Tagesbereich für Termine. Bei einer negativen Zahl werden vergangene Termine gelesen.

### `outlook_send_appointment`
Sendet einen Termin über Outlook.
#### Parameter
- `subject*`: Der Betreff des Termins.
- `participants*`: Ein Array von E-Mail-Adressen der Besprechungsteilnehmer.
- `startTime*`: Die Startzeit des Termins.
- `duration*`: Die Dauer des Termins in Minuten. Muss größer als 0 sein.
- `location`: Der Ort des Termins.
- `body`: Der Textinhalt des Termins.
- `displayBeforeSend`: Zeigt den Termin vor dem Senden an und sendet ihn nach manueller Bestätigung; andernfalls wird er direkt gesendet.

### `outlook_get_inbox_mail_count`
Ruft die Gesamtanzahl der E-Mail-Elemente im Outlook-Posteingang ab.
#### Parameter
(Keine Parameter)

### `outlook_read_inbox_mails`
Liest die Inhalte der E-Mails im Outlook-Posteingang.
#### Parameter
- `startItem`: Die Startposition des zu lesenden Elements, beginnend bei 1.
- `maxItems`: Maximale Anzahl der zu lesenden E-Mails.
- `newestFirst`: Die Sortierreihenfolge der zurückgegebenen E-Mails, wobei zuletzt eingegangene Elemente bevorzugt werden.

### `outlook_send_mail`
Sendet eine E-Mail über Outlook.
#### Parameter
- `subject*`: Der Betreff der E-Mail.
- `sendTo*`: Die Hauptempfänger der E-Mail.
- `body*`: Der Inhalt des E-Mail-Textes. Kann je nach `useHtml` reiner Text oder HTML sein.
- `useHtml`: Ein boolescher Wert, der angibt, ob der E-Mail-Text als HTML formatiert werden soll.
- `sendCc`: Die CC-Empfänger der E-Mail.
- `sendBcc`: Die BCC-Empfänger der E-Mail.
- `displayBeforeSend`: Zeigt die E-Mail vor dem Senden an und sendet sie nach manueller Bestätigung; andernfalls wird sie direkt gesendet.

### `outlook_find_inbox_mails`
Sucht Inhalte von E-Mails im Outlook-Posteingang.
#### Parameter
- `searchValue`: Der zu suchende Wert wird im Betreff und Text gesucht. Keine Filterung, wenn leer.
- `senders`: E-Mail-Adresse oder Name der Absender muss angegeben werden. Keine Filterung, wenn leer.
- `maxItems`: Maximale Anzahl der zurückzugebenden E-Mails.
- `newestFirst`: Die Sortierreihenfolge der zurückgegebenen E-Mails, wobei zuletzt eingegangene Elemente bevorzugt werden.

## PDF

### `pdf_get_page_count`
Ruft die Gesamtanzahl der Seiten der angegebenen PDF-Datei ab.
#### Parameter
- `fullName*`: Der vollständige Pfad der PDF-Datei.
- `password`: Das Passwort der PDF-Datei, falls vorhanden.

### `pdf_read`
Ruft den Textinhalt der angegebenen PDF-Datei ab.
#### Parameter
- `fullName*`: Der vollständige Pfad der PDF-Datei.
- `fromPage`: Die Startseitennummer zum Lesen.
- `toPage`: Die Endseitennummer zum Lesen. Falls leer, wird bis zur letzten Seite gelesen.
- `password`: Das Passwort der PDF-Datei, falls vorhanden.

### `pdf_find`
Sucht einen Wert in PDF-Dateien.
#### Parameter
- `fullNameList*`: Liste der vollständigen Pfade der zu durchsuchenden PDF-Dateien.
- `searchValue*`: Der zu suchende Wert; unterstützt Platzhalterzeichen wie `?` (ein beliebiges einzelnes Zeichen), `*` (beliebig viele Zeichen), `\` gefolgt von `?`, `*` oder `\` (Fragezeichen, Sternchen oder Backslash).
- `matchPart`: Bei `true` wird gegen beliebige Teile eines größeren Wortes abgeglichen. Bei `false` gegen ganze Wörter des Suchtexts.
- `ignoreCase`: Bei `true` wird Groß-/Kleinschreibung ignoriert. Bei `false` wird Groß-/Kleinschreibung berücksichtigt.
- `password`: Das Passwort der PDF-Dateien, falls vorhanden und für alle identisch.

### `pdf_merge`
Führt mehrere PDF-Dateien zu einer einzigen PDF-Datei zusammen.
#### Parameter
- `fullNameList*`: Liste der vollständigen Pfade der zusammenzuführenden PDF-Dateien.
- `outputFullName*`: Der vollständige Ausgabepfad der zusammengeführten PDF-Datei.

### `pdf_extract`
Extrahiert Seiten aus einer PDF-Datei in eine neue PDF-Datei.
#### Parameter
- `fullName*`: Der vollständige Pfad der PDF-Datei, aus der extrahiert wird.
- `outputFullName*`: Der vollständige Ausgabepfad der extrahierten PDF-Datei.
- `fromPage*`: Die Startseitennummer zum Extrahieren (1-basiert).
- `toPage*`: Die Endseitennummer zum Extrahieren (1-basiert).
- `password`: Das Passwort der PDF-Datei, falls vorhanden.
