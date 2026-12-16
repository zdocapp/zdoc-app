<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/header-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/header-light.png">
    <img src="./docs/images/header-light.png" alt="Plain Week: Ihre Woche, schlicht und einfach. Ein minimalistischer Wochenplaner mit Aufgabenliste." width="100%">
  </picture>
</p>

<p align="center">
  <strong>Ihre Woche, schlicht und einfach.</strong><br>
  <strong>Eine Woche auf einem Bildschirm. Local-first und privat: kein Konto erforderlich, Ihre Aufgaben bleiben in Ihrem Browser und die App funktioniert offline. Kostenlos und unter MIT-Lizenz.</strong><br>
  Kostenlos im Browser und auf Ihrem eigenen Server; die geräteübergreifende Synchronisierung auf plainweek.eu ist für bis zu 5 neue Aufgaben pro Woche kostenlos, und ein Tarif hebt dieses Limit auf.
</p>

<p align="center">
  <img src="./docs/images/promo-loop.gif" alt="Plain Week in Aktion: Aufgaben direkt in die Wochentage eintippen und per Drag-and-drop zwischen den Tagen verschieben" width="100%">
</p>

<p align="center">
  <a href="https://zdoc.app/de/victor-falcon/plain-week">Deutsch</a> |
  <a href="https://zdoc.app/es/victor-falcon/plain-week">Español</a> |
  <a href="https://zdoc.app/fr/victor-falcon/plain-week">Français</a> |
  <a href="https://zdoc.app/ja/victor-falcon/plain-week">日本語</a> |
  <a href="https://zdoc.app/ko/victor-falcon/plain-week">한국어</a> |
  <a href="https://zdoc.app/pt/victor-falcon/plain-week">Português</a> |
  <a href="https://zdoc.app/ru/victor-falcon/plain-week">Русский</a> |
  <a href="https://zdoc.app/zh/victor-falcon/plain-week">中文</a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/victor-falcon/plain-week" alt="Lizenz: MIT"></a>
  <a href="https://github.com/victor-falcon/plain-week/releases/latest"><img src="https://img.shields.io/github/v/release/victor-falcon/plain-week" alt="Neueste Version"></a>
  <a href="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml"><img src="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml/badge.svg?branch=main" alt="Tests"></a>
  <a href="https://github.com/victor-falcon/plain-week/pkgs/container/plain-week"><img src="https://img.shields.io/badge/ghcr.io-victor--falcon%2Fplain--week-2496ED?logo=docker&amp;logoColor=white" alt="Docker-Image auf GHCR"></a>
</p>

## Erste Schritte

- 🌐 **Jetzt direkt nutzen unter [plainweek.eu](https://plainweek.eu).** Öffnen und sofort planen, keine Registrierung erforderlich.
- 🐳 **Mit Docker ausführen.** Ein Container, SQLite auf einem Volume, keine weiteren Dienste. Öffnen Sie anschließend http://localhost:8080.

    ```sh
    docker run -d -p 127.0.0.1:8080:8080 -v plainweek-storage:/app/storage \
      -e APP_URL=http://localhost:8080 -e APP_KEY="base64:$(openssl rand -base64 32)" \
      ghcr.io/victor-falcon/plain-week:latest
    ```

- 🚀 **Auf [Coolify](https://coolify.io) bereitstellen.** Erstellen Sie eine **Docker Compose Empty**-Ressource, fügen Sie
  [die Vorlage](https://raw.githubusercontent.com/victor-falcon/plain-week/main/deploy/coolify/plain-week.yaml) ein, legen Sie die
  Domain des `plainweek`-Dienstes fest und starten Sie das Deployment ([Details](./docs/self-hosting.md#coolify)).

> ⭐ **Wenn Ihnen Plain Week gefällt, hilft ein Stern anderen, das Projekt zu finden.** Ideen, Fragen oder Feedback? Schauen Sie in den
> [GitHub Discussions](https://github.com/victor-falcon/plain-week/discussions) vorbei.

## Funktionen

- ⚡ **Schnelle Eingabe.** Auf eine leere Zeile klicken, tippen, Enter drücken, weitertippen. „17:30 Gym“ setzt die Uhrzeit automatisch.
- 🔁 **Wiederkehrende Aufgaben.** Wiederholung alle N Tage, wöchentlich an beliebigen Wochentagen oder monatlich an einem bestimmten Tag, optional mit Enddatum.
  Ändern oder verschieben Sie ein einzelnes Ereignis oder dieses und alle folgenden.
- 🎨 **Farben, Notizen und Unteraufgaben.** Acht Farben, Klartextnotizen und eine Checkliste – alles in einem Aufgabendialog.
- ↔️ **Drag-and-drop.** Innerhalb eines Tages neu anordnen, zwischen Tagen und nach „Irgendwann“ verschieben oder an den Bildschirmrand ziehen, um eine Aufgabe in
  eine andere Woche zu senden. Per Maus, Touch und Tastatur.
- 🖱️ **Rechtsklick für alles Weitere.** Ein Kontextmenü zum Einfärben, Duplizieren, Löschen oder Verschieben einer Aufgabe auf morgen, nächste Woche oder
  „Irgendwann“ – inklusive Rückgängig-Funktion.
- ⌨️ **Tastenkürzel.** h / j / k / l oder die Pfeiltasten zum Bewegen, H / L oder Shift ← / → zum Wechseln der Wochen, T für den Sprung zurück zu heute.
- 📴 **Offline-first und installierbar.** Daten liegen in IndexedDB; die App lädt und funktioniert ohne Internetverbindung und lässt sich
  als App (PWA) installieren.
- 🔄 **Optionales Konto und Synchronisierung.** Starten Sie als Gast, vollständig lokal. Erstellen Sie ein Konto auf Ihrem eigenen Server oder auf
  [plainweek.eu](https://plainweek.eu) (kostenlos für 5 neue Aufgaben pro Woche, unbegrenzt mit einem Tarif), um zwischen Geräten zu synchronisieren;
  Ihre lokalen Aufgaben werden dabei übernommen.
- 📦 **Export und Import.** Mit einem Konto können Sie alle Ihre Aufgaben unter Einstellungen › Daten als JSON herunterladen und auf
  jeder beliebigen Instanz wiederherstellen.
- 🌗 **Heller und dunkler Modus, Rechts-nach-links-Layouts.**
- 🏠 **Self-Hosting in einem Container.** Ein Docker-Image auf GHCR, eine Coolify-Vorlage, SQLite und keine weiteren
  Dienste.

![Plain Week: die Wochenansicht im hellen Modus](./docs/images/desktop-light.png)

| Dunkler Modus                                                              | Aufgabendialog                                               |
| -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| ![Die Wochenansicht im dunklen Modus](./docs/images/desktop-dark.png)      | ![Der Aufgabendialog](./docs/images/dialog-light.png)        |

| Alle N Tage wiederholen                                                    | Rechtsklickmenü                                              |
| -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| ![Die Wiederholungsoptionen einer Aufgabe](./docs/images/repeat-light.png) | ![Das Kontextmenü der Aufgabe](./docs/images/context-menu-light.png) |

| Export und Import                                                            | Aufgabendialog, dunkel                                             |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| ![Einstellungen › Daten: Export und Import](./docs/images/settings-data-light.png) | ![Der Aufgabendialog im dunklen Modus](./docs/images/dialog-dark.png) |

| Smartphone, hell                                                           | Smartphone, dunkel                                                          |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| <img src="./docs/images/mobile-light.png" alt="Smartphone, hell" width="300"> | <img src="./docs/images/mobile-dark.png" alt="Smartphone, dunkel" width="300"> |

## Lokale Entwicklung

Voraussetzungen: PHP 8.3+ (8.5 empfohlen), Composer, bun 1.3+ und Node.js 24+.

```sh
git clone https://github.com/victor-falcon/plain-week.git
cd plain-week
composer setup      # install dependencies, create .env, generate key, migrate SQLite, build assets
composer run dev    # serve the app, queue worker, logs and Vite
```

Öffnen Sie anschließend http://127.0.0.1:8000.

Führen Sie vor dem Pushen dieselben Prüfungen wie die CI aus:

```sh
composer ci:check   # JS lint/format, TS types, JS tests, Pint, PHPStan, Pest
bun run build       # production assets
```

## Self-Hosting

Ein Container, SQLite auf einem Volume, keine weiteren Dienste: Der `docker run`-Befehl unter [Erste Schritte](#get-started) genügt
vollkommen. Außerdem gibt es eine [Coolify](https://coolify.io)-Vorlage, eine `docker-compose.yml` für beliebige Server, eine
Anleitung für den Betrieb ohne Docker sowie eine Übersicht aller Umgebungsvariablen (E-Mail, Google Calendar, Benachrichtigungen): siehe
[docs/self-hosting.md](./docs/self-hosting.md).

## Dokumentation

Siehe [docs/](./docs/README.md) für die Architektur (Offline-first und den Sync-Vertrag), den Styleguide, den Tech-Stack
und die Konventionen sowie [CHANGELOG.md](./CHANGELOG.md) für die Änderungen jeder Version.

## Lizenz

[MIT](./LICENSE)
