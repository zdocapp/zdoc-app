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

# TennisAgents : Framework de paris LLM multi-agents 

## Framework TennisAgents

TennisAgents est un framework de paris multi-agents qui reflète la dynamique des équipes professionnelles d'analyse sportive. En déployant des agents spécialisés propulsés par des LLM — des analystes de performance des joueurs, experts météorologiques, spécialistes des cotes et analystes d'actualités jusqu'aux débatteurs de gestion des risques — la plateforme évalue de manière collaborative les conditions des matchs et éclaire les décisions de paris. De plus, ces agents mènent des discussions dynamiques afin d'identifier la stratégie de pari optimale.

<p align="center">
  <img src="assets/TennisAgents.jpg" style="width: 100%; height: auto;">
</p>

> Le framework TennisAgents est conçu à des fins de recherche. Les performances de paris peuvent varier en fonction de nombreux facteurs, notamment les modèles de langage principaux choisis, la température du modèle, les périodes d'analyse, la qualité des données et d'autres facteurs non déterministes. [Il n'est pas destiné à constituer un conseil financier, d'investissement ou de jeu.]

Notre framework décompose l'analyse complexe des matchs de tennis en rôles spécialisés. Cela garantit au système une approche robuste et évolutive de l'analyse des matchs et de la prise de décision en matière de paris.

### Équipe d'analystes
- **Analyste des joueurs (Players Analyst)** : Évalue les statistiques des joueurs, les historiques de confrontations directes, la forme actuelle et les oppositions de styles de jeu afin d'apprécier les avantages compétitifs.
- **Analyste d'actualités (News Analyst)** : Surveille l'actualité du tennis, les rapports de blessures et les annonces des joueurs pour mesurer l'impact potentiel sur l'issue des matchs.
- **Analyste des cotes (Odds Analyst)** : Analyse les mouvements du marché des paris, les opportunités de valeur et le sentiment du marché afin d'identifier des positions de paris rentables.
- **Analyste des tournois (Tournament Analyst)** : Évalue les facteurs propres aux tournois tels que le type de surface, l'altitude, la dotation et les tendances historiques de performance.
- **Analyste météorologique (Weather Analyst)** : Évalue les conditions météorologiques, les interactions avec la surface du court et leur impact sur différents styles de jeu.
- **Analyste des réseaux sociaux (Social Media Analyst)** : Analyse le sentiment sur les réseaux sociaux, l'engagement des fans et la perception du public pour évaluer la dynamique et les facteurs de confiance.

### Équipe de gestion des risques
- **Débatteur conservateur (Conservative Debator)** : Défend des approches de paris prudentes, mettant l'accent sur la préservation du capital et les résultats à forte probabilité.
- **Débatteur agressif (Aggressive Debator)** : Pousse vers des opportunités de paris à plus haut risque et plus fort rendement lorsque l'analyse soutient des coups à forte conviction.
- **Débatteur des cotes (Odds Debator)** : Se concentre sur les calculs mathématiques d'espérance de gain et les indicateurs de rentabilité à long terme.
- **Débatteur neutre (Neutral Debator)** : Apporte des perspectives équilibrées et assure la médiation entre différentes approches du risque pour trouver des stratégies optimales.

### Agent gestionnaire (Manager Agent)
- Synthétise les rapports de tous les analystes et débatteurs de gestion des risques pour prendre les décisions finales de pari. Il détermine le montant, le type et le moment du pari sur la base d'une analyse complète du match et d'une évaluation des risques.

## Installation et CLI

### Installation

Clonez TennisAgents :
```bash
git clone https://github.com/luispla3/tennisAgents.git
cd tennisAgents
```

Créez un environnement virtuel :
```bash
conda create -n TennisAgents python=3.13

conda activate TennisAgents
```

Installez les dépendances :
```bash
pip install -r requirements.txt
```

### API requises

Vous aurez besoin de l'API OpenAI pour tous les agents :
```bash
# On Linux
export OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
# On Windows
set OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
```

Ou créez un fichier :
```
.env
```

### Utilisation de la CLI

Vous pouvez essayer la CLI directement en exécutant :
```bash
python -m cli.main
```

La CLI vous guidera dans la sélection :
- Des joueurs du match
- Du nom du tournoi
- De la date du match

## Package TennisAgents

### Détails d'implémentation

Nous avons conçu TennisAgents avec une architecture modulaire afin de garantir flexibilité et évolutivité. Le framework utilise des modèles LLM avancés pour les processus d'analyse et de prise de décision.

### Utilisation en Python

Pour utiliser TennisAgents dans votre code :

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

Vous pouvez également personnaliser la configuration :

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

## Aperçu

<p align="center">
  <img src="assets/preview.png" style="width: 100%; height: auto;">
</p>

## Contribuer

Les contributions de la communauté du tennis et de l'IA sont les bienvenues ! Qu'il s'agisse d'améliorer les algorithmes d'analyse, d'ajouter de nouvelles sources de données ou de renforcer le système de gestion des risques, votre aide permet d'améliorer ce projet.
