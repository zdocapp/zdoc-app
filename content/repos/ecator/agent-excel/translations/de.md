[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/agent-excel/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/agent-excel/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/agent-excel)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/agent-excel)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/agent-excel)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/agent-excel) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/agent-excel)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/agent-excel)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/agent-excel)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/agent-excel)


# AgentExcel

Ein lokaler HTTP-API-Dienst mit einem leichtgewichtigen CLI-Client zur Steuerung von Microsoft Excel über RESTful-APIs, speziell zugeschnitten auf KI-Agenten.

Die Architektur ist nachfolgend dargestellt:

```mermaid
graph LR
    A[Agent]
    
    subgraph Daemon ["AgentExcel Daemon Process"]
        B[Daemon HTTP Service]
        C[Excel COM Interop Layer]
        B --> C
    end

    subgraph Excel ["Excel Process (excel.exe)"]
        D[Excel COM Server]
    end

    A -->|HTTP Request| B
    B -->|HTTP Response| A

    C -->|COM / RPC| D
```

## Designphilosophie: What You See Is What AI Sees

AgentExcel basiert auf dem Prinzip einer nahtlosen Echtzeit-Zusammenarbeit zwischen Mensch und KI an aktiven Tabellenkalkulationen:

- **Gemeinsame Excel-Instanz**: Die KI arbeitet direkt in genau demselben Excel-Prozess und denselben aktiven Arbeitsmappen, an denen Sie arbeiten – ohne getrennte Hintergrundkopien oder Dateisynchronisierungsprobleme.
- **Visuelle Transparenz (`Visible = true`)**: Durch den bewussten Betrieb mit `Visible = true` können Sie jede Aktion, die die KI in Excel ausführt, visuell in Echtzeit verfolgen. Dies bietet vollständige Transparenz, sofortiges Feedback und ermöglicht es Ihnen, jederzeit nahtlos einzugreifen oder zu übernehmen.

## Installation

Bitte laden Sie [use-agent-excel.zip](https://github.com/ecator/agent-excel/releases/latest) herunter und entpacken Sie es in den Skills-Ordner Ihres Agenten (z. B. `.agents/skills`).
Nach der Installation können Sie Ihrem Agenten Fragen stellen wie:
```
What workbooks are currently open?
```

## Kernfunktionen

- **Hochfrequenz-Steuerung**: Ermöglicht es KI-Agenten, aktuell geöffnete und vom Benutzer bediente Excel-Tabellen mit extremer Geschwindigkeit zu lesen und zu beschreiben.
- **Client-Daemon-Architektur**:
  - **Daemon**: Ein dauerhafter Hintergrunddienst, der die Excel-COM-Objekt-Handles langfristig hält und lokale HTTP-Endpunkte bereitstellt.
  - **Client**: Ein leichtgewichtiger CLI-Trigger zum Starten, Stoppen oder Prüfen des Daemon-Status.
- **COM-Sicherheit**: Konzentriert sich auf das Anhängen an bestehende Excel-Instanzen und das Verhindern von Speicherlecks oder Zombie-Prozessen.
- **Freigabe bei Inaktivität**: Gibt die Excel-COM-Instanz nach 5 Minuten Inaktivität (keine Excel-Anfragen) automatisch frei. Wenn keine Arbeitsmappen geöffnet sind, wird vor der Freigabe auch der Excel-Prozess beendet. Dies verhindert, dass Zombie-Excel-Prozesse im Hintergrund endlos weiterlaufen und das Herunterfahren des Systems blockieren.

## Tech-Stack

- **Sprache/Framework**: C# 13 / .NET 10 (nur Windows-Plattform)
- **Framework**: ASP.NET Core Minimal APIs
- **Abhängigkeit**: Microsoft Office Excel COM Interop

## Schnellstart

### CLI-Lebenszyklusverwaltung

**Dienst starten** (führt den Daemon still im Hintergrund aus):
```powershell
AgentExcel.exe start
```

**Status prüfen**:
```powershell
AgentExcel.exe status
```

**Dienst stoppen**:
```powershell
AgentExcel.exe stop
```

**API-Dokumentation anzeigen**:
```powershell
AgentExcel.exe api
```
> Einzelheiten zur API-Nutzung finden Sie in [SKILL.md](skills/use-agent-excel/SKILL.md).

## Entwicklerhandbuch

Ausführliche Richtlinien, Code-Style-Standards und Regeln zur COM-Speicherverwaltung finden Sie in [AGENTS.md](AGENTS.md).

### Entwicklungsskripte

Das Projekt enthält PowerShell-Skripte im Verzeichnis `scripts/`, um gängige Entwicklungsaufgaben zu automatisieren:

*   **`build.ps1`**: Stoppt laufende Hintergrund-Daemons, um Dateisperren zu vermeiden, und baut dann die Solution.
*   **`cli.ps1`**: Ein Wrapper zum Ausführen von `AgentExcel.exe`-CLI-Befehlen. Er baut das Projekt automatisch neu, wenn Quelldateien aktualisiert wurden.
*   **`format.ps1`**: Formatiert die C#-Quelldateien mit `dotnet format`.
*   **`publish.ps1`**: Veröffentlicht das Projekt als eigenständige Einzeldatei-Anwendung unter `skills/use-agent-excel/bin/`.
*   **`start.ps1`**: Startet den Daemon-Server auf Port `4869` über den CLI-Wrapper.
*   **`stop.ps1`**: Stoppt den laufenden Daemon-Server sauber.
*   **`test.ps1`**: Stellt sicher, dass Microsoft Excel läuft (startet es bei Bedarf), und führt die Unit-/Integrationstests mit `dotnet test` aus. Sie können zusätzliche Argumente übergeben (z. B. `--filter`).
*   **`version.ps1 <version>`**: Aktualisiert die Versionsnummer in `AgentExcel.csproj` und im Skill-Manifest `SKILL.md`.

### Neue Version veröffentlichen

Befolgen Sie diese Schritte, um eine neue Version von AgentExcel zu veröffentlichen:

1.  Aktualisieren Sie die Versionsnummer im gesamten Repository mit dem Versionierungsskript:
```powershell
.\scripts\version.ps1 x.y.z
```
2.  In den Skills-Ordner veröffentlichen:
```powershell
.\scripts\publish.ps1
```
3.  Änderungen stagen:
```powershell
git add .
```
4.  Änderungen committen (z. B. mit einer Conventional-Commit-Nachricht):
```powershell
git commit -m "chore: bump version to x.y.z"
```
5.  Einen Git-Tag für die neue Version erstellen:
```powershell
git tag vx.y.z
```
6.  Commit und Tag in das Remote-Repository pushen:
```powershell
git push
git push --tags
```
