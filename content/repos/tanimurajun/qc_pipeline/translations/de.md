# Qualitätskontroll-Pipeline für Spike Sorting

[![MATLAB R2020b or later](https://img.shields.io/badge/MATLAB-R2020b%2B-orange)](#requirements)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![DOI](https://zenodo.org/badge/github/1141264637.svg)](https://doi.org/10.5281/zenodo.25731398)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/tanimurajun/qc_pipeline) | 
[Español](https://zdoc.app/es/tanimurajun/qc_pipeline) | 
[Français](https://zdoc.app/fr/tanimurajun/qc_pipeline) | 
[日本語](https://zdoc.app/ja/tanimurajun/qc_pipeline) | 
[한국어](https://zdoc.app/ko/tanimurajun/qc_pipeline) | 
[Português](https://zdoc.app/pt/tanimurajun/qc_pipeline) | 
[Русский](https://zdoc.app/ru/tanimurajun/qc_pipeline) | 
[中文](https://zdoc.app/zh/tanimurajun/qc_pipeline)

Dieses Repository stellt MATLAB-Skripte zur Berechnung von Qualitätskontroll-Metriken (QC) für Spike-sortierte Einzelzellableitungen bereit, die mit Open-Ephys-Hardware und -Software aufgezeichnet wurden. Ziel dieser Pipeline ist die Bewertung der folgenden drei QC-Metriken für Daten, die mit Open Ephys aufgezeichnet, mit KiloSort4 sortiert und manuell in Phy2 kuratiert wurden:

- **Isolation Score (ISO score):** Bewertung der Wellenform-Isolation gegenüber dem Rauschsignal (basierend auf Joshua et al. 2007)
- **Waveform Difference Score (wave_diff):** Bewertung der Wellenform-Stabilität während der Aufzeichnungssitzung (siehe Galvan et al. 2025)
- **Refraktärzeit-Verletzungsrate (ISI-Verletzungsrate, ISIv):** Bewertung der physiologischen Plausibilität (Vermeidung sehr kurzer neuronaler Refraktärzeiten)

Eine detaillierte Erläuterung jeder Metrik mit visuellen Beispielen finden Sie in [INTRODUCTION.md](INTRODUCTION.md).

## Version

Die Erstversion für die GitHub-Veröffentlichung wurde am 4. Februar 2026 erstellt.

### Versionsverlauf

- v5.0.0 ist die erste getaggte Veröffentlichung von `qc_OE_v5.m`. Sie ergänzt Zitationsmetadaten und lässt den MATLAB-Code unverändert.

## Funktionsweise

Diese Pipeline:

1. Lädt die Rohdaten der Aufzeichnung sowie die Spike-sortierten Daten.
2. Berechnet drei QC-Metriken (ISO score, wave_diff, ISIv) für jedes Cluster.
3. Erstellt Zusammenfassungen pro Cluster und speichert die Ausgaben für weitere Visualisierungen und Analysen.

## Voraussetzungen

- **MATLAB R2020b oder neuer**
- **[npy-matlab](https://github.com/kwikteam/npy-matlab):** Erforderlich zum Lesen von `.npy`-Dateien aus der Kilosort-Ausgabe
- **[open-ephys-matlab-tools](https://github.com/open-ephys/open-ephys-matlab-tools):** Erforderlich zum Lesen von Open-Ephys-Sitzungsdaten

## Eingaben

### Funktionssignatur

```matlab
[I, T] = qc_OE_v5(data_dir, seg_len, seg_start_interval, gf)
```

### Eingabeparameter

| Parameter | Beschreibung |
|-----------|-------------|
| `data_dir` | Name des Open-Ephys-Datenverzeichnisses (z. B. `'2024-11-20_11-33-48'`) |
| `seg_len` | Segmentlänge in Sekunden für die segmentierte Analyse. Verwenden Sie `[]`, um die gesamte Aufzeichnung zu analysieren. |
| `seg_start_interval` | Intervall zwischen den Segment-Startzeiten in Sekunden. Verwenden Sie `[]`, um die gesamte Aufzeichnung zu analysieren. |
| `gf` | Grafik-Flag: `1` zum Erzeugen eines Balkendiagramms der Isolation Scores, `0` zum Überspringen |

### Anwendungsbeispiel

```matlab
% Analyze entire recording with graphical output
[I, T] = qc_OE_v5('2024-11-20_11-33-48', [], [], 1);

% Analyze in 60-second segments starting every 30 seconds, no graphics for ISO
[I, T] = qc_OE_v5('2024-11-20_11-33-48', 60, 30, 0);
```

### Interaktive Auswahl

Während der Ausführung fordert das Skript Sie zur Auswahl folgender Angaben auf:
1. Nummer des Recording Node
2. Nummer der Aufzeichnung (Recording)

### Erforderliche Dateien

Die Pipeline erwartet folgende Verzeichnisstruktur:

```
data_dir/
└── Record Node {X}/
    └── experiment{Y}/
        └── recording{Z}/
            └── continuous/
                └── {Name_of}.{Acquisition_Board}/
                    ├── continuous.dat
                    ├── timestamps.npy
                    └── kilosort4/
                        ├── params.py
                        ├── spike_times.npy
                        ├── spike_templates.npy
                        ├── spike_clusters.npy
                        ├── templates.npy
                        ├── amplitudes.npy
                        ├── channel_positions.npy
                        ├── channel_map.npy
                        ├── cluster_info.tsv
                        └── ISI/
                            └── cluster{ID}.bis  (binary ISI files)
```

**Hinweis:**
- Das Skript verwendet Wildcard-Matching (`*.*`), um unterschiedliche Benennungskonventionen von Open-Ephys-Erfassungsboards zu unterstützen.
- Falls ISI-Dateien (.bis) nicht gefunden werden, erzeugt das Skript diese automatisch aus den Spike-Timing-Daten.

## Ausgaben

### Rückgabewerte

| Variable | Beschreibung |
|----------|-------------|
| `I` | Struktur-Array mit detaillierten QC-Daten für jedes Cluster |
| `T` | Numerische Matrix mit zusammenfassenden QC-Metriken (9 Spalten) |

### Spalten der T-Matrix

| Spalte | Bezeichnung | Beschreibung |
|--------|-------|-------------|
| 1 | Cluster_ID | Kilosort-Cluster-ID |
| 2 | Channel | Primäre Kanalnummer (0-basiert) |
| 3 | Unit_depth | Geschätzte Tiefe der Unit |
| 4 | Firing_rate | Feuerrate (Hz) |
| 5 | Num_spikes | Gesamtanzahl der Spikes |
| 6 | Iso_score | Mittlerer Isolation Score |
| 7 | Wave_z_score | Z-Index für die Wellenform-Stabilität |
| 8 | Wave_c_score | C-Index für die Wellenform-Stabilität |
| 9 | ISIv | ISI-Verletzungsrate (Anteil der ISIs < 2 ms) |

### Ausgabedateien

Alle Ausgabedateien werden im Verzeichnis `data_dir` gespeichert:

| Datei | Beschreibung |
|------|-------------|
| `qc_{data_dir}_rec{N}.xlsx` | Excel-Datei mit der T-Matrix einschließlich Spaltenüberschriften |
| `qc_{data_dir}_rec{N}.fig` | MATLAB-Abbildungsdatei mit Balkendiagramm des Isolation Score (wenn `gf = 1`) |
| `qc_{data_dir}_rec{N}.mat` | MAT-Datei mit der vollständigen I-Struktur |

## Algorithmusparameter

Die folgenden Parameter sind am Anfang des Codes im Abschnitt „Constitutional variables“ aufgeführt. Diese Parameter müssen gegebenenfalls angepasst werden:

| Parameter | Wert | Beschreibung | Score |
|-----------|-------|-------------|-------------|
| `lambda` | 10 | Skalierungsfaktor für die Ähnlichkeitsberechnung des ISO Score | ISO |
| `upsampling_frequency` | 100,000 Hz | Zielfrequenz für das Wellenform-Upsampling | ISO |
| `noise_detection_threshold` | 2 | Perzentil-Schwellenwert für die Rauscherkennung | ISO |
| `max_spikes_used` | 1,000 | Maximale Anzahl an Spikes/Rauschereignissen für den ISO Score | ISO |
| `quality_threshold` | 2 ms | Refraktärzeit-Schwellenwert für die ISIv-Berechnung | ISIv |
| `isiv_threshold` | 0.02 | ISIv-Schwellenwert für die Unit-Filterung (0.02 = 2 %) | ISIv |
| `yes_isiv_filter` | 1 | ISIv-Schwellenwertfilter anwenden (1 = EIN, 0 = AUS) | ISIv |
| `wave_diff_range_mode` | 'spikes' | Methode zur Festlegung des Referenzbereichs auswählen. Optionen: 'spikes', 'time', 'proportion_spikes', 'proportion_time' | wave_diff |
| `wave_diff_wave_range` | [1, 100] | Referenz-Wellenformbereich (erste 100 Spikes) | wave_diff |
| `wave_diff_z_target` | 2.5 | Z-Score-Schwellenwert für den wave_diff-Z-Index | wave_diff |
| `wave_diff_c_target` | 0.975 | Perzentil-Schwellenwert für den wave_diff-C-Index | wave_diff |
| `wave_diff pre_t` | 1 ms | Vor-Spike-Zeitfenster für die Wellenform-Extraktion (fest kodiert) | wave_diff |
| `wave_diff post_t` | 2 ms | Nach-Spike-Zeitfenster für die Wellenform-Extraktion (fest kodiert) | wave_diff |

## Referenzen

#### ISO score
- Joshua M, Elias S, Levine O, Bhrgava R. (2007). Quantifying the isolation quality of extracellularly recorded action potentials. *Journal of Neuroscience Methods*, 163(2), 267–282.

#### Waveform-Difference-Algorithmus
- Galvan A, Hu X, Martel A-M, Heffernan KS, Devergnas A, Wichmann T. (2025) Temporal Variability in the Spiking Activity of Neurons in the External Globus Pallidus in Healthy and Parkinsonian Monkeys. *Journal of Neuroscience*, 46(13):e1283252026.

## Autoren

- **Jun Tanimura** – Code-Verfeinerungen und Wartung
- **Peter Gombkoto** – Code-Verfeinerungen
- **Adriana Galvan** – Datenverarbeitung, Tests
- **Thomas Wichmann** – Konzeptionelles Design, Algorithmus-Implementierung für die drei wichtigsten QC-Metriken sowie Datenverarbeitungsprozess

Entwickelt im Galvan & Wichmann Lab an der Emory University.

## Zitation

Tanimura, J., Gombkoto, P., Galvan, A., & Wichmann, T. (2026). *Quality Control Pipeline for Spike Sorting* (v5.0.0) [Software]. Zenodo. [https://doi.org/10.5281/zenodo.25731399](https://doi.org/10.5281/zenodo.25731399)

Zitationsdetails siehe [CITATION.cff](CITATION.cff). Bitte nennen Sie das Labor und die Autoren, wenn Sie diesen Code verwenden oder anpassen.

## Lizenz

[MIT License](https://opensource.org/license/MIT). Weitere Details siehe [LICENSE](LICENSE).
