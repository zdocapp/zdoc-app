<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/dsh-keelwatch) | 
[Español](https://zdoc.app/es/kute/dsh-keelwatch) | 
[Français](https://zdoc.app/fr/kute/dsh-keelwatch) | 
[日本語](https://zdoc.app/ja/kute/dsh-keelwatch) | 
[한국어](https://zdoc.app/ko/kute/dsh-keelwatch) | 
[Português](https://zdoc.app/pt/kute/dsh-keelwatch) | 
[Русский](https://zdoc.app/ru/kute/dsh-keelwatch) | 
[中文](https://zdoc.app/zh/kute/dsh-keelwatch)

# dsh-keelwatch

![Dashboard](https://kute.github.io/dsh-keelwatch/images/dashboard.png)

> Das obige Bild nutzt den Beispieldaten-Modus des Dashboards (`?demo=1`), um das Layout zu zeigen; eine Live-Seite zeigt deine eigenen Sitzungen an.

Keelwatch hilft dir, vor einem Upgrade von DeepSeek Harness (DSH) eine ganz praktische Frage zu beantworten: **Funktionieren die Tools, von denen deine Sitzungen abhängen, danach noch?** Version 2 kombiniert Live-Plugin-Monitoring mit einer lokalen CLI für Inspektion, Upgrade-Probeläufe und Wiederherstellung.

| Problem | Was du siehst | Was keelwatch tut |
|:---|:---|:---|
| Ein Plugin funktioniert stillschweigend nicht mehr | DSH startet problemlos, aber eine Fähigkeit fehlt | Liest das Ladeergebnis jedes Bundles aus und meldet genau das fehlgeschlagene Paket |
| Eine Sitzung verliert nach einem Upgrade ein Tool | Ein zuvor erfolgreicher Aufruf verschwindet oder ändert seine Struktur | Vergleicht frühere Direktaufrufe mit den Tool-Namen und Eingabeschemata im neuesten Request-Header |
| DSH kann nicht starten | GUI und Chat-Bericht sind nicht erreichbar | Prüft lokale Manifeste und Patches, vergleicht sie mit einem Checkpoint und kann die von Keelwatch verwaltete Konfiguration wiederherstellen |
| Upstream hat sich geändert, die nächste Neuinstallation schlägt fehl | Funktioniert heute, bricht nach einem Upgrade ab | Vergleicht deklarierte Abhängigkeitsbereiche mit der Registry und stuft den Drift ein (major / minor / patch) |
| Ein defektes Tool wird endlos wiederholt | Tokens verbrennen, Durchläufe werden langsam | Wendet optional einen Cooldown pro Sitzung und Tool an. Benutzerabbrüche und Brake-Ablehnungen sind ausgeschlossen |
| Token-Kosten sind ein Rätsel | Hohe Rechnungen, keine Zuordnung | Ordnet Surface-Tokens nach Quelle zu (`user` / `model` / `tool` / `plugin:xxx`) und listet die teuersten einzelnen Nachrichten auf |

## Zuerst: Was ist ein Bundle?

Ein DSH-**Profil** (`~/.dsh/profiles/<name>/`) ist eine Zusammenstellung aus Plugins. Die Einheit, die du installierst, ist ein **Bundle**: ein npm-Paket plus ein Konfigurations-Patch (`cordis.patch.yml`), der mehrere Plugin-*Zeilen* (`rows`) in dein Profil einfügt. „Ein Plugin ist kaputt“ kann also bedeuten, dass das Paket nicht geladen werden konnte oder eine Zeile falsch konfiguriert ist. Die Zeile `bundles:` im Bericht steht für die Paketebene, `row` für die Konfigurationsebene.

## Installation

```sh
# Choose one source. Use a separate profile for testing.
dsh plugin --profile keelwatch-verify add @kutebai/dsh-keelwatch

# Local tarball from npm pack or a release
dsh plugin --profile keelwatch-verify add ./kutebai-dsh-keelwatch-2.0.0.tgz

# Repository with prebuilt lib/
dsh plugin --profile keelwatch-verify add github:kute/dsh-keelwatch

# Local development (directory link; rebuild + restart after changes)
pnpm install --frozen-lockfile
pnpm build
dsh plugin --profile keelwatch-verify add "$PWD"
```

**Im DSH-Plugin-Marktplatz**: Es gibt keinen zentralen Index — füge diese URL unter Plugins → Discover → Add index source hinzu:

```
https://kute.github.io/dsh-keelwatch/index.json
```

Unterstützter DSH-Bereich: `>=0.3.0-rc.2 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`. Das Paket erfordert Node `>=22.19`. Die in der CI verwendeten DSH-Launcher erfordern `^24.22.3 || >=26.13.1`. Für DSH 0.2.x verwende Keelwatch 0.4.3.

## CLI: Ein Upgrade prüfen

Ersetze in einem ausgecheckten Repository unten `keelwatch` durch `node lib/cli.js`. In einem npm-Projekt mit installiertem Paket verwende `./node_modules/.bin/keelwatch`. Das Standardprofil ist `web`; gib `--profile` explizit an, um mit einem anderen Profil zu arbeiten. Die Ausgabe erfolgt als JSON. `--out file.json` legt eine neue Datei an und weigert sich, eine bestehende zu überschreiben.

```sh
keelwatch doctor --profile keelwatch-verify
keelwatch preflight --profile keelwatch-verify --target 0.4.0-rc.1 --candidate ./my-bundle
keelwatch sessions --profile keelwatch-verify
keelwatch incidents --profile keelwatch-verify
keelwatch impact --profile keelwatch-verify --bundle my-bundle
keelwatch simulate --profile keelwatch-verify --threshold 3
```

- `doctor` (Alias `inspect`) und `preflight` prüfen Dateien, ohne Kandidatencode zu importieren. Eine Zielprüfung deckt Engine-Bereiche, Abhängigkeiten, Patch-Zeilen und ausgewählte Kompatibilitätshinweise ab. `preflight` beendet sich mit **0** bei statischen Prüfungen ohne Befunde, mit **1** bei einer blockierenden Inkompatibilität und mit **2** bei Risiken, unzureichenden Nachweisen oder ungültiger Eingabe. `doctor` meldet auch nicht-blockierende Befunde als JSON mit Exit-Code 0.
- Die übrigen Befehle benötigen eine gespeicherte Beobachtung. `sessions --from-profile old --profile new` ordnet dasselbe Sitzungspseudonym profilübergreifend zu. `missing` und `changed` vergleichen mit früheren erfolgreichen Direktaufrufen; `unknown` bedeutet, dass aktuell keine Nachweise vorliegen. Bloße Präsenz beweist keine Ausführbarkeit. `impact` stützt sich auf beobachtete Presets und explizite `toolToBundle`-Zuordnungen.
- `simulate` spielt aufgezeichnete Ergebnisse gegen die Standardrichtlinie mit dem angegebenen Schwellenwert für aufeinanderfolgende Fehler (2–100) ab. `successes` zählt erfolgreiche Aufrufe, die dadurch blockiert worden wären.

### Einen lokalen Probelauf durchführen

```sh
keelwatch rehearse --allow-exec --bin "$OLD_DSH_BIN" --repeat 2 --out before.json
keelwatch rehearse --allow-exec --bin "$NEW_DSH_BIN" --baseline before.json --with ./my-bundle
keelwatch isolate --allow-exec --bin "$NEW_DSH_BIN" --with ./bundle-a --with ./bundle-b
```

Verwende absolute Pfade zu vertrauenswürdigen DSH-`lib/bin.js`-Dateien und lokalen Bundles mit installierten Abhängigkeiten. Jeder Durchlauf führt Code in einem temporären Headless-Profil mit einem Loopback-Mock-Modell aus. **Dies bietet keine Betriebssystem-Sandbox.** Das Modell fragt lediglich den `keelwatch_report`-Status ab. `--tool` prüft eine Deklaration und wiederholt niemals einen aufgezeichneten Tool-Aufruf. `--profile` vergleicht beobachtete Anforderungen mit dem Headless-Header, der sich von einem Web-Preset unterscheiden kann. Ein Baseline-Vergleich markiert entfernte oder geänderte Tools. `isolate` benötigt eine funktionierende Basis und eine reproduzierbar fehlschlagende Kombination; deklarierte Abhängigkeiten bleiben dabei zusammen.

### Baseline speichern und wiederherstellen

```sh
keelwatch checkpoint --profile keelwatch-verify
keelwatch scenario --profile keelwatch-verify --tool read --out read.json
# After the change, exercise the tool in DSH and let observations flush.
keelwatch verify --profile keelwatch-verify --scenario read.json
keelwatch diff --profile keelwatch-verify
keelwatch recover --profile keelwatch-verify --dry-run
```

Erstelle den Checkpoint **vor** Änderungen, nachdem in diesem Lauf eine aktive Zeile und ein erfolgreicher Direktaufruf beobachtet wurden. Das Profil hat einen Checkpoint. `verify` prüft die neueste Sitzung oder `--session <pseudonym>` auf passende Schemata und erfolgreiche Direktergebnisse seit dem Start. Bei fehlenden Nachweisen oder fehlgeschlagener Prüfung beendet es sich mit 1.

Prüfe `configChanges` und `canRestoreRow`. Um die Vorschau anzuwenden, führe `keelwatch recover --profile keelwatch-verify --confirm <patch>` mit der **aktuellen** `patch`-Kennung aus. Die Wiederherstellung sichert den Patch und ändert ausschließlich die von Keelwatch verwaltete `config`. Paketversionen, andere Zeilen und handgeschriebenes YAML bleiben unangetastet. Starte neu und verifiziere erneut.

## Konfiguration

Wähle, wie du die Profilüberschreibung verwalten möchtest:

1. **Web-GUI** — Plugins → `@kutebai/dsh-keelwatch` → configuration. Beim Speichern werden die Werte validiert, ein Backup angelegt und die `config` der Zeile durch ein einzeiliges JSON-Mapping ersetzt.
2. **YAML** — bearbeite `~/.dsh/profiles/<profile>/cordis.patch.yml` direkt. Die GUI behandelt ein handgeschriebenes Block-Mapping als schreibgeschützt.

```yaml
- id: keelwatch
  config:
    driftRadar:
      enabled: true
      checkIntervalHours: 24     # 0 = scan at startup only
      alertLevel: major          # major | minor | all
      whitelist: []
      registryUrl: ''            # empty = https://registry.npmjs.org
      requestTimeoutMs: 8000
    failureBrake:
      enabled: false             # enable with log to observe without blocking
      action: log                # log | brake
      maxConsecutiveErrors: 5
      thresholds: {}             # e.g. {read: 3}
      cooldownMinutes: 10
      windowSize: 0              # 0 = off; otherwise 5–200 results
      failurePercent: 80         # 10–100; applies to a full window
      maxBackoff: 1              # 1–32; failed probes double the cooldown up to this multiple
      tools: []
      exclude: []
      neverBrake: [ask_user_question]
    costAttribution:
      enabled: true
      captureRuntime: true       # session and incident timeline
      previews: false            # opt in to 100-character message excerpts
      retentionDays: 7
      topN: 10
      toolToBundle: {}
    dashboard:
      enabled: false        # opt-in: serves /keelwatch/dashboard
      refreshSeconds: 30    # 10-600
```

## Dashboard (Opt-in, standardmäßig aus)

Aktiviere es auf der Plugin-Konfigurationsseite oder im YAML:

```yaml
dashboard:
  enabled: true       # default false
  refreshSeconds: 30  # 10–600
```

Öffne **打开仪表盘 ↗** über die Konfigurationsseite oder rufe `/keelwatch/dashboard` unter derselben DSH-Origin auf. Nutze `?demo=1` für synthetische Daten oder `?lang=en` für Englisch.

Die acht Tabs umfassen Fähigkeiten, Sitzungen, Traces, Nutzung, Vorfälle, Änderungen, Schutz sowie Upgrade/Wiederherstellung. Filtere nach Sitzung oder Tool und exportiere eine Vorfallzusammenfassung mit Zeitstempeln, Anzahlen, Ereignistypen, Codes und Dauern. Unterhalb der Tabs befinden sich Bundle-Zustand, Drift, Brake-Status, Tool-Laufzeiten, Token-Quellen, teure Nachrichten, ein Sieben-Tage-Trend und die jüngste Historie.

Lasse DSH an Loopback gebunden. Die Routen für Dashboard, Status, Konfiguration und Historie verlangen das GUI-Token, sobald der Host es ankündigt. Andernfalls vergleichen sie bei vorhandenem `Origin` dessen Host mit `Host`; Anfragen ohne `Origin` können passieren. Das Deaktivieren des Dashboards entfernt nur die Dashboard- und Status-Routen.

## Wie die Erkennung läuft

| Prüfung | Wann |
|:---|:---|
| Bundle-Zustand (fehlgeschlagene Ladevorgänge?) | 5 s nach dem Start, danach bei aktiviertem Radar nach Zeitplan |
| Abhängigkeits-Drift | Beim Start, danach alle `checkIntervalHours` |
| Fehlerbremse (Failure Brake) | Echtzeit: nach jedem Aufruf gezählt, vor dem nächsten durchgesetzt |
| Token / Latenz | In Echtzeit akkumuliert, bei Bedarf zusammengefasst |

`checkIntervalHours` (Standard 24, `0` = nur beim Start) legt periodische Prüfungen fest. Berichte und Dashboard-Anfragen teilen sich einen kurzlebigen Scan-Cache und können einen neuen Scan auslösen.

## Wie du benachrichtigt wirst

1. **Logs** — schwerwiegende Befunde gehen auch an `stderr` (z. B. `~/Library/Logs/dsh-web.err.log`), sodass sie auch ohne geöffnete Sitzung erhalten bleiben.
2. **Plugin-Seite** — eine Liste *recent detections* mit Zeit, Stufe und einer zweisprachigen Zeile pro Eintrag.
3. **Chat** — `keelwatch_report` für den vollständigen Bericht samt Fazit.

Es injiziert niemals Monitoring-Rauschen in deine Unterhaltung: Push kostet Kontext, Pull ist sauberer.

## Wo die Historie liegt

| Ort | Inhalt |
|:---|:---|
| Plugin-Seite → recent detections | Letzte 20 Einträge: Zeit, Stufe, ZH + EN |
| `$DSH_HOME/keelwatch/profiles/<profile>/history.jsonl` | Rohdatensätze (`kind`/`level`/`en`/`zh`/`detail`/`at`) |
| `GET /keelwatch/history?limit=50` | Dieselben Daten über HTTP |

`DSH_HOME` ist standardmäßig `~/.dsh`. In 2.0 hat jedes Profil ein eigenes Verzeichnis. Alte gemeinsame Historien- und Brake-Dateien werden ignoriert. Die Historie wird auf 500 Einträge und `retentionDays` (Standard 7) komprimiert. `runtime.json` speichert bis zu 64 Sitzungen und 512 aktuelle Ereignisse. Laufzeit- und Brake-Status (`brake.json`) werden alle 30 Sekunden und beim normalen Entladen geschrieben. Ein expliziter `checkpoint.json` bleibt bestehen, bis er ersetzt oder gelöscht wird.

Der Recorder speichert Sitzungs- und Aufrufpseudonyme, Namen, Schema-Fingerabdrücke, Nutzung und Ergebnisse. Prompts, Tool-Argumente und Resultate werden ausgelassen. Setze `captureRuntime: false`, um Laufzeit-Snapshots zu stoppen; das bloße Abschalten der Kostenzuordnung kann die Aufzeichnung aktiv lassen, solange Radar oder Dashboard aktiviert sind. Bestehende Dateien bleiben erhalten. `previews: true` kann Nachrichtenauszüge in Live-Berichten und im Dashboard offenlegen. Behandle Checkpoints, Konfigurations-Backups und Exporte als privat.

## Der Bericht

```
keelwatch_report                                    # status (default)
keelwatch_report action=capabilities                 # registry and row states
keelwatch_report action=sessions                     # recent session changes
keelwatch_report action=incidents                    # recent grouped errors
keelwatch_report action=impact bundle=<pkg name>     # affected rows, presets and sessions
keelwatch_report action=disable bundle=<pkg name>   # turn off a broken bundle
```

Jeder Abschnitt enthält eine `EN:`- und eine `ZH:`-Ausgabe, und der Bericht endet mit einer einzigen `Conclusion`, die dir sagt, ob Handlungsbedarf besteht:

```
[1] Bundles 插件包            29 tracked, no load errors
[2] Dependency drift 依赖漂移 19 scanned, 2 findings (minor)
[3] Failure brake 失败刹车    disabled in configuration
[4] Tool time 工具耗时        per tool: calls, errors, total, p95
[5] Tokens 上下文成本          surface / total per session, by source kind
[6] Conclusion 结论           incomplete if coverage is insufficient
Runtime 运行诊断              profile, DSH version, pending rows, changes, incidents
```

Hinweise zum Lesen:

- `bundles` ist die Paketebene (einschließlich ausgelieferter, aber deaktivierter Bundles); `drift` scannt Pakete, deren `package.json` tatsächlich auf der Festplatte liegt, weshalb die Zahlen abweichen.
- `no findings` bei `alertLevel: major` bedeutet nur, dass keine Hauptversionsgrenze überschritten wurde — stelle `all` ein, um auch Minor-Änderungen zu sehen.
- `unattributed` bedeutet, dass die Quelle nicht verfügbar war, etwa weil eine Nachricht vor dem Start entstand oder ihr Datensatz abgelaufen ist.

## Was es bewusst nicht tut

Timeouts, Abbrüche und Hinweise auf wiederholte Aufrufe liegen beim Host. Keelwatch lässt laufende Aufrufe und den Plugin-Quellcode unberührt.

## Genauigkeit der Zuordnung

| Dimension | Genauigkeit |
|:---|:---|
| Sitzungssumme, Kontextdruck | Exakt (Host `ctx.tokenMeter`) |
| Tokens pro Nachrichtenquelltyp | Exakt für Ereignisse, die nach dem Laden von keelwatch beobachtet wurden |
| Latenz und Fehlerrate pro Tool | Aufrufe mit zugeordneter Ausführung und Endergebnis; p95 nutzt die letzten 200 Stichproben pro Tool |
| Zuordnung zu einem npm-Paket | Explizite Tool-Zuordnungen oder vom Plugin bereitgestellte Quellenlabels |

## Entwicklung

```sh
pnpm install --frozen-lockfile
pnpm build      # tsc -> lib/ ; browser half src/client/index.js -> lib/client.js
pnpm typecheck
pnpm test
pnpm market:check
pnpm verify:host "$OLD_DSH_BIN" "$NEW_DSH_BIN"
pnpm verify:web "$NEW_DSH_BIN"  # requires Google Chrome
pnpm measure                    # synthetic tools/result observer timings
```

Verwende pnpm 11 für die Entwicklung. `test/e2e-cordis.test.mjs` bindet das Plugin mit echtem Cordis ein. Nur `tools` wird statisch injiziert. Timer werden über `std:timer`, den Legacy-`timer`-Dienst oder einen lebenszyklusgebundenen Node-Timer aufgelöst.

Verifikation und Rollback: [VERIFY.md](VERIFY.md), [scripts/rollback.sh](scripts/rollback.sh).

## Lizenz

[MITNC-1.1](LICENSE) (MIT + No Capture License) — quelloffen verfügbar, aber kein OSI-Open-Source.
