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

# Bullseye : Framework de trading financier multi-agents propulsé par des LLM


X : https://x.com/bullseyelabsx

CA: 4U4h8GtSWt9thRHbUQ863RbgpQ2fzFqdUqi5GAPkpump

## Actualités
- [2026-03] **Bullseye v0.2.3** publié avec la prise en charge multilingue, les modèles de la famille GPT-5.4, un catalogue de modèles unifié, la fidélité des dates en backtesting et le support des proxys.
- [2026-03] **Bullseye v0.2.2** publié avec la couverture des modèles GPT-5.4 / Gemini 3.1 / Claude 4.6, une échelle de notation à cinq niveaux, l'API OpenAI Responses, le contrôle d'effort Anthropic et une stabilité multiplateforme.
- [2026-02] **Bullseye v0.2.0** publié avec la prise en charge multi-fournisseurs de LLM (GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x) et une architecture système améliorée.
- [2026-01] **Trading-R1** Terminal attendu prochainement.


> 🎉 **Bullseye** officiellement publié ! Nous avons reçu de nombreuses demandes concernant ce travail et tenons à remercier notre communauté pour son enthousiasme.
>
> Nous avons donc décidé d'ouvrir entièrement le code du framework. Au plaisir de construire des projets marquants avec vous !

<div align="center">

🚀 [Bullseye](#bullseye-framework) | ⚡ [Installation & CLI](#installation-and-cli) | 📦 [Utilisation du package](#bullseye-package) | 🤝 [Contribuer](#contributing) | 📄 [Citation](#citation)

</div>

## Framework Bullseye

Bullseye est un framework de trading multi-agents qui reproduit la dynamique des sociétés de trading réelles. En déployant des agents spécialisés pilotés par des LLM — des analystes fondamentaux, experts en sentiment et analystes techniques jusqu'au trader et à l'équipe de gestion des risques — la plateforme évalue collaborativement les conditions de marché et éclaire les décisions de trading. De plus, ces agents mènent des discussions dynamiques afin d'identifier la stratégie optimale.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

## Fonctionnalités

- **Architecture multi-agents** : Des agents LLM spécialisés (analystes fondamentaux, de sentiment, d'actualités et techniques) collaborent comme une véritable société de trading
- **Débats Haussiers vs. Baissiers** : Des chercheurs haussiers et baissiers engagent des échanges contradictoires structurés avant toute décision d'opération
- **Support multi-fournisseurs de LLM** : Connectez OpenAI, Anthropic, Google Gemini, xAI Grok, DeepSeek, Qwen, GLM, OpenRouter ou des modèles Ollama locaux — interchangeables en une ligne de configuration
- **Routage LLM à double vitesse** : Attribuez un `deep_think_llm` puissant pour le raisonnement complexe et un `quick_think_llm` plus léger pour les tâches rapides — conciliant qualité et coût
- **Fournisseurs de données flexibles** : Basculez entre `yfinance` et Alpha Vantage par catégorie de données (fondamentaux, actualités, indicateurs techniques) sans modifier le code
- **Moteur de backtesting** : Rejouez les décisions sur des données de marché historiques avec une fidélité exacte des dates via l'intégration Backtrader
- **CLI & TUI interactives** : Une interface terminal riche vous permet de sélectionner interactivement les tickers, les dates, le fournisseur LLM et la profondeur de recherche
- **Couche de gestion des risques** : Une équipe dédiée évalue la volatilité et la liquidité avant qu'un gestionnaire de portefeuille ne donne l'approbation finale de l'ordre
- **Support Docker & Ollama** : Exécution entièrement conteneurisée, avec un profil Ollama dédié pour un fonctionnement 100 % local et hors ligne
- **Support des fournisseurs d'entreprise** : Azure OpenAI et AWS Bedrock via la configuration `.env.enterprise`
- **Niveau recherche & citable** : Fondé sur un article arXiv évalué par les pairs (2412.20138) avec code source entièrement ouvert

> Le framework Bullseye est conçu à des fins de recherche. Les performances de trading peuvent varier selon de nombreux facteurs, notamment les modèles de langage retenus, la température du modèle, les périodes de trading, la qualité des données et d'autres facteurs non déterministes. [Il ne constitue pas un conseil financier, d'investissement ou de trading.](https://cookie-may.ai/disclaimer/)

Notre framework décompose des tâches de trading complexes en rôles spécialisés. Cela garantit au système une approche robuste et évolutive de l'analyse de marché et de la prise de décision.

### Équipe d'analystes
- Analyste fondamental : Évalue les données financières et les indicateurs de performance des entreprises, identifiant les valeurs intrinsèques et les signaux d'alerte potentiels.
- Analyste de sentiment : Analyse les médias sociaux et le sentiment public à l'aide d'algorithmes de scoring pour mesurer l'humeur du marché à court terme.
- Analyste d'actualités : Surveille l'actualité mondiale et les indicateurs macroéconomiques, interprétant l'impact des événements sur les conditions de marché.
- Analyste technique : Utilise des indicateurs techniques (comme le MACD et le RSI) pour détecter des configurations de trading et prévoir les mouvements de prix.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Équipe de chercheurs
- Comprend des chercheurs haussiers et baissiers qui évaluent de manière critique les analyses fournies par l'équipe d'analystes. Par des débats structurés, ils mettent en balance les gains potentiels et les risques inhérents.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Agent Trader
- Synthétise les rapports des analystes et des chercheurs pour prendre des décisions de trading éclairées. Il détermine le moment et l'ampleur des opérations à partir d'une vision complète du marché.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Gestion des risques et Gestionnaire de portefeuille
- Évalue en continu le risque du portefeuille en mesurant la volatilité du marché, la liquidité et d'autres facteurs de risque. L'équipe de gestion des risques évalue et ajuste les stratégies de trading, transmettant des rapports d'évaluation au Gestionnaire de portefeuille pour la décision finale.
- Le Gestionnaire de portefeuille approuve ou rejette la proposition de transaction. En cas d'approbation, l'ordre est envoyé à la bourse simulée et exécuté.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Installation et CLI

### Installation

Cloner Bullseye :
```bash
git clone https://github.com/cookie-may/bullseye-lab
cd bullseye-lab
```

Créez un environnement virtuel avec le gestionnaire d'environnements de votre choix :
```bash
conda create -n bullseye python=3.13
conda activate bullseye
```

Installez le package et ses dépendances :
```bash
pip install .
```

### Docker

Vous pouvez également l'exécuter avec Docker :
```bash
cp .env.example .env  # add your API keys
docker compose run --rm bullseye
```

Pour les modèles locaux avec Ollama :
```bash
docker compose --profile ollama run --rm bullseye-ollama
```

### API requises

Bullseye prend en charge plusieurs fournisseurs de LLM. Définissez la clé API pour le fournisseur choisi :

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

Pour les fournisseurs d'entreprise (p. ex. Azure OpenAI, AWS Bedrock), copiez `.env.enterprise.example` vers `.env.enterprise` et renseignez vos identifiants.

Pour les modèles locaux, configurez Ollama avec `llm_provider: "ollama"` dans votre configuration.

Vous pouvez aussi copier `.env.example` vers `.env` et renseigner vos clés :
```bash
cp .env.example .env
```

### Utilisation de la CLI

Lancez la CLI interactive :
```bash
bullseye          # installed command
python -m cli.main     # alternative: run directly from source
```
Un écran s'affichera pour vous permettre de sélectionner les tickers souhaités, la date d'analyse, le fournisseur LLM, la profondeur de recherche, etc.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Une interface apparaîtra pour afficher les résultats au fur et à mesure de leur chargement, vous permettant de suivre la progression de l'agent pendant son exécution.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Package Bullseye

### Détails d'implémentation

Nous avons conçu Bullseye avec LangGraph pour garantir flexibilité et modularité. Le framework prend en charge plusieurs fournisseurs de LLM : OpenAI, Google, Anthropic, xAI, OpenRouter et Ollama.

### Utilisation en Python

Pour utiliser Bullseye dans votre code, vous pouvez importer le module `bullseye` et initialiser un objet `BullseyeGraph()`. La fonction `.propagate()` renverra une décision. Vous pouvez exécuter `main.py` ; voici également un exemple rapide :

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

ta = BullseyeGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Vous pouvez également ajuster la configuration par défaut pour définir votre choix de LLM, le nombre de tours de débat, etc. :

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

Consultez `bullseye/default_config.py` pour toutes les options de configuration.

## Contribuer

Les contributions de la communauté sont les bienvenues ! Qu'il s'agisse de corriger un bug, d'améliorer la documentation ou de proposer une nouvelle fonctionnalité, votre aide améliore ce projet. Si ce domaine de recherche vous intéresse, n'hésitez pas à rejoindre notre communauté open source de recherche en IA financière [cookie-may](https://cookie-may.ai/).

## Citation

Veuillez citer nos travaux si *Bullseye* vous est utile :)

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
