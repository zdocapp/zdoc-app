# Conversion des données de feuilles de soins NDB au format long journalier

[![Testé avec R 4.6.2](https://img.shields.io/badge/R-4.6.2-276DC3?logo=r&logoColor=white)](#environnement-requis)
[![Testé avec Quarto 1.10.19](https://img.shields.io/badge/Quarto-1.10.19-75AADB?logo=quarto&logoColor=white)](#environnement-requis)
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

La base NDB est une base de données nationale japonaise qui regroupe les feuilles de soins (réclamations d'assurance maladie) ainsi que les informations des bilans de santé spécifiques et des accompagnements sanitaires spécifiques. Elle se prête bien à l'étude à l'échelle nationale du nombre d'actes médicaux et de prescriptions, des disparités régionales, des évolutions annuelles et des dépenses de santé, tout en permettant de suivre le parcours de chaque patient.

Ce dépôt met en forme les actes médicaux des soins ambulatoires, des hospitalisations et du système DPC dans un format long où chaque ligne représente « une date de facturation donnée pour un poste de facturation donné ». En associant un identifiant patient à chaque ligne, il devient possible de suivre quand un même patient a reçu quel acte médical. L'implémentation repose sur R + Quarto.

Avant même de recevoir les données d'extraction spéciale NDB du ministère de la Santé, du Travail et des Affaires sociales (MHLW), les analystes peuvent s'appuyer sur ce code pour planifier les étapes de prétraitement et définir les entrées/sorties (I/O) avec les analyses en aval. Les exemples de données publics permettent également de générer les fichiers de sortie.

## Table des matières

- [Aperçu](#aperçu)
- [Environnement requis](#environnement-requis)
- [Utilisation](#utilisation)
- [Structure des fichiers](#structure-des-fichiers)
- [Contenu de l'analyse](#contenu-de-lanalyse)
- [Particularités des données](#particularités-des-données)
- [Champ d'application](#champ-dapplication)
- [Citation et remerciements](#citation-et-remerciements)
- [Licence](#licence)

## Aperçu

```text
医科外来・医科入院・DPCのCSV
    ├── 01〜05　診療行為（SI）を算定日ごとに展開 → 日別明細（si）
    └── 06　　　レセプト共通情報（RE）から作成 → 通番と患者IDの対応表（headers）

日別明細 ＋ 通番と患者IDの対応表
    ↓ 06　レセプト通番で結合
患者ID付きの日別明細
```

Les numéros 01 à 06 correspondent aux chapitres du [notebook Quarto](notebooks/01_data_preparation.qmd). Les étapes 01 à 04 organisent les actes médicaux par jour, l'étape 05 les concatène verticalement et l'étape 06 y ajoute l'identifiant patient.

Si la même ligne d'acte est comptabilisée plusieurs fois le même jour, il est regroupé sur une seule ligne et le nombre d'occurrences pour ce jour est renseigné dans la colonne `daily_count`. L'identifiant ID5 est utilisé pour le suivi des patients.

## Environnement requis

Le fonctionnement a été vérifié avec R 4.6.2 et Quarto 1.10.19.

- R
- Quarto
- Packages R : `data.table`, `knitr`, `rmarkdown`, `zip`

```r
install.packages(c("data.table", "knitr", "rmarkdown", "zip"))
```

## Utilisation

### 1. Exécuter avec les exemples publics

```sh
# リポジトリのルートで実行
Rscript run.R
```

Lors de la première exécution, les 4 fichiers ZIP du ministère de la Santé, du Travail et des Affaires sociales sont téléchargés automatiquement dans `data/public/`. Si un fichier `run-config.rds` est présent, supprimez-le ou déplacez-le hors du dépôt avant d'exécuter la commande.

À noter que les exemples publics des étapes 01 à 05 ne contiennent pas d'ID5. C'est pourquoi l'étape 06 utilise un autre jeu de données factices couplées du ministère (DS02). Comme DS02 ne comporte pas non plus de colonne ID5, l'ID0 virtuel qui y figure est utilisé pour vérifier la création de la table de correspondance entre numéros séquentiels et identifiants patients. Les données source étant différentes de celles du détail journalier, l'identifiant patient n'y est pas joint.

Pour régénérer le Markdown destiné à GitHub, exécutez `Rscript run.R --gfm`.

<details>
<summary>Préparer les fichiers ZIP manuellement</summary>

Téléchargez les 4 fichiers suivants et placez-les tels quels au format ZIP, sans modifier leur nom, dans `data/public/`.

```text
data/public/
├── 001115188.zip  # 医科外来
├── 001115220.zip  # 医科入院
├── 001115232.zip  # DPC
└── 001367569.zip  # NDB・介護DB連結ダミー（DS02）
```

- [001115188.zip](https://www.mhlw.go.jp/content/12400000/001115188.zip) (soins ambulatoires médicaux)
- [001115220.zip](https://www.mhlw.go.jp/content/12400000/001115220.zip) (hospitalisation médicale)
- [001115232.zip](https://www.mhlw.go.jp/content/12400000/001115232.zip) (DPC)
- [001367569.zip](https://www.mhlw.go.jp/content/12400000/001367569.zip) (données factices couplées NDB / base de soins de longue durée ; utilise les RE médicaux et DPC de DS02)

</details>

### 2. Exécuter séquentiellement dans le notebook Quarto

Vous obtiendrez le même résultat en ouvrant le [notebook Quarto](notebooks/01_data_preparation.qmd) dans RStudio (ou un éditeur équivalent) et en exécutant les blocs de code de haut en bas. Les traitements algorithmiques ont été placés autant que possible à l'intérieur de chaque bloc (les blocs ultérieurs peuvent toutefois appeler des fonctions définies dans les blocs précédents).

### 3. Exécuter avec des données d'extraction spéciale

Le dossier d'entrée est censé respecter la structure suivante. Les fichiers CSV doivent contenir les noms de colonnes sur la première ligne et leur nom doit commencer par l'année et le mois de soins (6 chiffres).

```text
入力フォルダ/
├── MED/   # IR、RE、SI、SY のフォルダ（例：MED/SI/202404.csv）
└── DPC/   # IR、RE、SI、BU、CD、SB のフォルダ
```

À la racine du dépôt, enregistrez les emplacements d'entrée et de sortie dans `run-config.rds` comme indiqué ci-dessous, puis lancez l'exécution. Le dossier de sortie doit être situé en dehors du dépôt.

```r
saveRDS(list(input = "actual",
             folder = "/path/to/input",    # 入力フォルダ（絶対パス）
             output = "/path/to/output"),  # 出力フォルダ（絶対パス）
        "run-config.rds")
```

```sh
Rscript run.R
```

Les données intermédiaires sont enregistrées dans `stages/` et les résultats d'exécution dans `reports/01_data_preparation.html`, à l'intérieur du dossier de sortie spécifié. Le fichier HTML contenant des agrégations de données réelles, ne le publiez pas.

Tant que `run-config.rds` est présent, utilisez `Rscript run.R` pour générer le HTML. Le rendu direct du notebook et la génération de Markdown via `--gfm` sont désactivés. Pour revenir à l'exécution sur les exemples publics, déplacez `run-config.rds` hors du dépôt.

### 4. Charger les tables mises en forme

Après l'exécution, définissez la racine du dépôt comme répertoire de travail et chargez les fichiers dans R comme suit. Si vous avez exécuté le pipeline sur des données d'extraction spéciale, remplacez `data/work` par le dossier de sortie spécifié.

```r
claims <- readRDS("data/work/stages/05.rds")
head(claims$si)
head(claims$cd)

followup <- readRDS("data/work/stages/06.rds")
head(followup$headers)
# 同じデータから作った場合だけ、患者ID付きの明細がある
if (!is.null(followup$si)) head(followup$si)
```

Les principales colonnes du détail journalier (`claims$si`) sont les suivantes :

| Colonne | Description |
| --- | --- |
| `source_type` | Type de prise en charge : ambulatoire, hospitalisation ou DPC (`outpatient`, `inpatient`, `dpc`) |
| `seq2_no` | Numéro séquentiel de la feuille de soins |
| `re_seq1_no` | Ordre de ligne du RE correspondant. Pour les exemples publics DPC, cette valeur est déduite de l'ordre des lignes et diffère du numéro de section récapitulative des données d'extraction spéciale. |
| `division` | Section récapitulative DPC (vide pour les soins médicaux) |
| `seq1_no` | Ordre de ligne du SI d'origine |
| `admission_date` | Date d'admission (vide pour les soins ambulatoires) |
| `service_date` | Date de facturation |
| `prac_act_cd` | Code d'acte médical |
| `daily_count` | Nombre d'actes facturés ce jour-là |
| `req_ym` | Année et mois de demande de remboursement |

Voici la liste des sorties générées :

| Sortie | Ce que représente une ligne | Exemples publics | Jointure sur une même extraction |
| --- | --- | :---: | :---: |
| `claims$si` | 1 journée d'un poste d'acte médical (SI) | ○ | ○ |
| `claims$cd` | 1 poste d'information de codage DPC (CD) | ○ | ○ |
| `followup$headers` | Identifiant patient et mois de soins correspondant à un numéro séquentiel | ○ | ○ |
| `followup$si` | 1 journée d'un poste SI avec colonne d'identifiant patient ajoutée | — | ○ |
| `followup$cd` | 1 poste CD avec colonne d'identifiant patient ajoutée | — | ○ |

À l'étape 06, après avoir vérifié l'absence de doublons ou de correspondances manquantes sur les numéros séquentiels ainsi que la concordance du type (médical/DPC) et du mois de soins, la colonne `patient_id` est ajoutée à chaque ligne de l'étape 05.

## Structure des fichiers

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

## Contenu de l'analyse

L'objectif est de produire un détail journalier permettant de suivre quand un même patient a reçu quel acte médical. Le flux se déroule en deux phases. Les numéros de chapitre permettent de consulter directement le code et les résultats (sans exécuter R).

### 1. Mettre en forme les actes médicaux par jour (01–05)

Les feuilles de soins sont réparties en plusieurs fichiers CSV selon le type d'information : IR contient les informations de l'établissement médical et le mois de facturation, RE les informations communes à chaque feuille de soins (mois de soins, date d'admission, etc.) et SI le détail des actes médicaux. Le numéro séquentiel relie ces enregistrements comme appartenant à une même feuille de soins.

Les données ambulatoires, d'hospitalisation et DPC sont transformées séparément en tables journalières, puis concaténées verticalement à l'étape 05. Les étapes 01 et 02 mettent en place les traitements de base réutilisés dans les chapitres suivants.

| Chapitre | Cible | Traitement effectué |
| :---: | --- | --- |
| [01](notebooks/01_data_preparation_results.md#01医科外来の結合) | Soins ambulatoires | Joindre IR et RE aux actes médicaux via le numéro séquentiel |
| [02](notebooks/01_data_preparation_results.md#02日別の算定回数) | Soins ambulatoires | Déplier par jour et vérifier les décomptes |
| [03](notebooks/01_data_preparation_results.md#03医科入院) | Hospitalisation | Appliquer le même traitement et vérifier la cohérence avec la date d'admission |
| [04](notebooks/01_data_preparation_results.md#04dpcの総括と内訳) | DPC | Distinguer les sections récapitulatives et détaillées, puis déplier par jour |
| [05](notebooks/01_data_preparation_results.md#05日別明細の統合) | Ensemble | Concaténer verticalement ambulatoire, hospitalisation et DPC |

À noter : IR, RE et SI correspondent vraisemblablement aux initiales de *IRyou kikan* (établissement médical), *REceipt* (feuille de soins) et *SInryou koui* (acte médical).

### 2. Ajouter l'identifiant patient aux actes médicaux (06)

| Chapitre | Cible | Traitement effectué |
| :---: | --- | --- |
| [06](notebooks/01_data_preparation_results.md#06日別明細への患者idの付与) | Ensemble | Construire la table de correspondance numéro séquentiel–identifiant patient à partir de RE et ajouter l'identifiant patient au détail journalier |

Sur les exemples publics, seule la construction de la table de correspondance est vérifiée.

Le suivi d'un même patient d'un mois à l'autre ou entre soins médicaux et DPC à l'aide de l'identifiant patient relève des analyses en aval et n'est pas traité dans ce dépôt.

### Évolution de la structure des données (01–06)

Les données évoluent comme illustré ci-dessous au fil du processus (exemple fictif).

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

## Particularités des données

### Spécificités déjà prises en charge par le code

- **Date de facturation en cas d'hospitalisation débutée le mois précédent :** L'année et le mois de la date de facturation proviennent du mois de soins et non de la date d'admission. Par exemple, si un patient est hospitalisé le 28 mars et qu'un nombre figure dans la colonne « jour 2 » de la feuille de soins d'avril, la date de facturation est le 2 avril.
- **Sous-sections DPC :** Dans le système DPC, une même feuille de soins peut être divisée en plusieurs sous-sections disposant chacune de son propre enregistrement RE. Comme le numéro séquentiel est identique d'une sous-section à l'autre, il ne suffit pas à lui seul à identifier à quelle sous-section appartient un poste. Ce code s'appuie sur l'ordre des lignes et associe chaque poste à l'enregistrement RE qui le précède immédiatement sous le même numéro séquentiel.

### Précautions concernant les données de sortie

- **Le nombre de feuilles de soins d'hospitalisation ne correspond pas au nombre d'hospitalisations.** Une seule hospitalisation chevauchant mars et avril génère 2 feuilles de soins.
- **Le nombre de jours avec facturation ne correspond pas à la durée de séjour.** Même pendant une hospitalisation, les jours sans acte facturé peuvent ne générer aucune ligne.
- **En DPC, un même acte médical peut figurer à la fois dans SI et dans CD.** Ce code conserve les deux dans des tables distinctes. Additionner les décomptes des deux tables peut conduire à compter deux fois un même acte.

## Champ d'application

Ce code cible les données d'extraction spéciale, tandis que son fonctionnement a été vérifié sur les exemples publics. Pour l'utiliser sur des données d'extraction spéciale, vérifiez les points suivants :

- **Structure des fichiers et noms de colonnes :** La lecture des données réelles repose sur un format présumé. Comparez-la avec la liste des champs fournie et modifiez `read_delivery` dans [R/io.R](R/io.R) si nécessaire.
- **Période de disponibilité d'ID5 :** L'identifiant ID5 des feuilles de soins est inclus [à partir des soins de février 2022](https://www.mhlw.go.jp/content/12400000/001744589.pdf#page=6).
- **Postes avec ID5 manquant ou invalide :** Ils ne sont ni supprimés ni complétés par un autre identifiant. Excluez-les dans les analyses de suivi longitudinal des patients.

Pour d'autres formats que l'extraction spéciale, ce pipeline peut également être adapté à d'autres données détaillées comportant un identifiant patient, en ajustant la partie lecture au format correspondant.

## Citation et remerciements

Si vous utilisez ce code dans le cadre de vos recherches, n'hésitez pas à le citer ou à le mentionner dans vos remerciements (facultatif). Les informations de citation sont disponibles dans [CITATION.cff](CITATION.cff).

## Licence

Le code et la documentation de ce dépôt sont publiés sous [licence BSD-3-Clause](LICENSE). La version [v0.1.0](https://github.com/tanimurajun/ndb-tidy-in-r/blob/v0.1.0/LICENSE) reste soumise à la licence MIT.

Les données publiques et documents du ministère de la Santé, du Travail et des Affaires sociales (MHLW) sont exclus de cette licence. Les tableaux et résultats d'exécution ont été mis en forme et agrégés par l'auteur à partir des [exemples publics et du jeu de données factices couplées NDB / base de soins de longue durée](#1-exécuter-avec-les-exemples-publics). Pour toute utilisation, veuillez respecter les [conditions d'utilisation du MHLW](https://www.mhlw.go.jp/chosakuken/index.html).
