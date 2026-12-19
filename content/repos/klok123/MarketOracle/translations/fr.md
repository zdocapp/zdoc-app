<div align="center">
  <h2><b>MarketOracle : Un modèle de fondation pour le langage des marchés financiers (Édition améliorée)</b></h2>
  <p><b>Publié par : @klok123</b> | Inclut des améliorations de configuration Docker et PyPI</p>
</div>


<div align="center">

</a> 
<a href="https://huggingface.co/KlokTech"> 
<img src="https://img.shields.io/badge/🤗-Hugging_Face-yellow" alt="Hugging Face"> 
</a> 
<a href="https://klok123.github.io/MarketOracle-demo/"> <img src="https://img.shields.io/badge/🚀-Live_Demo-brightgreen" alt="Live Demo"> </a>
<a href="https://github.com/klok123/MarketOracle/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/klok123/MarketOracle?color=blue" alt="Last Commit"> 
</a> 
<a href="https://github.com/klok123/MarketOracle/stargazers"> 
<img src="https://img.shields.io/github/stars/klok123/MarketOracle?color=lightblue" alt="GitHub Stars"> 
</a> 
<a href="https://github.com/klok123/MarketOracle/network/members"> 
<img src="https://img.shields.io/github/forks/klok123/MarketOracle?color=yellow" alt="GitHub Forks"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/klok123/MarketOracle?color=green" alt="License"> 
</a>

</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/klok123/MarketOracle">Deutsch</a> | 
  <a href="https://zdoc.app/es/klok123/MarketOracle">Español</a> | 
  <a href="https://zdoc.app/fr/klok123/MarketOracle">Français</a> | 
  <a href="https://zdoc.app/ja/klok123/MarketOracle">日本語</a> | 
  <a href="https://zdoc.app/ko/klok123/MarketOracle">한국어</a> | 
  <a href="https://zdoc.app/pt/klok123/MarketOracle">Português</a> | 
  <a href="https://zdoc.app/ru/klok123/MarketOracle">Русский</a> | 
  <a href="https://zdoc.app/zh/klok123/MarketOracle">中文</a>
</div>

<p align="center">

<img src="./figures/logo.png" width="100">

</p>

> MarketOracle est le **premier modèle de fondation open source** pour les chandeliers financiers (lignes K),
> entraîné sur les données de plus de **45 places boursières mondiales**.


</div>

## 📰 Actualités
*   🚩 **[2025.11.10]** MarketOracle a été accepté à AAAI 2026.
*   🚩 **[2025.08.17]** Nous avons publié les scripts de fine-tuning ! Consultez-les pour adapter MarketOracle à vos propres tâches.
*   🚩 **[2025.08.02]** Notre article est désormais disponible sur [arXiv](https://arxiv.org/abs/2508.02739) !

<p align="center">

## 📜 Introduction

**MarketOracle** est une famille de modèles de fondation de type décodeur uniquement, pré-entraînés spécifiquement pour le « langage » des marchés financiers : les séquences de lignes K. Contrairement aux TSFM généralistes, MarketOracle est conçu pour gérer les caractéristiques uniques et très bruitées des données financières. Il repose sur un cadre novateur en deux étapes :
1. Un tokenizer spécialisé quantifie d'abord les données continues et multidimensionnelles de lignes K (OHLCV) en **tokens discrets hiérarchiques**.
2. Un grand Transformer autorégressif est ensuite pré-entraîné sur ces tokens, ce qui lui permet de servir de modèle unifié pour diverses tâches quantitatives.

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ Démo en direct
Nous avons mis en place une démo en direct pour visualiser les résultats de prévision de MarketOracle. La page web présente une prévision pour la paire de trading **BTC/USDT** sur les 24 prochaines heures.

**👉 [Accéder à la démo en direct ici](https://klok123.github.io/MarketOracle-demo/)**

## 📦 Catalogue de modèles
Nous publions une famille de modèles pré-entraînés de capacités variées afin de répondre à différents besoins de calcul et d'application. Tous les modèles sont directement accessibles sur le Hugging Face Hub.

| Modèle | Tokenizer | Longueur de contexte | Paramètres | Open source |
|--------------|---------------------------------------------------------------------------------| -------------- | ------ |---------------------------------------------------------------------------|
| MarketOracle-mini  | [MarketOracle-Tokenizer-2k](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-2k)     | 2048           | 4.1M   | ✅ [KlokTech/MarketOracle-mini](https://huggingface.co/KlokTech/MarketOracle-mini)  |
| MarketOracle-small | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 24.7M  | ✅ [KlokTech/MarketOracle-small](https://huggingface.co/KlokTech/MarketOracle-small) |
| MarketOracle-base  | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 102.3M | ✅ [KlokTech/MarketOracle-base](https://huggingface.co/KlokTech/MarketOracle-base)   |
| MarketOracle-large | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 499.2M | ❌                                                                         |


## 🚀 Démarrage rapide

### Installation

1. Installez Python 3.10+, puis installez les dépendances :

```shell
pip install -r requirements.txt
```

### 📈 Effectuer des prévisions

Réaliser des prévisions avec MarketOracle est simple grâce à la classe `MarketOraclePredictor`. Elle prend en charge le prétraitement des données, la normalisation, la prédiction et la dénormalisation, vous permettant de passer des données brutes aux prévisions en quelques lignes de code seulement.

**Remarque importante** : La valeur `max_context` pour `MarketOracle-small` et `MarketOracle-base` est de **512**. Il s'agit de la longueur de séquence maximale que le modèle peut traiter. Pour des performances optimales, il est recommandé que la longueur de vos données d'entrée (c.-à-d. `lookback`) ne dépasse pas cette limite. `MarketOraclePredictor` gérera automatiquement la troncature pour les contextes plus longs.

Voici un guide étape par étape pour réaliser votre première prévision.

#### 1. Charger le tokenizer et le modèle

Commencez par charger un modèle MarketOracle pré-entraîné et son tokenizer correspondant depuis le Hugging Face Hub.

```python
from model import MarketOracle, MarketOracleTokenizer, MarketOraclePredictor

# Load from Hugging Face Hub
tokenizer = MarketOracleTokenizer.from_pretrained("KlokTech/MarketOracle-Tokenizer-base")
model = MarketOracle.from_pretrained("KlokTech/MarketOracle-small")
```

#### 2. Instancier le prédicteur

Créez une instance de `MarketOraclePredictor` en passant le modèle, le tokenizer et le périphérique souhaité.

```python
# Initialize the predictor
predictor = MarketOraclePredictor(model, tokenizer, max_context=512)
```

#### 3. Préparer les données d'entrée

La méthode `predict` attend trois entrées principales :
-   `df` : Un DataFrame pandas contenant les données historiques de lignes K. Il doit inclure les colonnes `['open', 'high', 'low', 'close']`. `volume` et `amount` sont facultatives.
-   `x_timestamp` : Une Series pandas d'horodatages correspondant aux données historiques dans `df`.
-   `y_timestamp` : Une Series pandas d'horodatages pour les périodes futures que vous souhaitez prédire.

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

Appelez la méthode `predict` pour générer des prévisions. Vous pouvez contrôler le processus d'échantillonnage avec des paramètres tels que `T`, `top_p` et `sample_count` pour les prévisions probabilistes.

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

La méthode `predict` renvoie un DataFrame pandas contenant les valeurs prévues pour `open`, `high`, `low`, `close`, `volume` et `amount`, indexé par le `y_timestamp` fourni.

Pour traiter efficacement plusieurs séries temporelles, MarketOracle propose une méthode `predict_batch` permettant des prédictions parallèles sur plusieurs jeux de données simultanément. C'est particulièrement utile lorsque vous devez prévoir plusieurs actifs ou périodes en une seule fois.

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
- Toutes les séries doivent avoir la même longueur historique (fenêtre de lookback)
- Toutes les séries doivent avoir la même longueur de prédiction (`pred_len`)
- Chaque DataFrame doit contenir les colonnes requises : `['open', 'high', 'low', 'close']`
- Les colonnes `volume` et `amount` sont facultatives et seront remplies de zéros si elles sont absentes

La méthode `predict_batch` tire parti du parallélisme GPU pour un traitement efficace et gère automatiquement la normalisation et la dénormalisation indépendamment pour chaque série.

#### 5. Exemple et visualisation

Pour un script complet et exécutable incluant le chargement des données, la prédiction et le tracé graphique, consultez [`examples/prediction_example.py`](examples/prediction_example.py).

L'exécution de ce script génère un graphique comparant les données réelles aux prévisions du modèle, semblable à celui ci-dessous :

<p align="center">
    <img src="figures/prediction_example.png" alt="Exemple de prévision" align="center" width="600px" />
</p>

Nous fournissons également un script effectuant des prédictions sans les données Volume et Amount, disponible dans [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py).


## 🔧 Fine-tuning sur vos propres données (Exemple du marché des actions A)

Nous fournissons un pipeline complet pour affiner MarketOracle sur vos propres jeux de données. À titre d'exemple, nous montrons comment utiliser [Qlib](https://github.com/microsoft/qlib) pour préparer des données du marché chinois des actions A et réaliser un backtest simple.

> **Avertissement :** Ce pipeline est conçu comme une démonstration pour illustrer le processus de fine-tuning. Il s'agit d'un exemple simplifié et non d'un système de trading quantitatif prêt pour la production. Une stratégie quantitative robuste nécessite des techniques plus sophistiquées, telles que l'optimisation de portefeuille et la neutralisation des facteurs de risque, afin d'obtenir un alpha stable.

Le processus de fine-tuning se divise en quatre grandes étapes :

1.  **Configuration** : Définir les chemins et les hyperparamètres.
2.  **Préparation des données** : Traiter et découper vos données avec Qlib.
3.  **Fine-tuning du modèle** : Affiner les modèles Tokenizer et Predictor.
4.  **Backtesting** : Évaluer les performances du modèle affiné.

### Prérequis

1.  Assurez-vous d'abord que toutes les dépendances de `requirements.txt` sont installées.
2.  Ce pipeline s'appuie sur `qlib`. Veuillez l'installer :
    ```shell
      pip install pyqlib
    ```
3.  Vous devrez préparer vos données Qlib. Suivez le [guide officiel Qlib](https://github.com/microsoft/qlib) pour télécharger et configurer vos données localement. Les scripts d'exemple supposent des données à fréquence quotidienne.

### Étape 1 : Configurer votre expérience

Tous les paramètres relatifs aux données, à l'entraînement et aux chemins des modèles sont centralisés dans `finetune/config.py`. Avant d'exécuter les scripts, veuillez **modifier les chemins suivants** selon votre environnement :

*   `qlib_data_path` : Chemin vers votre répertoire local de données Qlib.
*   `dataset_path` : Répertoire où seront enregistrés les fichiers pickle d'entraînement/validation/test traités.
*   `save_path` : Répertoire de base pour sauvegarder les checkpoints des modèles.
*   `backtest_result_path` : Répertoire pour enregistrer les résultats du backtesting.
*   `pretrained_tokenizer_path` et `pretrained_predictor_path` : Chemins vers les modèles pré-entraînés de départ (chemins locaux ou noms de modèles Hugging Face).

Vous pouvez également ajuster d'autres paramètres comme `instrument`, `train_time_range`, `epochs` et `batch_size` selon votre tâche. Si vous n'utilisez pas [Comet.ml](https://www.comet.com/), définissez `use_comet = False`.

### Étape 2 : Préparer le jeu de données

Exécutez le script de prétraitement des données. Il charge les données de marché brutes depuis votre répertoire Qlib, les traite, les divise en ensembles d'entraînement, de validation et de test, et les enregistre sous forme de fichiers pickle.

```shell
python finetune/qlib_data_preprocess.py
```

Après exécution, vous trouverez `train_data.pkl`, `val_data.pkl` et `test_data.pkl` dans le répertoire indiqué par `dataset_path` dans votre configuration.

### Étape 3 : Lancer le fine-tuning

Le processus de fine-tuning comporte deux étapes : affiner d'abord le tokenizer puis le prédicteur. Les deux scripts d'entraînement sont conçus pour l'entraînement multi-GPU avec `torchrun`.

#### 3.1 Affiner le tokenizer

Cette étape adapte le tokenizer à la distribution des données de votre domaine spécifique.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

Le meilleur checkpoint du tokenizer sera enregistré au chemin configuré dans `config.py` (dérivé de `save_path` et `tokenizer_save_folder_name`).

#### 3.2 Affiner le prédicteur

Cette étape affine le modèle principal MarketOracle pour la tâche de prévision.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

Le meilleur checkpoint du prédicteur sera enregistré au chemin configuré dans `config.py`.

### Étape 4 : Évaluer par backtesting

Enfin, exécutez le script de backtesting pour évaluer votre modèle affiné. Ce script charge les modèles, effectue l'inférence sur le jeu de test, génère des signaux de prédiction (par ex. variation de prix prévue) et exécute un backtest simple de stratégie top-K.

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

Le script affiche une analyse détaillée des performances dans la console et génère un graphique montrant les courbes de rendement cumulé de votre stratégie par rapport à l'indice de référence, similaire à celui ci-dessous :

<p align="center">
    <img src="figures/backtest_result_example.png" alt="Exemple de backtest" align="center" width="700px" />
</p>

### 💡 De la démo à la production : Considérations importantes

*   **Signaux bruts vs alpha pur** : Les signaux générés par le modèle dans cette démo sont des prédictions brutes. Dans un workflow quantitatif réel, ces signaux sont généralement transmis à un modèle d'optimisation de portefeuille qui applique des contraintes pour neutraliser l'exposition aux facteurs de risque courants (par ex. bêta de marché, facteurs de style comme la taille et la valeur), isolant ainsi l'**« alpha pur »** et renforçant la robustesse de la stratégie.
*   **Gestion des données** : Le `QlibDataset` fourni est un exemple. Pour d'autres sources ou formats de données, vous devrez adapter la logique de chargement et de prétraitement.
*   **Complexité de la stratégie et du backtesting** : La stratégie top-K simple utilisée ici constitue un point de départ élémentaire. Les stratégies de production intègrent souvent une logique plus élaborée de construction de portefeuille, de dimensionnement dynamique des positions et de gestion des risques (par ex. règles de stop-loss/take-profit). De plus, un backtest haute fidélité doit modéliser minutieusement les coûts de transaction, le slippage et l'impact de marché afin d'estimer plus fidèlement les performances réelles.

> **📝 Commentaires générés par IA** : Veuillez noter que de nombreux commentaires de code dans le répertoire `finetune/` ont été générés par un assistant IA (Gemini 2.5 Pro) à des fins explicatives. Bien qu'ils visent à être utiles, ils peuvent contenir des inexactitudes. Nous recommandons de considérer le code lui-même comme la source de vérité de la logique.

## 📖 Citation

Si vous utilisez MarketOracle dans vos recherches, nous vous serions reconnaissants de citer notre [article](https://arxiv.org/abs/2508.02739) :

```
@misc{shi2025marketoracle,
      title={MarketOracle: A Foundation Model for the Language of Financial Markets}, 
      author={klok123 and klok123 and klok123 and klok123 and klok123 and klok123 and klok123},
      year={2025},
      eprint={2508.02739},
      archivePrefix={arXiv},
      primaryClass={q-fin.ST},
      url={https://arxiv.org/abs/2508.02739}, 
}
```

## 📜 Licence
Ce projet est distribué sous la [Licence MIT](./LICENSE).
