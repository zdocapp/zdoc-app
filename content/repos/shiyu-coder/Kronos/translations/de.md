<div align="center">
  <h2><b>Kronos: Ein Foundation Model für die Sprache der Finanzmärkte</b></h2>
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

> Kronos ist das **erste Open-Source-Foundation-Model** für Finanz-Candlesticks (K-Lines), 
> trainiert auf Daten von über **45 globalen Börsen**.


</div>

## 📰 Neuigkeiten
*   🚩 **[2025.11.10]** Kronos wurde bei AAAI 2026 angenommen.
*   🚩 **[2025.08.17]** Wir haben die Skripte für das Fine-Tuning veröffentlicht! Schau sie dir an, um Kronos an deine eigenen Aufgaben anzupassen.
*   🚩 **[2025.08.02]** Unser Paper ist jetzt auf [arXiv](https://arxiv.org/abs/2508.02739) verfügbar!

<p align="center">

## 📜 Einführung

**Kronos** ist eine Familie von Decoder-only-Foundation-Models, die speziell für die „Sprache“ der Finanzmärkte – K-Line-Sequenzen – vortrainiert wurden. Anders als allgemeine TSFMs ist Kronos auf die besonderen, stark verrauschten Eigenschaften von Finanzdaten ausgelegt. Es nutzt ein neuartiges zweistufiges Framework:
1. Ein spezialisierter Tokenizer quantisiert zunächst kontinuierliche, mehrdimensionale K-Line-Daten (OHLCV) in **hierarchische diskrete Tokens**.
2. Anschließend wird ein großer autoregressiver Transformer auf diesen Tokens vortrainiert, sodass er als einheitliches Modell für vielfältige quantitative Aufgaben dienen kann.

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ Live-Demo
Wir haben eine Live-Demo eingerichtet, um die Prognoseergebnisse von Kronos zu visualisieren. Die Webseite zeigt eine Prognose für das Handelspaar **BTC/USDT** über die nächsten 24 Stunden.

**👉 [Hier zur Live-Demo](https://shiyu-coder.github.io/Kronos-demo/)**

## 📦 Model Zoo
Wir veröffentlichen eine Familie vortrainierter Modelle mit unterschiedlichen Kapazitäten für verschiedene Rechen- und Anwendungsanforderungen. Alle Modelle sind direkt über den Hugging Face Hub verfügbar.

| Modell       | Tokenizer                                                                       | Kontextlänge | Parameter | Open Source                                                               |
|--------------|---------------------------------------------------------------------------------| ------------ | --------- |---------------------------------------------------------------------------|
| Kronos-mini  | [Kronos-Tokenizer-2k](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-2k)     | 2048         | 4.1M      | ✅ [NeoQuasar/Kronos-mini](https://huggingface.co/NeoQuasar/Kronos-mini)  |
| Kronos-small | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512          | 24.7M     | ✅ [NeoQuasar/Kronos-small](https://huggingface.co/NeoQuasar/Kronos-small) |
| Kronos-base  | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512          | 102.3M    | ✅ [NeoQuasar/Kronos-base](https://huggingface.co/NeoQuasar/Kronos-base)   |
| Kronos-large | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512          | 499.2M    | ❌                                                                         |


## 🚀 Erste Schritte

### Installation

1. Installiere Python 3.10+ und anschließend die Abhängigkeiten:

```shell
pip install -r requirements.txt
```

### 📈 Prognosen erstellen

Mit der Klasse `KronosPredictor` lassen sich Prognosen mit Kronos unkompliziert erstellen. Sie übernimmt Datenvorverarbeitung, Normalisierung, Vorhersage und Rücknormalisierung, sodass du mit wenigen Zeilen Code von Rohdaten zu Prognosen gelangst.

**Wichtiger Hinweis**: Der Wert `max_context` für `Kronos-small` und `Kronos-base` beträgt **512**. Dies ist die maximale Sequenzlänge, die das Modell verarbeiten kann. Für optimale Ergebnisse sollte die Länge deiner Eingabedaten (d. h. `lookback`) dieses Limit nicht überschreiten. `KronosPredictor` kürzt längere Kontexte automatisch.

Hier findest du eine Schritt-für-Schritt-Anleitung für deine erste Prognose.

#### 1. Tokenizer und Modell laden

Lade zunächst ein vortrainiertes Kronos-Modell und den zugehörigen Tokenizer vom Hugging Face Hub.

```python
from model import Kronos, KronosTokenizer, KronosPredictor

# Load from Hugging Face Hub
tokenizer = KronosTokenizer.from_pretrained("NeoQuasar/Kronos-Tokenizer-base")
model = Kronos.from_pretrained("NeoQuasar/Kronos-small")
```

#### 2. Predictor instanziieren

Erstelle eine Instanz von `KronosPredictor` und übergib Modell, Tokenizer sowie das gewünschte Gerät.

```python
# Initialize the predictor
predictor = KronosPredictor(model, tokenizer, max_context=512)
```

#### 3. Eingabedaten vorbereiten

Die Methode `predict` benötigt drei Haupteingaben:
-   `df`: Ein pandas DataFrame mit den historischen K-Line-Daten. Es muss die Spalten `['open', 'high', 'low', 'close']` enthalten. `volume` und `amount` sind optional.
-   `x_timestamp`: Eine pandas Series mit Zeitstempeln zu den historischen Daten in `df`.
-   `y_timestamp`: Eine pandas Series mit Zeitstempeln für die zukünftigen Zeiträume, die du prognostizieren möchtest.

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

Rufe die Methode `predict` auf, um Prognosen zu erzeugen. Über Parameter wie `T`, `top_p` und `sample_count` kannst du den Sampling-Prozess für probabilistische Prognosen steuern.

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

Die Methode `predict` gibt ein pandas DataFrame mit den prognostizierten Werten für `open`, `high`, `low`, `close`, `volume` und `amount` zurück, indiziert nach dem übergebenen `y_timestamp`.

Für die effiziente Verarbeitung mehrerer Zeitreihen bietet Kronos die Methode `predict_batch`, die parallele Prognosen über mehrere Datensätze hinweg ermöglicht. Dies ist besonders hilfreich, wenn du mehrere Assets oder Zeiträume gleichzeitig vorhersagen möchtest.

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

Die Methode `predict_batch` nutzt GPU-Parallelität für eine effiziente Verarbeitung und führt Normalisierung sowie Denormalisierung für jede Zeitreihe automatisch und unabhängig durch.

#### 5. Beispiel und Visualisierung

Ein vollständiges, ausführbares Skript inklusive Datenladen, Prognose und Visualisierung findest du unter [`examples/prediction_example.py`](examples/prediction_example.py).

Beim Ausführen dieses Skripts wird ein Diagramm erzeugt, das die tatsächlichen Daten mit der Modellprognose vergleicht – ähnlich wie unten dargestellt:

<p align="center">
    <img src="figures/prediction_example.png" alt="Prognosebeispiel" align="center" width="600px" />
</p>

Zusätzlich stellen wir ein Skript bereit, das Prognosen ohne Volume- und Amount-Daten erstellt; du findest es unter [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py).


## 🔧 Fine-Tuning auf eigenen Daten (Beispiel A-Aktienmarkt)

Wir bieten eine vollständige Pipeline für das Fine-Tuning von Kronos auf eigenen Datensätzen. Als Beispiel zeigen wir, wie du mit [Qlib](https://github.com/microsoft/qlib) Daten vom chinesischen A-Aktienmarkt aufbereitest und einen einfachen Backtest durchführst.

> **Haftungsausschluss:** Diese Pipeline dient als Demonstration zur Veranschaulichung des Fine-Tuning-Prozesses. Es handelt sich um ein vereinfachtes Beispiel und nicht um ein produktionsreifes quantitatives Handelssystem. Eine robuste quantitative Strategie erfordert weiterführende Verfahren wie Portfoliooptimierung und Risikofaktor-Neutralisierung, um stabiles Alpha zu erzielen.

Der Fine-Tuning-Prozess gliedert sich in vier Hauptschritte:

1.  **Konfiguration**: Pfade und Hyperparameter festlegen.
2.  **Datenvorbereitung**: Daten mithilfe von Qlib verarbeiten und aufteilen.
3.  **Modell-Fine-Tuning**: Tokenizer- und Predictor-Modelle feinabstimmen.
4.  **Backtesting**: Leistung des feinabgestimmten Modells bewerten.

### Voraussetzungen

1.  Stelle zunächst sicher, dass alle Abhängigkeiten aus `requirements.txt` installiert sind.
2.  Diese Pipeline benötigt `qlib`. Bitte installiere es:
    ```shell
      pip install pyqlib
    ```
3.  Du musst deine Qlib-Daten vorbereiten. Folge dem [offiziellen Qlib-Leitfaden](https://github.com/microsoft/qlib), um deine Daten lokal herunterzuladen und einzurichten. Die Beispielskripte setzen Daten mit täglicher Frequenz voraus.

### Schritt 1: Experiment konfigurieren

Alle Einstellungen für Daten, Training und Modellpfade sind zentral in `finetune/config.py` abgelegt. Bitte **passe vor dem Ausführen der Skripte die folgenden Pfade** an deine Umgebung an:

*   `qlib_data_path`: Pfad zu deinem lokalen Qlib-Datenverzeichnis.
*   `dataset_path`: Verzeichnis, in dem die verarbeiteten Trainings-, Validierungs- und Test-Pickle-Dateien gespeichert werden.
*   `save_path`: Basisverzeichnis zum Speichern der Modell-Checkpoints.
*   `backtest_result_path`: Verzeichnis zum Speichern der Backtesting-Ergebnisse.
*   `pretrained_tokenizer_path` und `pretrained_predictor_path`: Pfade zu den vortrainierten Ausgangsmodellen (lokale Pfade oder Hugging-Face-Modellnamen).

Du kannst außerdem weitere Parameter wie `instrument`, `train_time_range`, `epochs` und `batch_size` an deine jeweilige Aufgabe anpassen. Wenn du [Comet.ml](https://www.comet.com/) nicht nutzt, setze `use_comet = False`.

### Schritt 2: Datensatz vorbereiten

Führe das Datenvorverarbeitungsskript aus. Es lädt die Rohmarktdaten aus deinem Qlib-Verzeichnis, verarbeitet sie, teilt sie in Trainings-, Validierungs- und Testmengen auf und speichert sie als Pickle-Dateien.

```shell
python finetune/qlib_data_preprocess.py
```

Anschließend findest du `train_data.pkl`, `val_data.pkl` und `test_data.pkl` in dem über `dataset_path` konfigurierten Verzeichnis.

### Schritt 3: Fine-Tuning ausführen

Das Fine-Tuning besteht aus zwei Phasen: Zuerst wird der Tokenizer feinabgestimmt, danach der Predictor. Beide Trainingsskripte sind für Multi-GPU-Training mit `torchrun` ausgelegt.

#### 3.1 Tokenizer feinabstimmen

Dieser Schritt passt den Tokenizer an die Datenverteilung deiner spezifischen Domäne an.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

Der beste Tokenizer-Checkpoint wird unter dem in `config.py` konfigurierten Pfad gespeichert (abgeleitet aus `save_path` und `tokenizer_save_folder_name`).

#### 3.2 Predictor feinabstimmen

Dieser Schritt stimmt das eigentliche Kronos-Modell auf die Prognoseaufgabe ab.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

Der beste Predictor-Checkpoint wird unter dem in `config.py` konfigurierten Pfad gespeichert.

### Schritt 4: Mit Backtesting evaluieren

Führe abschließend das Backtesting-Skript aus, um dein feinabgestimmtes Modell zu bewerten. Es lädt die Modelle, führt Inferenz auf dem Testdatensatz aus, erzeugt Prognosesignale (z. B. erwartete Preisänderung) und führt einen einfachen Top-K-Strategie-Backtest durch.

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

Das Skript gibt eine detaillierte Leistungsanalyse in der Konsole aus und erstellt ein Diagramm mit den kumulierten Renditekurven deiner Strategie im Vergleich zur Benchmark, ähnlich dem folgenden Beispiel:

<p align="center">
    <img src="figures/backtest_result_example.png" alt="Backtest-Beispiel" align="center" width="700px" />
</p>

### 💡 Von der Demo in die Produktion: Wichtige Hinweise

*   **Rohsignale vs. reines Alpha**: Die vom Modell in dieser Demo erzeugten Signale sind Rohprognosen. In einem realen quantitativen Workflow werden diese Signale typischerweise in ein Portfoliooptimierungsmodell eingespeist. Dieses wendet Nebenbedingungen an, um die Exponierung gegenüber gängigen Risikofaktoren (z. B. Markt-Beta sowie Stilfaktoren wie Size und Value) zu neutralisieren, wodurch das **„reine Alpha“** isoliert und die Robustheit der Strategie erhöht wird.
*   **Datenverarbeitung**: Das bereitgestellte `QlibDataset` ist ein Beispiel. Für andere Datenquellen oder -formate musst du die Logik zum Laden und Vorverarbeiten anpassen.
*   **Komplexität von Strategie und Backtesting**: Die hier verwendete einfache Top-K-Strategie ist ein grundlegender Einstiegspunkt. Produktionsreife Strategien enthalten meist komplexere Logik für Portfoliokonstruktion, dynamische Positionsgrößenbestimmung und Risikomanagement (z. B. Stop-Loss-/Take-Profit-Regeln). Darüber hinaus sollte ein realistischer Backtest Transaktionskosten, Slippage und Markteinfluss präzise modellieren, um die tatsächliche Performance verlässlicher abzuschätzen.

> **📝 KI-generierte Kommentare**: Bitte beachte, dass viele Codekommentare im Verzeichnis `finetune/` zu Erklärungszwecken von einem KI-Assistenten (Gemini 2.5 Pro) erstellt wurden. Auch wenn sie hilfreich sein sollen, können sie Ungenauigkeiten enthalten. Wir empfehlen, stets den Code selbst als maßgebliche Quelle der Logik zu betrachten.

## 📖 Zitierung

Wenn du Kronos in deiner Forschung verwendest, freuen wir uns über eine Zitierung unseres [Papers](https://arxiv.org/abs/2508.02739):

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

## 📜 Lizenz
Dieses Projekt steht unter der [MIT-Lizenz](./LICENSE).
