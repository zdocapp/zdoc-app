<p align="center">
  <a href="https://tauric.ai/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/tauric-logo-dark.svg">
      <img src="assets/tauric-logo.svg" alt="Tauric Research" width="60%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2412.20138"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://x.com/TauricResearch"><img alt="X" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&amp;logoColor=white"/></a>
  <a href="https://github.com/TauricResearch/"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-TauricResearch-14C290?logo=github&amp;logoColor=white"/></a>
  <a href="https://www.youtube.com/@TauricResearch"><img alt="YouTube" src="https://img.shields.io/badge/YouTube-TauricResearch-FF0000?logo=youtube&amp;logoColor=white"/></a>
  <a href="https://tauric.ai/"><img alt="Website" src="https://img.shields.io/badge/Website-tauric.ai-14C290?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIi8+PHBhdGggZD0iTTIgMTJoMjBNMTIgMmExNSAxNSAwIDAgMSAwIDIwTTEyIDJhMTUgMTUgMCAwIDAgMCAyMCIvPjwvc3ZnPg=="/></a>
</p>

<p align="center">
  <a href="https://tauric.ai/"><img alt="TradingAgents dépôt n° 1 du jour" src="https://trendshift.io/api/badge/repositories/16192" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://tauricresearch.github.io/TradingAgents/">English</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/de/">Deutsch</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/es/">Español</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/fr/">français</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ja/">日本語</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ko/">한국어</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/pt/">Português</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ru/">Русский</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/zh/">中文</a>
</p>

<h1 align="center">TradingAgents : vers la recherche financière agentique</h1>

<p align="center">
  <img src="assets/demo.gif" alt="TradingAgents effectuant une recherche dans le terminal" width="100%">
</p>

## Démarrage rapide

**1. Obtenir une clé API**

- Créez un compte sur [Tauric Research](https://tauric.ai/signup).
- Générez votre [Tauric API key](https://tauric.ai/settings/api-keys).

**2. Installer**

```bash
curl -fsSL https://tauric.ai/tradingagents/install.sh | sh
```

Ou avec npm : `npm i -g @tauric/tradingagents`

**3. Lancer**

```bash
tradingagents
```

Commencez vos recherches financières agentiques avec Tauric !

## Modèles

| Fournisseur                                     | Prérequis                                  |
| ----------------------------------------------- | ------------------------------------------ |
| Tauric AI                                       | [Tauric API key](https://tauric.ai/signup) |
| OpenAI, Anthropic, Google, DeepSeek, OpenRouter | leur clé API                               |
| Modèles auto-hébergés (vLLM, Ollama)            | son adresse et son modèle                  |
| Abonnements IA (ChatGPT)                        | `tradingagents login chatgpt`              |

Avec un autre fournisseur, `/login` ajoute une clé API Tauric pour accéder aux dépôts réglementaires, états financiers et actualités. Voir [docs/models.md](docs/models.md).

## Utilisation

Saisissez une question et appuyez sur Entrée. Chaque chiffre de la réponse est accompagné de sa source, suivi d'une liste numérotée des références.

| Commande  | Effet                                                                     |
| --------- | ------------------------------------------------------------------------- |
| `/`       | Ouvrir les commandes                                                      |
| `/model`  | Choisir le modèle et son niveau de raisonnement                           |
| `/resume` | Reprendre une session précédente                                          |
| `/export` | Enregistrer la dernière réponse en rapport PDF ou la session en Markdown  |
| `/copy`   | Copier la dernière réponse                                                |
| `/help`   | Lister toutes les commandes et raccourcis                                 |

Shift+Tab bascule en mode planification, dans lequel l'agent propose d'abord un plan de recherche.

## Architecture

<p align="center">
  <img src="assets/taxonomy.svg" alt="Ce que TradingAgents peut mobiliser : les outils de l'agent principal, ses outils de données et de calcul, ses agents et ses skills" width="100%">
</p>

## Agents et skills

L'agent principal planifie la recherche, récupère les informations nécessaires à la question grâce à ses outils de données et effectue les calculs avec ses outils dédiés. Pour approfondir, il mandate des agents spécialisés, chacun dans son propre contexte :

| Agent                | Périmètre                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------------ |
| Recherche actions    | états financiers, dépôts réglementaires, estimations, valorisation, actionnariat et actualités d'une entreprise |
| Stratégie macro      | croissance, inflation, taux et courbe des taux, crédit, secteurs et mouvements inter-actifs |
| Recherche quantitative | rendements, volatilité, drawdowns, corrélation et bêta, indicateurs techniques           |
| Analyse des risques  | facteurs pouvant entraîner une perte sur une position et signaux d'alerte précoces         |

Pour un type de recherche connu, il suit un skill dédié :

| Domaine      | Skills                                                                                    |
| ------------ | ----------------------------------------------------------------------------------------- |
| Entreprises  | aperçu d'entreprise, prévision et revue des résultats, revue des dépôts, analyse complète |
| Valorisation | DCF, valorisation relative, analyse de scénarios                                          |
| Marchés      | perspectives macro, point de marché, comparaison de performances, revue sectorielle, analyse technique |
| Risque       | revue de portefeuille, évaluation des risques, revue de thèse                             |

Vous pouvez ajouter vos propres agents et skills sous forme de fichiers Markdown ([docs/usage.md](docs/usage.md)). TradingAgents recherche et répond ; il ne passe pas d'ordres.

## Documentation

- [Installation](docs/install.md) : l'installateur, npm, les fichiers de release et les mises à jour.
- [Utilisation](docs/usage.md) : terminal, questions ponctuelles, sessions, agents et skills, sources, synchronisation et limites.
- [Modèles](docs/models.md) : fournisseurs, clés, raisonnement et serveurs compatibles OpenAI.
- [Configuration](docs/configuration.md) : fichiers et variables d'environnement.

Pour signaler un problème ou ouvrir une pull request, consultez [CONTRIBUTING.md](CONTRIBUTING.md) ; pour signaler une faille de sécurité, consultez [SECURITY.md](SECURITY.md).

## Citation

```bibtex
@article{xiao2024tradingagents,
  title={TradingAgents: Multi-agents LLM financial trading framework},
  author={Xiao, Yijia and Sun, Edward and Luo, Di and Wang, Wei},
  journal={arXiv preprint arXiv:2412.20138},
  year={2024}
}
```

## Licence

Apache-2.0. Voir [LICENSE](LICENSE).
