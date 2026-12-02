<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/rootsli/claude-quickstart-cn) | 
[English](https://zdoc.app/en/rootsli/claude-quickstart-cn) | 
[Deutsch](https://zdoc.app/de/rootsli/claude-quickstart-cn) | 
[Español](https://zdoc.app/es/rootsli/claude-quickstart-cn) | 
[français](https://zdoc.app/fr/rootsli/claude-quickstart-cn) | 
[日本語](https://zdoc.app/ja/rootsli/claude-quickstart-cn) | 
[한국어](https://zdoc.app/ko/rootsli/claude-quickstart-cn) | 
[Português](https://zdoc.app/pt/rootsli/claude-quickstart-cn) | 
[Русский](https://zdoc.app/ru/rootsli/claude-quickstart-cn)

# Claude Schnellstart-Kit (Chinesische Edition)

Ein chinesisches Einsteiger-Konfigurationskit für Claude mit globalen Claude-Konfigurationsvorlagen, projektbezogenen Konfigurationsvorlagen sowie `.claude`-Konfigurationsvorlagen (Hooks, Rules, Skills usw.), mit dem du Claude-Regeln für dein Projekt schnell von Grund auf einrichten kannst.

## Installationsanleitung

1. **Globale Regeln**: Kopiere den Inhalt von `global-CLAUDE.md` in das globale Konfigurationsverzeichnis und benenne die Datei in `~/.claude/CLAUDE.md` um [Optional]
2. **Projektregeln**: Kopiere den gesamten Ordner `.claude/` vollständig in das Stammverzeichnis des Projekts
3. **Projektregeln**: Kopiere `CLAUDE.md` in das Stammverzeichnis des Projekts
4. [**Superpowers installieren**](https://github.com/obra/superpowers): Superpowers enthält eine Sammlung von Skills und Anweisungen (z. B. Brainstorming, Code-Review, TDD, Debugging usw.), die die Fähigkeiten und Effizienz von Claude Code erheblich steigern [Empfohlen]
5. [**planning-with-files installieren**](https://github.com/OthmanAdi/planning-with-files): planning-with-files ist ein dateibasiertes Projektplanungswerkzeug, mit dem du Projektpläne bequemer verwalten kannst [Empfohlen]
> Dieses Tool basiert auf den Kerntechnologien von Manus und ist einen Versuch wert
6. Installation abgeschlossen

```
项目根目录/
├── global-CLAUDE.md                   <- 全局配置
├── CLAUDE.md                          <- 项目级配置
├── .claude/                           <- 完整复制此文件夹
│   ├── settings.json                  <- 钩子配置（自动PRD检测）
│   ├── hooks/
│   │   └── prd-detector.py            <- PRD关键字检测钩子
│   ├── skills/
│   │   └── debug-helper/
│   │   │   └── SKILL.md               <- /debug-helper 技能
│   │   └── git-commit/
│   │   │   └── SKILL.md               <- /git-commit 技能
│   │   └── prd-create/
│   │       └── SKILL.md               <- /prd-create 技能
│   └── rules/
│       ├── coding-style.md            <- 编码风格规范
│       ├── date-rules.md              <- 日期计算规则
│       ├── execution-rules.md         <- 执行完整性规则
│       ├── prd-guide.md               <- PRD编写参考指南
│       ├── project-rules.md           <- 开发流程规范
│       └── security-rules.md          <- 安全规则
├── src/
└── ...
```

6. Passe die einzelnen Konfigurationsdateien an dein Projekt an, insbesondere den Abschnitt „Tech-Stack“ in `CLAUDE.md`
7. Nach dem Start von Claude Code werden die Regeln automatisch angewendet

## Erläuterung der einzelnen Dateien

| Datei | Zweck | Beschreibung |
|------|------|------|
| `global-CLAUDE.md` | Globale Konfiguration | Enthält globale Regeln wie Projektname, Projektbeschreibung, Tech-Stack usw. |
| `CLAUDE.md` | Projektkonfiguration | Enthält Regeln aus 8 Hauptbereichen: Projektsprache, Tech-Stack, Qualität, Sicherheit, Architektur usw. |
| `settings.json` | Hook-Konfiguration | Konfiguriert die automatische Erkennung von PRD-Schlüsselwörtern |
| `prd-detector.py` | PRD-Erkennungs-Hook | Erkennt PRD-bezogene Schlüsselwörter in Benutzereingaben und gibt Nutzungshinweise aus |
| `SKILL.md` | PRD-Generierungs-Skill | Mit `/prd-create` wird der fünfstufige PRD-Erstellungsworkflow ausgelöst |
| `coding-style.md` | Code-Stilrichtlinien | 8 Richtlinien zu Namenskonventionen, Konstantendefinitionen, Typeinschränkungen, Fehlerbehandlung usw. |
| `project-rules.md` | Entwicklungsprozess-Regeln | 10 Regeln zu TDD, vorheriger Risikoprüfung, Commit-Konventionen, Fehlerbehandlung usw. |
| `date-rules.md` | Datumsberechnungsregeln | Datumsberechnungen müssen per Code erfolgen; Raten durch das LLM ist verboten — insgesamt 4 Regeln |
| `execution-rules.md` | Ausführungsintegritätsregeln | 4 Ausführungsrichtlinien: Prüfung nach Änderungen, globale Suche, Variantensuche usw. |
| `security-rules.md` | Sicherheitsregeln | 6 Hauptbereiche: Authentifizierung & Autorisierung, OWASP Top 10, Schlüsselverwaltung usw. |
| `prd-guide.md` | PRD-Schreibreferenz | Fünfstufiger Leitfaden zur Umsetzung von Produktideen in ein standardisiertes PRD-Dokument |

## Nutzung der PRD-Produkt-Anforderungsdokument-Funktion

Gib direkt Formulierungen wie „Ich möchte eine solche App bauen“ ein, und das System führt dich automatisch in den PRD-Erstellungsworkflow.

### Methode 1: Automatische Erkennung (Hook-gesteuert)

Gib einfach wie in einem normalen Gespräch ein:
- „Hilf mir, eine Sport-Empfehlungs-App zu entwickeln“
- „Hilf mir, ein Anforderungsdokument zu schreiben“
- „Erstelle mir ein Service-Konzept“

Sobald PRD-bezogene Schlüsselwörter erkannt werden, empfiehlt das System automatisch den Befehl `/prd-create`.

### Methode 2: Manueller Aufruf (Skill-Befehl)

Gib in Claude Code direkt `/prd-create` ein, um sofort den fünfstufigen Standard-PRD-Erstellungsworkflow zu starten.

### Fünf-Phasen-Workflow

| Phase | Thema | Konkrete Funktion |
|------|------|--------|
| Phase 1 | Konkretisierung der Idee | Wandelt vage Ideen anhand von 4 Kernfragen in klare Anforderungen um |
| Phase 2 | Bewertung der geschäftlichen Machbarkeit | Projektbewertung anhand von 5 Kriterien + Analyse von 3 Wettbewerbern |
| Phase 3 | Technische Recherche | Tech-Stack festlegen + Referenzmaterialien und Umsetzungsansätze sammeln |
| Phase 4 | PRD-Dokument generieren | Automatische Erstellung eines vollständigen PRD-Dokuments in 10 Standardabschnitten |
| Phase 5 | Nachgelagerte Aktionen | Wahlweise Speichern unter `docs/PRD.md`, Überarbeiten des Dokuments oder direkter Entwicklungsstart |

## Erläuterung des Hook-Systems

### Was ist ein Hook?
Ein Hook ist ein Skript, das in Claude Code automatisch ausgeführt wird, wenn ein bestimmtes Ereignis eintritt.
Dieses Projekt enthält einen Hook, der **beim Senden einer Benutzernachricht** automatisch nach PRD-bezogenen Schlüsselwörtern sucht.

### Funktionsweise
1. Du sendest eine Nachricht an Claude Code
2. `prd-detector.py` sucht in der Nachricht nach PRD-Schlüsselwörtern
3. Bei einem Treffer erscheint automatisch der Hinweis: Empfehlung, `/prd-create` zu verwenden
4. Ohne Treffer läuft der Hook still im Hintergrund, ohne die normale Unterhaltung zu stören

### Schlüsselwörter anpassen
Öffne die Datei `.claude/hooks/prd-detector.py` und passe die Listen `POSITIVE_KEYWORDS` und `NEGATIVE_KEYWORDS` nach Bedarf an.

## 5 große Entwicklungsschmerzpunkte, die dieses Kit löst

| Schmerzpunkt | Ursache | Lösung durch Konfiguration | Weiterführende Optimierungsrichtung |
|------|------|----------------|---------------|
| Eine Änderung legt vieles lahm | Gleiche Konfiguration an mehreren Stellen verstreut | Befolgt das SSOT-Prinzip (Single Source of Truth), nur an einer Stelle definiert | Automatische Validierung, um vergessene Änderungen auszuschließen |
| KI-Codestil ändert sich jedes Mal | Keine einheitlichen Regeln, KI entscheidet zufällig | `CLAUDE.md` liefert einheitliche, verbindliche Richtlinien | Feinjustierbare Regeln pro Projekt anpassbar |
| Gleiche Fehler treten wiederholt auf | KI merkt sich frühere Fehler nicht | Vorab durch Fehlerbehandlungs- und Sicherheitsregeln vermieden | Automatischer Aufbau einer Fehler-Wissensbasis |
| Code wird immer aufgeblähter und unübersichtlicher | Zu große Dateien, vermischte Zuständigkeiten | Befolgt SRP (Single Responsibility Principle) + Zeilenbegrenzung pro Datei | Unterstützung automatischer Refactoring- und Code-Splitting-Tools |
| Unklar, wo bei Änderungen angesetzt werden soll | Gesamtstruktur des Projekts unübersichtlich | Erzwingt Vorab-Prüfungen und TDD-Workflow-Standards | KI-gestützte Projektstrukturanalyse + erweiterte Workflows |

## Überprüfung der Konfigurationswirksamkeit
1. Gib in Claude Code ein: `告诉我这个项目的所有规则` (Zeige mir alle Regeln dieses Projekts)
2. Überprüfe, ob die Antwort auf vereinfachtem Chinesisch erfolgt
3. Prüfe, ob der Tech-Stack des Projekts (Next.js, TypeScript usw.) korrekt erkannt wird
4. Gib ein: `写代码需要遵守哪些规范？` (Welche Richtlinien müssen beim Schreiben von Code beachtet werden?); werden Prinzipien wie SSOT und SRP genannt, greift die Konfiguration ordnungsgemäß

## Häufig gestellte Fragen (FAQ)

**F: Wie muss ich den Tech-Stack anpassen?**
A: Ändere den Abschnitt „技术栈“ (Tech-Stack) in `CLAUDE.md` entsprechend deinem eigenen Projekt. Du kannst React, Vue, Python oder jede andere Technologie verwenden.

**F: Funktioniert das auch im Cursor-Editor?**
A: Cursor verwendet die Datei `.cursorrules`. Wenn du den Inhalt von `CLAUDE.md` in `.cursorrules` kopierst, erzielst du einen ähnlichen Effekt.

**F: Nach der Konfiguration scheint sich nichts geändert zu haben?**
A: Starte Claude Code neu und gib erneut „告诉我项目规则“ ein. Falls es weiterhin nicht erkannt wird, prüfe, ob die Ordnerpfade korrekt platziert sind.

**F: Der Befehl `/prd-create` reagiert nicht?**
A: Prüfe, ob die Datei `.claude/skills/prd-create/SKILL.md` existiert. Nach einem Neustart von Claude Code wird der Skill erkannt. Skills funktionieren nur in Claude Code (nicht in anderen Editoren wie Cursor).

**F: Was tun, wenn der Hook nicht greift?**
A: Prüfe in dieser Reihenfolge:
1. Prüfe, ob die Datei `.claude/settings.json` existiert
2. Prüfe, ob Python 3 installiert ist (`python3 --version`)
3. Führe den Testbefehl aus: `echo '{"prompt":"想做应用"}' | python3 .claude/hooks/prd-detector.py`
4. Bei Ausgabe funktioniert es; ohne Ausgabe stimmt kein Schlüsselwort überein

**F: Wie schalte ich den Hook aus?**
A: Entferne einfach den Abschnitt `"hooks"` aus `.claude/settings.json`. Die Regeldateien (`rules/`) und der Skill (`/prd-create`) funktionieren auch ohne Hook eigenständig.

**F: Tests bestanden, aber es treten trotzdem Bugs auf?**
A: Tests decken nur die von dir geschriebenen Szenarien ab; ergänze Grenzfälle wie Nullwerte, Netzwerkunterbrechungen und große Datenmengen. Die Vorab-Risikoprüfungsregeln in `project-rules.md` dienen genau dazu, solche Lücken zu vermeiden.

## Grenzen dieses Kits

Dieses Kit ist eine **statische Basiskonfiguration für Regeln** und enthält keine der folgenden fortgeschrittenen Fähigkeiten:

- **Keine Pop-up-Warnung bei Regelverstößen** — Wenn die KI Regeln ignoriert und Code schreibt, erfolgt keine automatische Erkennung oder Rückgängigmachung
- **Gefährliche KI-Aktionen (Dateien löschen, Force-Push usw.) werden nicht automatisch blockiert oder zurückgerollt** — Es gibt keinen Mechanismus, der gefährliche Befehle vor der Ausführung automatisch verhindert
- **Keine Ein-Befehl-Automatisierung komplexer, wiederkehrender Aufgaben** — Es gibt keine Workflows zur Automatisierung wiederkehrender Aufgaben wie Komponentenerstellung oder Seitenkonfiguration
- **Keine Multi-KI-Arbeitsteilung** — Es lässt sich kein KI-Team mit getrennten Rollen für Design, Entwicklung und Verifizierung bilden
