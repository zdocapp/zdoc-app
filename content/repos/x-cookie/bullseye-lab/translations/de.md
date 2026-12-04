<p align="center">
  <img src="assets/cookie-may.jpeg" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="https://github.com/cookie-may/Bullseye" target="_blank"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-cookie--may/Bullseye-181717?logo=github"/></a>
  <a href="https://github.com/cookie-may/Bullseye/blob/main/LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/github/license/cookie-may/Bullseye"/></a>
  <img alt="Python" src="https://img.shields.io/badge/Python-3.8+-3776AB?logo=python&logoColor=white"/>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=zh">中文</a>
</div>

---

# Bullseye: Multi-Agenten-LLM-Framework für den Finanzhandel


X : https://x.com/bullseyelabsx

CA: 4U4h8GtSWt9thRHbUQ863RbgpQ2fzFqdUqi5GAPkpump

## Neuigkeiten
- [2026-03] **Bullseye v0.2.3** veröffentlicht mit Mehrsprachigkeit, Modellen der GPT-5.4-Familie, einheitlichem Modellkatalog, Datumsgenauigkeit beim Backtesting und Proxy-Unterstützung.
- [2026-03] **Bullseye v0.2.2** veröffentlicht mit Modellabdeckung für GPT-5.4 / Gemini 3.1 / Claude 4.6, fünfstufiger Bewertungsskala, OpenAI Responses API, Anthropic Effort Control und plattformübergreifender Stabilität.
- [2026-02] **Bullseye v0.2.0** veröffentlicht mit Unterstützung für mehrere LLM-Anbieter (GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x) und verbesserter Systemarchitektur.
- [2026-01] **Trading-R1** Terminal erscheint voraussichtlich in Kürze.


> 🎉 **Bullseye** ist offiziell veröffentlicht! Wir haben zahlreiche Anfragen zu dieser Arbeit erhalten und möchten uns herzlich für die Begeisterung in unserer Community bedanken.
>
> Deshalb haben wir beschlossen, das Framework vollständig als Open Source bereitzustellen. Wir freuen uns darauf, gemeinsam mit Ihnen wirkungsvolle Projekte zu entwickeln!

<div align="center">

🚀 [Bullseye](#bullseye-framework) | ⚡ [Installation & CLI](#installation-and-cli) | 📦 [Paketnutzung](#bullseye-package) | 🤝 [Mitwirken](#contributing) | 📄 [Zitierung](#citation)

</div>

## Bullseye-Framework

Bullseye ist ein Multi-Agenten-Handelsframework, das die Dynamik realer Handelsunternehmen abbildet. Durch den Einsatz spezialisierter LLM-gestützter Agenten — von Fundamentalanalysten, Sentiment-Experten und technischen Analysten bis hin zu Trader und Risikomanagement-Team — bewertet die Plattform gemeinsam die Marktbedingungen und unterstützt Handelsentscheidungen. Darüber hinaus führen diese Agenten dynamische Diskussionen, um die optimale Strategie zu ermitteln.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

## Funktionen

- **Multi-Agenten-Architektur**: Spezialisierte LLM-Agenten (Fundamental-, Sentiment-, Nachrichten- und technische Analysten) arbeiten wie ein echtes Handelsunternehmen zusammen
- **Bull- vs. Bear-Debatten**: Bullische und bärische Researcher führen strukturierte kontroverse Diskussionsrunden, bevor eine Handelsentscheidung getroffen wird
- **Unterstützung mehrerer LLM-Anbieter**: Verbinden Sie OpenAI, Anthropic, Google Gemini, xAI Grok, DeepSeek, Qwen, GLM, OpenRouter oder lokale Ollama-Modelle — mit einer einzigen Konfigurationszeile austauschbar
- **Dual-Speed-LLM-Routing**: Weisen Sie ein leistungsstarkes `deep_think_llm` für komplexes Reasoning und ein leichteres `quick_think_llm` für schnelle Aufgaben zu — für ein ausgewogenes Verhältnis von Qualität und Kosten
- **Flexible Datenanbieter**: Wechseln Sie pro Datenkategorie (Fundamentaldaten, Nachrichten, technische Indikatoren) ohne Codeänderungen zwischen `yfinance` und Alpha Vantage
- **Backtesting-Engine**: Spielen Sie Entscheidungen über die Backtrader-Integration datumsgenau gegen historische Marktdaten durch
- **Interaktive CLI & TUI**: Eine übersichtliche Terminal-Oberfläche ermöglicht die interaktive Auswahl von Tickern, Daten, LLM-Anbieter und Analysetiefe
- **Risikomanagement-Ebene**: Ein dediziertes Risikoteam bewertet Volatilität und Liquidität, bevor ein Portfolio-Manager die endgültige Handelsfreigabe erteilt
- **Docker- & Ollama-Unterstützung**: Vollständig containerisiert ausführbar, inklusive dediziertem Ollama-Profil für den komplett lokalen Offline-Betrieb
- **Enterprise-Anbieter-Unterstützung**: Azure OpenAI und AWS Bedrock über `.env.enterprise`-Konfiguration
- **Forschungsreif & zitierfähig**: Basiert auf dem begutachteten arXiv-Paper (2412.20138) mit vollständig offenem Quellcode

> Das Bullseye-Framework ist für Forschungszwecke konzipiert. Die Handelsleistung kann von vielen Faktoren abhängen, darunter den gewählten Basis-Sprachmodellen, der Modelltemperatur, den Handelszeiträumen, der Datenqualität und weiteren nicht-deterministischen Faktoren. [Es stellt keine Finanz-, Anlage- oder Handelsberatung dar.](https://cookie-may.ai/disclaimer/)

Unser Framework zerlegt komplexe Handelsaufgaben in spezialisierte Rollen. Dadurch erreicht das System einen robusten, skalierbaren Ansatz für Marktanalyse und Entscheidungsfindung.

### Analysten-Team
- Fundamentalanalyst: Bewertet Unternehmensfinanzen und Leistungskennzahlen und identifiziert innere Werte sowie potenzielle Warnsignale.
- Sentiment-Analyst: Analysiert soziale Medien und öffentliche Stimmung mithilfe von Sentiment-Scoring-Algorithmen, um die kurzfristige Marktstimmung einzuschätzen.
- Nachrichten-Analyst: Überwacht globale Nachrichten und makroökonomische Indikatoren und interpretiert die Auswirkungen von Ereignissen auf die Marktbedingungen.
- Technischer Analyst: Nutzt technische Indikatoren (wie MACD und RSI), um Handelsmuster zu erkennen und Kursbewegungen zu prognostizieren.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Researcher-Team
- Besteht sowohl aus bullischen als auch aus bärischen Researchern, die die Erkenntnisse des Analysten-Teams kritisch prüfen. Durch strukturierte Debatten wägen sie potenzielle Gewinne gegen inhärente Risiken ab.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Trader-Agent
- Führt Berichte der Analysten und Researcher zusammen, um fundierte Handelsentscheidungen zu treffen. Er bestimmt Zeitpunkt und Umfang der Trades auf Basis umfassender Markteinblicke.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Risikomanagement und Portfolio-Manager
- Bewertet kontinuierlich das Portfoliorisiko durch Analyse von Marktvolatilität, Liquidität und weiteren Risikofaktoren. Das Risikomanagement-Team prüft und passt Handelsstrategien an und liefert Bewertungsberichte an den Portfolio-Manager für die endgültige Entscheidung.
- Der Portfolio-Manager genehmigt oder lehnt den Transaktionsvorschlag ab. Bei Genehmigung wird die Order an die simulierte Börse gesendet und ausgeführt.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Installation und CLI

### Installation

Bullseye klonen:
```bash
git clone https://github.com/cookie-may/bullseye-lab
cd bullseye-lab
```

Erstellen Sie eine virtuelle Umgebung mit einem Umgebungsmanager Ihrer Wahl:
```bash
conda create -n bullseye python=3.13
conda activate bullseye
```

Installieren Sie das Paket und seine Abhängigkeiten:
```bash
pip install .
```

### Docker

Alternativ können Sie es mit Docker ausführen:
```bash
cp .env.example .env  # add your API keys
docker compose run --rm bullseye
```

Für lokale Modelle mit Ollama:
```bash
docker compose --profile ollama run --rm bullseye-ollama
```

### Erforderliche APIs

Bullseye unterstützt mehrere LLM-Anbieter. Setzen Sie den API-Schlüssel für Ihren gewählten Anbieter:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen (Alibaba DashScope)
export ZHIPU_API_KEY=...           # GLM (Zhipu)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Für Enterprise-Anbieter (z. B. Azure OpenAI, AWS Bedrock) kopieren Sie `.env.enterprise.example` nach `.env.enterprise` und tragen Sie Ihre Zugangsdaten ein.

Für lokale Modelle konfigurieren Sie Ollama mit `llm_provider: "ollama"` in Ihrer Konfiguration.

Alternativ kopieren Sie `.env.example` nach `.env` und tragen Ihre Schlüssel ein:
```bash
cp .env.example .env
```

### CLI-Nutzung

Starten Sie die interaktive CLI:
```bash
bullseye          # installed command
python -m cli.main     # alternative: run directly from source
```
Es erscheint ein Bildschirm, auf dem Sie die gewünschten Ticker, das Analysedatum, den LLM-Anbieter, die Analysetiefe und mehr auswählen können.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Es öffnet sich eine Oberfläche, die Ergebnisse während des Ladens anzeigt, sodass Sie den Fortschritt der Agenten im laufenden Betrieb verfolgen können.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Bullseye-Paket

### Implementierungsdetails

Wir haben Bullseye mit LangGraph entwickelt, um Flexibilität und Modularität zu gewährleisten. Das Framework unterstützt mehrere LLM-Anbieter: OpenAI, Google, Anthropic, xAI, OpenRouter und Ollama.

### Python-Nutzung

Um Bullseye in Ihrem eigenen Code zu verwenden, können Sie das Modul `bullseye` importieren und ein `BullseyeGraph()`-Objekt initialisieren. Die Funktion `.propagate()` liefert eine Entscheidung zurück. Sie können `main.py` ausführen; hier ist außerdem ein kurzes Beispiel:

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

ta = BullseyeGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Sie können die Standardkonfiguration auch anpassen, um Ihre eigenen LLMs, Debattenrunden usw. festzulegen:

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.4"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.4-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = BullseyeGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Alle Konfigurationsoptionen finden Sie in `bullseye/default_config.py`.

## Mitwirken

Wir freuen uns über Beiträge aus der Community! Ob Fehlerbehebung, Verbesserung der Dokumentation oder Vorschlag für eine neue Funktion — Ihr Beitrag hilft, dieses Projekt besser zu machen. Wenn Sie an dieser Forschungsrichtung interessiert sind, treten Sie gerne unserer Open-Source-Community für Finanz-KI-Forschung [cookie-may](https://cookie-may.ai/) bei.

## Zitierung

Bitte verweisen Sie auf unsere Arbeit, wenn *Bullseye* Ihnen weiterhilft :)

```
@misc{xiao2025bullseyemultiagentsllmfinancial,
      title={Bullseye: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
