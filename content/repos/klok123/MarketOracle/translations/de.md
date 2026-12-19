<div align="center">
  <h2><b>MarketOracle: Ein Foundation Model für die Sprache der Finanzmärkte (Erweiterte Ausgabe)</b></h2>
  <p><b>Veröffentlicht von: @klok123</b> | Enthält Docker- & PyPI-Setup-Erweiterungen</p>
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

> MarketOracle ist das **erste Open-Source-Foundation-Model** für finanzielle Candlesticks (K-Linien),
> trainiert auf Daten von über **45 globalen Börsen**.


</div>

## 📰 Neuigkeiten
*   🚩 **[2025.11.10]** MarketOracle wurde bei der AAAI 2026 angenommen.
*   🚩 **[2025.08.17]** Wir haben die Skripte für das Finetuning veröffentlicht! Probiere sie aus, um MarketOracle an deine eigenen Aufgaben anzupassen.
*   🚩 **[2025.08.02]** Unser Paper ist jetzt auf [arXiv](https://arxiv.org/abs/2508.02739) verfügbar!

<p align="center">

## 📜 Einführung

**MarketOracle** ist eine Familie von Decoder-only-Foundation-Modellen, die speziell für die „Sprache“ der Finanzmärkte — K-Linien-Sequenzen — vortrainiert wurde. Im Gegensatz zu allgemeinen TSFMs ist MarketOracle darauf ausgelegt, die einzigartigen, stark verrauschten Eigenschaften von Finanzdaten zu verarbeiten. Es nutzt ein neuartiges zweistufiges Framework:
1. Ein spezialisierter Tokenizer quantisiert zunächst kontinuierliche, mehrdimensionale K-Linien-Daten (OHLCV) in **hierarchische diskrete Tokens**.
2. Anschließend wird ein großer autoregressiver Transformer auf diesen Tokens vortrainiert, sodass er als einheitliches Modell für vielfältige quantitative Aufgaben dienen kann.

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ Live-Demo
Wir haben eine Live-Demo eingerichtet, um die Prognoseergebnisse von MarketOracle zu visualisieren. Die Webseite zeigt eine Prognose für das Handelspaar **BTC/USDT** über die nächsten 24 Stunden.

**👉 [Hier zur Live-Demo](https://klok123.github.io/MarketOracle-demo/)**

## 📦 Modellübersicht
Wir veröffentlichen eine Familie vortrainierter Modelle mit unterschiedlichen Kapazitäten für verschiedene Rechen- und Anwendungsanforderungen. Alle Modelle sind direkt über den Hugging Face Hub verfügbar.

| Modell | Tokenizer | Kontextlänge | Parameter | Open-Source |
|--------------|---------------------------------------------------------------------------------| -------------- | ------ |---------------------------------------------------------------------------|
| MarketOracle-mini  | [MarketOracle-Tokenizer-2k](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-2k)     | 2048           | 4.1M   | ✅ [KlokTech/MarketOracle-mini](https://huggingface.co/KlokTech/MarketOracle-mini)  |
| MarketOracle-small | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 24.7M  | ✅ [KlokTech/MarketOracle-small](https://huggingface.co/KlokTech/MarketOracle-small) |
| MarketOracle-base  | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 102.3M | ✅ [KlokTech/MarketOracle-base](https://huggingface.co/KlokTech/MarketOracle-base)   |
| MarketOracle-large | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 499.2M | ❌                                                                         |


## 🚀 Erste Schritte

### Installation

1. Installiere Python 3.10+ und anschließend die Abhängigkeiten:

```shell
pip install -r requirements.txt
```

### 📈 Prognosen erstellen

Prognosen mit MarketOracle lassen sich mithilfe der Klasse `MarketOraclePredictor` unkompliziert erstellen. Sie übernimmt Datenvorverarbeitung, Normalisierung, Vorhersage und Rücknormalisierung, sodass du mit nur wenigen Zeilen Code von Rohdaten zu Prognosen gelangst.

**Wichtiger Hinweis**: Der Wert `max_context` für `MarketOracle-small` und `MarketOracle-base` beträgt **512**. Dies ist die maximale Sequenzlänge, die das Modell verarbeiten kann. Für optimale Ergebnisse wird empfohlen, dass die Länge deiner Eingabedaten (d. h. `lookback`) dieses Limit nicht überschreitet. Der `MarketOraclePredictor` kürzt längere Kontexte automatisch.

Hier ist eine Schritt-für-Schritt-Anleitung für deine erste Prognose.

#### 1. Tokenizer und Modell laden

Lade zunächst ein vortrainiertes MarketOracle-Modell und den zugehörigen Tokenizer vom Hugging Face Hub.

```python
from model import MarketOracle, MarketOracleTokenizer, MarketOraclePredictor

# Load from Hugging Face Hub
tokenizer = MarketOracleTokenizer.from_pretrained("KlokTech/MarketOracle-Tokenizer-base")
model = MarketOracle.from_pretrained("KlokTech/MarketOracle-small")
```

#### 2. Predictor instanziieren

Erstelle eine Instanz von `MarketOraclePredictor` und übergib Modell, Tokenizer sowie das gewünschte Gerät.

```python
# Initialize the predictor
predictor = MarketOraclePredictor(model, tokenizer, max_context=512)
```

#### 3. Eingabedaten vorbereiten

Die Methode `predict` erfordert drei Haupteingaben:
-   `df`: Ein pandas-DataFrame mit den historischen K-Linien-Daten. Es muss die Spalten `['open', 'high', 'low', 'close']` enthalten. `volume` und `amount` sind optional.
-   `x_timestamp`: Eine pandas-Series mit Zeitstempeln entsprechend den historischen Daten in `df`.
-   `y_timestamp`: Eine pandas-Series mit Zeitstempeln für die zukünftigen Zeiträume, die du vorhersagen möchtest.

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

#### 4. Prognosen generieren

Rufe die Methode `predict` auf, um Prognosen zu generieren. Mit Parametern wie `T`, `top_p` und `sample_count` kannst du das Sampling für probabilistische Vorhersagen steuern.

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

Die Methode `predict` gibt ein pandas-DataFrame mit den prognostizierten Werten für `open`, `high`, `low`, `close`, `volume` und `amount` zurück, indiziert durch das übergebene `y_timestamp`.

Für die effiziente Verarbeitung mehrerer Zeitreihen bietet MarketOracle die Methode `predict_batch`, die parallele Vorhersagen auf mehreren Datensätzen gleichzeitig ermöglicht. Dies ist besonders nützlich, wenn du mehrere Assets oder Zeiträume auf einmal prognostizieren möchtest.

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

**Wichtige Anforderungen für Batch-Prognosen:**
- Alle Zeitreihen müssen dieselbe historische Länge (Lookback-Fenster) besitzen
- Alle Zeitreihen müssen dieselbe Prognoselänge (`pred_len`) besitzen
- Jedes DataFrame muss die Pflichtspalten `['open', 'high', 'low', 'close']` enthalten
- Die Spalten `volume` und `amount` sind optional und werden bei Fehlen mit Nullen aufgefüllt

Die Methode `predict_batch` nutzt GPU-Parallelität für eine effiziente Verarbeitung und übernimmt Normalisierung sowie Rücknormalisierung für jede Zeitreihe unabhängig.

#### 5. Beispiel und Visualisierung

Ein vollständiges, ausführbares Skript inklusive Datenladen, Prognose und Visualisierung findest du in [`examples/prediction_example.py`](examples/prediction_example.py).

Das Ausführen dieses Skripts erzeugt ein Diagramm, das die tatsächlichen Daten mit der Modellprognose vergleicht — ähnlich wie unten dargestellt:

<p align="center">
    <img src="figures/prediction_example.png" alt="Prognosebeispiel" align="center" width="600px" />
</p>

Zusätzlich stellen wir ein Skript für Prognosen ohne Volume- und Amount-Daten bereit, das du unter [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py) findest.


## 🔧 Finetuning auf eigenen Daten (Beispiel chinesischer A-Aktienmarkt)

Wir bieten eine vollständige Pipeline zum Finetuning von MarketOracle auf deinen eigenen Datensätzen. Als Beispiel zeigen wir, wie man mit [Qlib](https://github.com/microsoft/qlib) Daten aus dem chinesischen A-Aktienmarkt aufbereitet und einen einfachen Backtest durchführt.

> **Haftungsausschluss:** Diese Pipeline dient als Demonstration zur Veranschaulichung des Finetuning-Prozesses. Sie ist ein vereinfachtes Beispiel und kein produktionsreifes quantitatives Handelssystem. Eine robuste quantitative Strategie erfordert fortgeschrittenere Techniken wie Portfolio-Optimierung und Risikofaktor-Neutralisierung, um stabiles Alpha zu erzielen.

Der Finetuning-Prozess gliedert sich in vier Hauptschritte:

1.  **Konfiguration**: Pfade und Hyperparameter festlegen.
2.  **Datenvorbereitung**: Daten mit Qlib verarbeiten und aufteilen.
3.  **Modell-Finetuning**: Tokenizer- und Predictor-Modell feinabstimmen.
4.  **Backtesting**: Leistung des feinabgestimmten Modells bewerten.

### Voraussetzungen

1.  Stelle zunächst sicher, dass alle Abhängigkeiten aus `requirements.txt` installiert sind.
2.  Diese Pipeline benötigt `qlib`. Bitte installiere es:
    ```shell
      pip install pyqlib
    ```
3.  Du musst deine Qlib-Daten vorbereiten. Folge der [offiziellen Qlib-Anleitung](https://github.com/microsoft/qlib), um deine Daten lokal herunterzuladen und einzurichten. Die Beispielskripte gehen von täglichen Daten aus.

### Schritt 1: Experiment konfigurieren

Alle Einstellungen für Daten, Training und Modellpfade sind zentral in `finetune/config.py` hinterlegt. Bitte **passe vor dem Ausführen der Skripte die folgenden Pfade** an deine Umgebung an:

*   `qlib_data_path`: Pfad zu deinem lokalen Qlib-Datenverzeichnis.
*   `dataset_path`: Verzeichnis, in dem die verarbeiteten Trainings-, Validierungs- und Test-Pickle-Dateien gespeichert werden.
*   `save_path`: Basisverzeichnis zum Speichern von Modell-Checkpoints.
*   `backtest_result_path`: Verzeichnis zum Speichern der Backtesting-Ergebnisse.
*   `pretrained_tokenizer_path` und `pretrained_predictor_path`: Pfade zu den vortrainierten Ausgangsmodellen (lokale Pfade oder Hugging-Face-Modellnamen).

Du kannst auch weitere Parameter wie `instrument`, `train_time_range`, `epochs` und `batch_size` an deine konkrete Aufgabe anpassen. Wenn du [Comet.ml](https://www.comet.com/) nicht verwendest, setze `use_comet = False`.

### Schritt 2: Datensatz vorbereiten

Führe das Datenvorverarbeitungsskript aus. Es lädt rohe Marktdaten aus deinem Qlib-Verzeichnis, verarbeitet sie, teilt sie in Trainings-, Validierungs- und Testdatensätze auf und speichert sie als Pickle-Dateien.

```shell
python finetune/qlib_data_preprocess.py
```

Nach der Ausführung findest du `train_data.pkl`, `val_data.pkl` und `test_data.pkl` in dem in deiner Konfiguration unter `dataset_path` angegebenen Verzeichnis.

### Schritt 3: Finetuning ausführen

Der Finetuning-Prozess besteht aus zwei Phasen: Zuerst wird der Tokenizer feinabgestimmt und anschließend der Predictor. Beide Trainingsskripte sind für Multi-GPU-Training mit `torchrun` ausgelegt.

#### 3.1 Tokenizer feinabstimmen

Dieser Schritt passt den Tokenizer an die Datenverteilung deiner spezifischen Domäne an.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

Der beste Tokenizer-Checkpoint wird unter dem in `config.py` konfigurierten Pfad gespeichert (abgeleitet aus `save_path` und `tokenizer_save_folder_name`).

#### 3.2 Predictor feinabstimmen

Dieser Schritt stimmt das eigentliche MarketOracle-Modell für die Prognoseaufgabe fein ab.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

Der beste Predictor-Checkpoint wird unter dem in `config.py` konfigurierten Pfad gespeichert.

### Schritt 4: Mit Backtesting evaluieren

Führe abschließend das Backtesting-Skript aus, um dein feinabgestimmtes Modell zu bewerten. Das Skript lädt die Modelle, führt Inferenz auf dem Testdatensatz durch, erzeugt Prognosesignale (z. B. prognostizierte Preisänderung) und führt einen einfachen Top-K-Strategie-Backtest aus.

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

Das Skript gibt eine detaillierte Leistungsanalyse in der Konsole aus und erstellt ein Diagramm mit den kumulierten Renditekurven deiner Strategie im Vergleich zur Benchmark, ähnlich wie unten gezeigt:

<p align="center">
    <img src="figures/backtest_result_example.png" alt="Backtest-Beispiel" align="center" width="700px" />
</p>

### 💡 Von der Demo zur Produktion: Wichtige Hinweise

*   **Rohsignale vs. reines Alpha**: Die vom Modell in dieser Demo erzeugten Signale sind Rohprognosen. In einem realen quantitativen Workflow werden diese Signale typischerweise in ein Portfolio-Optimierungsmodell eingespeist. Dieses wendet Nebenbedingungen an, um die Exposition gegenüber gängigen Risikofaktoren (z. B. Markt-Beta, Stilfaktoren wie Size und Value) zu neutralisieren, wodurch **„reines Alpha“** isoliert und die Robustheit der Strategie erhöht wird.
*   **Datenverarbeitung**: Das bereitgestellte `QlibDataset` dient als Beispiel. Für andere Datenquellen oder Formate musst du die Lade- und Vorverarbeitungslogik entsprechend anpassen.
*   **Komplexität von Strategie und Backtesting**: Die hier verwendete einfache Top-K-Strategie ist ein grundlegender Ausgangspunkt. Produktionsstrategien enthalten oft komplexere Logik für Portfoliokonstruktion, dynamische Positionsgrößenbestimmung und Risikomanagement (z. B. Stop-Loss-/Take-Profit-Regeln). Zudem sollte ein realitätsnaher Backtest Transaktionskosten, Slippage und Marktauswirkungen sorgfältig modellieren, um eine genauere Schätzung der realen Performance zu liefern.

> **📝 KI-generierte Kommentare**: Bitte beachte, dass viele Codekommentare im Verzeichnis `finetune/` von einem KI-Assistenten (Gemini 2.5 Pro) zu Erläuterungszwecken erzeugt wurden. Sie sollen hilfreich sein, können aber Ungenauigkeiten enthalten. Wir empfehlen, den Code selbst als maßgebliche Logikquelle zu betrachten.

## 📖 Zitation

Wenn du MarketOracle in deiner Forschung verwendest, freuen wir uns über eine Zitation unseres [Papers](https://arxiv.org/abs/2508.02739):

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

## 📜 Lizenz
Dieses Projekt steht unter der [MIT-Lizenz](./LICENSE).
