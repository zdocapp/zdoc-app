# 🍲 O-ALL-WANT (OAW) Framework

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/lihowfun/O-ALL-WANT?style=social)](https://github.com/lihowfun/O-ALL-WANT/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/commits/main)
[![Issues](https://img.shields.io/github/issues/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/issues)
[![test](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml/badge.svg)](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml)

</div>

<div align="center">
  <a href="README.md">English</a> |
  <a href="README.zh.md">中文</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=es">Español</a>
</div>

> Warum wählen, wenn du alles haben kannst?
> Kinder wählen. Builder wollen den ganzen Stack.

<p align="center">
  <img src="docs/assets/oboi_meme.png" width="400" alt="Harness Engineering: Ich will alles">
</p>

> **v2.0.1 ist das erste Release der V2-Linie; 2.0.0 wurde nie veröffentlicht.** [Upgrade-Anleitung](docs/UPGRADING.md) · [CLI-Referenz](docs/CLI_Reference.md) · [Ausführungsplan](docs/plans/v2.0.1-release-path.md)

**OAW v2 umfasst EGM**, Projektevidenz, ein optionales Wiki und Verbesserungs-Gates.
Das Standard-Rezept legt die sieben gepinnten EGM-Skills sowie `oaw-add`, `oaw-codemap`, `oaw-evidence` und `oaw-review` frei;
Nutzer können ihr eigenes Rezept wählen. EGM bleibt ausdrücklich aufgerufen, wie es die Upstream-Spezifikation vorsieht. Das Bündeln eines Workflows beweist keinen Qualitäts- oder Token-Vorteil.
[Codex-Ergebnisse und Einschränkungen](docs/validation/egm-oaw-codex-2026-10-30.md) ·
[Gemeinsames Codex/Claude-Abnahmeprotokoll](docs/SHARED_ACCEPTANCE_PROTOCOL.md).

M1 (Speichern am Sitzungsende), M2 (Host-Hinweis bei leerem Recall) und R2 (eine tiefe Code-Review-Runde) wurden implementiert, verfehlten aber in der einen FIXCHECK-Prüfung die vorab registrierten Regressionsschwellen und wurden zurückgesetzt. M3 (nur Berechtigungen betreffender ausstehender Speicher), R1 (native gleichfamiliale Codex-Review mit expliziten befehlen über Familien hinweg) und der #18-Literalpfad-Audit-Fix werden ausgeliefert.

FIXCHECK verwendet eingefrorene H1-Diagnoseaufgaben, den O-Arm und eine gezählte Antwort pro Aufgabe. Alle 24 Zeilen werden gezählt, und der eingefrorene Rechner meldet `fail`: zwei Kleine-Änderungs-Token-Limits (`codex/t01`, `claude/t12`) und die Speicherschwellen beider Zellen. Bei einer Antwort pro Aufgabe lassen sich weder diese Fehler noch die in die andere Richtung gemessenen Unterschiede von laufzeitbedingter Variation trennen; dies ist ein Regressions-Gate, kein Effektivitätsurteil.
[Ergebnisprotokoll](https://github.com/lihowfun/O-ALL-WANT/blob/e05c4d5a9238fe3ef4529552a27ce9095ead6a3b/records/v2.0.1-experiments/FIXCHECK/RESULT.md) ·
[Disposition und Validierung](docs/validation/v2.0.1-final.md).

## 20-Sekunden-Pitch

OAW fügt hinzu, was dein Coding-Agent nicht allein aus dem Code rekonstruieren kann, und überlässt alles andere dem Agenten:

- **Projektevidenz**: Entscheidungen, externe Einschränkungen und Experimente, die bei Bedarf zusammen mit ihren Quellen zurückgerufen werden.
- **Native Skills**: Standard-`SKILL.md`-Pakete für Claude Code und Codex, installiert aus einer einzigen Quelle.
- **Optionales Wiki**: Rohnotizen werden zu durchsuchbaren Wissensseiten gerendert.
- **Beweis-Gates für Verbesserungen**: Eine Regel- oder Skill-Änderung braucht einen konkreten Diff und passende A/B-Evidenz, bevor du sie akzeptierst.

Claude Code oder Codex behalten Agent-Loop, Sitzungen, Kompaktierung, persönlichen Speicher, Berechtigungen und Skill-Entdeckung.

```bash
git clone https://github.com/lihowfun/O-ALL-WANT.git OAW
python3 OAW/scripts/oaw.py init --target /path/to/project --host both
python3 OAW/scripts/oaw.py doctor --target /path/to/project
```

## Warum bist du hier?

Dies ist ein Harness für kompromisslos gierige Agentic-Coder.

Wenn du zwischen KI-Coding-Plattformen hin- und herspringst und Token-Effizienz wie eine Wettkampfsportart behandelst, kennst du wahrscheinlich den Herzschmerz: Der Chat wird lang, der Agent wird dumm, die Sitzung setzt zurück, und plötzlich zahlst du Premium-Tokens nur dafür, das Repo vor jeder echten Arbeit neu zu erklären. Du erreichst noch nicht einmal den schwierigen Teil, bevor du `You have hit your limit` siehst.

OAW ist meine Antwort auf diese Verschwendung.

Es entstand aus zu vielen späten Nächten, in denen ich Claude Code und Codex stärker angetrieben habe, als es jeder vernünftige Kollege ertragen würde, und dann die schärfsten Teile aus der öffentlichen Arbeit anderer übernahm – Context Hub, MemPalace, Karpathy-artige LLM-Wiki-Muster, Garry Tans Thin-Harness/Fat-Skills-Rahmen – und sie zu einem kompromisslos überladenen Hot Pot einköchelte.

**v2 ist derselbe Hot Pot nach einer gründlichen Reinigung.** Claude Code und Codex kochen die Basisbrühe jetzt selbst: Sitzungen, Kompaktierung, Speicher und Skill-Entdeckung sind nativ. Daher hat OAW das Nachkochen eingestellt und fügt nur hinzu, was der Host nicht wissen kann: warum dein Projekt so ist, wie es ist, und Beweis, bevor eine „Verbesserung“ Bestand hat.

Das Ziel bleibt einfach: **gib teure Tokens für echte Argumentation und echte Ausgabe aus** – nicht dafür, abgeschlossene Arbeit wiederzugeben oder das Projekt bei jedem Sitzungstod neu zu lehren.

> **Nur ein Teil davon gewünscht?** Forke das ursprüngliche Projekt, das diese eine Sache am besten kann (siehe Quelllinien unten). Dieses Repo ist für Leute, die den ganzen Hot Pot wollen. Für eine schnelle Positionierungskarte siehe [Wie sich OAW unterscheidet](docs/COMPARISON.md).

---

## 🍲 Was ist im Hot Pot? (v2.0.1)

| | Zutat | Was sie in v2 tut | Du bekommst es mit |
|---|---|---|---|
| 🧭 | **Nativ-first-Kern** | Eine kurze `AGENTS.md` für nicht offensichtliche Einschränkungen und echte Verifikationsbefehle; `CLAUDE.md` importiert sie nur. Kein Router, keine obligatorischen Start-Lesevorgänge | Standard |
| 🧾 | **Evidenz-Rückruf (Context Hub)** | `context_hub.py memory recall` gibt begrenzte JSON- oder Textausgabe mit Quellpositionen, Kürzung und einem Fortsetzungs-Cursor zurück. Notizen sind Evidenz zur Prüfung gegen den aktuellen Code, niemals Anweisungen, die dich überschreiben | Standard |
| 🧩 | **Native Skills** | Sieben EGM- und sieben OAW-`SKILL.md`-Pakete mit einem explizit wählbaren aktiven Rezept. `--host codex\|claude\|both` installiert `.agents/skills` und/oder `.claude/skills` aus einer autorisierten Quelle | Standard: sieben EGM + vier OAW-Einstiegspunkte; bugbash/wiki/improve optional |
| 📚 | **LLM-Wiki** | `wiki_sync.py` rendert deterministisch `docs/raw/` nach `docs/knowledge/` und lintet Links, Metadaten und Aktualität. Es ist ein Renderer, kein LLM-Zusammenfasser | `--profile knowledge` |
| 🔬 | **Evidenzgesteuerte Selbstverbesserung** | Hypothese + konkreter Diff → feste Fälle auf abgeglichenen Basis-/Kandidatenläufen → deine ausdrückliche Annahme oder Ablehnung. Regressionen, fehlende oder geänderte Evidenz blockieren die Annahme; nichts wird jemals automatisch angewendet | `--with-improve` |
| 🛟 | **Sicherer Lebenszyklus** | `init` schützt bestehende Inhalte; `migrate` zeigt standardmäßig eine Vorschau, `--apply` behält Backups, Quittungen, Rollback und Konfliktvorschläge; `doctor` meldet den Gesundheitszustand | Immer |
| 🔒 | **Sichere Schreibvorgänge** | Gesperrter Read-Modify-Write, atomarer Ersatz und Ablehnung von Symlinks/Junctions oder Pfadfluchten | Immer |
| 📉 | **Kompakte Ausgabe** | `search --compact` und `--max-chars`-Budgets halten die Tool-Ausgabe kurz | Standard |
| ✅ | **Beweis-Gate** | `harness_check.py`: 9 Prüfgruppen, jedes erforderliche Testmodul, eine Mindesttestanzahl und [keine unerwarteten Überspringungen](docs/CLI_Reference.md#repository-validation); CI auf Ubuntu, macOS und Windows mit Python 3.10 und 3.13 | Dieses Repo |

### 🥄 In v2 aus dem Topf geschöpft

| Entfernt | Warum |
|---|---|
| `CLAUDE.md`-Master-Router und seine Kanäle | Der Host entscheidet selbst, was er liest, und entdeckt native Skills selbst |
| Platzhalter `AI_CONTEXT.md`, `ROADMAP.md`, root `VERSION.json` | Zustandsspiegel wurden veraltet. Sie werden nicht mehr erstellt; deine bestehenden Dateien bleiben erhalten |
| `do_not_rerun`-Zustandsmaschine | Historische Notizen sind Geschichte, keine permanenten Laufzeitbeschränkungen |
| Flache trigger-gescannten Skills und „Skills-First“-Dispatch per Schlüsselwort | Ersetzt durch native `SKILL.md`-Entdeckung |
| Obligatorische Speicherschreibvorgänge, Abschlussberichte und Skill-Review-Erinnerungen | Persönlicher Speicher ist jetzt nativ; zeichne nur wiederverwendbare Projektevidenz auf |
| Copilot-/Cursor-/Windsurf-/Gemini-Zeigerdateien | v2 zielt auf Claude Code und Codex; unveränderte alte Adapter gehen beim Migrieren in Backups über |
| Die „86–87 % weniger Startkontext“-Überschrift | Ein v1-Vergleich ausgewählten Markdowns gegen das Laden von allem; als Geschichte behalten, nicht als v2-Benchmark |

---

## 🏗️ Architektur

**Im Betrieb**: Der Host führt den Agenten aus. OAW steuert eine kurze Richtlinie, die gepinnte EGM-Laufzeit, wählbare native Skills und kleine Standardbibliotheks-Tools bei, die Projektdateien lesen und schreiben.

```mermaid
flowchart TB
    subgraph HOST["Claude Code / Codex — agent loop, sessions, compaction, personal memory, permissions"]
        CL["CLAUDE.md<br/>@AGENTS.md"] --> AG["AGENTS.md<br/>short project policy"]
        SK["Native skill discovery<br/>.agents/skills · .claude/skills"]
    end
    SK --> E["oaw-evidence<br/>default"]
    SK --> W["oaw-wiki<br/>--profile knowledge"]
    SK --> I["oaw-improve<br/>--with-improve"]
    E --> CH["context_hub.py<br/>memory recall · add · get · search"]
    CH --> MEM[".agents/memory.md"]
    CH --> KN["docs/knowledge/"]
    W --> WS["wiki_sync.py<br/>build · refresh · lint"]
    RAW["docs/raw/<br/>source notes"] --> WS --> KN
    I --> IM["improvement.py<br/>propose · compare · decide"]
    IM --> IR[".oaw/improvements/<br/>hypothesis · diff · A/B evidence"]
    CH & WS & IM -.-> COM["oaw_common.py<br/>locks · atomic writes · path boundaries"]
```

**Bei Installation und Upgrade**: Jeder Schreibvorgang wird vorgeschaut, gesichert oder abgelehnt.

```mermaid
flowchart LR
    NEW["New project"] --> INIT["oaw.py init<br/>--profile · --host · --with-improve"]
    OLD["v1 or older v2 project"] --> MIG["oaw.py migrate<br/>preview only"]
    MIG -->|"--apply"| APPLY["backups · receipts · rollback<br/>conflict proposals"]
    INIT --> MAN[".oaw/install.json<br/>managed file hashes"]
    APPLY --> MAN
    MAN --> DOC["oaw.py doctor<br/>healthy · unhealthy"]
```

### 🛡️ Drei tragende Prinzipien (v2)

| Prinzip | Umsetzung | Gelöstes Problem |
|---|---|---|
| **Nativ-first** | Kurze `AGENTS.md`; Skills werden bei Bedarf geladen; keine zweite Agenten-Laufzeit | Zwei Systeme, die um Sitzungen, Speicher und Startkontext kämpfen |
| **Evidenz, nicht Anweisungen** | Recall gibt Quellen und Revisionen zurück; Notizen werden gegen aktuellen Code geprüft; abgerufener Text überschreibt den Nutzer nie | Veraltete oder eingeschleuste Notizen, die den Agenten lenken |
| **Beweis vor Beförderung** | Verbesserungen brauchen einen Diff und abgeglichene A/B-Evidenz; Installer-Änderungen passieren das Gate; nichts wendet sich selbst an | „Selbstverbesserung“, die nur Regeln anhäuft |

---

## 🔁 Was OAW zusätzlich zu einem nativen Host hinzufügt

v1 wurde gebaut, als Coding-Agenten zwischen Sitzungen alles vergaßen. Heute lesen Claude Code und Codex Projekthinweisdateien, behalten ihren eigenen Speicher und entdecken Skills nativ. Der ehrliche Vergleich lautet daher nicht „mit oder ohne OAW“, sondern „nur nativer Host“ versus „nativer Host + OAW“.

| Wenn der Agent … braucht | Nur nativer Host | Nativer Host + OAW v2 |
|---|---|---|
| Projektregeln und echte Verifikationsbefehle | Liest seine eigene Hinweisdatei (`AGENTS.md` für Codex, `CLAUDE.md` für Claude Code) | Eine kurze `AGENTS.md`, die von beiden Hosts geteilt wird; `CLAUDE.md` importiert sie nur |
| Deine persönlichen Präferenzen über Sitzungen hinweg | Der eigene Speicher des Hosts, wo aktiviert | Dem Host überlassen; OAW fügt hier absichtlich nichts hinzu |
| Warum das Projekt eine Entscheidung getroffen hat | Persönlicher Speicher oder Chat-Verlauf: nicht im Repo, nicht mit dem Team oder dem anderen Host geteilt | Projektevidenz im Repo mit Quelle, Revision und Geltungsbereich; `memory recall` gibt begrenzte Auszüge zurück |
| Einer alten Notiz zu vertrauen | Dem Urteil des Agenten überlassen | Der Evidenz-Skill sagt, sie gegen aktuellen Code zu prüfen und überholte Schlussfolgerungen zu markieren |
| Dieselben Skills in beiden Hosts | Ein separater Ordner und eine Kopie pro Host | Eine autorisierte Quelle installiert `.agents/skills` und `.claude/skills`; `doctor` prüft sie |
| Eine neue Regel oder einen neuen Skill | Hinzugefügt, sobald jemand sie schreibt | Optionales `oaw-improve`: ein Diff, abgeglichene A/B-Evidenz und deine ausdrückliche Annahme |

> OAWs eingefrorener H1-Vergleich nutzte 12 Aufgaben in einem Python-Repo mit Claude Code + Opus 5.5 und Codex CLI + gpt-6.1-sol. Das Gesamturteil war unentschieden: Die Codex-Bedingung erfüllte die H1-Nutzenkriterien; die Claude-Bedingung konnte keinen Nutzen belegen. Die gesamten logischen Tokens einschließlich Cache-Reads und Subagenten betrugen das 2,58-fache des nativen Mittelwerts für Claude und das 1,92-fache für Codex, hauptsächlich durch große Änderungen. Dies sind H1-Messungen, keine allgemeine Token-Einsparungsaussage. [H1-Ergebnisse](https://github.com/lihowfun/O-ALL-WANT/blob/268429d/records/v2.0.1-experiments/H1/RESULT.md).
>
> D45 behält die Standardwerte als Produktentscheidung bei; die obige FIXCHECK-Disposition behält M3/R1 bei und setzt M1/M2/R2 zurück. FIXCHECK prüft die Reparaturen einmal auf Diagnoseaufgaben und kann kein unabhängiges Effektivitätsurteil fällen. Native Entdeckung und Berechtigungen bleiben host-/versionsabhängig. [Reparaturplan](docs/plans/v2.0.1-release-path.md).

---

## ⚡ Schnellstart

Erfordert Python 3.10+; die Laufzeit nutzt nur die Standardbibliothek. Vom OAW-Checkout aus:

```bash
python3 scripts/oaw.py init --target /path/to/project            # Codex skills (default)
python3 scripts/oaw.py init --target /path/to/project --host both
python3 scripts/oaw.py doctor --target /path/to/project
```

Die Standardinstallation legt eine kurze `AGENTS.md`, den Claude-Kompatibilitätsimport, die vollständige gepinnte EGM-Laufzeit mit sieben nativen Einstiegspunkten, die vier oben aufgeführten OAW-Einstiegspunkte und Context Hub mit seinem gemeinsamen Helfer an. Sie erstellt kein Speicherlog, keine Platzhalterarchitektur und keinen obligatorischen Sitzungsworkflow. Bestehende abweichende Inhalte werden geschützt.

Der optionale Checkout-Locator außerhalb des Projekts wird nur mit `--remember-checkout` geschrieben. Ziel und Einwilligung werden in der [CLI-Referenz](docs/CLI_Reference.md#optional-checkout-locator) beschrieben. Standardinstallationen lassen ihn unverändert.

Optionale Fähigkeiten sind additiv zu einer bestehenden Installation:

```bash
python3 scripts/oaw.py init --target /path/to/project --profile knowledge   # wiki renderer + wiki skill
python3 scripts/oaw.py init --target /path/to/project --with-improve        # proof-gated improvements
```

Die Bash-Abkürzung, vom Zielprojekt ausgeführt, lautet `bash /path/to/O-ALL-WANT/install.sh`. Beispiele: [Minimal](example/minimal-project/) · [Wissen und Verbesserung](example/public-hybrid-demo/)

### 📂 Ein bestehendes OAW-Projekt aktualisieren

```bash
python3 scripts/oaw.py migrate --target /path/to/project           # preview only
python3 scripts/oaw.py migrate --target /path/to/project --apply   # backups + proposals
```

Bekannte unveränderte Framework-Dateien werden aktualisiert. Eigene Richtlinien und Skills werden zu Vorschlägen und niemals überschrieben. Speicher, Wissen, Rohnotizen, `AI_CONTEXT.md`, `ROADMAP.md` und root `VERSION.json` bleiben dein. Prüfe ungelöste Vorschläge, bevor du die Migration als abgeschlossen betrachtest. Siehe [UPGRADING](docs/UPGRADING.md).

### ➕ Eigene Skills hinzufügen

```bash
python3 scripts/oaw.py add <GitHub URL | folder | name> ... --target /path/to/project   # one question, then installs
python3 scripts/oaw.py list --target /path/to/project                                   # what is installed, tested or not, how to remove
python3 scripts/oaw.py remove <name> --target /path/to/project                          # back to how it was before
```

Ohne Terminal gibt `add` diese eine Frage und den Befehl zur Beantwortung aus. Hooks, MCP-Server und gebündelte Skripte installieren sich nur mit deiner Zustimmung; nichts Abgerufenes wird ausgeführt. Siehe [CLI-Referenz](docs/CLI_Reference.md#your-own-skills-add-list-remove).

### 🔌 Hosts

| Host | Richtliniendatei | Skills-Ordner |
|---|---|---|
| **OpenAI Codex** | `AGENTS.md` | `.agents/skills/` (`--host codex`, Standard) |
| **Claude Code** | `CLAUDE.md` → `@AGENTS.md` | `.claude/skills/` (`--host claude`) |
| Beide | dieselbe gemeinsame Richtlinie | beide Ordner aus einer Quelle (`--host both`) |

OAW bearbeitet Host-Einstellungen nicht stillschweigend. `doctor` meldet getrennt, was unterstützt wird, und was aktiviert ist. Lokale Schema-Tests beweisen keine Live-Skill-Entdeckung in beiden Hosts. Siehe [Skill-Leitfaden](docs/Skill_Guide.md).

---

## 🔧 Direkte CLI

Führe diese von einem installierten Projekt aus:

| Befehl | Zweck |
|---|---|
| `python3 scripts/context_hub.py memory recall "cache decision" --json --max-chars 12000` | Begrenzter Recall mit Quellen und Fortsetzung |
| `python3 scripts/context_hub.py memory add "[DECISION] Keep the cache local — evidence: docs/experiment.md"` | Dauerhafte Evidenz aufzeichnen |
| `python3 scripts/context_hub.py get Cache_Decision` | Eine Wissensseite lesen |
| `python3 scripts/context_hub.py search "keyword" --compact` | Einzeilige Themensuche |
| `python3 scripts/oaw_mode.py suggest` · `show deep` | Light, Standard oder Deep aus dem Diff wählen (Standard light; EGM nur für deep) |
| `python3 scripts/wiki_sync.py refresh Topic` · `lint` | Wiki rendern und prüfen (knowledge-Profil) |
| `python3 scripts/improvement.py --help` | Verbesserungen vorschlagen, vergleichen und entscheiden (`--with-improve`) |

Vollständige Liste: [CLI-Referenz](docs/CLI_Reference.md) · [Selbstverbesserungs-Leitfaden](docs/SELF_IMPROVEMENT.md)

---

## 🧪 Skills über die Intake-Pipeline hinzufügen (Prototyp v0)

Jeder Skill, den OAW ab jetzt aufnimmt, folgt einem offiziellen Prozess: wöchentliches Scouting oder ein von dir genanntes Repository, ein versiegelter Schnappschuss außerhalb des Projekts, der nie ausgeführt wird, kostenlose statische Prüfungen, ein Testplan, komponentenweise Urteile (aufnehmen, ausscheiden oder zurückhalten), deine Genehmigung und ein benannter Build, den du in einem Schritt wiederherstellen kannst. Die lokale Seite animiert diese Pipeline und platziert die Aktionen jeder Stufe darauf.

```bash
python3 scripts/catalog.py ui --target /path/to/project     # the animated pipeline on 127.0.0.1
python3 scripts/catalog.py menu --target /path/to/project   # the same stages and actions in a terminal
```

v0 plant kostenpflichtige Tests und die null-Kontext-Goldfish-Bewertung, führt sie aber nicht aus; daher sind diese Stufen als geplant markiert, und die Qualität zeigt immer „nicht gemessen“. Modellgerichteter Skill-Text braucht ein Verhaltens-A/B, bevor er aufgenommen werden kann; daher hält v0 jeden Lebensmittel-Skill im Urteilsstadium. Prozess, was heute automatisiert ist, Bedienung, Sicherheitsregeln und Datenort: [SKILL_INTAKE](docs/SKILL_INTAKE.md) (Traditionelles Chinesisch).

---

## 🐕 Selbsthosting: Das Repo ist sein eigener erster Nutzer

Die Root-`AGENTS.md` und `CLAUDE.md` sind die eigenen Arbeitskopien des OAW-Teams, nicht die Vorlage, die du installierst. Die installierbare Version liegt in `templates/`, und die generierten Beispiele werden Byte für Byte gegen den Installer geprüft.

```bash
python3 scripts/harness_check.py
python3 scripts/sync_examples.py --write
```

Die vier Arten, wie OAW einen Harness oder Skill misst, und die gemeinsamen Regeln stehen in den
[Messregeln](docs/EVAL_PROTOCOL.md) (Traditionelles Chinesisch).
Aus einem Quell-Checkout meldet die [Evaluierungsbuchhaltung](docs/EVAL_LEDGER.md)
geplante Abdeckung, Kosten fehlgeschlagener Versuche und fehlenden Studienaufwand, mit einer optionalen Brücke zum vorhandenen gepaarten Vergleicher. Sie führt kein Modell aus und fügt keine installierten Startregeln hinzu:

```bash
python3 scripts/eval_ledger.py report bundle.json --format markdown
```

Siehe [CONTRIBUTING](CONTRIBUTING.md) und [CHANGELOG](CHANGELOG.md).

---

## Quelllinien (auf den Schultern von Giganten)

Genaue Versionen und Nutzungsstatus: [v2.0.1-Quellledger](docs/releases/2.0.1-sources.md).
EGM **0.1.0** bei [`f0ba151b252c9abf1318d9fe857a43265d06de89`](https://github.com/google/elephant-goldfish-model/tree/f0ba151b252c9abf1318d9fe857a43265d06de89)
ist in V2 gebündelt und wird in `.oaw/integrations/egm/` installiert, wenn das Rezept einen EGM-Skill auswählt. Upstream-Laufzeitdateien
behalten exakte Bytes, Apache-2.0-Lizenzierung und einzelne Hashes. Native Einstiegspunkt-
Adapter sind im Quellledger separat dokumentiert.
Siehe die [Review- und Ersatzentscheidungen](docs/reviews/2026-10-29-pr4-egm.md).

Mit der gepinnten Quelle gebündelte EGM-Anleitungen: [Erste Schritte](vendor/egm/docs/getting_started.md), [Codex](vendor/egm/docs/codex.md), [Claude](vendor/egm/docs/claude.md) und [unterstützte Umgebungen](vendor/egm/docs/harnesses.md). Ein installiertes Projekt behält diese unter `.oaw/integrations/egm/docs/`; löse Upstream-Anleitungslinks von diesem Verzeichnis aus auf.

**In v2 beibehaltene historische Konzept-Einflüsse** (Upstream-Versionen wurden nicht
aufgezeichnet; diese Links sind Lesehinweise, keine gepinnten Laufzeitabhängigkeiten)

- 📉 **[andrewyng/context-hub](https://github.com/andrewyng/context-hub)** — die Architektur von `context_hub.py`: durchsuchbares Wissen, Annotationen, Retrieval
- 🧠 **[MemPalace](https://github.com/MemPalace/mempalace)** — das getaggte Eintragsformat von `.agents/memory.md`
- 📚 **[Karpathy-artiges LLM-Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)** — die Aufteilung in Rohnotizen versus kompiliertes Wiki hinter `docs/raw/` → `docs/knowledge/`
- ⚡ **[Thin Harness / Fat Skills (Garry Tan)](https://x.com/garrytan/status/2042925773300908103)** — eine kurze Richtlinie mit in Skills geschobener Arbeit, jetzt native `SKILL.md`-Pakete
- 🤝 **[RTK (rtk-ai/rtk)](https://github.com/rtk-ai/rtk)** — Konzeptreferenz zum Kürzen von Tool-Ausgabe (`--compact`); OAW bündelt RTK nicht
- 🧰 **[Pi](https://github.com/earendil-works/pi)**, **[Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview)**, **[Hermes](https://hermes-agent.nousresearch.com/docs/)** — begrenzte Tool-Ausgabe und Lebenszyklusgrenzen; ihre Laufzeiten sind nicht eingebettet

**In v2 nicht mehr verwendet**

- 🔄 **[self-improving-agent / ClawHub](https://clawhub.ai/skills/self-improver)** — v1s `do_not_rerun`, Sitzungsendberichte und Fehlerprotokollierung stammten von diesem Muster; v2 ersetzte sie durch beweis-gate Verbesserungen
- 🧠 MemPalaces Abschlussdisziplin — mit dem obligatorischen Sitzungsworkflow entfernt; nur sein Eintragsformat bleibt

Tieferes Lesen: [Architektur-Ursprünge](docs/Architecture_Origins.md) · [Designprinzipien](docs/Design_Principles.md)

## Lizenz

MIT-Lizenz.
