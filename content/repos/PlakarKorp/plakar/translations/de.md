<div align="center">

<img src="./docs/banner.png" alt="Plakar: Open-Source-Backup-Engine" />

# Plakar: Open-Source-Backup-Engine

**Verschlüsselt, dedupliziert, verifizierbar und skalierbar.**

Sichern Sie alles, speichern Sie überall, stellen Sie überall wieder her – mit Zero-Trust-Verschlüsselung und ohne Vendor-Lock-in.

[![Join our Discord community](https://img.shields.io/badge/Discord-Join%20Us-purple?logo=discord&logoColor=white&style=for-the-badge)](https://discord.gg/uuegtnF2Q5)
[![Subscribe on YouTube](https://img.shields.io/badge/YouTube-Subscribe-red?logo=youtube&logoColor=white&style=for-the-badge)](https://www.youtube.com/@PlakarKorp)
[![Join our Subreddit](https://img.shields.io/badge/Reddit-Join%20r%2Fplakar-orange?logo=reddit&logoColor=white&style=for-the-badge)](https://www.reddit.com/r/plakar/)

[Deutsch](https://www.readme-i18n.com/PlakarKorp/plakar?lang=de) |
[Español](https://www.readme-i18n.com/PlakarKorp/plakar?lang=es) |
[français](https://www.readme-i18n.com/PlakarKorp/plakar?lang=fr) |
[日本語](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ja) |
[한국어](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ko) |
[Português](https://www.readme-i18n.com/PlakarKorp/plakar?lang=pt) |
[Русский](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ru) |
[中文](https://www.readme-i18n.com/PlakarKorp/plakar?lang=zh)

</div>

## Was ist Plakar?

Plakar ist eine Open-Source-Backup-Lösung, die auf [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store) und [ptar](https://www.plakar.io/posts/2025-06-27/it-doesnt-make-sense-to-wrap-modern-data-in-a-1979-format-introducing-.ptar/) basiert. Sie erstellt Snapshots Ihrer Daten, speichert sie in einem verschlüsselten und deduplizierten Store und ermöglicht es Ihnen, sie später zu inspizieren, zu verifizieren und wiederherzustellen.

Plakar wird seit März 2021 offen entwickelt. Releases sind auf der [Releases-Seite](https://github.com/PlakarKorp/plakar/releases) aufgeführt, mit den Änderungsnotizen in [CHANGELOG.md](./CHANGELOG.md).

Plakar speichert Backups in einem [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store), einem unveränderlichen Open-Source-Datenspeicher, der die Umsetzung fortschrittlicher Datenschutzszenarien ermöglicht.

Über [Integrationen](https://www.plakar.io/integrations) kann Plakar neben regulären Dateien auch Datenbanken, Kubernetes-Workloads, Object Stores und weitere Quellen sichern und wiederherstellen.

Was Plakar auszeichnet:

- Snapshots sind durchsuchbar: Sie können ihren Inhalt einsehen, zwei Snapshots vergleichen oder eine einzelne Datei wiederherstellen, ohne den Rest zu berühren;
- Jeder Snapshot lässt sich unabhängig verifizieren, ohne etwas wiederherzustellen;
- Backups werden dedupliziert und komprimiert, sodass das Aufbewahren vieler Snapshots die Speicherkosten nicht vervielfacht;
- Die Verschlüsselung umfasst sowohl Daten als auch Metadaten, mit einer [auditierten Kryptografie-Implementierung](https://www.plakar.io/posts/2025-02-28/audit-of-plakar-cryptography/);
- Plakar lässt sich über Integrationen für zusätzliche Quellen, Speicher-Backends und Ziele erweitern.

Plakar kann über die Befehlszeile oder über die integrierte Web-UI genutzt werden.

## Schnellstart

```sh
# Install (macOS, Linux)
brew install plakar

# Create a local repository
plakar at /var/backups create

# Back up a directory
plakar at /var/backups backup /etc

# List snapshots
plakar at /var/backups ls

# Restore a snapshot
plakar at /var/backups restore -to /tmp/restore <snapshot-id>

# Open the web UI
plakar at /var/backups ui
```

Vorkompilierte Binärdateien und ein Debian/Ubuntu-apt-Repository sind ebenfalls verfügbar: siehe [Installation](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/). Für eine vollständige Einführung siehe die [Schnellstart-Anleitung](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup).

## Auf S3 sichern

Ein Store kann direkt in jedem S3-kompatiblen Bucket liegen:

```sh
plakar pkg add s3
plakar store add mybucket location=s3://<endpoint>/<bucket> access_key=<key-id> secret_access_key=<secret>
plakar at @mybucket create
plakar at @mybucket backup /etc
```

Vorkompilierte Pakete erfordern `plakar login`. Ohne Konto baut `plakar pkg build s3` die Open-Source-Integration aus dem Quellcode. Siehe die [S3-Integrationsseite](https://www.plakar.io/docs/community/v1.1.0/integrations/s3/).

## Installation

### Homebrew

```sh
brew install plakar
```

### Debian und Ubuntu

Plakar stellt ein apt-Repository bereit. Die Einrichtungsbefehle finden Sie in der [Installationsanleitung](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/).

### Vorkompilierte Binärdateien

Laden Sie eine Binärdatei für Ihre Plattform herunter: https://www.plakar.io/download

### Aus dem Quellcode kompilieren

Plakar erfordert Go 1.23.3 oder höher.

```sh
go install github.com/PlakarKorp/plakar@latest
```

`@latest` installiert das neueste Release, das die Web-UI enthält. Ein Build des `main`-Branches enthält sie nicht: Bei `go install github.com/PlakarKorp/plakar@main` oder `make` in einem Klon liefert `plakar ui` die API und eine Seite aus, die erklärt, wie man die UI erhält. Um die UI in einem Klon zu bauen, führen Sie `make ui` vor `make` aus; dies erfordert Node.js und pnpm.

## Mehr mit Plakar

**Archive.** Sie können einen oder mehrere Snapshots mit `plakar ptar` als `.ptar`-Archiv exportieren. Eine `.ptar`-Datei ist ein eigenständiges, dedupliziertes, komprimiertes und verschlüsseltes Archiv.

**Integrationen.** Plakar unterstützt weitere Backup-Quellen und Speicher-Backends über seinen Paketmanager. Verfügbare Integrationen umfassen PostgreSQL, MySQL, etcd, Kubernetes, S3-kompatible Object Stores und mehr.

```sh
plakar pkg add <integration>
```

**Verteilte Stores.** Kloset-Stores können standortübergreifend synchronisiert werden, um 3-2-1-Backup-Strategien oder fortgeschrittenere Push-, Pull- und Sync-Workflows über heterogene Umgebungen hinweg umzusetzen.

```sh
plakar at /var/backups sync to @s3
```

**Aufbewahrung.** `plakar at @mybucket prune -days 7 -per-day 1 -months 12 -per-month 1` behält einen Snapshot pro Tag für eine Woche und einen pro Monat für ein Jahr. Der Befehl zeigt lediglich an, was gelöscht würde, bis Sie `-apply` hinzufügen. `plakar maintenance` gibt anschließend nach einer Verzögerung von 7 Tagen den Speicherplatz frei.

**Geplante Backups.** Plakar läuft nicht als Daemon. Um Backups nach Zeitplan auszuführen, starten Sie `plakar backup` über einen systemd-Timer oder cron. Siehe [Backups planen](https://www.plakar.io/docs/community/v1.1.0/guides/setup-scheduler-daily-backups/).

```sh
0 2 * * * /usr/local/bin/plakar at /var/backups backup /etc
```

**Wo wiederhergestellte Dateien landen.** `restore -to` schreibt den Inhalt des gesicherten Pfads direkt in das Zielverzeichnis. Wurde der Snapshot von `/etc` erstellt, liefert `plakar at /var/backups restore -to /tmp/restore <id>` `/tmp/restore/hosts` und nicht `/tmp/restore/etc/hosts`. Um ein einzelnes Verzeichnis oder eine einzelne Datei wiederherzustellen, hängen Sie den Pfad an die Snapshot-ID an: `<id>:/etc/ssh`.

Die vollständige Liste unterstützter Workflows finden Sie in der [Dokumentation](https://www.plakar.io/docs/community).

## Dokumentation

https://www.plakar.io/docs/community

Die Dokumentation ist pro Minor-Release versioniert: Seiten unter `v1.1.0` decken jedes 1.1.x-Release ab, einschließlich des neuesten.

- [Schnellstart](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup)
- [Befehlsreferenz](https://www.plakar.io/docs/community/v1.1.0/references/commands)
- [Integrationen](https://www.plakar.io/integrations)

## Mitwirken und Probleme melden

Bitte lesen Sie die [Richtlinien zum Mitwirken](./CONTRIBUTING.md) und den [Verhaltenskodex](./CODE_OF_CONDUCT.md), bevor Sie einen Pull Request eröffnen.

Wenn Sie einen Fehler finden oder eine Änderung vorschlagen möchten, eröffnen Sie ein Issue:

https://github.com/PlakarKorp/plakar/issues

## Releases erstellen

Release-Tags enthalten die gebaute Web-UI, `main` hingegen nicht. Releases werden von einem `release/vX.Y`-Branch erstellt: Legen Sie ihn für eine neue Minor-Version von `main` aus an und verwenden Sie ihn für deren Patch-Releases weiter. So veröffentlichen Sie `vX.Y.Z`:

```sh
git switch release/vX.Y        # for vX.Y.0: git switch -c release/vX.Y main
# set version to "vX.Y.Z" in utils/utils.go
make release-ui
git commit -am "release vX.Y.Z"
git tag vX.Y.Z
git push origin release/vX.Y vX.Y.Z
```

Führen Sie `make release-ui` bei jedem Release aus, einschließlich Patch-Releases: Der Branch enthält bereits die UI des vorherigen Releases, und der Release-Workflow lehnt ein Tag ab, dessen UI nicht aus seinem eigenen `ui/web/src` gebaut wurde.

## Community

- [Discord](https://discord.gg/A2yvjS6r2C)
- [Reddit](https://www.reddit.com/r/plakar/)
- [YouTube](https://www.youtube.com/@PlakarKorp)

## Changelog

Versionshinweise und Änderungsverlauf finden Sie in [CHANGELOG.md](./CHANGELOG.md).
