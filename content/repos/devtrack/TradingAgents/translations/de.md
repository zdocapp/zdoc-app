<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <br>
  <a href="https://github.com/TauricResearch/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents: Multi-Agenten-LLM-Framework für den Finanzhandel

> 🎉 **TradingAgents** wurde offiziell veröffentlicht! Wir haben zahlreiche Anfragen zu dieser Arbeit erhalten und möchten uns herzlich für die Begeisterung in unserer Community bedanken.
>
> Daher haben wir beschlossen, das Framework vollständig als Open Source bereitzustellen. Wir freuen uns darauf, gemeinsam mit euch wirkungsvolle Projekte zu entwickeln!

<div align="center">
<a href="https://www.star-history.com/#devtrack/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

<div align="center">

🚀 [TradingAgents](#tradingagents-framework) | ⚡ [Installation & CLI](#installation-und-cli) | 🎬 [Demo](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Paketnutzung](#tradingagents-paket) | 🤝 [Mitwirken](#mitwirken) | 📄 [Zitation](#zitation)

</div>

## TradingAgents-Framework

TradingAgents ist ein Multi-Agenten-Handelsframework, das die Dynamik realer Handelsunternehmen abbildet. Durch den Einsatz spezialisierter LLM-gestützter Agenten – von Fundamentalanalysten, Sentiment-Experten und technischen Analysten bis hin zu Tradern und dem Risikomanagement-Team – bewertet die Plattform gemeinsam Marktbedingungen und fundiert Handelsentscheidungen. Darüber hinaus führen diese Agenten dynamische Diskussionen, um die optimale Strategie zu ermitteln.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> Das TradingAgents-Framework ist für Forschungszwecke konzipiert. Die Handelsperformance kann von vielen Faktoren abhängen, darunter die gewählten zugrunde liegenden Sprachmodelle, die Modelltemperatur, die Handelszeiträume, die Datenqualität sowie weitere nicht-deterministische Faktoren. [Es ist nicht als Finanz-, Anlage- oder Handelsberatung gedacht.](https://tauric.ai/disclaimer/)

Unser Framework zerlegt komplexe Handelsaufgaben in spezialisierte Rollen. Dadurch erreicht das System einen robusten, skalierbaren Ansatz für Marktanalyse und Entscheidungsfindung.

### Analysten-Team
- Fundamentalanalyst: Bewertet Unternehmensfinanzen und Leistungskennzahlen und identifiziert innere Werte sowie potenzielle Warnsignale.
- Sentiment-Analyst: Analysiert soziale Medien und die öffentliche Stimmung mithilfe von Sentiment-Scoring-Algorithmen, um die kurzfristige Marktstimmung einzuschätzen.
- Nachrichten-Analyst: Überwacht globale Nachrichten und makroökonomische Indikatoren und interpretiert die Auswirkungen von Ereignissen auf die Marktbedingungen.
- Technischer Analyst: Nutzt technische Indikatoren (wie MACD und RSI), um Handelsmuster zu erkennen und Kursbewegungen zu prognostizieren.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Research-Team
- Besteht sowohl aus bullischen als auch aus bärischen Researchern, die die Erkenntnisse des Analysten-Teams kritisch bewerten. Durch strukturierte Debatten wägen sie potenzielle Gewinne gegen inhärente Risiken ab.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Trader-Agent
- Stellt Berichte der Analysten und Researcher zusammen, um fundierte Handelsentscheidungen zu treffen. Er bestimmt Zeitpunkt und Umfang der Trades auf Basis umfassender Markteinblicke.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Risikomanagement und Portfoliomanager
- Bewertet kontinuierlich das Portfoliorisiko, indem Marktvolatilität, Liquidität und weitere Risikofaktoren analysiert werden. Das Risikomanagement-Team prüft und passt Handelsstrategien an und liefert Bewertungsberichte an den Portfoliomanager für die endgültige Entscheidung.
- Der Portfoliomanager genehmigt oder lehnt den Transaktionsvorschlag ab. Bei Genehmigung wird die Order an die simulierte Börse gesendet und ausgeführt.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Installation und CLI

### Installation

TradingAgents klonen:
```bash
git clone https://github.com/devtrack/TradingAgents.git
cd TradingAgents
```

Erstellen Sie eine virtuelle Umgebung mit einem Ihrer bevorzugten Umgebungsmanager:
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
```

Abhängigkeiten installieren:
```bash
pip install -r requirements.txt
```

### Erforderliche APIs
Sie benötigen außerdem die FMP API für Finanzdaten. Unser gesamter Code ist für die Nutzung mit dem kostenlosen Tarif implementiert.
Für den LLM-Zugriff melden Sie sich mit Ihrem **OpenAI-Konto über den Login-Flow** an (siehe unten), anstatt einen `OPENAI_API_KEY` bereitzustellen.
```powershell
set FMP_API_KEY=YOUR_FMP_API_KEY
```

Standardmäßig verwendet das Framework FMP für alle Finanzdaten. Wenn Sie stattdessen Finnhub verwenden möchten, setzen Sie `financial_data_provider` in Ihrer Laufzeitkonfiguration auf `finnhub`.


### Authentifizierung und Modellsuche

Um die CLI zu verwenden, melden Sie sich am Authentifizierungs-Backend (Device-Code OAuth) an.

- **Voraussetzungen**: Ein autorisiertes Konto für die Ziel-API. Die Standard-URLs und -Zugangsdaten können über die Umgebungsvariablen `TRADINGAGENTS_AUTH_BASE_URL`, `TRADINGAGENTS_CLIENT_ID` und `TRADINGAGENTS_SCOPE` angepasst werden.
- **Anmeldung**: Führen Sie `python -m cli.main login` aus (oder `tradingagents login`, falls als Paket installiert). Der Befehl zeigt die Verifizierungs-URL an und öffnet den Browser (deaktivierbar mit `--open-browser False`).
- **Token-Speicherung**: Der Client speichert Tokens zunächst im **System-Keyring**. Falls der Keyring nicht verfügbar ist, werden sie in `~/.tradingagents/auth_tokens.json` mit eingeschränkten Berechtigungen (`0600`) abgelegt.
- **Modelle auflisten/auswählen**: Führen Sie nach der Anmeldung `python -m cli.main models list` aus, um den Katalog abzurufen (`models list`). Die Tabelle zeigt die Anbieter, verfügbaren Modelle und deren Fähigkeiten, um die Auswahl für Ihre Konfiguration zu erleichtern.

#### Checkliste für den Schnelltest

1. **Umgebung initialisieren**
   - Erstellen und aktivieren Sie eine virtuelle Umgebung (`conda` oder `venv`) und installieren Sie die Abhängigkeiten: `pip install -r requirements.txt`.
   - Exportieren Sie den Schlüssel `FMP_API_KEY` (oder konfigurieren Sie `financial_data_provider=finnhub`). Der LLM-Zugriff erfolgt über **Ihr verbundenes OpenAI-Konto** mit `python -m cli.main login`, ohne `OPENAI_API_KEY`.

2. **Device-Code-Authentifizierung testen**
   - Starten Sie `python -m cli.main login --open-browser False`, um die URL und den Verifizierungscode anzuzeigen.
   - Geben Sie den Code im Browser ein, um die Anwendung zu autorisieren, und prüfen Sie anschließend, ob das Token gespeichert wurde (Keyring oder `~/.tradingagents/auth_tokens.json`).

3. **Modellerkennung überprüfen**
   - Führen Sie `python -m cli.main models list` aus, um die mit Ihrer Sitzung zugänglichen Anbieter, Modelle und Fähigkeiten anzuzeigen.
   - Optional: Verwenden Sie `python -m cli.main models list --provider openai`, um zu filtern, falls mehrere Backends konfiguriert sind.

4. **End-to-End-Test über die CLI**
   - Starten Sie `python -m cli.main` und folgen Sie der interaktiven Oberfläche (Auswahl von Ticker, Datum, den zuvor abgerufenen Modellen, Recherchetiefe usw.).
   - Prüfen Sie, ob die LLM-Aufrufe tatsächlich die Authentifizierungssitzung verwenden (keine explizite API-Schlüssel-Abfrage bei gültigem Login).

5. **Automatisierte Tests (optional)**
   - Führen Sie `pytest -q` aus, um die Unit- und Integrationstest-Suite zu starten. Bei Bedarf können Sie Netzwerkaufrufe über die in den Tests vorgesehenen Umgebungsvariablen mocken.


### CLI-Nutzung

Sie können die CLI auch direkt ausprobieren, indem Sie Folgendes ausführen:
```bash
python -m cli.main
```
Es öffnet sich eine Oberfläche, in der Sie Ihre gewünschten Ticker, das Datum, die LLMs, die Recherchetiefe usw. auswählen können.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Es erscheint eine Ansicht, die Ergebnisse während des Ladens anzeigt und es Ihnen ermöglicht, den Fortschritt des Agenten während der Ausführung zu verfolgen.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## TradingAgents-Paket

### Implementierungsdetails

Wir haben TradingAgents mit LangGraph entwickelt, um Flexibilität und Modularität zu gewährleisten. Für unsere Experimente verwenden wir `o1-preview` und `gpt-4o` als Deep-Thinking- bzw. Fast-Thinking-LLMs. Zu Testzwecken empfehlen wir jedoch `o4-mini` und `gpt-4.1-mini`, um Kosten zu sparen, da unser Framework **sehr viele** API-Aufrufe durchführt.

### Python-Nutzung

Um TradingAgents in Ihrem Code zu verwenden, können Sie das Modul `tradingagents` importieren und ein `TradingAgentsGraph()`-Objekt initialisieren. Die Funktion `.propagate()` liefert eine Entscheidung zurück. Sie können `main.py` ausführen; hier ist außerdem ein kurzes Beispiel:

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

Sie können auch die Standardkonfiguration anpassen, um Ihre eigene Auswahl an LLMs, Debattenrunden usw. festzulegen.

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

# Create a custom config
config = DEFAULT_CONFIG.copy()
config["deep_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["quick_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["max_debate_rounds"] = 1  # Increase debate rounds
config["online_tools"] = True # Use online tools or cached data

# Initialize with custom config
ta = TradingAgentsGraph(debug=True, config=config)

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

> Für `online_tools` empfehlen wir, diese für Experimente zu aktivieren, da sie Zugriff auf Echtzeitdaten bieten. Die Offline-Tools der Agenten greifen auf zwischengespeicherte Daten aus unserer **Tauric TradingDB** zurück, einem kuratierten Datensatz, den wir für Backtesting verwenden. Wir arbeiten derzeit an der Verfeinerung dieses Datensatzes und planen, ihn bald zusammen mit unseren kommenden Projekten zu veröffentlichen. Bleiben Sie dran!

Die vollständige Liste der Konfigurationen finden Sie in `tradingagents/default_config.py`.

## Mitwirken

Wir freuen uns über Beiträge aus der Community! Ob Fehlerbehebung, Verbesserung der Dokumentation oder Vorschlag für eine neue Funktion – Ihr Input hilft, dieses Projekt besser zu machen. Wenn Sie an dieser Forschungsrichtung interessiert sind, treten Sie gerne unserer Open-Source-Forschungscommunity für Finanz-KI [Tauric Research](https://tauric.ai/) bei.

### Tests ausführen

Nach der Installation der Paketabhängigkeiten können Sie die Unit-Tests ausführen mit:

```bash
pip install pytest
pytest
```

## Zitation

Bitte verweisen Sie auf unsere Arbeit, wenn *TradingAgents* für Sie hilfreich ist :)

```
@misc{xiao2025tradingagentsmultiagentsllmfinancial,
      title={TradingAgents: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
