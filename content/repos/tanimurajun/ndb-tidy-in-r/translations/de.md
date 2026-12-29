# Tägliches Long-Format für NDB-Abrechnungsdaten

[![Getestet mit R 4.6.2](https://img.shields.io/badge/R-4.6.2-276DC3?logo=r&logoColor=white)](#voraussetzungen)
[![Getestet mit Quarto 1.10.19](https://img.shields.io/badge/Quarto-1.10.19-75AADB?logo=quarto&logoColor=white)](#voraussetzungen)
[![License BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-green.svg)](LICENSE)
[![DOI](https://zenodo.org/badge/github/1515682551.svg)](https://doi.org/10.5281/zenodo.25730737)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/tanimurajun/ndb-tidy-in-r) | 
[English](https://zdoc.app/en/tanimurajun/ndb-tidy-in-r) | 
[Español](https://zdoc.app/es/tanimurajun/ndb-tidy-in-r) | 
[Français](https://zdoc.app/fr/tanimurajun/ndb-tidy-in-r) | 
[한국어](https://zdoc.app/ko/tanimurajun/ndb-tidy-in-r) | 
[Português](https://zdoc.app/pt/tanimurajun/ndb-tidy-in-r) | 
[Русский](https://zdoc.app/ru/tanimurajun/ndb-tidy-in-r) | 
[中文](https://zdoc.app/zh/tanimurajun/ndb-tidy-in-r)

Die NDB ist eine nationale Datenbank Japans, die Krankenversicherungsabrechnungen sowie Daten zu spezifischen Vorsorgeuntersuchungen und Gesundheitsberatungen enthält. Sie eignet sich zur landesweiten Untersuchung von Fallzahlen medizinischer Leistungen und Verordnungen, regionalen Unterschieden, jährlichen Entwicklungen sowie Gesundheitskosten und ermöglicht zudem die Nachverfolgung individueller Patientenverläufe.

Dieses Repository bringt medizinische Leistungen aus dem ambulanten Bereich, dem stationären Bereich und dem DPC-System in ein Long-Format, in dem jede Zeile „einen bestimmten Abrechnungstag einer bestimmten Leistungsposition“ darstellt. Durch das Hinzufügen einer Patienten-ID zu jeder Zeile lässt sich nachverfolgen, welche medizinischen Leistungen dieselbe Patientin bzw. derselbe Patient wann erhalten hat. Die Implementierung basiert auf R + Quarto.

Forschende können anhand dieses Codes die Vorverarbeitungsschritte planen und das I/O-Format für nachgelagerte Analysen festlegen, noch bevor sie die Sonderextraktionsdaten der NDB vom japanischen Ministerium für Gesundheit, Arbeit und Soziales (MHLW) erhalten. Mit den öffentlichen Beispieldaten lassen sich auch die Ausgabedateien erzeugen.

## Inhaltsverzeichnis

- [Übersicht](#übersicht)
- [Voraussetzungen](#voraussetzungen)
- [Verwendung](#verwendung)
- [Dateistruktur](#dateistruktur)
- [Analyseinhalt](#analyseinhalt)
- [Datenspezifische Hinweise](#datenspezifische-hinweise)
- [Anwendungsbereich](#anwendungsbereich)
- [Zitierung und Danksagung](#zitierung-und-danksagung)
- [Lizenz](#lizenz)

## Übersicht

```text
医科外来・医科入院・DPCのCSV
    ├── 01〜05　診療行為（SI）を算定日ごとに展開 → 日別明細（si）
    └── 06　　　レセプト共通情報（RE）から作成 → 通番と患者IDの対応表（headers）

日別明細 ＋ 通番と患者IDの対応表
    ↓ 06　レセプト通番で結合
患者ID付きの日別明細
```

Die Nummern 01–06 entsprechen den Abschnitten im [Quarto-Notebook](notebooks/01_data_preparation.qmd). In den Abschnitten 01–04 werden die medizinischen Leistungen nach Tag aufbereitet, in 05 vertikal zusammengeführt und in 06 mit der Patienten-ID verknüpft.

Wurde dieselbe Leistungsposition am selben Tag mehrfach abgerechnet, wird sie in einer Zeile zusammengefasst, und die Anzahl für diesen Tag wird in der Spalte `daily_count` gespeichert. Zur Nachverfolgung der Patienten wird ID5 verwendet.

## Voraussetzungen

Die Funktionsfähigkeit wurde mit R 4.6.2 und Quarto 1.10.19 getestet.

- R
- Quarto
- R-Pakete: `data.table`, `knitr`, `rmarkdown`, `zip`

```r
install.packages(c("data.table", "knitr", "rmarkdown", "zip"))
```

## Verwendung

### 1. Mit den öffentlichen Beispieldaten ausführen

```sh
# リポジトリのルートで実行
Rscript run.R
```

Beim ersten Ausführen werden die vier ZIP-Dateien des MHLW automatisch nach `data/public/` heruntergeladen. Falls `run-config.rds` vorhanden ist, löschen Sie diese Datei oder verschieben Sie sie vor der Ausführung aus dem Repository.

Beachten Sie, dass die öffentlichen Beispieldaten für die Abschnitte 01–05 keine ID5 enthalten. Daher verwendet Abschnitt 06 einen anderen Dummy-Verknüpfungsdatensatz des MHLW (DS02). Da DS02 ebenfalls keine ID5-Spalte enthält, wird die dort enthaltene virtuelle ID0 verwendet, um den Schritt der Erstellung einer Zuordnungstabelle zwischen laufender Nummer und Patienten-ID zu überprüfen. Da sich die zugrunde liegenden Daten von den Tageseinzelposten unterscheiden, wird die Patienten-ID nicht angehängt.

Um die Markdown-Datei für GitHub neu zu generieren, führen Sie `Rscript run.R --gfm` aus.

<details>
<summary>ZIP-Dateien manuell bereitstellen</summary>

Laden Sie die folgenden vier Dateien herunter und legen Sie sie unverändert und gepackt als ZIP-Dateien in `data/public/` ab.

```text
data/public/
├── 001115188.zip  # 医科外来
├── 001115220.zip  # 医科入院
├── 001115232.zip  # DPC
└── 001367569.zip  # NDB・介護DB連結ダミー（DS02）
```

- [001115188.zip](https://www.mhlw.go.jp/content/12400000/001115188.zip) (Ambulante Versorgung)
- [001115220.zip](https://www.mhlw.go.jp/content/12400000/001115220.zip) (Stationäre Versorgung)
- [001115232.zip](https://www.mhlw.go.jp/content/12400000/001115232.zip) (DPC)
- [001367569.zip](https://www.mhlw.go.jp/content/12400000/001367569.zip) (NDB-/Pflege-DB-Verknüpfungs-Dummy; verwendet die medizinischen und DPC-RE-Dateien aus DS02)

</details>

### 2. Schrittweise im Quarto-Notebook ausführen

Sie erhalten dasselbe Ergebnis, wenn Sie das [Quarto-Notebook](notebooks/01_data_preparation.qmd) in RStudio oder einer ähnlichen Umgebung öffnen und die Code-Chunks der Reihe nach von oben nach unten ausführen. Die algorithmische Logik wurde weitestgehend innerhalb der jeweiligen Chunks gekapselt (spätere Chunks können jedoch Funktionen verwenden, die in früheren Chunks definiert wurden).

### 3. Mit Sonderextraktionsdaten ausführen

Für den Eingabeordner wird folgende Struktur erwartet. Die CSV-Dateien müssen in der ersten Zeile Spaltennamen enthalten, und die Dateinamen müssen mit dem Behandlungsjahr/-monat (6 Ziffern) beginnen.

```text
入力フォルダ/
├── MED/   # IR、RE、SI、SY のフォルダ（例：MED/SI/202404.csv）
└── DPC/   # IR、RE、SI、BU、CD、SB のフォルダ
```

Speichern Sie die Eingabe- und Ausgabepfade im Stammverzeichnis des Repositorys wie folgt in `run-config.rds` und führen Sie anschließend das Skript aus. Das Ausgabeverzeichnis muss sich außerhalb des Repositorys befinden.

```r
saveRDS(list(input = "actual",
             folder = "/path/to/input",    # 入力フォルダ（絶対パス）
             output = "/path/to/output"),  # 出力フォルダ（絶対パス）
        "run-config.rds")
```

```sh
Rscript run.R
```

Die Zwischendaten werden unter `stages/` im angegebenen Ausgabeordner gespeichert, die Ausführungsergebnisse unter `reports/01_data_preparation.html`. Da die HTML-Datei Auswertungen von Echtdaten enthält, darf sie nicht veröffentlicht werden.

Solange `run-config.rds` vorhanden ist, verwenden Sie `Rscript run.R` zum Erstellen der HTML-Datei. Das direkte Rendern des Notebooks sowie die Markdown-Generierung mit `--gfm` werden deaktiviert. Um wieder die öffentlichen Beispieldaten auszuführen, verschieben Sie `run-config.rds` aus dem Repository.

### 4. Aufbereitete Tabellen einlesen

Setzen Sie nach der Ausführung das Stammverzeichnis des Repositorys als Arbeitsverzeichnis und lesen Sie die Daten in R wie folgt ein. Wenn Sie das Skript mit Sonderextraktionsdaten ausgeführt haben, ersetzen Sie `data/work` durch Ihren angegebenen Ausgabeordner.

```r
claims <- readRDS("data/work/stages/05.rds")
head(claims$si)
head(claims$cd)

followup <- readRDS("data/work/stages/06.rds")
head(followup$headers)
# 同じデータから作った場合だけ、患者ID付きの明細がある
if (!is.null(followup$si)) head(followup$si)
```

Die wichtigsten Spalten der Tageseinzelposten (`claims$si`) lauten wie folgt:

| Spalte | Beschreibung |
| --- | --- |
| `source_type` | Unterscheidung zwischen ambulant, stationär und DPC (`outpatient`, `inpatient`, `dpc`) |
| `seq2_no` | Laufende Abrechnungsnummer |
| `re_seq1_no` | Zeilennummer der zugehörigen RE-Zeile. Bei den öffentlichen DPC-Beispieldaten wird dieser Wert aus der Zeilenreihenfolge abgeleitet und unterscheidet sich von der Nummer der Zusammenfassungskategorie bei Sonderextraktionen. |
| `division` | DPC-Zusammenfassungskategorie (bei regulären ärztlichen Abrechnungen leer) |
| `seq1_no` | Ursprüngliche Zeilennummer in SI |
| `admission_date` | Aufnahmedatum (im ambulanten Bereich leer) |
| `service_date` | Abrechnungstag |
| `prac_act_cd` | Code der medizinischen Leistung |
| `daily_count` | Abrechnungshäufigkeit an diesem Tag |
| `req_ym` | Abrechnungsjahr/-monat |

Eine Übersicht der Ausgabedaten:

| Ausgabe | Was eine Zeile darstellt | Öffentliche Beispieldaten | Bei Verknüpfung desselben Extrakts |
| --- | --- | :---: | :---: |
| `claims$si` | Ein Tag einer Leistungsposition (SI) | ○ | ○ |
| `claims$cd` | Eine Position der DPC-Kodierungsinformationen (CD) | ○ | ○ |
| `followup$headers` | Patienten-ID und Behandlungsjahr/-monat zu einer laufenden Nummer | ○ | ○ |
| `followup$si` | Ein Tag von SI mit zusätzlicher Spalte für die Patienten-ID | — | ○ |
| `followup$cd` | Eine Position von CD mit zusätzlicher Spalte für die Patienten-ID | — | ○ |

In Abschnitt 06 wird vor dem Hinzufügen von `patient_id` zu jeder Zeile aus 05 geprüft, dass keine doppelten laufenden Nummern oder fehlenden Zuordnungen vorliegen und dass sowohl die Unterscheidung zwischen medizinisch/DPC als auch der Behandlungsmonat übereinstimmen.

## Dateistruktur

```text
.
├── run.R                  # 一括実行
├── R/
│   ├── io.R               # 読み込み（列位置、ZIP内のファイル名）
│   └── render.R           # ノートの実行
├── notebooks/
│   ├── 01_data_preparation.qmd         # 01〜06の全章を含むノート
│   └── 01_data_preparation_results.md  # その実行結果
├── data/                  # 公開ZIPと中間データ
├── CITATION.cff
└── LICENSE
```

## Analyseinhalt

Ziel ist es, Tageseinzelposten zu erstellen, mit denen sich nachverfolgen lässt, welche medizinischen Leistungen dieselbe Patientin bzw. derselbe Patient wann erhalten hat. Der Ablauf gliedert sich in die folgenden zwei Phasen. Über die Abschnittsnummern können Sie Code und Ausgabe einsehen (ohne R selbst ausführen zu müssen).

### 1. Medizinische Leistungen nach Tag aufbereiten (01–05)

Die Abrechnungsdaten sind nach Informationstyp auf verschiedene CSV-Dateien aufgeteilt. IR enthält Angaben zur medizinischen Einrichtung und zum Abrechnungsjahr/-monat, RE enthält allgemeine Abrechnungsinformationen (wie Behandlungsjahr/-monat und Aufnahmedatum) und SI enthält die einzelnen medizinischen Leistungen. Die laufende Nummer verknüpft diese Dateien zu derselben Abrechnung.

Ambulante, stationäre und DPC-Daten werden getrennt in Tagestabellen umgewandelt und in Abschnitt 05 vertikal zusammengeführt. In den Abschnitten 01 und 02 werden grundlegende Verarbeitungsschritte implementiert, die in späteren Abschnitten wiederverwendet werden.

| Abschnitt | Gegenstand | Aufgabe |
| :---: | --- | --- |
| [01](notebooks/01_data_preparation_results.md#01医科外来の結合) | Ambulante Versorgung | IR und RE über die laufende Nummer mit den medizinischen Leistungen verknüpfen |
| [02](notebooks/01_data_preparation_results.md#02日別の算定回数) | Ambulante Versorgung | Auf Tagesebene expandieren und Häufigkeiten abgleichen |
| [03](notebooks/01_data_preparation_results.md#03医科入院) | Stationäre Versorgung | Dieselbe Verarbeitung anwenden und Konsistenz mit dem Aufnahmedatum prüfen |
| [04](notebooks/01_data_preparation_results.md#04dpcの総括と内訳) | DPC | Zusammenfassung und Aufschlüsselung unterscheiden und auf Tagesebene expandieren |
| [05](notebooks/01_data_preparation_results.md#05日別明細の統合) | Gesamt | Ambulante, stationäre und DPC-Daten vertikal zusammenführen |

Hinweis: IR, RE und SI stehen vermutlich für *IRyou kikan* (medizinische Einrichtung), *REceipt* (Abrechnung) und *SInryou koui* (medizinische Leistung).

### 2. Medizinische Leistungen mit Patienten-ID verknüpfen (06)

| Abschnitt | Gegenstand | Aufgabe |
| :---: | --- | --- |
| [06](notebooks/01_data_preparation_results.md#06日別明細への患者idの付与) | Gesamt | Zuordnungstabelle zwischen laufender Nummer und Patienten-ID aus RE erstellen und die Patienten-ID an die Tageseinzelposten anhängen |

Mit den öffentlichen Beispieldaten wird nur die Erstellung der Zuordnungstabelle überprüft.

Die Verfolgung derselben Patientin bzw. desselben Patienten über Monate oder über medizinische und DPC-Abrechnungen hinweg mithilfe der Patienten-ID ist Aufgabe nachgelagerter Analysen und wird in diesem Repository nicht behandelt.

### Entwicklung der Datenstruktur (01–06)

Durch den oben beschriebenen Prozess verändert sich die Datenstruktur wie folgt (fiktives Beispiel).

```text
元のSI（1行 = 1明細の1か月分）
    通番  行為  月の回数  5日  12日
    001   A     3         1    2

      ↓

01　IR・REを結合：診療年月と請求年月が付く
    通番  行為  月の回数  5日  12日  診療年月  請求年月
    001   A     3         1    2     2024-04   2024-05

      ↓

02　日ごとの行に分ける：外来の日別明細（1行 = 1明細の1日分）
（診療年月と日の欄は「診療日」になる）
    通番  行為  診療日      回数   請求年月
    001   A     2024-04-05  1     2024-05
    001   A     2024-04-12  2     2024-05

      ↓

03・04　入院とDPCも、同じ形の日別明細をそれぞれ準備する
    入院の日別明細
    通番  行為  診療日      回数   請求年月
    002   B     2024-04-08  1     2024-05

    DPCの日別明細
    通番  行為  診療日      回数   請求年月
    003   C     2024-04-20  1     2024-05

      ↓

05　外来・入院・DPCを縦に連結する：日別明細
    区分  通番  行為  診療日      回数   請求年月
    外来  001   A     2024-04-05  1     2024-05
    外来  001   A     2024-04-12  2     2024-05
    入院  002   B     2024-04-08  1     2024-05
    DPC   003   C     2024-04-20  1     2024-05

      ↓

06　REから通番と患者IDの対応表を作る（REには通番と患者ID（ID5）の両方がある）
    通番  患者ID
    001   P1
    002   P2
    003   P1

      ↓ 05の日別明細と、通番で照合する

06　患者IDを付ける：患者ID付きの日別明細
    患者ID  区分  通番  行為  診療日      回数   請求年月
    P1      外来  001   A     2024-04-05  1     2024-05
    P1      外来  001   A     2024-04-12  2     2024-05
    P2      入院  002   B     2024-04-08  1     2024-05
    P1      DPC   003   C     2024-04-20  1     2024-05
```

## Datenspezifische Hinweise

### Im Code bereits berücksichtigte Besonderheiten

- **Abrechnungstag bei stationärer Aufnahme im Vormonat:** Für Jahr und Monat des Abrechnungstags wird das Behandlungsjahr/-monat verwendet, nicht das Aufnahmedatum. Erfolgt beispielsweise die Aufnahme am 28. März und ist in der April-Abrechnung in der Spalte „Tag 2“ eine Anzahl eingetragen, so ist der Abrechnungstag der 2. April.
- **DPC-Aufschlüsselungen:** Im DPC-System kann eine Abrechnung in mehrere Aufschlüsselungen unterteilt sein, wobei jede Aufschlüsselung einen eigenen RE-Datensatz hat. Da die laufende Nummer über alle Aufschlüsselungen hinweg identisch ist, lässt sich allein anhand der laufenden Nummer nicht feststellen, zu welcher Aufschlüsselung eine Leistungsposition gehört. Dieser Code nutzt die Zeilenreihenfolge und ordnet jeder Leistungsposition den unmittelbar vorangehenden RE-Datensatz mit derselben laufenden Nummer zu.

### Hinweise zu den Ausgabedaten

- **Die Anzahl der stationären Abrechnungen entspricht nicht der Anzahl der Krankenhausaufenthalte.** Ein einzelner Aufenthalt, der sich über März und April erstreckt, ergibt zwei Abrechnungen.
- **Die Anzahl der Tage mit abgerechneten Leistungen entspricht nicht der Verweildauer.** Auch während eines stationären Aufenthalts entstehen für Tage ohne abgerechnete Leistungen unter Umständen keine Zeilen.
- **Im DPC-System kann dieselbe medizinische Leistung sowohl in SI als auch in CD enthalten sein.** Dieser Code belässt beide in getrennten Tabellen. Wenn Sie die Häufigkeiten aus beiden Tabellen addieren, kann eine einzelne Leistung doppelt gezählt werden.

## Anwendungsbereich

Dieser Code ist für Sonderextraktionsdaten konzipiert und wurde mit den öffentlichen Beispieldaten getestet. Prüfen Sie bei der Verwendung mit Sonderextraktionsdaten die folgenden Punkte:

- **Dateistruktur und Spaltennamen:** Das Einlesen von Echtdaten basiert auf einem angenommenen Format. Gleichen Sie es mit Ihrer bereitgestellten Feldliste ab und passen Sie bei Bedarf `read_delivery` in [R/io.R](R/io.R) an.
- **Erfassungszeitraum von ID5:** ID5 ist in Abrechnungsdaten [ab dem Behandlungsmonat Februar 2022](https://www.mhlw.go.jp/content/12400000/001744589.pdf#page=6) enthalten.
- **Einträge mit fehlender oder ungültiger ID5:** Diese Zeilen werden nicht gelöscht und nicht durch andere IDs ersetzt. Schließen Sie sie bei patientenbezogenen Längsschnittanalysen aus.

Auch für andere Formate als Sonderextraktionsdaten lässt sich dieser Ablauf möglicherweise auf Einzelpostendaten mit Patienten-IDs übertragen, indem der Einleseteil an das jeweilige Format angepasst wird.

## Zitierung und Danksagung

Wenn Sie diesen Code in Ihrer Forschung verwenden, erwägen Sie bitte eine Zitierung oder Erwähnung in der Danksagung (optional). Die erforderlichen Zitationsangaben finden Sie in [CITATION.cff](CITATION.cff).

## Lizenz

Der Code und die Dokumentation in diesem Repository stehen unter der [BSD-3-Clause-Lizenz](LICENSE). Für [v0.1.0](https://github.com/tanimurajun/ndb-tidy-in-r/blob/v0.1.0/LICENSE) gilt weiterhin die MIT-Lizenz.

Öffentliche Daten und Materialien des Ministeriums für Gesundheit, Arbeit und Soziales (MHLW) sind von dieser Lizenz ausgenommen. Die Tabellen und Ausführungsergebnisse wurden vom Autor aus den [öffentlichen Beispieldaten und dem NDB-/Pflege-DB-Verknüpfungs-Dummy](#1-mit-den-öffentlichen-beispieldaten-ausführen) aufbereitet und aggregiert. Bei der Nutzung beachten Sie bitte die [Nutzungsbedingungen des MHLW](https://www.mhlw.go.jp/chosakuken/index.html).
