<div align="center">
  <!-- Language translations -->
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=zh">中文</a>
</div>

---

# TennisAgents: Multi-Agenten-LLM-Wett-Framework 

## TennisAgents-Framework

TennisAgents ist ein Multi-Agenten-Wett-Framework, das die Dynamik professioneller Sportanalyseteams widerspiegelt. Durch den Einsatz spezialisierter LLM-gestützter Agenten – von Spielerleistungs-Analysten, Wetterexperten, Quoten-Spezialisten und Nachrichtenanalysten bis hin zu Risikomanagement-Debattierern – bewertet die Plattform gemeinsam die Spielbedingungen und unterstützt Wettentscheidungen. Darüber hinaus führen diese Agenten dynamische Diskussionen, um die optimale Wettstrategie zu ermitteln.

<p align="center">
  <img src="assets/TennisAgents.jpg" style="width: 100%; height: auto;">
</p>

> Das TennisAgents-Framework ist für Forschungszwecke konzipiert. Die Wettleistung kann von vielen Faktoren abhängen, darunter die gewählten zugrunde liegenden Sprachmodelle, die Modelltemperatur, Analysezeiträume, die Datenqualität und andere nicht-deterministische Faktoren. [Es ist nicht als Finanz-, Anlage- oder Glücksspielberatung gedacht.]

Unser Framework zerlegt komplexe Tennismatch-Analysen in spezialisierte Rollen. Dadurch erreicht das System einen robusten, skalierbaren Ansatz für die Spielanalyse und Wettentscheidungsfindung.

### Analysten-Team
- **Spieler-Analyst (Players Analyst)**: Bewertet Spielerstatistiken, Head-to-Head-Bilanzen, aktuelle Form und Spielstil-Matchups, um Wettbewerbsvorteile einzuschätzen.
- **Nachrichten-Analyst (News Analyst)**: Überwacht Tennisnachrichten, Verletzungsberichte und Spielerankündigungen, um mögliche Auswirkungen auf Spielergebnisse abzuschätzen.
- **Quoten-Analyst (Odds Analyst)**: Analysiert Wettmarktbewegungen, Value-Gelegenheiten und Marktstimmung, um profitable Wettpositionen zu identifizieren.
- **Turnier-Analyst (Tournament Analyst)**: Bewertet turnierspezifische Faktoren wie Belagsart, Höhenlage, Preisgeld und historische Leistungsmuster.
- **Wetter-Analyst (Weather Analyst)**: Bewertet Wetterbedingungen, Wechselwirkungen mit dem Platzbelag und deren Einfluss auf verschiedene Spielstile.
- **Social-Media-Analyst (Social Media Analyst)**: Analysiert Social-Media-Stimmung, Fan-Engagement und öffentliche Wahrnehmung, um Momentum- und Vertrauensfaktoren einzuschätzen.

### Risikomanagement-Team
- **Konservativer Debattierer (Conservative Debator)**: Plädiert für vorsichtige Wettansätze mit Fokus auf Kapitalerhalt und Ergebnisse mit hoher Wahrscheinlichkeit.
- **Aggressiver Debattierer (Aggressive Debator)**: Drängt auf Wettchancen mit höherem Risiko und höherer Rendite, wenn die Analyse eine starke Überzeugung stützt.
- **Quoten-Debattierer (Odds Debator)**: Konzentriert sich auf mathematische Erwartungswertberechnungen und langfristige Rentabilitätskennzahlen.
- **Neutraler Debattierer (Neutral Debator)**: Bietet ausgewogene Perspektiven und vermittelt zwischen verschiedenen Risikoansätzen, um optimale Strategien zu finden.

### Manager-Agent
- Synthetisiert die Berichte aller Analysten und Risikomanagement-Debattierer, um endgültige Wettentscheidungen zu treffen. Er bestimmt Wetteinsatz, Wettart und Timing auf Basis einer umfassenden Spielanalyse und Risikobewertung.

## Installation und CLI

### Installation

TennisAgents klonen:
```bash
git clone https://github.com/luispla3/tennisAgents.git
cd tennisAgents
```

Virtuelle Umgebung erstellen:
```bash
conda create -n TennisAgents python=3.13

conda activate TennisAgents
```

Abhängigkeiten installieren:
```bash
pip install -r requirements.txt
```

### Erforderliche APIs

Sie benötigen die OpenAI API für alle Agenten:
```bash
# On Linux
export OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
# On Windows
set OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
```

Oder erstellen Sie eine:
```
.env
```

### CLI-Nutzung

Sie können die CLI direkt ausprobieren, indem Sie Folgendes ausführen:
```bash
python -m cli.main
```

Die CLI führt Sie durch die Auswahl von:
- Spielern für das Match
- Turniername
- Spieldatum

## TennisAgents-Paket

### Implementierungsdetails

Wir haben TennisAgents mit einer modularen Architektur entwickelt, um Flexibilität und Skalierbarkeit zu gewährleisten. Das Framework nutzt fortschrittliche LLM-Modelle für Analyse- und Entscheidungsprozesse.

### Verwendung in Python

Um TennisAgents in Ihrem Code zu verwenden:

```python
from tennisAgents.graph.trading_graph import TennisAgentsGraph
from tennisAgents.default_config import DEFAULT_CONFIG

ta = TennisAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# Analyze a tennis match
player1 = "Alexander Zverev"
player2 = "Alexei Popyrin"
match_date = "2025-08-05"

_, decision = ta.propagate(player1, player2, match_date)
print(decision)
```

Sie können die Konfiguration auch anpassen:

```python
from tennisAgents.graph.trading_graph import TennisAgentsGraph
from tennisAgents.default_config import DEFAULT_CONFIG

# Create a custom config
config = DEFAULT_CONFIG.copy()
config["deep_think_llm"] = "o4-mini"
config["quick_think_llm"] = "gpt-4o-mini"
config["max_debate_rounds"] = 3

# Initialize with custom config
ta = TennisAgentsGraph(debug=True, config=config)

# Analyze match
_, decision = ta.propagate(player1, player2, match_date)
print(decision)
```

## Vorschau

<p align="center">
  <img src="assets/preview.png" style="width: 100%; height: auto;">
</p>

## Mitwirken

Wir freuen uns über Beiträge aus der Tennis- und KI-Community! Ob es darum geht, Analysealgorithmen zu verbessern, neue Datenquellen hinzuzufügen oder das Risikomanagementsystem zu erweitern – Ihr Beitrag hilft, dieses Projekt besser zu machen.
