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

# FixedIncomeAgent : framework LLM multi-agents

> Forké depuis `TradingAgents` via `rwong2026/TradingAgents`, renommé en `fixedincomeagent`.

## Actualités
- [2026-08] **FixedIncomeAgent v0.0.1** est un fork de TradingAgents, adapté cette fois au marché obligataire et à l'analyse de titres. Il peut actuellement récupérer des données FRED et d'autres données de marché pour déterminer le trade à effectuer sur une maturité donnée des Treasuries américains (2Y, 5Y, 10Y, etc.). Au-delà d'un positionnement dovish/hawkish sur une maturité, il peut aussi suggérer des trades de courbe. Le README et les images ci-dessous sont en grande partie repris de TradingAgents et servent pour l'instant de contenu provisoire.

<div align="center">

🚀 [FixedIncomeAgent](#fixedincomeagent-framework) | ⚡ [Installation et CLI](#installation-and-cli) | 🎬 [Démo](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Utilisation du package](#fixedincomeagent-package) | 🤝 [Contribuer](#contributing) | 📄 [Citation](#citation)

</div>


## Framework FixedIncomeAgent

FixedIncomeAgent est basé sur TradingAgent de Tauric Research, un framework de trading multi-agents qui reproduit la dynamique des vraies sociétés de trading. En déployant des agents spécialisés propulsés par des LLM — des analystes fondamentaux, experts du sentiment et analystes techniques jusqu'au trader et à l'équipe de gestion des risques —, la plateforme évalue collectivement les conditions de marché et éclaire les décisions de trading. De plus, ces agents participent à des discussions dynamiques pour identifier la stratégie optimale.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> Ce framework est conçu à des fins de recherche. Il ne constitue pas un conseil financier, d'investissement ou de trading.

Le framework décompose les tâches de trading complexes en rôles spécialisés.

### L'équipe des analystes de données -
- Analyste de politique macro : 11 outils de données, rassemblant les éléments factuels à la date trade_date. Les outils incluent les séries FRED (cpi, core_pce, unemployment, fed_funds_rate), les millésimes point-in-time d'ALFRED (sans anticipation des révisions), le nowcast d'inflation de la Fed de Cleveland, les loyers, l'indice des véhicules d'occasion, la pression sur la chaîne d'approvisionnement, les prix payés de l'ISM et les breakevens d'inflation (5Y/10Y/5Y5Y).
- Analyste technique de la courbe : étudie la forme et l'évolution des rendements des Treasuries selon les maturités (taux courts vs longs), et indique si la courbe se pentifie ou s'aplatit, à quel point les niveaux actuels sont extrêmes par rapport à l'historique, et quelle maturité mène le mouvement.
- Analyste des discours de la Fed : lit les propos des responsables de la Fed dans leurs discours et témoignages, note chaque intervenant comme hawkish ou dovish (avec un poids accru pour le président), vérifie le positionnement des traders sur les futures obligataires, et conclut si la Fed penche vers le statu quo, une baisse ou une hausse.
- Analyste du calendrier macro : cartographie les événements à venir susceptibles de faire bouger les taux dans les prochaines semaines — rapports sur l'inflation et l'emploi, réunions de la Fed, adjudications du Trésor — en signalant les dates les plus risquées selon l'écart entre les attentes et la dernière publication.
- Obligataire : chercheur rendements plus élevés vs plus faibles (arbitré par le Direction Research Manager) + chercheur pentification vs aplatissement (arbitré par le Shape Research Manager).- Analyste fondamental : évalue les finances et les indicateurs de performance de l'entreprise, en identifiant les valeurs intrinsèques et les signaux d'alerte potentiels.

Ces analystes se trouvent sur le chemin actions et seront adaptés à l'obligataire ultérieurement :
- Analyste du sentiment : agrège les titres de presse, StockTwits et les discussions Reddit en une seule lecture du sentiment pour mesurer l'humeur du marché à court terme.
- Analyste des nouvelles : surveille l'actualité mondiale et les indicateurs macroéconomiques, en interprétant l'impact des événements sur les conditions de marché.
- Analyste technique : utilise des indicateurs techniques (comme MACD et RSI) pour détecter des configurations de trading et prévoir les mouvements de prix.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Équipe des chercheurs
- Composée de chercheurs haussiers et baissiers qui évaluent de manière critique les analyses fournies par l'équipe des analystes. À travers des débats structurés, ils mettent en balance les gains potentiels et les risques inhérents.
- Le baissier obligataire : soutient que les rendements vont monter. Il lit les quatre rapports d'analystes, l'historique du débat et le dernier argument du camp des rendements plus faibles, puis débat de façon conversationnelle sur cinq axes : croissance résiliente/emploi solide/demande robuste, inflation persistante logement-services-salaires, signaux hawkish de la Fed, forte offre du Trésor qui reconstruit la prime de terme — et une réfutation directe exposant les faiblesses de la thèse des rendements plus faibles.
- Le haussier obligataire : plaide pour une baisse des rendements portée par un ralentissement économique, une inflation qui refroidit, un tournant dovish de la Fed et des achats de valeurs refuge, tout en réfutant le camp des rendements plus élevés.
- Le juge de direction — pèse les deux thèses de rendement sur le fond et rend un verdict hausse/baisse/neutre par maturité, que le débat de forme doit ensuite respecter.
- Le partisan de la pentification — soutient que les taux courts baisseront plus vite que les longs (ou que les longs monteront plus vite), en s'appuyant sur les paris d'assouplissement de la Fed, la pression d'offre sur le long terme et le positionnement sur la courbe.
- Le partisan de l'aplatissement — soutient que les taux courts resteront élevés ou monteront tandis que les longs baisseront par crainte d'un ralentissement, en s'appuyant sur des statu quo hawkish de la Fed et une demande de fuite vers la qualité.
- Le juge de forme — transforme l'affrontement pentification vs aplatissement en un verdict pentifier/aplatir/inchangé par spread, vérifié pour cohérence avec la décision de direction déjà rendue.
   <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Agent trader
- Combine les rapports des analystes et des chercheurs pour prendre des décisions de trading éclairées, en déterminant le moment et l'ampleur des trades.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Gestion des risques et gérant de portefeuille
- Évalue en continu le risque du portefeuille en examinant la volatilité du marché, la liquidité et d'autres facteurs de risque. L'équipe de gestion des risques évalue et ajuste les stratégies de trading, et fournit des rapports d'évaluation au gérant de portefeuille pour la décision finale.
- Le gérant de portefeuille approuve ou rejette la proposition de transaction. En cas d'approbation, l'ordre est envoyé à la bourse simulée et exécuté.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Installation et CLI

### Installation

Clonez FixedIncomeAgent :
```bash
git clone https://github.com/rwong2026/fixedincomeagent.git
cd fixedincomeagent
```

Créez un environnement virtuel dans le gestionnaire d'environnements de votre choix :
```bash
conda create -n fixedincomeagent python=3.12
conda activate fixedincomeagent
```

Installez le package et ses dépendances :
```bash
pip install .
```

### Docker

Vous pouvez aussi l'exécuter avec Docker :
```bash
cp .env.example .env  # add your API keys
docker compose run --rm fixedincomeagent
```

Pour des modèles locaux avec Ollama :
```bash
docker compose --profile ollama run --rm fixedincomeagent-ollama
```

### API requises

FixedIncomeAgent prend en charge plusieurs fournisseurs de LLM. Définissez la clé API du fournisseur choisi :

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

Pour Azure OpenAI, copiez `.env.enterprise.example` vers `.env.enterprise` et renseignez vos identifiants.

Pour AWS Bedrock, installez l'extra avec `pip install ".[bedrock]"`, définissez `llm_provider: "bedrock"`, configurez les identifiants AWS (variables d'environnement, `~/.aws/credentials` ou un rôle IAM) et `AWS_DEFAULT_REGION`, et utilisez un ID de modèle Bedrock, par ex. `us.anthropic.claude-opus-4-8-v1:0`.

Pour les modèles locaux, configurez Ollama avec `llm_provider: "ollama"`. Le point de terminaison par défaut est `http://localhost:11434/v1` ; définissez `OLLAMA_BASE_URL` pour pointer vers un `ollama-serve` distant. Récupérez les modèles avec `ollama pull <name>`, et choisissez « Custom model ID » dans la CLI pour tout modèle non listé par défaut.

Pour tout autre serveur compatible OpenAI (vLLM, LM Studio, llama.cpp ou un relais personnalisé), utilisez `llm_provider: "openai_compatible"` et définissez le point de terminaison via `backend_url` (ou `FIXEDINCOMEAGENT_LLM_BACKEND_URL`), par ex. `http://localhost:8000/v1` pour vLLM ou `http://localhost:1234/v1` pour LM Studio. Le modèle est celui que votre serveur expose. Aucune clé n'est nécessaire pour les serveurs locaux ; définissez `OPENAI_COMPATIBLE_API_KEY` si le point de terminaison en exige une.

Vous pouvez aussi copier `.env.example` vers `.env` et y renseigner vos clés :
```bash
cp .env.example .env
```

### Utilisation de la CLI

Lancez la CLI interactive :
```bash
fixedincomeagent          # installed command
python -m cli.main     # alternative: run directly from source
```
Vous verrez un écran où sélectionner les tickers souhaités, la date d'analyse, le fournisseur de LLM, la profondeur de recherche, et plus encore.

### Marchés et tickers

FixedIncomeAgent fonctionne avec tout marché couvert par Yahoo Finance, en utilisant le ticker suffixé par la bourse. L'identité de l'entreprise et le benchmark alpha sont résolus automatiquement par marché.

- Obligataire : 
- États-Unis : `AAPL`, `SPY`
- Hong Kong : `0700.HK` · Tokyo : `7203.T` · Londres : `AZN.L`
- Inde : `RELIANCE.NS`, `.BO` · Canada : `.TO` · Australie : `.AX`
- Actions A chinoises : Shanghai `.SS`, Shenzhen `.SZ` (par ex. `600519.SS` pour Kweichow Moutai)
- Crypto : `BTC-USD`, `ETH-USD`

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Une interface apparaît et affiche les résultats au fur et à mesure de leur chargement, vous permettant de suivre la progression de l'agent pendant son exécution.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Package FixedIncomeAgent

### Détails d'implémentation

L'équipe de Tauric Research a construit TradingAgent avec LangGraph pour garantir flexibilité et modularité. Le framework prend en charge plusieurs fournisseurs de LLM : OpenAI, Google, Anthropic, xAI, DeepSeek, Qwen (Alibaba DashScope, points de terminaison international et Chine), GLM (Zhipu), MiniMax (global + Chine), OpenRouter, Ollama pour les modèles locaux, et Azure OpenAI pour les entreprises.

### Utilisation en Python

Pour utiliser FixedIncomeAgent dans votre code, vous pouvez importer le module `fixedincomeagent` et initialiser un objet `TradingAgentsGraph()`. La fonction `.propagate()` renvoie une décision. Vous pouvez exécuter `main.py` ; voici aussi un exemple rapide :

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Vous pouvez aussi ajuster la configuration par défaut pour choisir vos propres LLM, nombre de tours de débat, etc.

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

Consultez `fixedincomeagent/default_config.py` pour toutes les options de configuration.

## Persistance et reprise

FixedIncomeAgent persiste deux types d'état entre les exécutions.

### Journal des décisions

Le journal des décisions est toujours actif. Chaque exécution terminée ajoute sa décision à `~/.fixedincomeagent/memory/trading_memory.md`. Lors de l'exécution suivante pour le même ticker, FixedIncomeAgent récupère le rendement réalisé, génère une réflexion d'un paragraphe, et injecte les décisions récentes du même ticker ainsi que les leçons récentes inter-tickers dans le prompt du gérant de portefeuille, afin que chaque analyse capitalise sur ce qui a marché ou non.

Vous pouvez remplacer ce chemin avec `FIXEDINCOMEAGENT_MEMORY_LOG_PATH`.

### Reprise par checkpoint

La reprise par checkpoint s'active via `--checkpoint`. Lorsqu'elle est activée, LangGraph sauvegarde l'état après chaque nœud, de sorte qu'une exécution plantée ou interrompue reprend au dernier pas réussi au lieu de repartir de zéro. Lors d'une reprise, vous verrez `Resuming from step N for <TICKER> on <date>` dans les logs ; lors d'une nouvelle exécution, `Starting fresh`. Les checkpoints sont effacés automatiquement après une exécution réussie.

Les bases SQLite par ticker se trouvent dans `~/.fixedincomeagent/cache/checkpoints/<TICKER>.db` (répertoire de base modifiable via `FIXEDINCOMEAGENT_CACHE_DIR`). Utilisez `--clear-checkpoints` pour toutes les réinitialiser avant une exécution.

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

## Reproductibilité

FixedIncomeAgent est piloté par des LLM : deux exécutions sur le même ticker et la même date peuvent donc différer. C'est un comportement attendu pour un outil de recherche fondé sur des modèles de langage, pas un défaut. La variation provient de plusieurs sources distinctes, qu'il est utile de séparer.

L'échantillonnage des modèles de langage n'est pas déterministe. Même à température fixe, les fournisseurs ne garantissent pas des sorties identiques au bit près entre appels, et les modèles de raisonnement (la famille GPT-5.x par défaut, et tout modèle en mode réflexion) varient le plus, car leur raisonnement interne est lui-même échantillonné.

Les données en direct évoluent. Les nouvelles, StockTwits et Reddit renvoient des contenus différents au fil du temps : une exécution d'aujourd'hui voit donc des entrées différentes d'une exécution de la semaine dernière, même pour la même date de trade historique. Fixez la date d'analyse pour figer la fenêtre de prix et d'indicateurs, mais les sources sociales et d'actualité refléteront toujours l'« instant présent ».

Pour réduire la variation, vous pouvez abaisser la température d'échantillonnage. Définissez `temperature` dans votre configuration (ou `FIXEDINCOMEAGENT_TEMPERATURE` dans `.env`) ; des valeurs basses rendent plus reproductibles les modèles qui la respectent. Les modèles actuellement sélectionnés privilégient le raisonnement et ignorent largement la température ; pour une reproductibilité plus stricte, utilisez un modèle sans raisonnement, à définir explicitement via l'option Custom model ID.

```python
config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"
config["temperature"] = 0.0
# Reasoning models ignore temperature. For tighter reproducibility, set a
# non-reasoning deep/quick model explicitly (e.g. via the Custom model ID option).
```

Ce qui ne varie plus : l'identité de l'entreprise analysée est résolue de manière déterministe à partir du ticker avant l'exécution de tout agent, et l'analyste de marché fonde ses affirmations exactes de prix et d'indicateurs sur un instantané de données vérifié. Les signalements antérieurs d'« entreprises différentes » ou de niveaux de prix inventés entre exécutions sont traités par ces deux mécanismes.

Les résultats de backtest ne sont pas garantis conformes à un chiffre publié. Les rendements dépendent du modèle, de la température, de la plage de dates, de la qualité des données et de l'échantillonnage décrit ci-dessus. Considérez ce framework comme un échafaudage de recherche pour étudier l'analyse multi-agents, pas comme une stratégie au rendement fixe et reproductible.

## Contribuer

Les contributions sont bienvenues : corrections de bugs, documentation et idées de fonctionnalités ; les contributions passées sont créditées par version dans [`CHANGELOG.md`](CHANGELOG.md).

## Citation

Merci de citer notre travail si *FixedIncomeAgent* vous est utile :)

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