<div align="center">
  <h2><b>Kronos : Un modèle de fondation pour le langage des marchés financiers</b></h2>
</div>


<div align="center">

</a> 
<a href="https://huggingface.co/NeoQuasar"> 
<img src="https://img.shields.io/badge/🤗-Hugging_Face-yellow" alt="Hugging Face"> 
</a> 
<a href="https://shiyu-coder.github.io/Kronos-demo/"> <img src="https://img.shields.io/badge/🚀-Live_Demo-brightgreen" alt="Live Demo"> </a>
<a href="https://github.com/shiyu-coder/Kronos/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/shiyu-coder/Kronos?color=blue" alt="Last Commit"> 
</a> 
<a href="https://github.com/shiyu-coder/Kronos/stargazers"> 
<img src="https://img.shields.io/github/stars/shiyu-coder/Kronos?color=lightblue" alt="GitHub Stars"> 
</a> 
<a href="https://github.com/shiyu-coder/Kronos/network/members"> 
<img src="https://img.shields.io/github/forks/shiyu-coder/Kronos?color=yellow" alt="GitHub Forks"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/shiyu-coder/Kronos?color=green" alt="License"> 
</a>

</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/shiyu-coder/Kronos">Deutsch</a> | 
  <a href="https://zdoc.app/es/shiyu-coder/Kronos">Español</a> | 
  <a href="https://zdoc.app/fr/shiyu-coder/Kronos">Français</a> | 
  <a href="https://zdoc.app/ja/shiyu-coder/Kronos">日本語</a> | 
  <a href="https://zdoc.app/ko/shiyu-coder/Kronos">한국어</a> | 
  <a href="https://zdoc.app/pt/shiyu-coder/Kronos">Português</a> | 
  <a href="https://zdoc.app/ru/shiyu-coder/Kronos">Русский</a> | 
  <a href="https://zdoc.app/zh/shiyu-coder/Kronos">中文</a>
</div>

<p align="center">

<img src="./figures/logo.png" width="100">

</p>

> Kronos est le **premier modèle de fondation open source** pour les chandeliers financiers (K-lines), 
> entraîné sur les données de plus de **45 places boursières mondiales**.


</div>

## 📰 Actualités
*   🚩 **[2025.11.10]** Kronos a été accepté à AAAI 2026.
*   🚩 **[2025.08.17]** Nous avons publié les scripts de fine-tuning ! Découvrez-les pour adapter Kronos à vos propres tâches.
*   🚩 **[2025.08.02]** Notre article est désormais disponible sur [arXiv](https://arxiv.org/abs/2508.02739) !

<p align="center">

## 📜 Introduction

**Kronos** est une famille de modèles de fondation decoder-only, pré-entraînés spécifiquement pour le « langage » des marchés financiers : les séquences K-line. Contrairement aux TSFM généralistes, Kronos est conçu pour traiter les caractéristiques singulières et très bruitées des données financières. Il repose sur un cadre original en deux étapes :
1. Un tokenizer spécialisé quantifie d'abord les données K-line continues et multidimensionnelles (OHLCV) en **tokens discrets hiérarchiques**.
2. Un grand Transformer autorégressif est ensuite pré-entraîné sur ces tokens, lui permettant de servir de modèle unifié pour de multiples tâches quantitatives.

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ Démo en direct
Nous avons mis en place une démo en direct pour visualiser les résultats de prévision de Kronos. La page présente une prévision pour la paire de trading **BTC/USDT** sur les 24 prochaines heures.

**👉 [Accéder à la démo en direct ici](https://shiyu-coder.github.io/Kronos-demo/)**

## 📦 Model Zoo
Nous publions une famille de modèles pré-entraînés aux capacités variées afin de répondre à différents besoins de calcul et d'application. Tous les modèles sont directement accessibles sur le Hugging Face Hub.

| Modèle       | Tokenizer                                                                       | Longueur de contexte | Paramètres | Open source                                                               |
|--------------|---------------------------------------------------------------------------------| -------------------- | ---------- |---------------------------------------------------------------------------|
| Kronos-mini  | [Kronos-Tokenizer-2k](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-2k)     | 2048                 | 4.1M       | ✅ [NeoQuasar/Kronos-mini](https://huggingface.co/NeoQuasar/Kronos-mini)  |
| Kronos-small | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512                  | 24.7M      | ✅ [NeoQuasar/Kronos-small](https://huggingface.co/NeoQuasar/Kronos-small) |
| Kronos-base  | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512                  | 102.3M     | ✅ [NeoQuasar/Kronos-base](https://huggingface.co/NeoQuasar/Kronos-base)   |
| Kronos-large | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512                  | 499.2M     | ❌                                                                         |


## 🚀 Démarrage rapide

### Installation

1. Installez Python 3.10+, puis installez les dépendances :

```shell
pip install -r requirements.txt
```

### 📈 Générer des prévisions

Produire des prévisions avec Kronos est très simple grâce à la classe `KronosPredictor`. Elle gère le prétraitement des données, la normalisation, la prédiction et la dénormalisation, vous permettant de passer des données brutes aux prévisions en quelques lignes de code.

**Remarque importante** : Le paramètre `max_context` de `Kronos-small` et `Kronos-base` est fixé à **512**. Il s'agit de la longueur maximale de séquence que le modèle peut traiter. Pour des performances optimales, il est recommandé que la longueur de vos données d'entrée (c'est-à-dire `lookback`) ne dépasse pas cette limite. `KronosPredictor` tronque automatiquement les contextes plus longs.

Voici un guide étape par étape pour réaliser votre première prévision.

#### 1. Charger le tokenizer et le modèle

Commencez par charger un modèle Kronos pré-entraîné et son tokenizer associé depuis le Hugging Face Hub.

```python
from model import Kronos, KronosTokenizer, KronosPredictor

# Load from Hugging Face Hub
tokenizer = KronosTokenizer.from_pretrained("NeoQuasar/Kronos-Tokenizer-base")
model = Kronos.from_pretrained("NeoQuasar/Kronos-small")
```

#### 2. Instancier le prédicteur

Créez une instance de `KronosPredictor` en lui passant le modèle, le tokenizer et le périphérique souhaité.

```python
# Initialize the predictor
predictor = KronosPredictor(model, tokenizer, max_context=512)
```

#### 3. Préparer les données d'entrée

La méthode `predict` attend trois entrées principales :
-   `df` : Un DataFrame pandas contenant l'historique des données K-line. Il doit inclure les colonnes `['open', 'high', 'low', 'close']`. `volume` et `amount` sont facultatifs.
-   `x_timestamp` : Une Series pandas des horodatages correspondant aux données historiques de `df`.
-   `y_timestamp` : Une Series pandas des horodatages pour les périodes futures que vous souhaitez prédire.

```python
import pandas as pd

# Load your data
df = pd.read_csv("./data/XSHG_5min_600977.csv")
df['timestamps'] = pd.to_datetime(df['timestamps'])

# Define context window and prediction length
lookback = 400
pred_len = 120

# Prepare inputs for the predictor
x_df = df.loc[:lookback-1, ['open', 'high', 'low', 'close', 'volume', 'amount']]
x_timestamp = df.loc[:lookback-1, 'timestamps']
y_timestamp = df.loc[lookback:lookback+pred_len-1, 'timestamps']
```

#### 4. Générer des prévisions

Appelez la méthode `predict` pour générer des prévisions. Vous pouvez contrôler l'échantillonnage via des paramètres comme `T`, `top_p` et `sample_count` pour des prévisions probabilistes.

```python
# Generate predictions
pred_df = predictor.predict(
    df=x_df,
    x_timestamp=x_timestamp,
    y_timestamp=y_timestamp,
    pred_len=pred_len,
    T=1.0,          # Temperature for sampling
    top_p=0.9,      # Nucleus sampling probability
    sample_count=1  # Number of forecast paths to generate and average
)

print("Forecasted Data Head:")
print(pred_df.head())
```

La méthode `predict` renvoie un DataFrame pandas contenant les valeurs prédites pour `open`, `high`, `low`, `close`, `volume` et `amount`, indexé par le `y_timestamp` fourni.

Pour traiter efficacement plusieurs séries temporelles, Kronos propose la méthode `predict_batch`, qui permet une prédiction parallèle simultanée sur plusieurs jeux de données. Cela s'avère particulièrement utile pour prévoir plusieurs actifs ou périodes à la fois.

```python
# Prepare multiple datasets for batch prediction
df_list = [df1, df2, df3]  # List of DataFrames
x_timestamp_list = [x_ts1, x_ts2, x_ts3]  # List of historical timestamps
y_timestamp_list = [y_ts1, y_ts2, y_ts3]  # List of future timestamps

# Generate batch predictions
pred_df_list = predictor.predict_batch(
    df_list=df_list,
    x_timestamp_list=x_timestamp_list,
    y_timestamp_list=y_timestamp_list,
    pred_len=pred_len,
    T=1.0,
    top_p=0.9,
    sample_count=1,
    verbose=True
)

# pred_df_list contains prediction results in the same order as input
for i, pred_df in enumerate(pred_df_list):
    print(f"Predictions for series {i}:")
    print(pred_df.head())
```

**Exigences importantes pour la prédiction par lots :**
- Toutes les séries doivent avoir la même longueur historique (fenêtre lookback)
- Toutes les séries doivent avoir la même longueur de prédiction (`pred_len`)
- Chaque DataFrame doit contenir les colonnes obligatoires : `['open', 'high', 'low', 'close']`
- Les colonnes `volume` et `amount` sont facultatives et seront remplies de zéros si elles manquent

La méthode `predict_batch` tire parti du parallélisme GPU pour un traitement efficace et gère automatiquement la normalisation et la dénormalisation de chaque série de manière indépendante.

#### 5. Exemple et visualisation

Pour un script complet et exécutable incluant le chargement des données, la prédiction et le tracé graphique, consultez [`examples/prediction_example.py`](examples/prediction_example.py).

L'exécution de ce script génère un graphique comparant les données réelles à la prévision du modèle, similaire à celui-ci :

<p align="center">
    <img src="figures/prediction_example.png" alt="Exemple de prévision" align="center" width="600px" />
</p>

De plus, nous fournissons un script réalisant des prévisions sans données Volume ni Amount dans [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py).


## 🔧 Fine-tuning sur vos propres données (Exemple du marché des actions A)

Nous mettons à disposition un pipeline complet pour affiner Kronos sur vos propres jeux de données. À titre d'exemple, nous montrons comment utiliser [Qlib](https://github.com/microsoft/qlib) pour préparer des données du marché chinois des actions A et réaliser un backtest simple.

> **Avertissement :** Ce pipeline est fourni à titre de démonstration pour illustrer le processus de fine-tuning. Il s'agit d'un exemple simplifié et non d'un système de trading quantitatif prêt pour la production. Une stratégie quantitative robuste exige des techniques plus avancées, telles que l'optimisation de portefeuille et la neutralisation des facteurs de risque, afin d'obtenir un alpha stable.

Le processus de fine-tuning se divise en quatre grandes étapes :

1.  **Configuration** : Définir les chemins et les hyperparamètres.
2.  **Préparation des données** : Traiter et découper vos données avec Qlib.
3.  **Fine-tuning du modèle** : Affiner les modèles Tokenizer et Predictor.
4.  **Backtesting** : Évaluer les performances du modèle affiné.

### Prérequis

1.  Assurez-vous d'abord d'avoir installé toutes les dépendances de `requirements.txt`.
2.  Ce pipeline s'appuie sur `qlib`. Veuillez l'installer :
    ```shell
      pip install pyqlib
    ```
3.  Vous devrez préparer vos données Qlib. Suivez le [guide officiel de Qlib](https://github.com/microsoft/qlib) pour télécharger et configurer vos données localement. Les scripts d'exemple supposent des données à fréquence journalière.

### Étape 1 : Configurer votre expérience

Tous les paramètres relatifs aux données, à l'entraînement et aux chemins de modèles sont centralisés dans `finetune/config.py`. Avant de lancer les scripts, veuillez **modifier les chemins suivants** selon votre environnement :

*   `qlib_data_path` : Chemin vers votre répertoire local de données Qlib.
*   `dataset_path` : Répertoire où seront enregistrés les fichiers pickle d'entraînement/validation/test traités.
*   `save_path` : Répertoire racine pour la sauvegarde des checkpoints de modèles.
*   `backtest_result_path` : Répertoire de sauvegarde des résultats de backtesting.
*   `pretrained_tokenizer_path` et `pretrained_predictor_path` : Chemins vers les modèles pré-entraînés de départ (chemins locaux ou noms de modèles Hugging Face).

Vous pouvez également ajuster d'autres paramètres tels que `instrument`, `train_time_range`, `epochs` et `batch_size` selon votre tâche. Si vous n'utilisez pas [Comet.ml](https://www.comet.com/), définissez `use_comet = False`.

### Étape 2 : Préparer le jeu de données

Exécutez le script de prétraitement des données. Il charge les données brutes de marché depuis votre répertoire Qlib, les traite, les sépare en ensembles d'entraînement, de validation et de test, puis les enregistre au format pickle.

```shell
python finetune/qlib_data_preprocess.py
```

Après exécution, vous trouverez `train_data.pkl`, `val_data.pkl` et `test_data.pkl` dans le répertoire défini par `dataset_path` dans votre configuration.

### Étape 3 : Lancer le fine-tuning

Le processus de fine-tuning comporte deux phases : affiner le tokenizer, puis le prédicteur. Les deux scripts d'entraînement sont conçus pour l'entraînement multi-GPU avec `torchrun`.

#### 3.1 Affiner le tokenizer

Cette étape adapte le tokenizer à la distribution des données de votre domaine spécifique.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

Le meilleur checkpoint du tokenizer sera enregistré au chemin configuré dans `config.py` (construit à partir de `save_path` et `tokenizer_save_folder_name`).

#### 3.2 Affiner le prédicteur

Cette étape affine le modèle Kronos principal pour la tâche de prévision.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

Le meilleur checkpoint du prédicteur sera enregistré au chemin configuré dans `config.py`.

### Étape 4 : Évaluer par backtesting

Enfin, lancez le script de backtesting pour évaluer votre modèle affiné. Il charge les modèles, exécute l'inférence sur l'ensemble de test, génère des signaux de prédiction (par exemple, variation de prix prévue) et exécute un backtest simple basé sur une stratégie top-K.

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

Le script affichera une analyse détaillée des performances dans votre console et générera un graphique comparant les courbes de rendement cumulé de votre stratégie à l'indice de référence, semblable à celui ci-dessous :

<p align="center">
    <img src="figures/backtest_result_example.png" alt="Exemple de backtest" align="center" width="700px" />
</p>

### 💡 De la démo à la production : Points importants

*   **Signaux bruts vs alpha pur** : Les signaux produits par le modèle dans cette démo sont des prédictions brutes. Dans un workflow quantitatif réel, ces signaux alimentent généralement un modèle d'optimisation de portefeuille qui applique des contraintes afin de neutraliser l'exposition aux facteurs de risque courants (bêta de marché, facteurs de style comme taille et valeur), isolant ainsi l'**« alpha pur »** et renforçant la robustesse de la stratégie.
*   **Gestion des données** : Le `QlibDataset` fourni est un exemple. Pour d'autres sources ou formats de données, il faudra adapter la logique de chargement et de prétraitement.
*   **Complexité de la stratégie et du backtesting** : La stratégie top-K simple utilisée ici est un point de départ basique. Les stratégies de production intègrent généralement une logique plus poussée pour la construction de portefeuille, le dimensionnement dynamique des positions et la gestion des risques (règles stop-loss/take-profit). En outre, un backtest haute fidélité doit modéliser finement les coûts de transaction, le slippage et l'impact de marché pour estimer plus fidèlement les performances réelles.

> **📝 Commentaires générés par IA** : Veuillez noter qu'une grande partie des commentaires de code du répertoire `finetune/` ont été générés par un assistant IA (Gemini 2.5 Pro) à des fins explicatives. Bien qu'ils visent à être utiles, ils peuvent comporter des imprécisions. Nous recommandons de considérer le code lui-même comme la référence faisant foi.

## 📖 Citation

Si vous utilisez Kronos dans vos recherches, nous vous remercions de citer notre [article](https://arxiv.org/abs/2508.02739) :

```
@misc{shi2025kronos,
      title={Kronos: A Foundation Model for the Language of Financial Markets}, 
      author={Yu Shi and Zongliang Fu and Shuo Chen and Bohan Zhao and Wei Xu and Changshui Zhang and Jian Li},
      year={2025},
      eprint={2508.02739},
      archivePrefix={arXiv},
      primaryClass={q-fin.ST},
      url={https://arxiv.org/abs/2508.02739}, 
}
```

## 📜 Licence
Ce projet est distribué sous licence [MIT](./LICENSE).
