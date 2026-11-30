<div align="center">
<img width="800" alt="header image" src="assets/web-preview.png">
<h3 align="center">Onlook</h3>
  <p align="center">
    <strong>Das Entwicklertool für Designer</strong>
    <br />
    Onlook ist ein kostenloser, Local-first-Editor, mit dem Designer herausragende Erlebnisse direkt im Code gestalten
    <br />
    <br />
    <a href="https://www.onlook.com/install?utm_source=github&utm_medium=readme"><strong>→ Jetzt herunterladen </strong></a>
  </p>
  <p align="center">
    👨‍💻👩‍💻👨‍💻
    <a href="https://www.ycombinator.com/companies/onlook/jobs/">Wir stellen Entwickler und Designer in SF ein!</a>
    👩‍💻👨‍💻👩‍💻
  </p>

[![Discord][discord-shield]][discord-url]
[![LinkedIn][linkedin-shield]][linkedin-url]
[![X / Twitter][twitter-shield]][twitter-url]
[![YouTube][youtube-shield]][youtube-url]
[![Substack][substack-shield]][substack-url]

[中文](https://www.readme-i18n.com/onlook-dev/onlook?lang=zh) |
[Español](https://www.readme-i18n.com/onlook-dev/onlook?lang=es) |
[Deutsch](https://www.readme-i18n.com/onlook-dev/onlook?lang=de) |
[français](https://www.readme-i18n.com/onlook-dev/onlook?lang=fr) |
[Português](https://www.readme-i18n.com/onlook-dev/onlook?lang=pt) |
[Русский](https://www.readme-i18n.com/onlook-dev/onlook?lang=ru) |
[日本語](https://www.readme-i18n.com/onlook-dev/onlook?lang=ja) |
[한국어](https://www.readme-i18n.com/onlook-dev/onlook?lang=ko)

</div>


# Ein Open-Source-, Visual-First-Canvas für Code

Gestalte Websites, Prototypen und Designs mit KI auf einem Canvas, das für kreative Arbeit geschaffen wurde. Sieh deine echte App live laufen, forme sie visuell und lass deinen eigenen Agenten den Code schreiben. Eine Open-Source-Alternative zu Figma, V0, Replit Agent, Base 44, Webflow usw.

## Warum Onlook

- 🎨 **Für Design gebaut.** Onlook ist das Open-Source-Entwicklertool für Designer. Du siehst deine echte App live auf einem Canvas laufen, vergleichst Ideen nebeneinander und gestaltest die Oberfläche visuell statt im Terminal. Entwirf Apps, Websites, Poster, Grafiken und mehr mit deinen lokalen Schriftarten und Assets.
- 🤖 **Bring deinen eigenen Agenten mit.** Wir liefern kein eigenes Modell aus. Verbinde einfach dein bestehendes Claude Code- oder ChatGPT/Codex-Konto, und dieser Agent übernimmt die Arbeit direkt in deinem Projekt. Binde über MCP-Konnektoren weitere Tools ein, um den gesamten benötigten Kontext in deinen kreativen Workflow zu bringen. Arbeite gleichzeitig an mehreren Designaufgaben über verschiedene Repositories und Seiten hinweg.
- 📁 **Arbeitet direkt auf deinem echten Repo.** Onlook öffnet jedes Git-Repository auf deinem Rechner und startet deinen eigenen Dev-Server – was du gestaltest, ist also dein tatsächliches Produkt und kein Mockup, das später erst nachgebaut werden muss.
- 🖥️ **Eine Desktop-App, Local-first.** Onlook läuft lokal auf deinem Computer. Dein Code bleibt auf deinem Gerät, und für den Build aus dem Quellcode sind weder ein Onlook-Konto noch Cloud-Schlüssel oder eine `.env`-Datei erforderlich.
- 📤 **Teile, was du erschaffst.** Exportiere Artefakte als eigenständige HTML-, PNG-, JPEG- oder PDF-Dateien für Übergaben, Reviews oder Veröffentlichungen.
- 🧡 **Open Source.** Apache 2.0. Lies den Code, forke ihn und passe ihn nach deinen Wünschen an (wir freuen uns, von deinen Anpassungen zu hören!).

## Was du mit Onlook tun kannst

- [x] Direkt auf deiner echten Codebasis designen
  - [x] Live-App auf einem unendlichen Canvas
  - [x] Mobile-, Tablet- und Desktop-Frames nebeneinander
  - [x] Sichere Worktree-Kopie, damit dein Ordner niemals angetastet wird
  - [x] Parallele Projekte in Tabs
- [x] Mit deinem eigenen Agenten designen
  - [x] Eigenen Claude Code- oder ChatGPT/Codex-Tarif nutzen
  - [x] Fragen zu jedem Element auf dem Canvas stellen
  - [x] Der Agent ordnet das Canvas für dich an (Varianten, Zustände, Flows)
  - [x] Referenzbilder direkt auf dem Canvas verwenden
- [x] Skizzieren und teilen
  - [x] Artefakte für schnelle HTML-Skizzen außerhalb deines Repos
  - [x] Export als HTML, PDF, PNG und JPEG
- [x] Direkt ausliefern
  - [x] GitHub-Repository importieren
  - [x] Komplett neue Codebasen von Grund auf starten
  - [x] Pull Requests mit einem Klick – von den Checks bis zum Merge

## Erste Schritte
🖥️ [Desktop-App herunterladen](https://www.onlook.com/install) (Empfohlen) – Der schnellste Weg, mit Onlook zu starten.

* macOS (Apple Silicon · Intel x64) → [Herunterladen](https://www.onlook.com/install)
* Windows (x64) → [Herunterladen](https://www.onlook.com/install)
* Linux – Derzeit wird kein Linux-Artefakt veröffentlicht und wir prüfen noch die Nachfrage nach Linux. Trage dich hier in die [Linux-Warteliste](https://www.onlook.com/waitlist?os=linux) ein, um bei Neuigkeiten per E-Mail informiert zu werden.

🧑‍💻 Aus dem Quellcode bauen – [SOURCE_BUILD.md](SOURCE_BUILD.md) beschreibt das Bauen und Ausführen von Onlook auf einem Mac. Kein Onlook-Konto und keine Cloud-Schlüssel erforderlich.

## So funktioniert es

1. **Projekt öffnen.** Verweise Onlook auf ein beliebiges Git-Repository auf deinem Computer oder importiere eines. Dein Code bleibt dort, wo er ist.
2. **Onlook startet deine App.** Es startet deinen eigenen lokalen Dev-Server – genau wie im Terminal.
3. **Live auf dem Canvas sehen.** Deine laufende App erscheint in Frames auf einem offenen Canvas, sodass du Seiten, Größen und Ideen nebeneinander betrachten kannst.
4. **Mit deinem Agenten designen.** Beschreibe im Chat, was du dir vorstellst. Onlook übergibt die Anfrage an das verbundene Claude Code- oder ChatGPT/Codex-Konto, und der Agent bearbeitet die echten Dateien in deinem Repo.
5. **Aktualisierungen live verfolgen.** Änderungen erscheinen auf dem Canvas, sobald dein Dev-Server neu lädt, und Git protokolliert jede Änderung.
6. **Ergebnis teilen.** Exportiere Artefakte als eigenständige HTML-, PNG-, JPEG- oder PDF-Dateien.

Da Onlook dein Projekt mit deinen eigenen Tools ausführt, funktioniert es mit allen Web-Frameworks und Sprachen, die dein Dev-Server bereits unterstützt.

## Ein Beispiel-Workflow

1. Starte ein neues leeres Projekt, indem du oben links auf der Projektseite auf „New Draft“ klickst.
2. Nutze das Eingabefeld unten rechts auf dem Bildschirm, um zu beschreiben, was du in Onlook gestalten möchtest.
3. Beantworte Rückfragen des Agenten und warte, bis der Entwurf erstellt ist.
4. Klicke auf einzelne Frames, um sie als Kontext für Folge-Prompts auszuwählen, oder doppelklicke auf ein bestimmtes Element, um den Inline-Chat zu öffnen und die KI gezielt dieses Element bearbeiten zu lassen.
5. Entwickle weitere Ideen für ein oder mehrere Designs, bis du bereit bist, deine Arbeit mit Kolleginnen und Kollegen zu teilen.
6. Wähle den Frame aus, den du teilen möchtest, und bitte den Agenten, ihn für den Export in ein Artifact umzuwandeln.
7. Exportiere das Artifact über die Export-Schaltfläche oben rechts im Frame als HTML/CSS oder als PNG.
8. Füge das exportierte Artifact in Slack, per E-Mail oder in einem beliebigen Messenger ein.


## Unser Tech-Stack

| Ebene | Stack |
|---|---|
| Desktop | [Electron](https://www.electronjs.org/) · [React 19](https://react.dev/) · [Astryx](https://astryx.atmeta.com/) (Designsystem)· [React Flow](https://reactflow.dev/) · [Zustand](https://zustand.docs.pmnd.rs/) · [CodeMirror](https://codemirror.net/) |
| Dein Projekt | [Git](https://git-scm.com/) für die direkte Arbeit am Repo · [node-pty](https://github.com/microsoft/node-pty) zum Ausführen von Dev-Server und Shells |
| Tooling | [Bun](https://bun.sh/) · [Turborepo](https://turbo.build/) · Nutzungsanalysen (siehe [Nutzungsdaten](#usage-data)) |
| Export | HTML · PNG & JPEG ([Electron capturePage](https://www.electronjs.org/docs/latest/api/web-contents#contentscapturepagerect-opts)) · PDF ([Electron printToPDF](https://www.electronjs.org/docs/latest/api/web-contents#contentsprinttopdfoptions)) & [pdf-lib](https://pdf-lib.js.org/) |


## Mitwirken

Wenn du einen Verbesserungsvorschlag hast, forke bitte das Repository und erstelle einen Pull Request. Du kannst dir auch die [offenen Issues](https://github.com/onlook-dev/onlook/issues) ansehen.

Hinweise zur Mitarbeit und den Verhaltenskodex findest du in [CONTRIBUTING.md](CONTRIBUTING.md).

Um ein Sicherheitsproblem zu melden, folge bitte [SECURITY.md](SECURITY.md), anstatt ein öffentliches Issue zu eröffnen.

#### Mitwirkende

<a href="https://github.com/onlook-dev/onlook/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=onlook-dev/onlook" />
</a>

## Kontakt

- Kontaktiere uns: [Discord](https://discord.gg/hERDfFZCsH) - [E-Mail](mailto:contact@onlook.com)
- Updates: [Twitter](https://twitter.com/onlookdev) - [LinkedIn](https://www.linkedin.com/company/onlook/) - [YouTube](https://youtube.com/@onlookdev) - [Substack](https://onlook.substack.com/)
- Projekt: [https://github.com/onlook-dev/onlook](https://github.com/onlook-dev/onlook)
- Website: [https://onlook.com](https://onlook.com/?utm_source=github&utm_medium=readme&utm_campaign=github)

## Auf der Suche nach einer früheren Version von Onlook?

- **Onlook v1 (Web):** Die browserbasierte Version befindet sich im [`v1`-Branch](https://github.com/onlook-dev/onlook/tree/v1) dieses Repositories.
- **Onlook Desktop (Electron, Original):** Die erste Desktop-Version findest du unter [onlook-dev/desktop](https://github.com/onlook-dev/desktop).

## Nutzungsdaten

Onlook erfasst Produkt-Nutzungsanalysen, um die App weiter zu verbessern. In der offiziellen Download-Version sind diese standardmäßig aktiviert; ein Build aus dem Quellcode fragt zunächst nach. Du kannst sie in den Einstellungen deaktivieren oder `STUDIO_TELEMETRY=0` setzen, um ohne Telemetrie zu starten oder zu bauen. Weitere Details findest du in der [Datenschutzerklärung](https://www.onlook.com/privacy-policy).

## Lizenz

Der Quellcode von Onlook steht unter der Apache 2.0-Lizenz. Einzelheiten findest du in [LICENSE](LICENSE).

Die Lizenz gilt für den Quellcode, nicht für jedes Asset in diesem Repository. Die Icons von Onlook stammen von [Central Icons](https://iconists.co/central) von Iconists. Sie sind für Onlook zur Nutzung im eigenen Produkt lizenziert; diese Lizenz erstreckt sich nicht auf Forks. Markenkennzeichen von Onlook, DMG-Grafiken und Sounds sind ebenfalls nicht abgedeckt. Siehe [ASSETS.md](ASSETS.md) dafür, was abgedeckt ist und was bei einem Fork ersetzt werden muss, sowie [NOTICE](NOTICE) für Hinweise zu Drittanbietern.

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-0A66C2?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0yMC40NSAyMC40NWgtMy41NnYtNS41N2MwLTEuMzMtLjAyLTMuMDQtMS44NS0zLjA0LTEuODUgMC0yLjEzIDEuNDUtMi4xMyAyLjk0djUuNjdIOS4zNVY5aDMuNDF2MS41NmguMDVjLjQ4LS45IDEuNjQtMS44NSAzLjM3LTEuODUgMy42IDAgNC4yNyAyLjM3IDQuMjcgNS40NnY2LjI4ek01LjM0IDcuNDNhMi4wNiAyLjA2IDAgMSAxIDAtNC4xMyAyLjA2IDIuMDYgMCAwIDEgMCA0LjEzek03LjEyIDIwLjQ1SDMuNTZWOWgzLjU2djExLjQ1ek0yMi4yMiAwSDEuNzdDLjc5IDAgMCAuNzcgMCAxLjczdjIwLjU0QzAgMjMuMjMuNzkgMjQgMS43NyAyNGgyMC40NWMuOTggMCAxLjc4LS43NyAxLjc4LTEuNzNWMS43M0MyNCAuNzcgMjMuMiAwIDIyLjIyIDB6Ii8+PC9zdmc+
[linkedin-url]: https://www.linkedin.com/company/onlook
[twitter-shield]: https://img.shields.io/badge/-X-000000?style=flat-square&logo=x&logoColor=white
[twitter-url]: https://x.com/onlookdev
[discord-shield]: https://img.shields.io/badge/-Discord-black?style=flat-square&logo=discord&logoColor=white&color=5865F2
[discord-url]: https://discord.gg/hERDfFZCsH
[youtube-shield]: https://img.shields.io/badge/-YouTube-black?style=flat-square&logo=youtube&logoColor=white&color=FF0000
[youtube-url]: https://www.youtube.com/@onlookdev
[substack-shield]: https://img.shields.io/badge/-Substack-black?style=flat-square&logo=substack&logoColor=white&color=FF6719
[substack-url]: https://onlook.substack.com
