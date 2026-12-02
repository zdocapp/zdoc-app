<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <a href="https://github.com/jeff1121/TradingAgents/releases/tag/v0.2.2" target="_blank"><img alt="Version" src="https://img.shields.io/badge/version-v0.2.2-blue?logo=github"/></a>
  <br>
  <a href="https://github.com/jeff1121/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- 保留這些連結。翻譯會隨 README 自動更新。 -->
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents: Multi-Agenten-LLM-Framework für den Finanzhandel

## Aktuelles
- [2026-03] **TradingAgents v0.2.2** veröffentlicht – mit Unterstützung für GPT-5.4/Gemini 3.1/Claude 4.6, einer fünfstufigen Bewertungsskala, OpenAI Responses API, Anthropic Effort Control sowie plattformübergreifenden Stabilitätsverbesserungen.
- [2026-02] **TradingAgents v0.2.0** veröffentlicht – mit Unterstützung für mehrere LLM-Anbieter (GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x) und verbesserter Systemarchitektur.
- [2026-01] **Trading-R1** [Technischer Bericht](https://arxiv.org/abs/2509.11420) veröffentlicht, [Terminal](https://github.com/jeff1121/Trading-R1) folgt in Kürze.

<div align="center">
<a href="https://www.star-history.com/#jeff1121/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

> 🎉 **TradingAgents** ist offiziell veröffentlicht! Wir haben zahlreiche Anfragen zu diesem Projekt erhalten und danken der Community herzlich für ihre begeisterte Unterstützung.
>
> Deshalb haben wir beschlossen, das Framework vollständig als Open Source bereitzustellen. Wir freuen uns darauf, gemeinsam mit euch wirkungsvolle Projekte zu entwickeln!

<div align="center">

🚀 [TradingAgents](#tradingagents-框架) | ⚡ [Installation & CLI](#安裝與-cli) | 🎬 [Demo](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Paketnutzung](#tradingagents-套件) | 🤝 [Mitwirken](#貢獻) | 📄 [Zitieren](#引用)

</div>

## Das TradingAgents-Framework

TradingAgents ist ein Multi-Agenten-Trading-Framework, das die Arbeitsweise realer Handelsunternehmen nachbildet. Durch den Einsatz spezialisierter LLM-gestützter Agenten – von Fundamentalanalysten, Marktstimmungs-Experten und technischen Analysten bis hin zu Tradern und Risikomanagement-Teams – bewertet die Plattform gemeinsam die Marktlage und unterstützt Handelsentscheidungen. Darüber hinaus führen diese Agenten dynamische Diskussionen, um die beste Strategie zu ermitteln.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> Das TradingAgents-Framework ist ausschließlich für Forschungszwecke konzipiert. Die Handelsergebnisse können je nach verschiedenen Faktoren variieren, darunter das gewählte Basis-Sprachmodell, der Temperatur-Parameter, der Handelszeitraum, die Datenqualität und weitere Unsicherheiten. [Dieses Framework stellt keine Finanz-, Anlage- oder Handelsberatung dar.](https://tauric.ai/disclaimer/)

Unser Framework zerlegt komplexe Handelsaufgaben in spezialisierte Rollen und stellt so sicher, dass das System Marktanalysen und Entscheidungen robust und skalierbar durchführt.

### Analystenteam
- Fundamentalanalyst: Bewertet die finanzielle Lage und Leistungskennzahlen von Unternehmen, um den inneren Wert und potenzielle Risiken zu identifizieren.
- Sentiment-Analyst: Analysiert mithilfe von Sentiment-Scoring-Algorithmen soziale Medien und die öffentliche Stimmung, um das kurzfristige Marktklima zu erfassen.
- Nachrichtenanalyst: Überwacht globale Nachrichten und makroökonomische Indikatoren, um die Auswirkungen von Ereignissen auf die Marktlage zu interpretieren.
- Technischer Analyst: Nutzt technische Indikatoren (wie MACD und RSI), um Handelsmuster zu erkennen und Kursbewegungen zu prognostizieren.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Researcher-Team
- Besteht aus bullischen und bärischen Researchern, die die Erkenntnisse des Analystenteams kritisch bewerten. Durch strukturierte Debatten wägen sie potenzielle Erträge gegen inhärente Risiken ab.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Trader-Agent
- Führt die Berichte der Analysten und Researcher zusammen, um fundierte Handelsentscheidungen zu treffen. Auf Basis umfassender Markteinblicke bestimmt er Timing und Umfang von Trades.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Risikomanagement & Portfoliomanager
- Überwacht kontinuierlich das Portfoliorisiko durch Bewertung von Marktvolatilität, Liquidität und weiteren Risikofaktoren. Das Risikomanagement-Team prüft und passt Handelsstrategien an und legt dem Portfoliomanager einen Bewertungsbericht zur endgültigen Entscheidung vor.
- Der Portfoliomanager genehmigt oder lehnt Handelsvorschläge ab. Nach Genehmigung werden die Orders an die simulierte Börse gesendet und ausgeführt.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Installation & CLI

### Installation

Klonen Sie das TradingAgents-Repository:
```bash
git clone https://github.com/jeff1121/TradingAgents.git
cd TradingAgents
```

Erstellen Sie mit Ihrem bevorzugten Umgebungsmanager eine virtuelle Umgebung und installieren Sie das Paket:

**Empfohlen: Mit uv (am schnellsten)**
```bash
pip install uv                 # 若尚未安裝 uv
uv sync                        # 自動建立 .venv 並從 uv.lock 還原所有依賴
```

**Oder mit conda**
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
pip install .
```

### Erforderliche APIs

TradingAgents unterstützt mehrere LLM-Anbieter. Bitte setzen Sie die API-Schlüssel für die von Ihnen gewählten Anbieter:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Um ein lokales Modell zu verwenden, setzen Sie in der Konfiguration `llm_provider` auf `"ollama"`, um Ollama zu nutzen.

Alternativ kopieren Sie `.env.example` nach `.env` und tragen Ihre Schlüssel ein:
```bash
cp .env.example .env
```

### CLI-Nutzung

Starten Sie die interaktive CLI:
```bash
tradingagents          # 已安裝的指令
python -m cli.main     # 替代方式：直接從原始碼執行
```
Es öffnet sich eine Oberfläche, in der Sie gewünschte Aktienticker, Analysedaten, LLM-Anbieter, Analysetiefe usw. auswählen können.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Die Oberfläche zeigt Live-Ladeergebnisse an, sodass Sie den Ausführungsfortschritt der Agenten verfolgen können.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Das TradingAgents-Paket

### Implementierungsdetails

Wir haben TradingAgents mit LangGraph entwickelt, um Flexibilität und Modularität zu gewährleisten. Das Framework unterstützt mehrere LLM-Anbieter: OpenAI, Google, Anthropic, xAI, OpenRouter und Ollama.

### Verwendung in Python

Um TradingAgents in Ihrem Code zu verwenden, können Sie das Modul `tradingagents` importieren und ein `TradingAgentsGraph()`-Objekt initialisieren. Die Methode `.propagate()` gibt das Entscheidungsergebnis zurück. Sie können `main.py` ausführen; hier ein einfaches Beispiel:

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Sie können auch die Standardkonfiguration anpassen, um die LLM-Auswahl, die Anzahl der Debattenrunden usw. individuell festzulegen.

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.2"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Alle Konfigurationsoptionen finden Sie in `tradingagents/default_config.py`.

## Mitwirken

Wir freuen uns über Beiträge aus der Community! Ob Fehlerbehebungen, Dokumentationsverbesserungen oder Vorschläge für neue Funktionen – Ihre Beteiligung macht dieses Projekt noch besser. Wenn Sie sich für diese Forschungsrichtung interessieren, treten Sie gerne unserer Open-Source-Forschungscommunity für Finanz-KI [Tauric Research](https://tauric.ai/) bei.

## Zitieren

Wenn Ihnen *TradingAgents* weiterhilft, zitieren Sie bitte unsere Forschungsarbeit :)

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
