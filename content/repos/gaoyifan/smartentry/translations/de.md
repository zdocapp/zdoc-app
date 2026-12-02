# Smartentry

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/smartentry) | 
[English](https://zdoc.app/en/gaoyifan/smartentry) | 
[Español](https://zdoc.app/es/gaoyifan/smartentry) | 
[français](https://zdoc.app/fr/gaoyifan/smartentry) | 
[日本語](https://zdoc.app/ja/gaoyifan/smartentry) | 
[한국어](https://zdoc.app/ko/gaoyifan/smartentry) | 
[Português](https://zdoc.app/pt/gaoyifan/smartentry) | 
[Русский](https://zdoc.app/ru/gaoyifan/smartentry) | 
[中文](https://zdoc.app/zh/gaoyifan/smartentry)

Smartentry ist ein generischer, sofort einsatzbereiter Docker-Entrypoint, der als einzelnes Shell-Skript implementiert ist: `smartentry.sh`. Es stellt deinen Container zur Laufzeit aus einem „assets“-Verzeichnis zusammen – inklusive Templating, Patching, Volume-Initialisierung und Berechtigungsabgleich.

- Lizenz: MIT (siehe `LICENSE`)
- Hauptprogramm: `smartentry.sh`
- Optionaler CI-Helfer für Maintainer: `smartentry-build` (verwendet in `.github/workflows/build.yml`)

---

## Was Smartentry leistet

Beim Container-Start kann Smartentry:
- Umgebungsvariablen aus einer `env`-Datei laden (mit optionalen Überschreibungen) und erforderliche Variablen prüfen.
- Eine `rootfs/`-Vorlage nach `/` materialisieren, mit Variablensubstitution von `{{VARNAME}}` aus der Umgebung.
- `patch`/Diff-Dateien aus `patch/` entweder zur Build-Zeit oder zur Laufzeit anwenden.
- Persistente Volumes beim ersten Start aus einem Archiv initialisieren und optional Eigentümerrechte korrigieren.
- Dateimodi und Eigentümerschaft anhand einer erfassten `chmod.list` abgleichen.
- Optionale Hooks vor dem Templating und vor dem Ausführen des Hauptprozesses ausführen.
- Dein Hauptprogramm als bestimmter Benutzer oder UID/GID ausführen.

All dies wird über Umgebungsvariablen (siehe unten) und ein Assets-Verzeichnis (Standard `/opt/smartentry/HEAD`) gesteuert.

## Schnellstart

Minimales Dockerfile:

```Dockerfile
FROM debian:bookworm
COPY smartentry.sh /sbin/smartentry.sh
ENV ASSETS_DIR=/opt/smartentry/HEAD
ENTRYPOINT ["/sbin/smartentry.sh"]
CMD ["run"]
```

Beispiel für gemountete oder ins Image eingebettete Assets:

```
/opt/smartentry/HEAD/
  env
  rootfs/
    etc/myapp/config.yaml   # may contain {{MYAPP_PORT}}
  run                       # executable main program
  pre-entry.sh              # optional
  pre-run                   # optional
  patch/                    # optional (runtime or build-time)
  volumes.list              # optional
```

Ausführen:

```bash
docker run --rm \
  -e MYAPP_PORT=8080 \
  -v $(pwd)/assets:/opt/smartentry/HEAD \
  smartentry/debian:bookworm
```

## Vorgefertigte Images

Dieses Repository veröffentlicht vorgefertigte Images über GitHub Actions (siehe `.github/workflows/build.yml`). Die Images sind als `smartentry/<base>:<tag>` getaggt (z. B. `smartentry/debian:bookworm`) und werden neu gebaut, wenn Upstream-Tags aktualisiert werden. Diese Images enthalten `smartentry.sh` als Entrypoint und eignen sich direkt für die Verwendung mit einem `ASSETS_DIR`-Volume.

## Aufbau des Assets-Verzeichnisses

- `env`: Umgebungskonfiguration (siehe nächste Abschnitte)
- `rootfs/`: Vorlagenbaum, der nach `/` kopiert wird (mit Templating)
- `patch/`: Unified-Diff-Dateien, die auf `/` angewendet werden (Build-Zeit oder Laufzeit)
- `pre-entry.sh`: wird vor dem Templating eingelesen (`source`)
- `pre-run`: wird unmittelbar vor dem Hauptprogramm ausgeführt
- `run`: Hauptprogramm, das durch `CMD ["run"]` aufgerufen wird
- `volumes.list`: durch Zeilenumbrüche getrennte Liste von Pfaden zum Archivieren/Wiederherstellen
- Zur Build-Zeit generiert (optional):
  - `checklist.md5`: Prüfsummenliste zum Erhalt von Benutzeränderungen
  - `chmod.list`: erfasste Dateimodi und Eigentümerdaten
  - `volumes.tar`: Archiv der aufgelisteten Volumes

Der Standard-Basispfad ist `ASSETS_DIR=/opt/smartentry/HEAD` (konfigurierbar).

## Laufzeitablauf (Build- vs. Run-Modus)

Smartentry unterstützt zwei Eintrittsmodi:

- Build-Modus: `smartentry.sh build`
  - Optional `checklist.md5` aus vorhandenen Zieldateien generieren, um Benutzeränderungen zu bewahren
  - `chmod.list` erfassen, wenn `ENABLE_CHMOD_AUTO_FIX=true`
  - Build-Time-Patching anwenden (`PATCH_MODE=buildtime`)
  - Pfade aus `volumes.list` an `volumes.tar` anhängen

- Run-Modus (Standard): `smartentry.sh run [args...]` oder `smartentry.sh <command>`
  - Ersten Start über `INITIALIZED_FLAG` erkennen
  - `pre-entry.sh` einlesen (`source`)
  - `env` laden/prüfen, Vorlage (`rootfs/`) und Runtime-Patching anwenden
  - Volumes initialisieren und Eigentümerschaft korrigieren, falls aktiviert
  - `chmod`/`chown`-Korrekturen aus `chmod.list` anwenden
  - `pre-run` ausführen (falls aktiviert), dann das Hauptprogramm oder den übergebenen Befehl per `exec` starten

## Hooks und Skripte

- `BUILD_SCRIPT` (`$ASSETS_DIR/build`): optionales Skript, das im Build-Modus vor anderen Schritten ausgeführt wird.
- `PRE_ENTRY_SCRIPT` (`$ASSETS_DIR/pre-entry.sh`): wird zur Laufzeit vor dem Templating eingelesen.
- `PRE_RUN_SCRIPT` (`$ASSETS_DIR/pre-run`): wird unmittelbar vor dem Hauptprogramm ausgeführt.
- `RUN_SCRIPT` (`$ASSETS_DIR/run`): Hauptprogramm bei Verwendung von `CMD ["run"]`.

Aktivieren/deaktivieren mit `ENABLE_PRE_RUN_SCRIPT` usw. (siehe Schalter unten).

---

## Laden der Umgebung und erforderliche Variablen

- `ENV_FILE` ist standardmäßig `$ASSETS_DIR/env`.
- Zeilen mit `KEY=VALUE` exportieren Variablen (sofern nicht `ENABLE_OVERRIDE_ENV=false` gesetzt und die Variable bereits in der Umgebung definiert ist).
- Zeilen mit nur `KEY` deklarieren erforderliche Variablen. Wenn `ENABLE_MANDATORY_CHECK_ENV=true` gesetzt ist, beendet sich Smartentry, falls eine erforderliche Variable fehlt.

Tipp: Du kannst `.env`-ähnliche Dateien per Bind-Mount an `$ASSETS_DIR/env` bereitstellen.

---

## Templating (`{{VAR}}`) und Variablenerkennung

- Dateien, die von `rootfs/` nach `/` kopiert werden, durchlaufen eine Zeichenkettenersetzung: jedes `{{VARNAME}}` wird durch den Wert von `$VARNAME` ersetzt.
- Die Ersetzung behandelt `/` wörtlich, um Pfade nicht zu beschädigen.
- Variablen ohne Wert werden durch eine leere Zeichenkette ersetzt.
- Ein Hilfsskript listet alle in Vorlagen referenzierten Variablen auf:

  ```bash
  tools/get_template_variable.sh /path/to/rootfs
  ```

## Patching (Build-Zeit vs. Laufzeit)

- Speichere zu GNU `patch` kompatible Diffs unter `patch/` mit Zielpfaden relativ zu `/`. Smartentry führt für jede Datei `patch <destination> <diff-file>` aus; der Diff muss daher beschreiben, wie die vorhandene Zieldatei transformiert wird.
- Wähle den Anwendungszeitpunkt mit `PATCH_MODE`:
  - `buildtime`: wird von `smartentry.sh build` angewendet
  - `runtime`: wird bei jedem Container-Start angewendet
- Beispielstruktur:

  ```
  patch/
    etc/myapp/config.yaml.diff
    usr/local/bin/tool.sh.patch
  ```

- So erstellst du einen Diff aus einer geänderten Datei:

  ```bash
  diff -u /etc/myapp/config.yaml new-config.yaml > patch/etc/myapp/config.yaml.diff
  ```

## Benutzeränderungen bewahren (Prüfsummen)

- Wenn `ENABLE_KEEP_USER_MODIFICATION=true` und `checklist.md5` vorhanden ist, überschreibt Smartentry eine Zieldatei nur, wenn ihre Prüfsumme noch mit dem erfassten Wert übereinstimmt (d. h. der Benutzer sie nicht geändert hat). Neue Dateien werden immer erstellt.
- `checklist.md5` im Build-Modus generieren: Für jede Datei unter `rootfs/` wird die Prüfsumme des Zielpfads erfasst, falls dieser existiert.

## Volume-Initialisierung und Berechtigungen

- Liste zu persistierende Pfade in `volumes.list` auf. Im Build-Modus wird jeder Pfad an `volumes.tar` angehängt.
- Beim ersten Start wird ein aufgelisteter Pfad aus `volumes.tar` entpackt, wenn er leer ist oder fehlt (oder wenn `ENABLE_FORCE_INIT_VOLUMES_DATA=true`).
- Eigentümerkorrekturen für Nicht-Root-Benutzer:
  - `ENABLE_FIX_OWNER_OF_VOLUMES=true` ändert den Eigentümer des obersten Pfads
  - `ENABLE_FIX_OWNER_OF_VOLUMES_DATA=true` ändert die Eigentümerschaft rekursiv

## Abgleich von Dateimodi und Eigentümerschaft

- Wenn `ENABLE_CHMOD_AUTO_FIX=true` im Build-Modus aktiv ist, erfasst Smartentry Dateimodus, Eigentümer und Gruppe in `chmod.list` für alle Dateien/Verzeichnisse unter `rootfs/`, die am Zielort existieren.
- Zur Laufzeit mit `ENABLE_CHMOD_FIX=true` wendet es die erfassten Modi und Eigentümerrechte an, wo die Pfade existieren.

## Benutzer- und Home-Verzeichnis-Zuordnung

Du kannst das Hauptprogramm ausführen als:
- Eine bestimmte UID (`DOCKER_UID`): Smartentry ordnet einen `passwd`-Eintrag zu oder erstellt ihn.
- Einen bestimmten Benutzernamen (`DOCKER_USER`): Smartentry löst UID/GID auf.
- Standard: root (UID/GID 0).

`DOCKER_HOME` kann überschrieben werden; Smartentry aktualisiert `/etc/passwd`, um das neue Home-Verzeichnis für den gewählten Benutzer abzubilden.

## Härtung der Umgebung (optionales Unset)

Setze `ENABLE_UNSET_ENV_VARIBLES=true`, um die Umgebung vor dem Ausführen des Hauptprogramms zu bereinigen und nur `TERM`, `PATH`, `HOME` und `SHLVL` beizubehalten.

Verwende dies, um das versehentliche Durchsickern von Build-Time-Secrets in die Laufzeit zu verringern.

## Konfigurationsreferenz (Tabellen)

### Basispfade und Dateien

| Variable | Standard |
|---|---|
| `ASSETS_DIR` | `/opt/smartentry/HEAD` |
| `ENV_FILE` | `$ASSETS_DIR/env` |
| `ROOTFS_DIR` | `$ASSETS_DIR/rootfs` |
| `PATCH_DIR` | `$ASSETS_DIR/patch` |
| `PATCH_MODE` | `buildtime` (oder `runtime`) |
| `CHECKLIST_FILE` | `$ASSETS_DIR/checklist.md5` |
| `CHMOD_FILE` | `$ASSETS_DIR/chmod.list` |
| `RUN_SCRIPT` | `$ASSETS_DIR/run` |
| `BUILD_SCRIPT` | `$ASSETS_DIR/build` |
| `PRE_ENTRY_SCRIPT` | `$ASSETS_DIR/pre-entry.sh` |
| `PRE_RUN_SCRIPT` | `$ASSETS_DIR/pre-run` |
| `VOLUMES_LIST` | `$ASSETS_DIR/volumes.list` |
| `VOLUMES_ARCHIVE` | `$ASSETS_DIR/volumes.tar` |
| `INITIALIZED_FLAG` | `/var/run/smartentry.initialized` |
| `DOCKER_SHELL` | `/bin/bash` |

### Funktionsschalter

| Variable | Standard |
|---|---|
| `ENABLE_OVERRIDE_ENV` | `false` |
| `ENABLE_KEEP_USER_MODIFICATION` | `true` |
| `ENABLE_CHMOD_AUTO_FIX` | `true` |
| `ENABLE_INIT_VOLUMES_DATA` | `true` |
| `ENABLE_ROOTFS` | `true` |
| `ENABLE_PATCH` | `true` |
| `ENABLE_CHMOD_FIX` | `true` |
| `ENABLE_UNSET_ENV_VARIBLES` | `true` |
| `ENABLE_PRE_RUN_SCRIPT` | `true` |
| `ENABLE_FORCE_INIT_VOLUMES_DATA` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES_DATA` | `false` |
| `ENABLE_MANDATORY_CHECK_ENV` | `true` |

### Benutzerauswahl

| Variable |
|---|
| `DOCKER_UID` |
| `DOCKER_GID` |
| `DOCKER_USER` |
| `DOCKER_HOME` |

## Beispielprojekte

- Echte Anwendungen von Smartentry-Images durchsuchen: [GitHub-Suche](https://github.com/search?q=%2F%5EFROM+smartentry%2F+path%3A**%2FDockerfile)

## Wartungshinweis: CI-Helfer

Für Repository-Maintainer orchestriert ein kleines Python-Hilfsprogramm (`smartentry-build`) differenzielle Multi-Arch-Builds in der CI. Es wird von der in `.github/workflows/build.yml` definierten GitHub Action verwendet. Endnutzer von `smartentry.sh` benötigen diesen Helfer nicht.

## Lizenz

MIT-Lizenz. Siehe `LICENSE`.
