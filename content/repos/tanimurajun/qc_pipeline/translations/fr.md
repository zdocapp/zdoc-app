# Pipeline de contrôle qualité pour le Spike Sorting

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

Ce dépôt fournit des scripts MATLAB permettant de calculer des métriques de contrôle qualité (QC) pour des enregistrements unicellulaires triés par potentiels d'action (spike sorting), acquis avec le matériel et le logiciel Open Ephys. Ce pipeline a pour objectif d'évaluer les trois métriques QC suivantes sur des données enregistrées avec Open Ephys, triées avec KiloSort4 et curatées manuellement dans Phy2 :

- **Score d'isolation (ISO score) :** évaluation de l'isolation de la forme d'onde par rapport au signal de bruit (d'après Joshua et al. 2007)
- **Score de différence de forme d'onde (wave_diff) :** évaluation de la stabilité de la forme d'onde au cours de la session d'enregistrement (voir Galvan et al. 2025)
- **Taux de violation de la période réfractaire (taux de violation ISI, ISIv) :** évaluation de la plausibilité physiologique (évitement des périodes réfractaires neuronales très courtes)

Pour une explication détaillée de chaque métrique accompagnée d'exemples visuels, consultez [INTRODUCTION.md](INTRODUCTION.md).

## Version

La version initiale pour la publication sur GitHub a été générée le 4 février 2026.

### Historique des versions

- v5.0.0 est la première version étiquetée de `qc_OE_v5.m`. Elle ajoute les métadonnées de citation et laisse le code MATLAB inchangé.

## Fonctionnement

Ce pipeline :

1. Charge les données brutes du signal enregistré ainsi que les données issues du spike sorting.
2. Calcule trois métriques QC (ISO score, wave_diff, ISIv) pour chaque cluster.
3. Génère des résumés par cluster et enregistre les sorties pour une visualisation et une analyse ultérieures.

## Prérequis

- **MATLAB R2020b ou version ultérieure**
- **[npy-matlab](https://github.com/kwikteam/npy-matlab) :** requis pour lire les fichiers `.npy` produits par Kilosort
- **[open-ephys-matlab-tools](https://github.com/open-ephys/open-ephys-matlab-tools) :** requis pour lire les données de session Open Ephys

## Entrées

### Signature de la fonction

```matlab
[I, T] = qc_OE_v5(data_dir, seg_len, seg_start_interval, gf)
```

### Paramètres d'entrée

| Paramètre | Description |
|-----------|-------------|
| `data_dir` | Nom du répertoire de données Open Ephys (par ex., `'2024-11-20_11-33-48'`) |
| `seg_len` | Durée de segment en secondes pour l'analyse segmentée. Utilisez `[]` pour analyser l'enregistrement complet. |
| `seg_start_interval` | Intervalle en secondes entre les instants de début des segments. Utilisez `[]` pour analyser l'enregistrement complet. |
| `gf` | Indicateur graphique : `1` pour générer un diagramme en barres des scores d'isolation, `0` pour ignorer |

### Exemple d'utilisation

```matlab
% Analyze entire recording with graphical output
[I, T] = qc_OE_v5('2024-11-20_11-33-48', [], [], 1);

% Analyze in 60-second segments starting every 30 seconds, no graphics for ISO
[I, T] = qc_OE_v5('2024-11-20_11-33-48', 60, 30, 0);
```

### Sélection interactive

Pendant l'exécution, le script vous invite à sélectionner :
1. Le numéro du nœud d'enregistrement (Recording node)
2. Le numéro de l'enregistrement (Recording)

### Fichiers requis

Le pipeline attend la structure de répertoires suivante :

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

**Remarque :**
- Le script utilise des caractères génériques (`*.*`) afin de s'adapter aux différentes conventions de nommage des cartes d'acquisition Open Ephys.
- Si les fichiers ISI (.bis) sont introuvables, le script les génère automatiquement à partir des données temporelles des spikes.

## Sorties

### Valeurs de retour

| Variable | Description |
|----------|-------------|
| `I` | Tableau de structures contenant les données QC détaillées pour chaque cluster |
| `T` | Matrice numérique contenant les métriques QC synthétiques (9 colonnes) |

### Colonnes de la matrice T

| Colonne | Libellé | Description |
|--------|-------|-------------|
| 1 | Cluster_ID | Identifiant de cluster Kilosort |
| 2 | Channel | Numéro du canal principal (indexé à partir de 0) |
| 3 | Unit_depth | Profondeur estimée de l'unité |
| 4 | Firing_rate | Fréquence de décharge (Hz) |
| 5 | Num_spikes | Nombre total de spikes |
| 6 | Iso_score | Score d'isolation moyen |
| 7 | Wave_z_score | Indice Z de stabilité de forme d'onde |
| 8 | Wave_c_score | Indice C de stabilité de forme d'onde |
| 9 | ISIv | Taux de violation ISI (proportion d'ISI < 2 ms) |

### Fichiers de sortie

Tous les fichiers de sortie sont enregistrés dans le répertoire `data_dir` :

| Fichier | Description |
|------|-------------|
| `qc_{data_dir}_rec{N}.xlsx` | Fichier Excel contenant la matrice T avec en-têtes de colonnes |
| `qc_{data_dir}_rec{N}.fig` | Fichier figure MATLAB avec le diagramme en barres du score d'isolation (si `gf = 1`) |
| `qc_{data_dir}_rec{N}.mat` | Fichier MAT contenant la structure I complète |

## Paramètres de l'algorithme

Les paramètres suivants sont répertoriés en haut du code dans la section « Constitutional variables ». Ces paramètres peuvent nécessiter un ajustement :

| Paramètre | Valeur | Description | Score |
|-----------|-------|-------------|-------------|
| `lambda` | 10 | Facteur d'échelle pour le calcul de similarité de l'ISO score | ISO |
| `upsampling_frequency` | 100,000 Hz | Fréquence cible pour le suréchantillonnage de la forme d'onde | ISO |
| `noise_detection_threshold` | 2 | Seuil de centile pour la détection du bruit | ISO |
| `max_spikes_used` | 1,000 | Nombre maximal de spikes/événements de bruit pour l'ISO score | ISO |
| `quality_threshold` | 2 ms | Seuil de période réfractaire pour le calcul de l'ISIv | ISIv |
| `isiv_threshold` | 0.02 | Seuil ISIv pour le filtrage des unités (0.02 = 2 %) | ISIv |
| `yes_isiv_filter` | 1 | Appliquer le filtre de seuil ISIv (1 = ACTIVÉ, 0 = DÉSACTIVÉ) | ISIv |
| `wave_diff_range_mode` | 'spikes' | Choisir la méthode de définition de la plage de référence. Options : 'spikes', 'time', 'proportion_spikes', 'proportion_time' | wave_diff |
| `wave_diff_wave_range` | [1, 100] | Plage de formes d'onde de référence (100 premiers spikes) | wave_diff |
| `wave_diff_z_target` | 2.5 | Seuil de score Z pour l'indice z de wave_diff | wave_diff |
| `wave_diff_c_target` | 0.975 | Seuil de centile pour l'indice c de wave_diff | wave_diff |
| `wave_diff pre_t` | 1 ms | Fenêtre pré-spike pour l'extraction de forme d'onde (codée en dur) | wave_diff |
| `wave_diff post_t` | 2 ms | Fenêtre post-spike pour l'extraction de forme d'onde (codée en dur) | wave_diff |

## Références

#### ISO score
- Joshua M, Elias S, Levine O, Bhrgava R. (2007). Quantifying the isolation quality of extracellularly recorded action potentials. *Journal of Neuroscience Methods*, 163(2), 267–282.

#### Algorithme de différence de forme d'onde
- Galvan A, Hu X, Martel A-M, Heffernan KS, Devergnas A, Wichmann T. (2025) Temporal Variability in the Spiking Activity of Neurons in the External Globus Pallidus in Healthy and Parkinsonian Monkeys. *Journal of Neuroscience*, 46(13):e1283252026.

## Auteurs

- **Jun Tanimura** – Améliorations du code et maintenance
- **Peter Gombkoto** – Améliorations du code
- **Adriana Galvan** – Traitement des données, tests
- **Thomas Wichmann** – Conception conceptuelle, implémentation algorithmique des trois principales métriques QC et processus de traitement des données

Développé au sein du Galvan & Wichmann Lab à Emory University.

## Citation

Tanimura, J., Gombkoto, P., Galvan, A., & Wichmann, T. (2026). *Quality Control Pipeline for Spike Sorting* (v5.0.0) [Software]. Zenodo. [https://doi.org/10.5281/zenodo.25731399](https://doi.org/10.5281/zenodo.25731399)

Voir [CITATION.cff](CITATION.cff) pour les détails de citation. Veuillez citer le laboratoire et les auteurs si vous utilisez ou adaptez ce code.

## Licence

[MIT License](https://opensource.org/license/MIT). Voir [LICENSE](LICENSE) pour plus de détails.
