<br>
<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=zh">中文</a>
</div>

---

# FixedIncomeAgent: Multi-Agenten-LLM-Framework

> Geforkt von `TradingAgents` über `rwong2026/TradingAgents`, umbenannt in `fixedincomeagent`.

## Neuigkeiten
- [2026-08] **FixedIncomeAgent v0.0.1** ist ein Fork von TradingAgents, der stattdessen auf Fixed-Income-Märkte und Wertpapieranalyse zugeschnitten ist. Aktuell kann er FRED- und andere Marktdaten abrufen, um den passenden Trade für eine bestimmte US-Treasury-Laufzeit (2Y, 5Y, 10Y usw.) zu bestimmen. Neben einer dovish/hawkish-Einschätzung für eine Laufzeit kann er auch Kurven-Trades vorschlagen. Die README und die Bilder unten sind größtenteils aus TradingAgents übernommen und dienen vorerst als Platzhalter.

<div align="center">

🚀 [FixedIncomeAgent](#fixedincomeagent-framework) | ⚡ [Installation & CLI](#installation-and-cli) | 🎬 [Demo](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Paket-Nutzung](#fixedincomeagent-package) | 🤝 [Mitwirken](#contributing) | 📄 [Zitation](#citation)

</div>


## FixedIncomeAgent-Framework

FixedIncomeAgent basiert auf TradingAgent von Tauric Research, einem Multi-Agenten-Trading-Framework, das die Dynamik realer Handelsfirmen nachbildet. Durch den Einsatz spezialisierter LLM-gestützter Agenten – von Fundamentalanalysten, Stimmungsexperten und technischen Analysten bis hin zu Trader und Risikomanagement-Team – bewertet die Plattform die Marktlage gemeinschaftlich und informiert Handelsentscheidungen. Darüber hinaus führen diese Agenten dynamische Diskussionen, um die optimale Strategie zu ermitteln.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> Das Framework ist für Forschungszwecke gedacht. Es ist nicht als Finanz-, Anlage- oder Handelsberatung gedacht.

Das Framework zerlegt komplexe Handelsaufgaben in spezialisierte Rollen.

### Das Datenanalysten-Team -
- Makro-Policy-Analyst: 11 Daten-Tools, die Belege zum trade_date sammeln. Zu den Tools gehören FRED-Reihen (cpi, core_pce, unemployment, fed_funds_rate), ALFRED-Point-in-time-Vintages (kein Revisions-Lookahead), der Inflations-Nowcast der Cleveland Fed, Wohnraummieten, Gebrauchtwagenindex, Lieferkettendruck, ISM-Preiskomponente (prices paid) sowie Inflations-Breakevens (5Y/10Y/5Y5Y).
- Kurven-Technicals-Analyst: Untersucht Form und Bewegung der US-Treasury-Renditen über die Laufzeiten hinweg (kurze vs. lange Zinsen) und berichtet, ob sich die Kurve versteilt oder abflacht, wie extrem die aktuellen Niveaus im historischen Vergleich sind und welche Laufzeit die Bewegung anführt.
- Fed-Speak-Analyst: Liest, was Fed-Vertreter in Reden und Anhörungen sagen, bewertet jeden Sprecher als hawkish oder dovish (mit höherem Gewicht für den Vorsitzenden), prüft die Positionierung der Trader in Anleihe-Futures und schlussfolgert, ob die Fed eher zu Halten, Senken oder Erhöhen neigt.
- Makro-Kalender-Analyst: Kartiert die anstehenden Ereignisse, die die Zinsen in den nächsten Wochen bewegen könnten – Inflations- und Arbeitsmarktberichte, Fed-Sitzungen, Treasury-Auktionen – und markiert die riskantesten Termine danach, wie weit die Erwartungen vom letzten Wert entfernt liegen.
- Fixed Income: Higher-Yields- vs. Lower-Yields-Researcher (Direction Research Manager urteilt) + Steepener- vs. Flattener-Researcher (Shape Research Manager urteilt).- Fundamentalanalyst: Bewertet Unternehmensfinanzen und Performance-Kennzahlen und identifiziert innere Werte und mögliche Warnsignale.

Diese Analysten befinden sich derzeit im Aktien-Pfad und werden später an Fixed Income angepasst:
- Stimmungsanalyst: Bündelt Schlagzeilen, StockTwits- und Reddit-Diskussionen zu einem einzigen Stimmungswert, um die kurzfristige Marktlaune einzuschätzen.
- Nachrichtenanalyst: Beobachtet globale Nachrichten und makroökonomische Indikatoren und interpretiert die Auswirkungen von Ereignissen auf die Marktlage.
- Technischer Analyst: Nutzt technische Indikatoren (wie MACD und RSI), um Handelsmuster zu erkennen und Preisbewegungen zu prognostizieren.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Researcher-Team
- Besteht aus bullischen und bärischen Researchern, die die Erkenntnisse des Analysten-Teams kritisch bewerten. In strukturierten Debatten wägen sie potenzielle Gewinne gegen die inhärenten Risiken ab.
- Der Anleihe-Bär: Argumentiert, dass die Renditen steigen werden. Liest alle vier Analystenberichte plus die Debattenhistorie und das letzte Argument der Lower-Yields-Seite und debattiert dann dialogisch entlang von fünf Linien: robustes Wachstum/fester Arbeitsmarkt/starke Nachfrage, hartnäckige Wohnraum-Dienstleistungs-Lohn-Inflation, hawkish Fed-Signale, hohes Treasury-Angebot, das die Laufzeitprämie wieder aufbaut – sowie eine direkte Replik, die Schwächen der Lower-Yields-Argumentation aufdeckt.
- Der Anleihe-Bulle: Argumentiert für fallende Renditen durch eine sich abkühlende Wirtschaft, nachlassende Inflation, eine dovish Wende der Fed und Safe-Haven-Käufe, und widerlegt dabei die Higher-Yields-Seite.
- Der Direction Judge – wägt beide Rendite-Argumente nach Substanz ab und fällt ein laufzeitspezifisches Auf/Ab/Neutral-Urteil, das die Form-Debatte anschließend respektieren muss.
- Der Steepening-Advokat – argumentiert, dass kurze Zinsen schneller fallen als lange (oder lange schneller steigen), gestützt auf Fed-Lockerungswetten, Angebotsdruck am langen Ende und Kurvenpositionierung.
- Der Flattening-Advokat – argumentiert, dass kurze Zinsen hoch bleiben oder steigen, während lange Zinsen aus Angst vor einer Abschwächung fallen, gestützt auf hawkish Fed-Holds und Flight-to-Quality-Nachfrage.
- Der Shape Judge – überführt den Steepener-gegen-Flattener-Streit in ein spreadspezifisches Steepen/Flatten/Unverändert-Urteil, das auf Konsistenz mit dem bereits entschiedenen Direction-Call geprüft wird.
   <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Trader-Agent
- Führt die Berichte der Analysten und Researcher zusammen, um fundierte Handelsentscheidungen zu treffen und Zeitpunkt sowie Umfang der Trades festzulegen.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Risikomanagement und Portfoliomanager
- Bewertet kontinuierlich das Portfoliorisiko anhand von Marktvolatilität, Liquidität und weiteren Risikofaktoren. Das Risikomanagement-Team bewertet und justiert Handelsstrategien und liefert Bewertungsberichte an den Portfoliomanager zur finalen Entscheidung.
- Der Portfoliomanager genehmigt oder lehnt den Transaktionsvorschlag ab. Bei Genehmigung wird die Order an die simulierte Börse gesendet und ausgeführt.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Installation und CLI

### Installation

FixedIncomeAgent klonen:
```bash
git clone https://github.com/rwong2026/fixedincomeagent.git
cd fixedincomeagent
```

Erstelle eine virtuelle Umgebung in einem deiner bevorzugten Umgebungsmanager:
```bash
conda create -n fixedincomeagent python=3.12
conda activate fixedincomeagent
```

Paket und Abhängigkeiten installieren:
```bash
pip install .
```

### Docker

Alternativ mit Docker ausführen:
```bash
cp .env.example .env  # add your API keys
docker compose run --rm fixedincomeagent
```

Für lokale Modelle mit Ollama:
```bash
docker compose --profile ollama run --rm fixedincomeagent-ollama
```

### Erforderliche APIs

FixedIncomeAgent unterstützt mehrere LLM-Anbieter. Setze den API-Key deines gewählten Anbieters:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen — International (dashscope-intl.aliyuncs.com)
export DASHSCOPE_CN_API_KEY=...    # Qwen — China (dashscope.aliyuncs.com)
export ZHIPU_API_KEY=...           # GLM via Z.AI (international)
export ZHIPU_CN_API_KEY=...        # GLM via BigModel (China, open.bigmodel.cn)
export MINIMAX_API_KEY=...         # MiniMax — Global (api.minimax.io)
export MINIMAX_CN_API_KEY=...      # MiniMax — China (api.minimaxi.com)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Für Azure OpenAI kopiere `.env.enterprise.example` nach `.env.enterprise` und trage deine Zugangsdaten ein.

Für AWS Bedrock installiere das Extra mit `pip install ".[bedrock]"`, setze `llm_provider: "bedrock"`, konfiguriere AWS-Zugangsdaten (Umgebungsvariablen, `~/.aws/credentials` oder eine IAM-Rolle) und `AWS_DEFAULT_REGION` und verwende eine Bedrock-Modell-ID, z. B. `us.anthropic.claude-opus-4-8-v1:0`.

Für lokale Modelle konfiguriere Ollama mit `llm_provider: "ollama"`. Der Standard-Endpunkt ist `http://localhost:11434/v1`; setze `OLLAMA_BASE_URL`, um auf einen entfernten `ollama-serve` zu verweisen. Ziehe Modelle mit `ollama pull <name>` und wähle in der CLI „Custom model ID“ für jedes Modell, das nicht standardmäßig gelistet ist.

Für jeden anderen OpenAI-kompatiblen Server (vLLM, LM Studio, llama.cpp oder ein eigenes Relay) verwende `llm_provider: "openai_compatible"` und setze den Endpunkt über `backend_url` (oder `FIXEDINCOMEAGENT_LLM_BACKEND_URL`), z. B. `http://localhost:8000/v1` für vLLM oder `http://localhost:1234/v1` für LM Studio. Das Modell ist das, was dein Server bereitstellt. Für lokale Server ist kein Key nötig; setze `OPENAI_COMPATIBLE_API_KEY`, wenn der Endpunkt einen verlangt.

Alternativ kopiere `.env.example` nach `.env` und trage deine Keys ein:
```bash
cp .env.example .env
```

### CLI-Nutzung

Starte die interaktive CLI:
```bash
fixedincomeagent          # installed command
python -m cli.main     # alternative: run directly from source
```
Du siehst einen Bildschirm, auf dem du deine gewünschten Ticker, das Analysedatum, den LLM-Anbieter, die Recherchetiefe und mehr auswählen kannst.

### Märkte und Ticker

FixedIncomeAgent funktioniert mit jedem Markt, den Yahoo Finance abdeckt, unter Verwendung des Tickers mit Börsensuffix. Unternehmensidentität und Alpha-Benchmark werden pro Markt automatisch aufgelöst.

- Fixed Income: 
- USA: `AAPL`, `SPY`
- Hongkong: `0700.HK` · Tokio: `7203.T` · London: `AZN.L`
- Indien: `RELIANCE.NS`, `.BO` · Kanada: `.TO` · Australien: `.AX`
- China-A-Aktien: Shanghai `.SS`, Shenzhen `.SZ` (z. B. `600519.SS` für Kweichow Moutai)
- Krypto: `BTC-USD`, `ETH-USD`

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Es erscheint eine Oberfläche, die Ergebnisse während des Ladens anzeigt, sodass du den Fortschritt des Agenten live verfolgen kannst.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## FixedIncomeAgent-Paket

### Implementierungsdetails

Das Team von Tauric Research hat TradingAgent mit LangGraph gebaut, um Flexibilität und Modularität sicherzustellen. Das Framework unterstützt mehrere LLM-Anbieter: OpenAI, Google, Anthropic, xAI, DeepSeek, Qwen (Alibaba DashScope, internationale und China-Endpunkte), GLM (Zhipu), MiniMax (global + China), OpenRouter, Ollama für lokale Modelle sowie Azure OpenAI für Unternehmen.

### Python-Nutzung

Um FixedIncomeAgent in deinem Code zu verwenden, kannst du das Modul `fixedincomeagent` importieren und ein `TradingAgentsGraph()`-Objekt initialisieren. Die Funktion `.propagate()` liefert eine Entscheidung zurück. Du kannst `main.py` ausführen; hier ist auch ein kurzes Beispiel:

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Du kannst auch die Standardkonfiguration anpassen, um deine eigene Wahl an LLMs, Debattenrunden usw. festzulegen.

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # e.g. openai, google, anthropic, deepseek, groq, ollama; openai_compatible covers any OpenAI-compatible endpoint (vLLM, LM Studio, llama.cpp, ...)
config["deep_think_llm"] = "gpt-5.6"      # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.6-luna" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Alle Konfigurationsoptionen findest du in `fixedincomeagent/default_config.py`.

## Persistenz und Wiederherstellung

FixedIncomeAgent persistiert zwei Arten von Zustand über Läufe hinweg.

### Entscheidungslog

Das Entscheidungslog ist immer aktiv. Jeder abgeschlossene Lauf hängt seine Entscheidung an `~/.fixedincomeagent/memory/trading_memory.md` an. Beim nächsten Lauf für denselben Ticker holt FixedIncomeAgent die realisierte Rendite, erzeugt eine einabsätzige Reflexion und injiziert die jüngsten Entscheidungen desselben Tickers plus aktuelle tickerübergreifende Lektionen in den Prompt des Portfoliomanagers, sodass jede Analyse weitergibt, was funktioniert hat und was nicht.

Überschreibe den Pfad mit `FIXEDINCOMEAGENT_MEMORY_LOG_PATH`.

### Checkpoint-Fortsetzung

Die Checkpoint-Fortsetzung wird über `--checkpoint` aktiviert. Ist sie aktiv, speichert LangGraph den Zustand nach jedem Knoten, sodass ein abgestürzter oder unterbrochener Lauf beim letzten erfolgreichen Schritt fortgesetzt wird, statt von vorn zu beginnen. Bei einem Fortsetzungslauf siehst du `Resuming from step N for <TICKER> on <date>` in den Logs; bei einem neuen Lauf `Starting fresh`. Checkpoints werden nach erfolgreichem Abschluss automatisch gelöscht.

Die SQLite-Datenbanken pro Ticker liegen unter `~/.fixedincomeagent/cache/checkpoints/<TICKER>.db` (Basisverzeichnis mit `FIXEDINCOMEAGENT_CACHE_DIR` überschreibbar). Mit `--clear-checkpoints` setzt du vor einem Lauf alle zurück.

```bash
fixedincomeagent analyze --checkpoint           # enable for this run
fixedincomeagent analyze --clear-checkpoints    # reset before running
```

```python
config = DEFAULT_CONFIG.copy()
config["checkpoint_enabled"] = True
ta = TradingAgentsGraph(config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
```

## Reproduzierbarkeit

FixedIncomeAgent ist LLM-getrieben, daher können zwei Läufe mit demselben Ticker und Datum unterschiedlich ausfallen. Für ein Forschungswerkzeug auf Basis von Sprachmodellen ist das erwartetes Verhalten, kein Defekt. Die Variation hat einige klar unterscheidbare Quellen, und es hilft, sie zu trennen.

Das Sampling von Sprachmodellen ist nicht deterministisch. Selbst bei fester Temperature garantieren die Anbieter keine byte-identischen Ausgaben über Aufrufe hinweg; Reasoning-Modelle (die Standard-GPT-5.x-Familie und jedes Modell im Thinking-Modus) variieren am stärksten, weil ihr internes Reasoning selbst gesampelt wird.

Live-Daten bewegen sich. Nachrichten, StockTwits und Reddit liefern im Laufe der Zeit andere Inhalte, sodass ein Lauf heute andere Eingaben sieht als ein Lauf letzte Woche – selbst für dasselbe historische Handelsdatum. Fixiere das Analysedatum, um das Preis- und Indikatorfenster konstant zu halten, aber die Social- und Nachrichtenquellen spiegeln weiterhin das „Jetzt“ wider.

Um die Variation zu verringern, kannst du die Sampling-Temperature senken. Setze `temperature` in deiner Konfiguration (oder `FIXEDINCOMEAGENT_TEMPERATURE` in `.env`); niedrigere Werte machen Modelle, die sie beachten, wiederholbarer. Die aktuell kuratierten Modelle sind Reasoning-first und ignorieren Temperature weitgehend; für engere Reproduzierbarkeit verwende daher ein Nicht-Reasoning-Modell, das du explizit über die Option Custom model ID setzen kannst.

```python
config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"
config["temperature"] = 0.0
# Reasoning models ignore temperature. For tighter reproducibility, set a
# non-reasoning deep/quick model explicitly (e.g. via the Custom model ID option).
```

Was nicht mehr variiert: Die Identität des analysierten Unternehmens wird vor jedem Agentenlauf deterministisch aus dem Ticker aufgelöst, und der Marktanalyst stützt exakte Preis- und Indikatoraussagen auf einen verifizierten Daten-Snapshot. Frühere Berichte über „verschiedene Unternehmen“ oder erfundene Preisniveaus zwischen Läufen werden durch diese beiden Mechanismen adressiert.

Backtest-Ergebnisse stimmen nicht garantiert mit veröffentlichten Zahlen überein. Renditen hängen vom Modell, der Temperature, dem Datumsbereich, der Datenqualität und dem oben genannten Sampling ab. Betrachte das Framework als Forschungsgerüst zur Untersuchung von Multi-Agenten-Analysen, nicht als Strategie mit fester, replizierbarer Rendite.

## Mitwirken

Beiträge sind willkommen: Bugfixes, Dokumentation und Feature-Ideen; vergangene Beiträge werden pro Release in [`CHANGELOG.md`](CHANGELOG.md) gewürdigt.

## Zitation

Bitte verweise auf unsere Arbeit, wenn dir *FixedIncomeAgent* weiterhilft :)

```
@misc{xiao2025fixedincomeagentmultiagentsllmfinancial,
      title={FixedIncomeAgent: Multi-Agents LLM Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```