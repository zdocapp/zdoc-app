<div align="center">

# zdoc.app

**Kostenlose, aufgeräumte README-Übersetzungen in 9 Sprachen für Open-Source-GitHub-Repositories — täglich synchronisiert.**

[Website](https://zdoc.app) · [Repo hinzufügen (30 Sek.)](https://zdoc.app/en/add) · [GitHub Trending](https://zdoc.app/en/trending) · [Per Issue einreichen](https://github.com/zdocapp/zdoc-app/issues/new?template=submit-repo.yml)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/zdocapp/zdoc-app) | 
[Español](https://zdoc.app/es/zdocapp/zdoc-app) | 
[Français](https://zdoc.app/fr/zdocapp/zdoc-app) | 
[日本語](https://zdoc.app/ja/zdocapp/zdoc-app) | 
[한국어](https://zdoc.app/ko/zdocapp/zdoc-app) | 
[Português](https://zdoc.app/pt/zdocapp/zdoc-app) | 
[Русский](https://zdoc.app/ru/zdocapp/zdoc-app) | 
[中文](https://zdoc.app/zh/zdocapp/zdoc-app)

</div>

---

## Warum Maintainer zdoc.app nutzen

- **Kein Ballast im Repository** — Halte dein Repository und deine Git-Historie sauber. Keine `README_xx.md`-Dateien zum Pflegen, keine störenden Übersetzungs-PRs zum Prüfen und keine CI-Secrets zum Konfigurieren.
- **Tägliche inkrementelle Synchronisierung** — Änderungen an der Upstream-`README.md` werden täglich per exaktem `git diff` verfolgt; aktualisiert werden nur die geänderten Abschnitte, sodass bestehende Übersetzungen konsistent bleiben.
- **Kostenlose Leseanalysen in Echtzeit** — Jede Projektseite enthält ein mehrsprachiges Live-Dashboard für UV/PV, damit du siehst, woher deine internationale Leserschaft kommt (`简体中文`, `日本語`, `한국어`, `Español` usw.).
- **LLM-freundliches Markdown** — Leser und KI-Tools können sauberes übersetztes Markdown kopieren (`Copy page for LLMs`), `.md`-Dateien direkt herunterladen oder Seiten mit einem Klick in ChatGPT öffnen.
- **Offene, überprüfbare Qualität** — Jede übersetzte Datei, jede strikte statische Validierung und jeder Update-Diff liegt transparent in diesem öffentlichen Repository.

## Funktionsweise & Qualitätsgarantie

```text
Upstream README Commit ──▶ Exact git diff ──▶ Coding Agent Harness ──▶ Strict Static Gate ──▶ Global Edge (zdoc.app)
```

Die meisten Bots für README-Übersetzungen zerlegen Markdown in willkürliche Blöcke, fügen anfällige Platzhalter ein, rufen isolierte LLM-APIs auf und setzen den Text anschließend wieder zusammen — dabei geht häufig der Dokumentkontext verloren, komplexe HTML-Strukturen oder Tabellen brechen auseinander oder die Terminologie weicht ab.

**zdoc.app verfolgt einen grundlegend anderen Ansatz:**

- **Coding Agent Harness statt rohem API-Chunking** — Statt künstlicher Textzerlegung und anschließender Zusammensetzung führt zdoc einen **Coding Agent** direkt über deine vollständige `README.md` aus. Mit vollständigem Dateikontext und nativen Dateibearbeitungs-Tools liefert er präzise Übersetzungen, die Tonfall, technische Genauigkeit und Dokumentstruktur weitaus besser bewahren als isolierte API-Aufrufe.
- **Präzise inkrementelle Updates per `git diff`** — Wenn sich deine Upstream-README ändert, übersetzt zdoc das Dokument niemals unnötig komplett neu. Es analysiert den exakten `git diff` und aktualisiert ausschließlich geänderte Absätze, Überschriften oder Tabellenzeilen, sodass bewährte Übersetzungen stabil bleiben.
- **Strikte Erhaltung von Struktur & Terminologie** — Codeblöcke mit Begrenzern, Inline-Code, CLI-Befehle, Dateipfade, Badges, HTML-Layouts (`<details>`, `<picture>`, `<table>`), GitHub Callouts (`[!NOTE]`, `[!TIP]`, `[!WARNING]` usw.) sowie repositoryspezifische `preserve_terms` bleiben strikt erhalten. Relative Links und Bilder werden zur Build-Zeit automatisch aufgelöst, sodass nichts kaputtgeht.
- **Deterministisches Zero-Warning-Qualitätsgate** — Bevor ein Update live geht, muss jede Sprachdatei `validate.mjs --strict` mit **0 Fehlern & 0 Warnungen** bestehen: geprüft werden die Übereinstimmung mit dem Source-Commit-SHA, ausgewogene Codeblock-Begrenzer, 1:1-URL-Parität (keine geänderten oder fehlenden Links), die Anzahl der GitHub Callouts, Zielschrift-Integrität, Schutz vor Abschneidungen sowie das völlige Fehlen von KI-Einleitungen oder Platzhalter-Artefakten.

## Integrierte Leseanalysen

Sieh genau, welche Regionen und Sprachen deine Dokumentation tatsächlich lesen — automatisch für jedes indexierte Repository enthalten, ganz ohne Tracking-Skripte oder Kontoeinrichtung:

<p align="center">
  <img src="./docs/assets/reader-analytics-preview.png" alt="zdoc.app-Dashboard für Leseanalysen mit aktuellen Online-Lesern in Echtzeit, 30-Tage-Trends über mehrere Sprachen und Aufschlüsselung nach Sprache" width="780" />
</p>

## Unterstützte Sprachen (9)

`English` · `简体中文` · `日本語` · `한국어` · `Español` · `Français` · `Deutsch` · `Português` · `Русский`

## Ausgewählte Projekte mit zdoc.app

| Repository | Stars | Live-Vorschauen (alle 8 übersetzten Sprachen) |
| --- | :---: | --- |
| [`Significant-Gravitas/AutoGPT`](https://github.com/Significant-Gravitas/AutoGPT) | ![Stars](https://img.shields.io/github/stars/Significant-Gravitas/AutoGPT?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Significant-Gravitas/AutoGPT) · [日本語](https://zdoc.app/ja/Significant-Gravitas/AutoGPT) · [한국어](https://zdoc.app/ko/Significant-Gravitas/AutoGPT) · [Español](https://zdoc.app/es/Significant-Gravitas/AutoGPT) · [Français](https://zdoc.app/fr/Significant-Gravitas/AutoGPT) · [Deutsch](https://zdoc.app/de/Significant-Gravitas/AutoGPT) · [Português](https://zdoc.app/pt/Significant-Gravitas/AutoGPT) · [Русский](https://zdoc.app/ru/Significant-Gravitas/AutoGPT) |
| [`Shubhamsaboo/awesome-llm-apps`](https://github.com/Shubhamsaboo/awesome-llm-apps) | ![Stars](https://img.shields.io/github/stars/Shubhamsaboo/awesome-llm-apps?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Shubhamsaboo/awesome-llm-apps) · [日本語](https://zdoc.app/ja/Shubhamsaboo/awesome-llm-apps) · [한국어](https://zdoc.app/ko/Shubhamsaboo/awesome-llm-apps) · [Español](https://zdoc.app/es/Shubhamsaboo/awesome-llm-apps) · [Français](https://zdoc.app/fr/Shubhamsaboo/awesome-llm-apps) · [Deutsch](https://zdoc.app/de/Shubhamsaboo/awesome-llm-apps) · [Português](https://zdoc.app/pt/Shubhamsaboo/awesome-llm-apps) · [Русский](https://zdoc.app/ru/Shubhamsaboo/awesome-llm-apps) |
| [`shiyu-coder/Kronos`](https://github.com/shiyu-coder/Kronos) | ![Stars](https://img.shields.io/github/stars/shiyu-coder/Kronos?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/shiyu-coder/Kronos) · [日本語](https://zdoc.app/ja/shiyu-coder/Kronos) · [한국어](https://zdoc.app/ko/shiyu-coder/Kronos) · [Español](https://zdoc.app/es/shiyu-coder/Kronos) · [Français](https://zdoc.app/fr/shiyu-coder/Kronos) · [Deutsch](https://zdoc.app/de/shiyu-coder/Kronos) · [Português](https://zdoc.app/pt/shiyu-coder/Kronos) · [Русский](https://zdoc.app/ru/shiyu-coder/Kronos) |
| [`lfnovo/open-notebook`](https://github.com/lfnovo/open-notebook) | ![Stars](https://img.shields.io/github/stars/lfnovo/open-notebook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/lfnovo/open-notebook) · [日本語](https://zdoc.app/ja/lfnovo/open-notebook) · [한국어](https://zdoc.app/ko/lfnovo/open-notebook) · [Español](https://zdoc.app/es/lfnovo/open-notebook) · [Français](https://zdoc.app/fr/lfnovo/open-notebook) · [Deutsch](https://zdoc.app/de/lfnovo/open-notebook) · [Português](https://zdoc.app/pt/lfnovo/open-notebook) · [Русский](https://zdoc.app/ru/lfnovo/open-notebook) |
| [`rustfs/rustfs`](https://github.com/rustfs/rustfs) | ![Stars](https://img.shields.io/github/stars/rustfs/rustfs?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/rustfs/rustfs) · [日本語](https://zdoc.app/ja/rustfs/rustfs) · [한국어](https://zdoc.app/ko/rustfs/rustfs) · [Español](https://zdoc.app/es/rustfs/rustfs) · [Français](https://zdoc.app/fr/rustfs/rustfs) · [Deutsch](https://zdoc.app/de/rustfs/rustfs) · [Português](https://zdoc.app/pt/rustfs/rustfs) · [Русский](https://zdoc.app/ru/rustfs/rustfs) |
| [`topoteretes/cognee`](https://github.com/topoteretes/cognee) | ![Stars](https://img.shields.io/github/stars/topoteretes/cognee?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/topoteretes/cognee) · [日本語](https://zdoc.app/ja/topoteretes/cognee) · [한국어](https://zdoc.app/ko/topoteretes/cognee) · [Español](https://zdoc.app/es/topoteretes/cognee) · [Français](https://zdoc.app/fr/topoteretes/cognee) · [Deutsch](https://zdoc.app/de/topoteretes/cognee) · [Português](https://zdoc.app/pt/topoteretes/cognee) · [Русский](https://zdoc.app/ru/topoteretes/cognee) |
| [`onlook-dev/onlook`](https://github.com/onlook-dev/onlook) | ![Stars](https://img.shields.io/github/stars/onlook-dev/onlook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/onlook-dev/onlook) · [日本語](https://zdoc.app/ja/onlook-dev/onlook) · [한국어](https://zdoc.app/ko/onlook-dev/onlook) · [Español](https://zdoc.app/es/onlook-dev/onlook) · [Français](https://zdoc.app/fr/onlook-dev/onlook) · [Deutsch](https://zdoc.app/de/onlook-dev/onlook) · [Português](https://zdoc.app/pt/onlook-dev/onlook) · [Русский](https://zdoc.app/ru/onlook-dev/onlook) |
| [`BuilderIO/gpt-crawler`](https://github.com/BuilderIO/gpt-crawler) | ![Stars](https://img.shields.io/github/stars/BuilderIO/gpt-crawler?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/BuilderIO/gpt-crawler) · [日本語](https://zdoc.app/ja/BuilderIO/gpt-crawler) · [한국어](https://zdoc.app/ko/BuilderIO/gpt-crawler) · [Español](https://zdoc.app/es/BuilderIO/gpt-crawler) · [Français](https://zdoc.app/fr/BuilderIO/gpt-crawler) · [Deutsch](https://zdoc.app/de/BuilderIO/gpt-crawler) · [Português](https://zdoc.app/pt/BuilderIO/gpt-crawler) · [Русский](https://zdoc.app/ru/BuilderIO/gpt-crawler) |
| [`confident-ai/deepeval`](https://github.com/confident-ai/deepeval) | ![Stars](https://img.shields.io/github/stars/confident-ai/deepeval?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/confident-ai/deepeval) · [日本語](https://zdoc.app/ja/confident-ai/deepeval) · [한국어](https://zdoc.app/ko/confident-ai/deepeval) · [Español](https://zdoc.app/es/confident-ai/deepeval) · [Français](https://zdoc.app/fr/confident-ai/deepeval) · [Deutsch](https://zdoc.app/de/confident-ai/deepeval) · [Português](https://zdoc.app/pt/confident-ai/deepeval) · [Русский](https://zdoc.app/ru/confident-ai/deepeval) |
| [`HuLaSpark/HuLa`](https://github.com/HuLaSpark/HuLa) | ![Stars](https://img.shields.io/github/stars/HuLaSpark/HuLa?style=flat-square&label=%E2%98%85) | [English](https://zdoc.app/en/HuLaSpark/HuLa) · [日本語](https://zdoc.app/ja/HuLaSpark/HuLa) · [한국어](https://zdoc.app/ko/HuLaSpark/HuLa) · [Español](https://zdoc.app/es/HuLaSpark/HuLa) · [Français](https://zdoc.app/fr/HuLaSpark/HuLa) · [Deutsch](https://zdoc.app/de/HuLaSpark/HuLa) · [Português](https://zdoc.app/pt/HuLaSpark/HuLa) · [Русский](https://zdoc.app/ru/HuLaSpark/HuLa) |

## Dein Repository in 30 Sekunden hinzufügen

1. Öffne **[zdoc.app/en/add](https://zdoc.app/en/add)** (oder **[zdoc.app/zh/add](https://zdoc.app/zh/add)**) und gib `owner/repo` ein — die Ausgangssprache deiner README wird automatisch aus dem Snippet ausgeschlossen, und du kannst alle unterstützten Sprachen oder eine Teilmenge auswählen.
2. Kopiere die generierte Markdown- oder HTML-Sprachleiste an den Anfang deiner `README.md` und pushe auf deinen Standard-Branch.
3. Klicke auf **Link prüfen & einreichen** (oder klicke einfach auf einen der gerade hinzugefügten zdoc-Links) — nach erfolgreicher Prüfung wird dein Repository automatisch ohne manuelles Issue-Formular eingereiht, und die Übersetzungen erscheinen im täglichen Batch (in der Regel innerhalb von 24 Stunden live).

## FAQ

**Erstellt zdoc Pull Requests oder fügt Dateien zu meinem Repository hinzu?**  
Nein. zdoc schreibt niemals in dein Repository, erstellt keine Übersetzungs-PRs und benötigt weder eine GitHub-App-Installation noch Tokens. Du fügst lediglich eine Sprachleiste mit Links zu `zdoc.app` in deine `README.md` ein.

**Ist das wirklich kostenlos?**  
Ja — zu 100 % kostenlos für öffentliche Open-Source-Repositories, ohne Registrierung, ohne Paywall und ohne Kreditkarte.

**Wie werden Updates synchronisiert? Führt eine einzeilige Änderung zu einer kompletten Neuübersetzung meiner README?**  
zdoc prüft indexierte Repositories täglich. Wenn sich deine `README.md` ändert, berechnet es den exakten `git diff` und nimmt gezielte inkrementelle Anpassungen nur an den geänderten Abschnitten vor, während unveränderte Teile unangetastet bleiben.

**Werden meine Codeblöcke, relativen Bildpfade, Badges oder komplexes HTML beschädigt?**  
Nein. Codeblöcke, Inline-Code, HTML-Attribute, Badges und GitHub Callouts bleiben strikt erhalten, relative Links und Bilder werden automatisch auf dein Repository aufgelöst, und jedes Update muss vor der Veröffentlichung `validate.mjs --strict` mit 0 Fehlern und 0 Warnungen bestehen.

**Kann ich nur bestimmte Sprachen auswählen oder Marken- und Fachbegriffe schützen?**  
Ja. Auf [zdoc.app/en/add](https://zdoc.app/en/add) kannst du entweder alle unterstützten Sprachen oder nur die gewünschte Teilmenge auswählen — zdoc übernimmt automatisch die in deiner README eingebetteten Sprachen. Um bestimmte Markennamen oder Fachbegriffe unübersetzt zu belassen (`preserve_terms`), gib sie einfach beim Einreichen an oder eröffne jederzeit ein Issue.

**Wie sehe ich die Leseanalysen für mein Projekt?**  
Es sind weder Tracking-Skripte noch ein Konto nötig. Öffne einfach eine beliebige `zdoc.app`-Seite deines Projekts und klicke ganz unten auf **Trends ansehen**, um aktuelle Online-Leser sowie 7-Tage- und 30-Tage-Zugriffe aufgeschlüsselt nach Sprache einzusehen.

**Wie kann ich einen Übersetzungsfehler melden oder mich abmelden?**  
Jede übersetzte Datei ist öffentlich in diesem Repository gehostet — eröffne gerne ein Issue oder reiche einen PR ein, um Formulierungen zu verfeinern. Wenn du dich jemals abmelden möchtest, entferne einfach die zdoc-Links aus deiner `README.md`; es gibt keinerlei Lock-in.
