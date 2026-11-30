<div align="center">

<h1>Dish AI Commit Gen</h1>

Eine leistungsstarke VSCode-Erweiterung, die KI-Technologie nutzt, um standardisierte Git/SVN-Commit-Nachrichten zu generieren. Unterstützt mehrere KI-Anbieter mit intelligenter Codeanalyse und semantischer Indexierung.

[Fehler melden][github-issues-link] · [Funktion anfragen][github-issues-link]

<!-- SHIELD GROUP -->

[![][github-contributors-shield]][github-contributors-link]
[![][github-forks-shield]][github-forks-link]
[![][github-stars-shield]][github-stars-link]
[![][github-issues-shield]][github-issues-link]
[![][vscode-marketplace-shield]][vscode-marketplace-link]
[![][total-installs-shield]][total-installs-link]
[![][avarage-rating-shield]][avarage-rating-link]
[![][github-license-shield]][github-license-link]

![Demo](images/demo.gif)

</div>

[English](README.md) | [简体中文](README.zh-CN.md)

<!-- Keep these links. Translations will automatically update with the README. -->

[Deutsch](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=de) |
[Español](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=es) |
[français](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=fr) |
[日本語](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ja) |
[한국어](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ko) |
[Português](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=pt) |
[Русский](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ru) |
[中文](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=zh)



> 💡 **Warum wir?** Im Vergleich zu anderen KI-Commit-Tools bieten wir die umfassendste Unterstützung für KI-Anbieter, bahnbrechende semantische Codeanalyse und mehrdimensionale intelligente Generierungsfunktionen – und sind damit die beste Wahl für Entwickler.

## 🚀 Überblick über die Kernfunktionen

- **KI-gestützte Commit-Generierung**: Intelligente Erstellung von Commit-Nachrichten aus Codeänderungen mit kontextbewusster Analyse
- **Multi-VCS-Unterstützung**: Funktioniert sowohl mit Git- als auch mit SVN-Versionskontrollsystemen
- **20+ KI-Anbieter**: OpenAI, Ollama, GitHub Copilot, Zhipu AI, DashScope, Gemini, Anthropic Claude, Mistral AI und mehr (einschließlich kostenloser Optionen, lokaler Bereitstellung mit Ollama und Enterprise-Lösungen wie Azure OpenAI, Vertex AI, Cloudflare Workers AI)
- **Semantische Codeanalyse**: Tree-sitter + Qdrant-Vektordatenbank für präzisen Kontext bei der Generierung von Commit-Nachrichten
- **Mehrsprachige Unterstützung**: 19 Sprachen einschließlich Englisch und Chinesisch
- **Standardisiertes Commit-Format**: Folgt der Conventional-Commits-Spezifikation mit intelligentem Emoji-Abgleich
- **PR-Zusammenfassungsgenerierung**: Automatische Erstellung von PR-Titeln und -Beschreibungen aus der Commit-Historie
- **Branch-Namensgenerierung**: Intelligente Branch-Benennung basierend auf Anforderungen oder Codeänderungen
- **Wochenberichtsgenerierung**: KI-gestützte Arbeitszusammenfassungen und Fortschrittsverfolgung
- **Code Review**: KI-unterstütztes Code Review mit detailliertem Feedback
- **Interaktive Chat-Oberfläche**: Echtzeit-Commit-Generierung über natürliche Sprache
- **Dynamische Einstellungs-UI**: Automatisch generierte Konfigurationsoberfläche auf Schema-Basis
- **Repository-übergreifende Unterstützung**: Mehrere Repositories in einem einzigen Workspace verwalten

## 🎯 Einzigartige Vorteile gegenüber Mitbewerbern

### 1. **Umfassendste Unterstützung für KI-Anbieter**
- Unterstützung für 10+ gängige KI-Dienste, einschließlich kostenloser Optionen
- Ein-Klick-Wechsel zwischen verschiedenen KI-Modellen für unterschiedliche Szenarien

### 2. **Intelligente semantische Analyse**
- Bahnbrechende semantische Code-Indexierung auf Basis von tree-sitter
- Bietet ein genaueres Verständnis von Codeänderungen und kontextuelle Analyse

### 3. **Mehrdimensionale intelligente Generierung**
- Generiert nicht nur Commit-Nachrichten, sondern unterstützt auch PR-Zusammenfassungen, Branch-Namen und Wochenberichte
- Alles-aus-einer-Hand-Lösung für die Dokumentationsanforderungen von Entwicklern

### 4. **Enterprise-taugliche Funktionen**
- Unterstützung für sowohl SVN- als auch Git-Versionskontrollsysteme
- Dynamische Konfigurationsoberfläche, geeignet für Teamzusammenarbeit
- Umfassende Fehlerbehandlung und Benutzer-Feedback-Mechanismen

## ✨ Neuigkeiten

- **PR-Zusammenfassungsgenerierung**: Automatische Generierung von PR-Titeln und -Beschreibungen basierend auf der Git-Commit-Historie.
- **Semantische Code-Indexierung und -Suche**: Nutzt `tree-sitter` und eine Vektordatenbank (Qdrant) zur semantischen Indexierung der Codebasis und liefert reichhaltigeren Kontext für Commit-Nachrichten und Code Reviews.
- **Function-Calling-Modus**: Eine experimentelle Funktion, die strukturierte Commit-Nachrichten über die Function-Calling-Fähigkeiten der KI erzeugt.
- **Dynamische Einstellungs-UI**: Die Einstellungsoberfläche des Plugins wird jetzt dynamisch aus Konfigurationsdefinitionen generiert und bietet flexiblere und detailliertere Optionen.

## Funktionen

### 🤖 Umfassende Unterstützung für KI-Anbieter

Unsere Erweiterung unterstützt 20+ KI-Anbieter und ist damit der umfassendste KI-gestützte Commit-Nachrichten-Generator:

| Kategorie | Anbieter | Hauptmerkmale | Am besten geeignet für |
|----------|-----------|--------------|----------|
| **Premium-KI** | OpenAI (GPT-3.5, GPT-4, GPT-4o, o1-preview, o1-mini) | Höchste Qualität, neueste Modelle | Produktiveinsatz, hohe Qualitätsanforderungen |
| **Lokale Bereitstellung** | Ollama, LM Studio | 100+ Open-Source-Modelle, vollständige Privatsphäre | Datensensible Umgebungen, Offline-Nutzung |
| **VSCode-Integration** | GitHub Copilot | Integrierter VSCode-KI-Dienst | Copilot-Abonnenten |
| **Chinesische KI-Dienste** | Zhipu AI (GLM-4), DashScope (Alibaba), Doubao (ByteDance), Deepseek, Baidu Qianfan | Hervorragende Chinesisch-Verarbeitung, Enterprise-Support | Chinesische Nutzer, Unternehmensanwendungen |
| **Internationale Dienste** | Gemini AI, Anthropic Claude, Mistral AI, SiliconFlow, OpenRouter | Globale Reichweite, vielfältige Modelloptionen | Internationale Teams, Modellflexibilität |
| **Enterprise-Lösungen** | Azure OpenAI, Vertex AI, Cloudflare Workers AI | Enterprise-Sicherheit und Compliance | Große Organisationen, Compliance-Anforderungen |
| **Open Source** | Together AI, X.AI (Grok), Groq, Prem AI | Kosteneffizient, Community-getrieben | Preisbewusste Nutzer, Open-Source-Projekte |

#### 🆓 Kostenlose KI-Modelle

- **Zhipu AI (GLM-4-Flash)**: Festes monatliches Gratiskontingent ([API-Schlüssel abrufen](https://open.bigmodel.cn/usercenter/apikeys))
- **Gemini AI**: 1.500 kostenlose Anfragen pro Tag ([API-Schlüssel abrufen](https://makersuite.google.com/app/apikey))
- **Ollama**: Vollständig kostenlose lokale Bereitstellung mit 100+ Modellen
- **LM Studio**: Kostenloses lokales Modell-Hosting und -Management

### 📝 Unterstützung von Versionskontrollsystemen

- **Git**: Vollständige Unterstützung für Git-Repositories mit erweiterten Funktionen
- **SVN**: Vollständige SVN-Integration mit Commit-Nachrichten-Generierung
- **Repository-übergreifend**: Mehrere Repositories in einem einzelnen Workspace verwalten
- **Gemischte Umgebungen**: Nahtloses Arbeiten mit sowohl Git- als auch SVN-Projekten

### 📊 Wochenberichtsgenerierung

- **KI-gestützte Zusammenfassungen**: Automatische Erstellung umfassender wöchentlicher Arbeitsberichte
- **Fortschrittsverfolgung**: Analyse der Commit-Historie und Codeänderungen zur Zusammenfassung des Fortschritts
- **Anpassbare Vorlagen**: Erstellung personalisierter Berichtsformate und -strukturen
- **Multi-Anbieter-Unterstützung**: Verwendung jedes unterstützten KI-Anbieters für die Berichtsgenerierung
- **Exportoptionen**: Generierung von Berichten in verschiedenen Formaten zum Teilen

### 🌿 Branch-Namensgenerierung

- **Intelligente Branch-Benennung**: Automatische Generierung standardisierter Branch-Namen basierend auf Anforderungen
- **Mehrere Eingabemodi**: Generierung aus Funktionsbeschreibungen oder Codeänderungen
- **Namenskonventionen**: Unterstützung verschiedener Branch-Namensmuster und -Formate
- **KI-Integration**: Nahtlose Integration mit allen unterstützten KI-Anbietern
- **Team-Konsistenz**: Sicherstellung einheitlicher Branch-Benennung in Entwicklungsteams

### 🧠 Erweiterte Codeanalyse & semantische Indexierung

- **Tree-sitter-Integration**: Tiefgehendes Code-Parsing und Analyse für 30+ Programmiersprachen
- **Vektordatenbank**: Qdrant-gestützte semantische Code-Indexierung für intelligentes Kontextverständnis
- **Semantische Blockextraktion**: Erkennung und Extraktion von Funktionen, Klassen, Interfaces und Methoden
- **Intelligente Kontexterfassung**: Automatische Analyse von Codeänderungen und Kontextaufbau
- **Multi-Embedding-Unterstützung**: OpenAI, Ollama und OpenAI-kompatible Embedding-Dienste
- **Inkrementelle Indexierung**: Intelligente Aktualisierungen nur für geänderte Dateien zur Leistungssteigerung

### 🎨 Moderne WebView-Oberfläche

- **Interaktive Chat-Oberfläche**: Echtzeit-Generierung von Commit-Nachrichten im Gespräch in natürlicher Sprache
- **Dynamische Einstellungs-UI**: Automatisch generierte Konfigurationsoberfläche basierend auf Schema-Definitionen
- **Theme-Unterstützung**: Hell/Dunkel-Theme-Wechsel mit VS-Code-Integration
- **Responsives Design**: Moderne React-basierte UI mit Tailwind-CSS-Styling
- **Echtzeit-Vorschau**: Live-Vorschau und Bearbeitungsmöglichkeiten für Commit-Nachrichten
- **Befehlspaletten-Integration**: Schneller Zugriff auf alle Funktionen über die VSCode-Befehlspalette

### ⚙️ Enterprise-Konfiguration

- **Dynamische Konfiguration**: Schema-gesteuerte Einstellungen mit automatischer Validierung
- **Modellauswahl**: Schneller Wechsel von KI-Anbietern und -Modellen mit Echtzeit-Updates
- **Token-Statistiken**: Umfassende Nutzungsverfolgung und Kostenüberwachung
- **Benutzerdefinierte Prompts**: Personalisierte System-Prompts für verschiedene Szenarien und Anwendungsfälle
- **Workspace-Integration**: Projektspezifische Konfigurationsverwaltung und Vererbung
- **Konfigurationsvalidierung**: Automatische Validierung von Einstellungen und API-Schlüsseln

### 🌍 Mehrsprachige Generierung von Commit-Nachrichten

Unterstützt folgende 19 Sprachen:

- Vereinfachtes Chinesisch (简体中文)
- Traditionelles Chinesisch (繁體中文)
- Japanisch (日本語)
- Koreanisch (한국어)
- Tschechisch (Čeština)
- Deutsch (Deutsch)
- Französisch (Français)
- Italienisch (Italiano)
- Niederländisch (Nederlands)
- Portugiesisch (Português)
- Vietnamesisch (Tiếng Việt)
- Englisch
- Spanisch (Español)
- Schwedisch (Svenska)
- Russisch (Русский)
- Indonesisch (Bahasa Indonesia)
- Polnisch (Polski)
- Türkisch (Türkçe)
- Thailändisch (ไทย)

### 🎨 Konform mit Conventional Commits

Generiert Commit-Nachrichten gemäß der [Conventional Commits](https://www.conventionalcommits.org/)-Spezifikation:

- Format der Commit-Nachricht:

  ```
  <type>[optional scope]: <description>

  [optional body]

  [optional footer(s)]
  ```

- Unterstützte Commit-Typen:

  - `feat`: Neue Funktion
  - `fix`: Fehlerbehebung
  - `docs`: Dokumentationsänderungen
  - `style`: Code-Stil-Anpassungen
  - `refactor`: Code-Refactoring
  - `perf`: Leistungsverbesserungen
  - `test`: Testbezogene Änderungen
  - `build`: Build-bezogene Änderungen
  - `ci`: CI/CD-bezogene Änderungen
  - `chore`: Sonstige Änderungen
  - `revert`: Commits rückgängig machen

- Automatische Scope-Erkennung:

  - Automatisch aus geänderten Dateipfaden abgeleitet
  - Intelligente Kategorisierung bei Änderungen an mehreren Dateien
  - Anpassbare Scope-Regeln über die Konfiguration

- Unterstützung für Breaking Changes:

  - Kennzeichnung von Breaking Changes mit `!`
  - Detaillierte Auswirkungsbeschreibung im Body
  - Beispiel: `feat!: Restructure authentication system`

- Intelligente Beschreibungsgenerierung:
  - Automatische Analyse von Codeänderungen
  - Extraktion der wichtigsten Änderungspunkte
  - Erstellung klarer und prägnanter Beschreibungen

### 😄 Automatisches Hinzufügen von Emojis

- Fügt Commit-Nachrichten automatisch Emojis hinzu
- Kann über die Konfiguration aktiviert/deaktiviert werden:

```json
{
  "dish-ai-commit.features.commitFormat.enableEmoji": true // Enable emoji
}
```

- Emojis passen automatisch zu den Commit-Typen:
  - ✨ feat: Neue Funktionen
  - 🐛 fix: Fehlerbehebungen
  - 📝 docs: Dokumentation
  - 💄 style: Styling
  - ♻️ refactor: Refactoring
  - ⚡️ perf: Leistung
  - ✅ test: Tests
  - 🔧 chore: Sonstige Änderungen

### 📊 Funktionen zur Codeanalyse

- Intelligente Code-Differenzanalyse
- Automatische Vereinfachung komplexer Codeänderungen
- Beibehaltung wichtiger Kontextinformationen

### 🔄 Merge-Commit-Unterstützung

Durch Aktivieren der Option enableMergeCommit können Sie:

- Änderungen aus mehreren zusammengehörigen Dateien in einer einzigen Commit-Nachricht zusammenführen
- Dateizuordnungen automatisch analysieren
- Prägnantere Commit-Einträge generieren

### 📋 Commit-Nachrichten nur mit Betreffzeile

Durch Deaktivieren der Option enableBody können Sie:

- Commit-Nachrichten nur mit der Betreffzeile (ohne Body-Inhalt) generieren
- Eine kompaktere Commit-Historie erstellen
- Den Fokus auf die wesentlichen Informationen legen

Über die Konfiguration aktivieren/deaktivieren:

```json
{
  "dish-ai-commit.features.commitFormat.enableBody": false // Disable commit message body
}
```

### 📝 Vorlagen für Wochenberichte

Die Wochenberichtsgenerierung unterstützt benutzerdefinierte Vorlagen:

- Prompts über die `systemPrompt`-Konfiguration anpassen
- Nach Projekt/Aufgabe zusammenfassen
- Berichtsformat und Kerninhalte anpassen

### 🚀 PR-Zusammenfassungsgenerierung

- **Automatische PR-Zusammenfassungsgenerierung**: Automatische Generierung von PR-Titeln und -Beschreibungen basierend auf der Git-Commit-Historie.
- **Multi-KI-Anbieter-Unterstützung**: Unterstützt mehrere KI-Anbieter für die Zusammenfassungsgenerierung.
- **Anpassbar**: Anpassbare Vorlagen für Zusammenfassungen.

### 🧠 Semantische Code-Indexierung und -Suche

- **Semantische Indexierung**: Nutzt `tree-sitter` und eine Vektordatenbank (Qdrant) zur semantischen Indexierung der Codebasis.
- **Kontexterweiterung**: Bietet reichhaltigeren Kontext für die Generierung von Commit-Nachrichten und Code Reviews.
- **Unterstützung mehrerer Embedding-Dienste**: Unterstützt mehrere Embedding-Dienste wie Ollama und Qdrant.

### 📞 Function-Calling-Modus

- **Strukturierte Commits**: Eine experimentelle Funktion, die strukturierte Commit-Nachrichten über die Function-Calling-Fähigkeiten der KI generiert.
- **Tool-Integration**: Ermöglicht es dem KI-Modell, strukturierte Commit-Nachrichtendaten über festgelegte Tools zurückzugeben.

### ⚙️ Dynamische Einstellungs-UI

- **Dynamische Generierung**: Die Einstellungsoberfläche des Plugins wird jetzt dynamisch anhand von Konfigurationsdefinitionen generiert.
- **Flexible Konfiguration**: Bietet flexiblere und detailliertere Konfigurationsmöglichkeiten.

### 📢 Systembenachrichtigungen

- **Sofortiges Feedback**: Erhalten Sie Systembenachrichtigungen nach erfolgreicher Generierung von Commit-Nachrichten oder Wochenberichten.
- **Plattformübergreifend**: Nutzt `node-notifier`, um native Benachrichtigungen unter macOS, Windows und Linux zu unterstützen.
- **Abhängigkeiten**: Diese Funktion basiert auf nativen Systembibliotheken. Bitte stellen Sie sicher, dass auf Ihrem System die erforderlichen Komponenten für Benachrichtigungen installiert sind (z. B. `SnoreToast` unter Windows, `terminal-notifier` unter macOS).

## Konfiguration

| Konfiguration                                          | Typ     | Standard                  | Beschreibung                                        |
| ------------------------------------------------------ | ------- | ------------------------- | --------------------------------------------------- |
| dish-ai-commit.base.language                           | string  | Simplified Chinese        | Sprache der Commit-Nachricht                      |
| dish-ai-commit.base.systemPrompt                       | string  | ""                        | Benutzerdefinierter System-Prompt                   |
| dish-ai-commit.base.provider                           | string  | OpenAI                    | KI-Anbieter                                         |
| dish-ai-commit.base.model                              | string  | gpt-3.5-turbo             | KI-Modell                                           |
| dish-ai-commit.providers.openai.apiKey                 | string  | ""                        | OpenAI-API-Schlüssel                                |
| dish-ai-commit.providers.openai.baseUrl                | string  | https://api.openai.com/v1 | OpenAI-API-Basis-URL                                |
| dish-ai-commit.providers.zhipu.apiKey                  | string  | ""                        | Zhipu-AI-API-Schlüssel                              |
| dish-ai-commit.providers.dashscope.apiKey              | string  | ""                        | DashScope-API-Schlüssel                             |
| dish-ai-commit.providers.doubao.apiKey                 | string  | ""                        | Doubao-API-Schlüssel                                |
| dish-ai-commit.providers.ollama.baseUrl                | string  | http://localhost:11434    | Ollama-API-Basis-URL                                |
| dish-ai-commit.providers.gemini.apiKey                 | string  | ""                        | Gemini-AI-API-Schlüssel                             |
| dish-ai-commit.providers.deepseek.apiKey               | string  | ""                        | Deepseek-AI-API-Schlüssel                           |
| dish-ai-commit.providers.siliconflow.apiKey            | string  | ""                        | SiliconFlow-API-Schlüssel                           |
| dish-ai-commit.providers.openrouter.apiKey             | string  | ""                        | OpenRouter-API-Schlüssel                            |
| dish-ai-commit.features.codeAnalysis.simplifyDiff      | boolean | false                     | Diff-Inhaltsvereinfachung aktivieren                |
| dish-ai-commit.features.commitFormat.enableMergeCommit | boolean | false                     | Zusammenführen mehrerer Dateiänderungen in einen Commit erlauben |
| dish-ai-commit.features.commitFormat.enableEmoji       | boolean | true                      | Emojis in Commit-Nachrichten verwenden              |
| dish-ai-commit.features.commitFormat.enableBody        | boolean | true                      | Body-Inhalt in Commit-Nachrichten einschließen      |
| dish-ai-commit.features.weeklyReport.systemPrompt      | string  | ""                        | Benutzerdefinierter System-Prompt für Wochenberichte |
| dish-ai-commit.features.prSummary.systemPrompt         | string  | ""                        | Benutzerdefinierter System-Prompt für PR-Zusammenfassungen |
| dish-ai-commit.features.codeIndex.enabled              | boolean | false                     | Semantische Code-Indexierung aktivieren             |
| dish-ai-commit.features.codeIndex.provider             | string  | "ollama"                  | Embedding-Anbieter für Code-Indexierung             |
| dish-ai-commit.features.codeIndex.model                | string  | "nomic-embed-text"        | Embedding-Modell für Code-Indexierung               |
| dish-ai-commit.features.codeIndex.qdrantUrl            | string  | "http://localhost:6333"   | Qdrant-Vektordatenbank-URL                          |

### Befehle

| Befehls-ID                           | Kategorie        | Titel                                       | Beschreibung                                                       |
| ------------------------------------ | ---------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| dish-ai-commit.selectModel           | [Dish AI Commit] | Select the AI ​​model for commit generation | KI-Modell für die Generierung von Commit-Nachrichten auswählen     |
| dish-ai-commit.generateWeeklyReport  | [Dish AI Commit] | Generate weekly report                      | KI-gestützten wöchentlichen Arbeitsbericht generieren              |
| dish-ai-commit.generateBranchName    | [Dish AI Commit] | Generate branch name                        | Standardisierten Branch-Namen basierend auf Anforderungsbeschreibung generieren |
| dish-ai-commit.generateCommitMessage | [Dish AI Commit] | Generate commit message                     | Eine spezifikationskonforme Commit-Nachricht generieren            |
| dish-ai-commit.reviewCode            | [Dish AI Commit] | Code review                                 | KI-unterstütztes Code Review                                       |
| dish-ai-commit.generatePRSummary     | [Dish AI Commit] | Generate PR Summary                         | PR-Zusammenfassung basierend auf der Git-Commit-Historie generieren |

## Konfigurationsanweisungen

1. OpenAI-Konfiguration

```json
{
  "dish-ai-commit.base.provider": "openai",
  "dish-ai-commit.providers.openai.apiKey": "your-api-key",
  "dish-ai-commit.providers.openai.baseUrl": "https://api.openai.com/v1"
}
```

2. Ollama-Konfiguration

```json
{
  "dish-ai-commit.base.provider": "ollama",
  "dish-ai-commit.providers.ollama.baseUrl": "http://localhost:11434"
}
```

3. VSCode-Konfiguration

```json
{
  "dish-ai-commit.base.provider": "vscode"
}
```

4. Deepseek-AI-Konfiguration

```json
{
  "dish-ai-commit.base.provider": "deepseek",
  "dish-ai-commit.providers.deepseek.apiKey": "your-api-key"
}
```

5. SiliconFlow-Konfiguration

```json
{
  "dish-ai-commit.base.provider": "siliconflow",
  "dish-ai-commit.providers.siliconflow.apiKey": "your-api-key"
}
```

6. OpenRouter-Konfiguration

```json
{
  "dish-ai-commit.base.provider": "openrouter",
  "dish-ai-commit.providers.openrouter.apiKey": "your-api-key"
}
```

## 📋 Verwendung

- Wählen Sie die zu übertragende Datei in der Quellcodeverwaltung aus
- Klicken Sie in der Titelleiste der Quellcodeverwaltung auf das Symbol „Dish AI Commit“
- Oder führen Sie den Befehl „Dish AI Commit“ über die Befehlspalette aus
- Die KI generiert automatisch eine den Spezifikationen entsprechende Commit-Nachricht

## 📥 Installation

1. Suchen Sie im VS-Code-Erweiterungsmarkt nach „Dish AI Commit“
2. Klicken Sie auf Installieren
3. Starten Sie VS Code neu
4. Konfigurieren Sie die KI-Dienstparameter entsprechend Ihren Anforderungen

## 📝 Änderungsprotokoll

Siehe [CHANGELOG.md](CHANGELOG.md) für eine detaillierte Versionshistorie.

## 📋 Abhängigkeitsanforderungen

- VS Code 1.80.0+
- [SVN Command Line Tool](http://subversion.apache.org/packages.html)
- SVN SCM (Optional) – Installieren Sie [SVN SCM v2.18.1+](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai), wenn Sie Commit-Nachrichten in das SCM-Eingabefeld von VSCode eingeben müssen
  - Laden Sie die neueste Version der SVN-SCM-Erweiterung von der [Release-Seite](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai) herunter
- Git SCM (Optional) – Installieren Sie [Git SCM](https://marketplace.visualstudio.com/items?itemName=vscode.git), wenn Sie Commit-Nachrichten in das SCM-Eingabefeld von VSCode eingeben müssen
- Gültige KI-Dienstkonfiguration (OpenAI-API-Schlüssel oder Ollama-Dienst)

## 💡 Häufig gestellte Fragen

- Stellen Sie sicher, dass das SVN-Befehlszeilentool korrekt installiert und zugänglich ist
- Stellen Sie sicher, dass die SVN-SCM-Erweiterung korrekt installiert und aktiviert ist
- Konfigurieren Sie die korrekten KI-Dienstparameter
- Stellen Sie sicher, dass das Netzwerk auf den ausgewählten KI-Dienst zugreifen kann

## 🛠️ Entwicklungsleitfaden

Sie können GitHub Codespaces für die Online-Entwicklung verwenden:

[![github-codespace][github-codespace-shield]][github-codespace-link]

Alternativ können Sie das Repository klonen und den folgenden Befehl für die lokale Entwicklung ausführen:

```bash
$ git clone https://github.com/littleCareless/dish-ai-commit
$ cd dish-ai-commit
$ npm install
```

Öffnen Sie den Projektordner in VSCode. Drücken Sie F5, um das Projekt auszuführen. Ein neues Extension-Development-Host-Fenster öffnet sich und startet die Erweiterung.

## 🤝 Beitragsrichtlinien

Wir freuen uns über jede Form von Beiträgen, einschließlich, aber nicht beschränkt auf:

- [Issues][github-issues-link] einreichen, um Fehler zu melden
- Neue Funktionen vorschlagen
- Pull Requests einreichen, um den Code zu verbessern
- Die Dokumentation verbessern

Bitte stellen Sie vor dem Einreichen eines PR sicher:

1. Der Code wurde getestet

2. Die relevanten Dokumente wurden aktualisiert

3. Die Code-Richtlinien des Projekts werden eingehalten

[![][pr-welcome-shield]][pr-welcome-link]

### 💗 Vielen Dank an unsere Mitwirkenden

[![][github-contrib-shield]][github-contrib-link]

## 🙏 Danksagungen

Dieses Projekt wurde von diesen hervorragenden Open-Source-Projekten inspiriert und referenziert sie:

- [svn-scm](https://github.com/JohnstonCode/svn-scm) – SVN-Quellcodeverwaltung für VSCode
- [vscode](https://github.com/microsoft/vscode) – Visual Studio Code Editor
- [vscode-gitlens](https://github.com/gitkraken/vscode-gitlens) – Git aufgeladen für VSCode
- [ai-commit](https://github.com/Sitoi/ai-commit) – KI-gestützte Generierung von Git-Commit-Nachrichten
- [vscode-copilot-chat](https://github.com/microsoft/vscode-copilot-chat) – KI-Chat-Funktionen auf Basis von Copilot

## 📄 Lizenz

Dieses Projekt steht unter der [MIT](./LICENSE)-Lizenz.

<!-- LINK GROUP -->

[github-codespace-link]: https://codespaces.new/littleCareless/dish-ai-commit
[github-codespace-shield]: https://github.com/littleCareless/dish-ai-commit/blob/main/images/codespaces.png?raw=true
[github-contributors-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contributors-shield]: https://img.shields.io/github/contributors/littleCareless/dish-ai-commit?color=c4f042&labelColor=black&style=flat-square
[github-forks-link]: https://github.com/littleCareless/dish-ai-commit/network/members
[github-forks-shield]: https://img.shields.io/github/forks/littleCareless/dish-ai-commit?color=8ae8ff&labelColor=black&style=flat-square
[github-issues-link]: https://github.com/littleCareless/dish-ai-commit/issues
[github-issues-shield]: https://img.shields.io/github/issues/littleCareless/dish-ai-commit?color=ff80eb&labelColor=black&style=flat-square
[github-license-link]: https://github.com/littleCareless/dish-ai-commit/blob/main/LICENSE
[github-license-shield]: https://img.shields.io/github/license/littleCareless/dish-ai-commit?color=white&labelColor=black&style=flat-square
[github-stars-link]: https://github.com/littleCareless/dish-ai-commit/network/stargazers
[github-stars-shield]: https://img.shields.io/github/stars/littleCareless/dish-ai-commit?color=ffcb47&labelColor=black&style=flat-square
[pr-welcome-link]: https://github.com/littleCareless/dish-ai-commit/pulls
[pr-welcome-shield]: https://img.shields.io/badge/🤯_pr_welcome-%E2%86%92-ffcb47?labelColor=black&style=for-the-badge
[github-contrib-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contrib-shield]: https://contrib.rocks/image?repo=littleCareless%2Fdish-ai-commit
[vscode-marketplace-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[vscode-marketplace-shield]: https://img.shields.io/vscode-marketplace/v/littleCareless.dish-ai-commit.svg?label=vscode%20marketplace&color=blue&labelColor=black&style=flat-square
[total-installs-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[total-installs-shield]: https://img.shields.io/vscode-marketplace/d/littleCareless.dish-ai-commit.svg?&color=greeen&labelColor=black&style=flat-square
[avarage-rating-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[avarage-rating-shield]: https://img.shields.io/vscode-marketplace/r/littleCareless.dish-ai-commit.svg?&color=green&labelColor=black&style=flat-square
