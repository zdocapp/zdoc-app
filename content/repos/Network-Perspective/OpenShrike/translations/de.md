![OpenShrike logo](docs/openshrike-logo.png)

<div align="center">
  <a href="https://network-perspective.github.io/OpenShrike/"><img src="https://img.shields.io/badge/Website-5865F2?style=for-the-badge&logoColor=white" alt="Website"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike"><img src="https://img.shields.io/badge/VSCode-Add-5865F2?style=for-the-badge&logoColor=white" alt="VsCode"></a>
  <a href="https://www.npmjs.com/package/@networkperspective/openshrike"><img src="https://img.shields.io/badge/NPM-Install-5865F2?style=for-the-badge&logoColor=white" alt="NPM"></a>
  <a href="https://discord.gg/4MKThAVsy2"><img src="https://img.shields.io/badge/Discord-Join-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord"></a><br/>
  <a href="https://github.com/Network-Perspective/OpenShrike/releases/latest"><img src="https://img.shields.io/github/v/release/Network-Perspective/OpenShrike?style=for-the-badge&color=20B2AA" alt="Latest release"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/actions/workflows/release-bundles.yml"><img src="https://img.shields.io/github/actions/workflow/status/Network-Perspective/OpenShrike/release-bundles.yml?style=for-the-badge&label=build" alt="Build status"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/blob/main/LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-20B2AA?style=for-the-badge" alt="MIT License"></a>
  <br/>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=zh">中文</a>
</div>

## Engineering-Best-Practices in automatisierte, vorhersehbare Code-Reviews verwandeln

Code-Generierung geht schnell. Code-Reviews sind der neue Engpass. LLMs erstellen Pull Requests in wenigen Minuten; sie gründlich zu prüfen dauert jedoch weiterhin Stunden. Teams ertrinken entweder in Reviews oder wechseln in den YOLO-Modus — und bestehende Werkzeuge schließen diese Lücke nicht. Linter prüfen die Syntax. Unit-Tests prüfen das Verhalten. Das Ziel von OpenShrike ist es, systematisch zu verifizieren, dass eine Änderung den Architekturentscheidungen, Sicherheitspraktiken und Engineering-Standards deines Teams folgt.

OpenShrike ist ein Security-first, selbst gehostetes Code-Review-Tool, das genau diese Lücke schließt. Deine Standards liegen im Repository als versionierte Markdown-Prüfungen und -Richtlinien unter [best_practices/](best_practices/). `shrike init` legt die ausgewählten Richtlinien als lokale Markdown-Dateien unter `.openshrike/checks/` ab, sodass die tatsächlich ausgeführten Prüfungen im Code-Review begutachtet und von Maintainern bearbeitet oder erweitert werden können. OpenShrike führt diese projektlokalen Prüfungen anschließend mit [OpenCode](https://github.com/sst/opencode) aus und erstellt Befunde mit Belegen, Begründung und Behebungsvorschlägen — lokal oder in der CI, gegen den LLM-Anbieter deiner Wahl.

> **So funktioniert es:** OpenShrike ist die Richtlinien-Schicht, nicht die Modell-Laufzeitumgebung. Es orchestriert [OpenCode](https://github.com/sst/opencode), um deine repository-lokalen Prüfungen gegen einen Diff auszuführen, und normalisiert die Ergebnisse anschließend in einen strukturierten Bericht. Du stellst das Modell bereit (siehe [Sicherheit & Datenschutz](#sicherheit--datenschutz)).

### VS Code-Erweiterung — [aus dem Marketplace installieren](https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike)
![scan screenshot](docs/vscode.png)

### Terminal-App — Installationsanleitung unten
![scan screenshot](docs/scan-screenshot.png)

## Warum OpenShrike

- **Vorhersehbare Prüfungen.** Du weißt genau, was bei jedem PR verifiziert wird, und nicht das, was sich ein frei formulierter `/review`-Prompt diesmal zufällig herausgepickt hat.
- **Anforderungen als Markdown.** Standards leben versioniert und prüfbar im Repository — keine proprietäre DSL, kein externes Dashboard.
- **Über Linter und Tests hinaus.** Erzwinge Architekturgrenzen, Testdisziplin, Grenzvalidierung, Secret-Hygiene, Timeouts und Abbruchbehandlung, Observability sowie API-Sicherheit.
- **Auto-Fix mit Agents.** `shrike fix` startet einen Agenten, der fehlgeschlagene Prüfungen behebt, bevor ein PR einen menschlichen Reviewer erreicht.
- **BYOK.** Nutze deinen eigenen API-Schlüssel und dein eigenes Modell — OpenAI, Anthropic, Bedrock, Azure, Ollama, LMStudio und alles andere, was OpenCode unterstützt.
- **Selbst gehostet.** Läuft lokal oder in der CI mit den Runtimes `native` und `docker`. Bei einem lokalen Modell verlässt nichts deinen Rechner; bei einem gehosteten Anbieter werden nur der Diff und die von dir ausgewählten Prüfdefinitionen über deinen eigenen Schlüssel an diesen Anbieter gesendet. Siehe [Sicherheit & Datenschutz](#sicherheit--datenschutz).

## Installation

Voraussetzung: [Node.js 22+](https://nodejs.org/en/download).

CLI über npm installieren:

```bash
npm install -g @networkperspective/openshrike
```

VS Code-Erweiterung installieren:

```bash
code --install-extension networkperspective.openshrike
```

Oder das neueste GitHub-Release-Bundle installieren:

```bash
curl -fsSL https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install | bash
```

Unter Windows PowerShell:

```powershell
irm https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install.ps1 | iex
```

> Das Pipen eines Installationsskripts in deine Shell führt Remote-Code aus. Wenn das in deiner Umgebung nicht akzeptabel ist, bevorzuge die npm-Installation oben oder [baue aus dem Quellcode](#aus-dem-quellcode-bauen), nachdem du den Code geprüft hast.

## Einfacher Workflow

Nehmen wir an, `shrike` befindet sich in deinem `PATH`. Wenn du direkt aus diesem Repository heraus arbeitest, verwende stattdessen `./shrike`.

```bash
shrike init
shrike scan
```

- `shrike init` ist interaktiv. Es erkennt das Projekt, hilft bei der Einrichtung des AI-Provider-Zugriffs, lässt dich Standardwerte wählen, schreibt `.openshrike/project.json` sowie `.openshrike/opencode.json` und legt `.openshrike/checks/` an.
- `shrike scan` verwendet diese gespeicherten Standardwerte automatisch und liest die Markdown-Prüfungen aus `.openshrike/checks/`. Standardmäßig prüft es nicht committete Änderungen im aktuellen Repository. Gibt es keine nicht committeten Änderungen, fragt ein einfaches `shrike scan`, ob stattdessen ein vollständiger Repository-Scan ausgeführt werden soll.
- Führe `shrike init` erneut aus, wenn du Prüfungen aus anderen Richtlinien übernehmen oder gespeicherte Standardwerte für Modell, Runtime-Modus oder Parallelität ändern möchtest.

## Was geprüft wird

OpenShrike-Richtlinien sind Bündel aus Prüfungen für Bereiche wie:

- Architektur- und Abhängigkeitsgrenzen,
- verhaltensabdeckende und deterministische Tests,
- Grenzvalidierung und Secret-Hygiene,
- Zeitbudgets, Retries und Abbruchbehandlung,
- Deploybarkeit, Health-Signale und Observability,
- API- und Datenformungs-Sicherheit.

Die mitgelieferte Bibliothek ist in [best_practices/README.md](best_practices/README.md) dokumentiert. Das Ziel besteht nicht darin, Linter zu duplizieren, sondern die Praktiken durchzusetzen, die Systeme tatsächlich sicher, wartbar, beobachtbar und zuverlässig halten.

## Beispiel-Richtlinie: Baseline Shared Foundation

Richtlinien sind einfach Bündel von Prüfungen. Die [Baseline Shared Foundation](best_practices/policies/baseline-shared-foundation.md) ist das sprachübergreifende Starter-Paket, das `shrike init` standardmäßig anlegt — 19 aussagekräftige, sprachunabhängige Prüfungen, die einem neuen Repository sinnvolle Abdeckung bieten, ohne sofort die gesamte Bibliothek übernehmen zu müssen:

**Sicherheit**
- [`sec-006`](best_practices/checks/shared/sec/sec-006-boundary-auth-and-principal-scoping.md) — Geschützte Operationen erzwingen Authentifizierung, Autorisierung und Principal-Scoping an der Grenze.
- [`bp-sec-001`](best_practices/checks/shared/sec/bp-sec-001-boundary-input-validation.md) — Externe Eingaben werden an Vertrauensgrenzen validiert.
- [`bp-sec-004`](best_practices/checks/shared/sec/bp-sec-004-sensitive-data-not-emitted-to-logs-or-traces.md) — Sensible Daten werden nicht in Logs oder Traces ausgegeben.
- [`sec-008`](best_practices/checks/shared/sec/sec-008-public-responses-do-not-leak-secrets-or-internals.md) — Client-seitige Fehlermeldungen, URLs und öffentliche Antworten geben keine Secrets oder Interna preis.

**Zuverlässigkeit**
- [`bp-rel-001`](best_practices/checks/shared/rel/bp-rel-001-outbound-dependencies-have-explicit-time-budgets.md) — Ausgehende Abhängigkeiten haben explizite Zeitbudgets.
- [`bp-rel-002`](best_practices/checks/shared/rel/bp-rel-002-retries-are-bounded-deliberate-and-safe.md) — Retries sind begrenzt, gezielt und für die Operation sicher.
- [`rel-006`](best_practices/checks/shared/rel/rel-006-retried-or-redelivered-work-is-idempotent-or-deduplicated.md) — Wiederholte oder erneut zugestellte Aufgaben sind idempotent oder dedupliziert.
- [`rel-017`](best_practices/checks/shared/rel/rel-017-side-effects-run-after-durable-commit.md) — Nebeneffekte und nachgelagerte Jobs laufen erst nach dauerhaftem Commit.
- [`rel-008`](best_practices/checks/shared/rel/rel-008-overload-work-and-resource-consumption-are-bounded.md) — Überlastungsauslösende Arbeit und Ressourcenverbrauch sind begrenzt.

**Architektur**
- [`bp-arch-001`](best_practices/checks/shared/arch-core/bp-arch-001-modules-depend-through-explicit-reviewable-seams.md) — Module hängen über explizite, prüfbare Schnittstellen voneinander ab.
- [`bp-arch-002`](best_practices/checks/shared/arch-core/bp-arch-002-dependency-direction-follows-the-architecture-instead-of-bypassing-it.md) — Die Abhängigkeitsrichtung folgt der Architektur, statt sie zu umgehen.

**API**
- [`api-004`](best_practices/checks/shared/api/api-004-retried-mutating-operations-idempotent-end-to-end.md) — Wiederholte mutierende Operationen sind Ende-zu-Ende idempotent.
- [`api-009`](best_practices/checks/shared/api/api-009-published-api-contracts-backward-compatible.md) — Veröffentlichte API-Verträge bleiben innerhalb einer Version abwärtskompatibel.
- [`bp-api-001`](best_practices/checks/shared/api/bp-api-001-machine-readable-error-contracts.md) — Externe APIs liefern maschinenlesbare Fehlerverträge.

**Daten**
- [`data-011`](best_practices/checks/shared/data/data-011-durable-state-mutations-are-atomic-rollback-safe-and-concurrency-correct.md) — Dauerhafte Zustandsänderungen sind atomar, rollback-sicher und nebenläufigkeitskorrekt.

**Betrieb**
- [`ops-022`](best_practices/checks/shared/ops/ops-022-configuration-is-semantically-validated-before-apply.md) — Konfigurationen werden vor der Anwendung semantisch validiert.
- [`bp-ops-001`](best_practices/checks/shared/ops/bp-ops-001-meaningful-health-signals.md) — Dienste stellen aussagekräftige Health-Signale bereit.
- [`ops-017`](best_practices/checks/shared/ops/ops-017-per-unit-production-telemetry-is-structured-and-complete.md) — Produktions-Telemetrie pro Einheit ist strukturiert und vollständig.
- [`ops-018`](best_practices/checks/shared/ops/ops-018-cross-boundary-work-preserves-correlation-and-dependency-attribution.md) — Grenzüberschreitende Aufgaben bewahren Korrelation und Abhängigkeitszuordnung.

Dies ist nur eine von vielen Richtlinien. Durchsuche den gesamten Satz an Prüfungen und Richtlinien — einschließlich Sprach-Baselines — in der **[Best-Practices-Bibliothek](https://openshrike.networkperspective.ai/library/)**.

### Wie ein Befund aussieht

Jede ausgeführte Prüfung liefert ein strukturiertes Ergebnis. Eine fehlgeschlagene Prüfung liest sich etwa so (zur Veranschaulichung):

```text
SEC-INPUT-VALIDATION  v3   status: fail   confidence: HIGH

evidence:     src/api/orders.ts:42 — request body passed to the handler
              without validation before reaching the persistence layer.
rationale:    External input crosses a trust boundary unvalidated, which is a
              direct injection and data-integrity risk.
remediation:  Validate and type the request body at the boundary (e.g. a schema
              parser) before it is used downstream.
```

Prüfungen ergeben `pass`, `fail` oder `unknown`. `unknown` wird verwendet, wenn eine Regel nicht auf den Diff zutrifft oder die Belege zu schwach sind, um ein `fail` zu rechtfertigen — OpenShrike bevorzugt `unknown` gegenüber Fehlalarmen.

## Befehlsreferenz

Jeder Befehl verfügt über ein `--help`-Flag mit der vollständigen Optionsliste. Die folgenden Beispiele decken die häufigsten Anwendungsfälle ab.

### `shrike init`

Initialisiert Shrike-Standardwerte interaktiv im lokalen Verzeichnis `.openshrike`.

```bash
shrike init           # first-time setup
shrike init --force   # re-seed and overwrite existing files
shrike init --help    # full reference
```

### `shrike scan`

Führt eine Prüfung oder ein Richtlinien-Bündel gegen ein Repository aus. Nach `shrike init` verwendet ein einfaches `shrike scan` die gespeicherten Standardwerte aus `.openshrike/project.json` und führt die Markdown-Prüfungen in `.openshrike/checks/` aus.

```bash
shrike scan                          # use saved defaults on uncommitted changes
shrike scan --scope branch \
  --target main                      # scan the current branch vs. main
shrike scan --scope pr \
  --target develop...HEAD            # PR-style diff scan
shrike scan --scope full             # scan the whole repository
shrike scan --policy baseline-lang-csharp # run a specific policy
shrike scan --runtime docker         # run in an ephemeral container
shrike scan --help                   # full reference
```

### `shrike fix`

Behebt fehlgeschlagene Prüfungen nacheinander und prüft sie erneut. Nützlich, um mechanische Verstöße vor einem menschlichen Review abzuarbeiten.

```bash
shrike fix                # fix using saved defaults
shrike fix --last-scan    # reuse .openshrike/last-scan.json instead of rescanning
shrike fix --scope branch \
  --target main           # fix changes on the current branch vs. main
shrike fix --help         # full reference
```

## Ausgabe und Exit-Codes

- `--output markdown` ist der Standardwert und gibt menschenlesbare Berichte und Fehlermeldungen aus.
- `--output json` gibt maschinenlesbare Berichte und Fehler-Envelopes aus.

Headless-Scans (`shrike scan --no-ui`) speichern außerdem ein PR-Review in `.openshrike/review.md` und `.openshrike/review.json`. Die Markdown-Ausgabe enthält das Review; die JSON-Ausgabe auf stdout bleibt der ursprüngliche Scan-Bericht. Ein nativer Scan mit fehlgeschlagenen Prüfungen stellt eine zusätzliche Anfrage an das konfigurierte Modell unter Verwendung des gespeicherten Scan-Markdowns. Docker-Scans, Scans ohne Fehlschläge und eine fehlgeschlagene Synthese verwenden stattdessen eine lokale Zusammenfassung. `--last-scan` spielt gespeicherte Ausgaben erneut ab, ohne das Modell aufzurufen.
- Exit-Code `0`: keine fehlgeschlagenen Prüfungen.
- Exit-Code `1`: Befehls- oder Laufzeitfehler.
- Exit-Code `2`: eine oder mehrere fehlgeschlagene Prüfungen.

## Sicherheit & Datenschutz

OpenShrike ist selbst gehostet und speichert seine Konfiguration und Prüfungen in deinem Repository unter `.openshrike/`. Zwei Punkte verdienen ausdrückliche Erwähnung:

- **Dein Modell-Anbieter sieht, was du ihm sendest.** OpenShrike folgt dem BYOK-Prinzip. Wenn du einen gehosteten Anbieter konfigurierst (OpenAI, Anthropic, Bedrock, Azure, …), werden der geprüfte Diff und die relevanten Prüfdefinitionen unter deinem eigenen Schlüssel an die API dieses Anbieters gesendet und unterliegen dessen Datenschutzrichtlinie. Für ein vollständig lokales Review, bei dem nichts deinen Rechner verlässt, konfiguriere ein lokales Modell wie Ollama oder LMStudio.
- **Die `docker`-Runtime isoliert die Ausführung, nicht den ausgehenden Netzwerkverkehr.** Sie führt Prüfungen in einem flüchtigen Container aus; sie verhindert allein nicht, dass der Modellaufruf einen gehosteten Anbieter erreicht.

Um ein Sicherheitsproblem zu melden, siehe [SECURITY.md](SECURITY.md). <!-- TODO: add SECURITY.md with a contact/process -->

## Aus dem Quellcode bauen

Voraussetzung: [Node.js 22+](https://nodejs.org/en/download).

```bash
npm install
npm run build
scripts/install-local.sh --source ./shrike --link
```

Wenn `~/.local/bin` nicht in deinem `PATH` liegt, füge es in deinem Shell-Profil hinzu. `shrike init` erwartet ein interaktives Terminal.

### Entwicklung

```bash
npm run dev -- scan --policy baseline-lang-csharp --path .
npm run build
npm run typecheck
npm test
```

Der Launcher `./shrike` verwendet `tsx src/cli.ts`, sofern verfügbar, und fällt andernfalls auf `dist/cli.js` zurück.

Gemeinsame Scan-, Fix- und Konfigurationslogik gehört in `src/lib`. Die CLI verbindet `src/commands` mit der Ink-Oberfläche in `src/ui`; Headless-Worker überspringen die UI. Die VS Code-Erweiterung in `src/vscode` verwendet die Bibliothek direkt, nicht die CLI. Führe `npx vitest run tests/architecture.test.ts` aus, um Importe und Zyklen zu prüfen.

### Bundle veröffentlichen

Ein lokales Framework-Bundle erstellen:

```bash
scripts/publish.sh
```

Aus dem veröffentlichten Framework-Bundle installieren:

```bash
scripts/install-local.sh --source .artifacts/publish/framework
```

## Mitwirken

Issues und Pull Requests sind willkommen. Wenn du Prüfungen hinzufügst oder änderst, beachte die Autorenregeln in [best_practices/README.md](best_practices/README.md).

## Lizenz

Veröffentlicht unter der [MIT-Lizenz](LICENSE).
