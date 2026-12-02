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

# TradingAgents : Framework de trading financier multi-agents basé sur les LLM

## Dernières actualités
- [2026-03] Sortie de **TradingAgents v0.2.2**, ajoutant la prise en charge des modèles GPT-5.4/Gemini 3.1/Claude 4.6, une échelle d'évaluation à cinq niveaux, l'API OpenAI Responses, le contrôle d'effort d'Anthropic ainsi que des améliorations de stabilité multiplateforme.
- [2026-02] Sortie de **TradingAgents v0.2.0**, prenant en charge plusieurs fournisseurs de LLM (GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x) et améliorant l'architecture système.
- [2026-01] Publication du [rapport technique](https://arxiv.org/abs/2509.11420) de **Trading-R1** ; [Terminal](https://github.com/jeff1121/Trading-R1) sera disponible prochainement.

<div align="center">
<a href="https://www.star-history.com/#jeff1121/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

> 🎉 **TradingAgents** est officiellement publié ! Nous avons reçu de nombreuses demandes concernant ce projet et remercions chaleureusement la communauté pour son soutien enthousiaste.
>
> Nous avons donc décidé de publier le framework entièrement en open source. Nous avons hâte de bâtir avec vous des projets à fort impact !

<div align="center">

🚀 [TradingAgents](#tradingagents-框架) | ⚡ [Installation et CLI](#安裝與-cli) | 🎬 [Démo](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Utilisation du package](#tradingagents-套件) | 🤝 [Contribuer](#貢獻) | 📄 [Citation](#引用)

</div>

## Le framework TradingAgents

TradingAgents est un framework de trading multi-agents qui reproduit le fonctionnement des sociétés de trading réelles. En déployant des agents spécialisés propulsés par des LLM — des analystes fondamentaux, spécialistes du sentiment de marché et analystes techniques jusqu'aux traders et équipes de gestion des risques — la plateforme évalue de manière collaborative les conditions de marché et éclaire les décisions de trading. De plus, ces agents mènent des discussions dynamiques afin d'identifier la stratégie optimale.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> Le framework TradingAgents est conçu exclusivement à des fins de recherche. Les performances de trading peuvent varier selon de nombreux facteurs, notamment les modèles de langage sous-jacents choisis, le paramètre de température, la période de trading, la qualité des données et d'autres incertitudes. [Ce framework ne constitue en aucun cas un conseil financier, d'investissement ou de trading.](https://tauric.ai/disclaimer/)

Notre framework décompose les tâches de trading complexes en rôles spécialisés, garantissant que le système réalise l'analyse de marché et la prise de décision de manière robuste et évolutive.

### Équipe d'analystes
- Analyste fondamental : Évalue la santé financière et les indicateurs de performance des entreprises pour identifier leur valeur intrinsèque et les risques potentiels.
- Analyste de sentiment : Analyse les réseaux sociaux et le sentiment du public à l'aide d'algorithmes de scoring de sentiment afin de saisir l'humeur du marché à court terme.
- Analyste d'actualités : Surveille l'actualité mondiale et les indicateurs macroéconomiques pour interpréter l'impact des événements sur les conditions du marché.
- Analyste technique : Utilise des indicateurs techniques (tels que MACD et RSI) pour détecter des configurations de trading et prévoir l'évolution des prix.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Équipe de chercheurs
- Composée de chercheurs haussiers (bullish) et baissiers (bearish) qui évaluent de manière critique les analyses fournies par l'équipe d'analystes. Grâce à un débat structuré, ils trouvent l'équilibre entre les gains potentiels et les risques inhérents.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Agent trader
- Synthétise les rapports des analystes et des chercheurs pour prendre des décisions de trading éclairées. Sur la base d'une vision complète du marché, il détermine le timing et la taille des opérations.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Gestion des risques et gérant de portefeuille
- Surveille en permanence le risque du portefeuille en évaluant la volatilité du marché, la liquidité et d'autres facteurs de risque. L'équipe de gestion des risques évalue et ajuste les stratégies de trading, puis soumet un rapport d'évaluation au gérant de portefeuille pour la décision finale.
- Le gérant de portefeuille approuve ou rejette les propositions de trading. Une fois approuvées, les ordres sont envoyés à la bourse simulée et exécutés.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Installation et CLI

### Installation

Clonez le dépôt TradingAgents :
```bash
git clone https://github.com/jeff1121/TradingAgents.git
cd TradingAgents
```

Créez un environnement virtuel avec votre gestionnaire d'environnements préféré et installez le package :

**Recommandé : utiliser uv (le plus rapide)**
```bash
pip install uv                 # 若尚未安裝 uv
uv sync                        # 自動建立 .venv 並從 uv.lock 還原所有依賴
```

**Ou utiliser conda**
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
pip install .
```

### API requises

TradingAgents prend en charge plusieurs fournisseurs de LLM. Veuillez définir les clés API des fournisseurs de votre choix :

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Pour utiliser un modèle local, définissez `llm_provider` sur `"ollama"` dans la configuration afin d'utiliser Ollama.

Vous pouvez également copier `.env.example` vers `.env` et renseigner vos clés :
```bash
cp .env.example .env
```

### Utilisation de la CLI

Lancez la CLI interactive :
```bash
tradingagents          # 已安裝的指令
python -m cli.main     # 替代方式：直接從原始碼執行
```
Un écran s'affichera pour vous permettre de choisir le symbole boursier, la date d'analyse, le fournisseur de LLM, la profondeur d'analyse, etc.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

L'interface affiche les résultats chargés en temps réel, vous permettant de suivre l'avancement de l'exécution des agents.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Package TradingAgents

### Détails d'implémentation

Nous avons construit TradingAgents avec LangGraph afin de garantir flexibilité et modularité. Le framework prend en charge plusieurs fournisseurs de LLM : OpenAI, Google, Anthropic, xAI, OpenRouter et Ollama.

### Utilisation en Python

Pour utiliser TradingAgents dans votre code, vous pouvez importer le module `tradingagents` et initialiser un objet `TradingAgentsGraph()`. La fonction `.propagate()` renverra le résultat de la décision. Vous pouvez exécuter `main.py` ; voici un exemple simple :

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Vous pouvez également ajuster la configuration par défaut pour personnaliser le choix du LLM, le nombre de tours de débat, etc.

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

Consultez toutes les options de configuration dans `tradingagents/default_config.py`.

## Contribuer

Les contributions de la communauté sont les bienvenues ! Qu'il s'agisse de corriger des bugs, d'améliorer la documentation ou de proposer de nouvelles fonctionnalités, votre participation améliore ce projet. Si cette thématique de recherche vous intéresse, n'hésitez pas à rejoindre notre communauté open source de recherche en IA financière [Tauric Research](https://tauric.ai/).

## Citation

Si *TradingAgents* vous est utile, veuillez citer nos travaux :)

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
