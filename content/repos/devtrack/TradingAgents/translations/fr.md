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

# TradingAgents : Framework multi-agents LLM pour le trading financier

> 🎉 **TradingAgents** est officiellement publié ! Nous avons reçu de nombreuses demandes concernant ces travaux et tenons à remercier notre communauté pour son enthousiasme.
>
> Nous avons donc décidé de publier l'intégralité du framework en open source. Nous avons hâte de construire avec vous des projets à fort impact !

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

🚀 [TradingAgents](#framework-tradingagents) | ⚡ [Installation et CLI](#installation-et-cli) | 🎬 [Démo](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Utilisation du paquet](#paquet-tradingagents) | 🤝 [Contribuer](#contribuer) | 📄 [Citation](#citation)

</div>

## Framework TradingAgents

TradingAgents est un framework de trading multi-agents qui reproduit la dynamique des sociétés de trading réelles. En déployant des agents spécialisés propulsés par des LLM — des analystes fondamentaux, experts en sentiment et analystes techniques jusqu'au trader et à l'équipe de gestion des risques — la plateforme évalue de manière collaborative les conditions du marché et éclaire les décisions de trading. De plus, ces agents mènent des discussions dynamiques afin d'identifier la stratégie optimale.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> Le framework TradingAgents est conçu à des fins de recherche. Les performances de trading peuvent varier selon de nombreux facteurs, notamment les modèles de langage sous-jacents choisis, la température du modèle, les périodes de trading, la qualité des données et d'autres facteurs non déterministes. [Il n'est pas destiné à constituer un conseil financier, d'investissement ou de trading.](https://tauric.ai/disclaimer/)

Notre framework décompose des tâches de trading complexes en rôles spécialisés. Cela garantit une approche robuste et évolutive pour l'analyse de marché et la prise de décision.

### Équipe d'analystes
- Analyste fondamental : Évalue les données financières et les indicateurs de performance des entreprises, en identifiant les valeurs intrinsèques et les signaux d'alerte potentiels.
- Analyste de sentiment : Analyse les réseaux sociaux et le sentiment public à l'aide d'algorithmes de scoring de sentiment pour mesurer l'humeur du marché à court terme.
- Analyste d'actualités : Surveille l'actualité mondiale et les indicateurs macroéconomiques, en interprétant l'impact des événements sur les conditions du marché.
- Analyste technique : Utilise des indicateurs techniques (comme le MACD et le RSI) pour détecter des configurations de trading et prévoir les mouvements de prix.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Équipe de recherche
- Composée de chercheurs haussiers et baissiers qui évaluent de manière critique les analyses fournies par l'équipe d'analystes. Grâce à des débats structurés, ils mettent en balance les gains potentiels et les risques inhérents.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Agent Trader
- Synthétise les rapports des analystes et des chercheurs afin de prendre des décisions de trading éclairées. Il détermine le moment et l'ampleur des opérations à partir d'une vue d'ensemble du marché.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Gestion des risques et gestionnaire de portefeuille
- Évalue en continu le risque du portefeuille en analysant la volatilité du marché, la liquidité et d'autres facteurs de risque. L'équipe de gestion des risques évalue et ajuste les stratégies de trading, puis transmet ses rapports d'évaluation au gestionnaire de portefeuille pour la décision finale.
- Le gestionnaire de portefeuille approuve ou rejette la proposition de transaction. Si elle est approuvée, l'ordre est envoyé à la bourse simulée et exécuté.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Installation et CLI

### Installation

Cloner TradingAgents :
```bash
git clone https://github.com/devtrack/TradingAgents.git
cd TradingAgents
```

Créez un environnement virtuel avec votre gestionnaire d'environnements préféré :
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
```

Installer les dépendances :
```bash
pip install -r requirements.txt
```

### API requises
Vous aurez également besoin de l'API FMP pour les données financières. L'ensemble de notre code est implémenté avec l'offre gratuite.
Pour l'accès LLM, connectez-vous avec votre **compte OpenAI via le flux de connexion** (voir ci-dessous) plutôt que de fournir une clé `OPENAI_API_KEY`.
```powershell
set FMP_API_KEY=YOUR_FMP_API_KEY
```

Par défaut, le framework utilise FMP pour toutes les données financières. Si vous préférez utiliser Finnhub à la place, définissez `financial_data_provider` sur `finnhub` dans votre configuration d'exécution.


### Authentification et découverte des modèles

Pour utiliser le CLI, connectez-vous au backend d'authentification (device-code OAuth).

- **Prérequis** : disposer d'un compte autorisé sur l'API visée. Les URL et identifiants par défaut peuvent être personnalisés via les variables d'environnement `TRADINGAGENTS_AUTH_BASE_URL`, `TRADINGAGENTS_CLIENT_ID` et `TRADINGAGENTS_SCOPE`.
- **Connexion** : lancez `python -m cli.main login` (ou `tradingagents login` si installé comme paquet). La commande affiche l'URL de vérification et ouvre le navigateur (désactivez-le avec `--open-browser False`).
- **Stockage des tokens** : le client persiste d'abord les jetons dans le **system keyring**. Si le keyring n'est pas disponible, ils sont stockés dans `~/.tradingagents/auth_tokens.json` avec des permissions restreintes (`0600`).
- **Lister/choisir un modèle** : après connexion, exécutez `python -m cli.main models list` pour récupérer le catalogue (`models list`). La table affiche les fournisseurs, les modèles disponibles et leurs capacités pour vous aider à sélectionner les modèles à utiliser dans vos configurations.

#### Check-list de test rapide

1. **Initialiser l'environnement**
   - Créez et activez un environnement virtuel (`conda` ou `venv`), puis installez les dépendances : `pip install -r requirements.txt`.
   - Exportez la clé `FMP_API_KEY` (ou configurez `financial_data_provider=finnhub`). L'accès LLM se fait via **votre compte OpenAI connecté** avec `python -m cli.main login`, sans clé `OPENAI_API_KEY`.

2. **Tester l'authentification device-code**
   - Lancez `python -m cli.main login --open-browser False` pour afficher l'URL et le code de vérification.
   - Saisissez le code dans le navigateur pour autoriser l'application, puis vérifiez que le jeton est bien stocké (keyring ou `~/.tradingagents/auth_tokens.json`).

3. **Vérifier la découverte des modèles**
   - Exécutez `python -m cli.main models list` pour afficher les fournisseurs, modèles et capacités accessibles avec votre session.
   - Optionnel : utilisez `python -m cli.main models list --provider openai` pour filtrer si plusieurs backends sont configurés.

4. **Essai de bout en bout via le CLI**
   - Lancez `python -m cli.main` et suivez l'interface interactive (sélection du ticker, date, modèles récupérés à l'étape précédente, profondeur de recherche, etc.).
   - Vérifiez que les appels LLM utilisent bien la session d'authentification (aucune demande de clé API explicite si le login est valide).

5. **Tests automatisés (facultatif)**
   - Exécutez `pytest -q` pour lancer la suite de tests unitaires et d'intégration. Vous pouvez mocker les appels réseau via les variables d'environnement prévues dans les tests si nécessaire.


### Utilisation du CLI

Vous pouvez également essayer le CLI directement en exécutant :
```bash
python -m cli.main
```
Un écran s'affichera où vous pourrez sélectionner les tickers souhaités, la date, les LLM, la profondeur de recherche, etc.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Une interface apparaîtra et affichera les résultats au fur et à mesure de leur chargement, vous permettant de suivre la progression de l'agent pendant son exécution.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Paquet TradingAgents

### Détails d'implémentation

Nous avons conçu TradingAgents avec LangGraph pour garantir flexibilité et modularité. Nous utilisons `o1-preview` et `gpt-4o` comme LLM de réflexion approfondie et de réflexion rapide pour nos expériences. Toutefois, à des fins de test, nous vous recommandons d'utiliser `o4-mini` et `gpt-4.1-mini` afin de réduire les coûts, car notre framework effectue **de très nombreux** appels API.

### Utilisation en Python

Pour utiliser TradingAgents dans votre code, vous pouvez importer le module `tradingagents` et initialiser un objet `TradingAgentsGraph()`. La fonction `.propagate()` renverra une décision. Vous pouvez exécuter `main.py` ; voici également un exemple rapide :

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

Vous pouvez également ajuster la configuration par défaut pour définir votre propre choix de LLM, le nombre de tours de débat, etc.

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

> Pour `online_tools`, nous recommandons de les activer lors de vos expérimentations, car ils donnent accès à des données en temps réel. Les outils hors ligne des agents s'appuient sur des données mises en cache issues de notre **Tauric TradingDB**, un jeu de données sélectionné que nous utilisons pour le backtesting. Nous sommes actuellement en train d'affiner ce jeu de données et prévoyons de le publier prochainement avec nos futurs projets. Restez à l'écoute !

Vous pouvez consulter la liste complète des configurations dans `tradingagents/default_config.py`.

## Contribuer

Nous accueillons avec plaisir les contributions de la communauté ! Qu'il s'agisse de corriger un bug, d'améliorer la documentation ou de proposer une nouvelle fonctionnalité, votre contribution aide à améliorer ce projet. Si ce domaine de recherche vous intéresse, n'hésitez pas à rejoindre notre communauté de recherche open source en IA financière [Tauric Research](https://tauric.ai/).

### Exécuter les tests

Après avoir installé les dépendances du paquet, vous pouvez exécuter les tests unitaires avec :

```bash
pip install pytest
pytest
```

## Citation

Veuillez citer nos travaux si *TradingAgents* vous est utile :)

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
