<p align="center">
  <img src="assets/FinanceHarness.svg" alt="FinanceHarness" width="60%">
</p>

<div align="center">
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=zh">中文</a>
</div>

---

# FinanceHarness : Framework autonome de recherche financière approfondie

<p align="center">
  <a href="https://arxiv.org/pdf/2607.27853">
    <img src="assets/schema.svg" alt="La pile FinanceHarness : orchestration, capacités, outils, runtime et service de modèles" width="100%">
  </a>
</p>

## Aperçu

**FinanceHarness est un framework autonome de recherche financière approfondie.** Posez une question ; FinanceHarness planifie, rassemble les preuves, exécute l'analyse et rédige un rapport sourcé.

- **Recherche et calcul.** Recherche et lecture sur le Web, données sur les entreprises et les marchés, ainsi que valorisation et risque calculés à partir des données collectées, et non devinés.
- **Chaînage par référence.** La sortie d'un outil alimente le suivant par référence (`prev:<call_id>.<path>`), si bien qu'une série de prix devient une corrélation sans aucune ressaisie.
- **Divulgation progressive.** La boucle centrale reste dans le prompt ; tout le reste attend dans un catalogue et se charge à la demande, de sorte que la richesse fonctionnelle ne coûte rien tant qu'elle n'est pas utilisée.
- **Extensible sans code.** Un fichier `SKILL.md` compose des outils existants en un workflow réutilisable. Déposez-en un et il est découvert automatiquement.
- **Sourcé.** Chaque chiffre remonte jusqu'à l'outil ou la source dont il provient.

## Démarrage

### Prérequis

FinanceHarness nécessite [`uv`](https://docs.astral.sh/uv/) :

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### Installation

```bash
git clone https://github.com/Yijia-Xiao/FinanceHarness.git
cd FinanceHarness
uv tool install .  # installs the `financeharness` command (alias `fh`)
```

Depuis un dépôt cloné des sources, `uv sync` configure l'environnement et `uv run python main.py ...` (ou `uv run fh ...`) exécute la même CLI sans installation.

### Configurer un backbone

Les backbones sont nommés d'après le fournisseur ou le runtime qui les sert. La valeur par défaut est `gemini` (un backbone cloud qui ne nécessite qu'une clé API). Configurez celui qui convient à votre machine :

| Backbone | Sert | Infrastructure | Nécessite |
|---|---|---|---|
| `gemini` | `gemini-3.6-flash` (Google) | cloud | `GEMINI_API_KEY` |
| `gpt` | `gpt-5.6` (OpenAI) | cloud | `OPENAI_API_KEY` |
| `qwen` | Qwen (poids ouverts) | serveur GPU | une pile vLLM locale |

```bash
export GEMINI_API_KEY=...  # makes the Google/Gemini backbone available
export OPENAI_API_KEY=...  # makes the OpenAI/GPT backbone available

# Or point at an OpenAI-compatible vLLM stack you serve yourself:
export FH_QWEN_BASE_URL=http://gpu-box:8000/v1
export FH_QWEN_READER_BASE_URL=http://gpu-box:8001/v1   # the long-document reader
```

Choisissez un backbone par exécution avec `--profile NAME`, ou définissez celui par défaut avec `FH_PROFILE` ou dans `providers.json` (ci-dessous).

### Fichiers de configuration

Les valeurs par défaut sont intégrées ; rien n'a besoin d'exister. Pour les modifier, placez l'un ou l'autre fichier dans `~/.financeharness/` (ou le répertoire nommé par `FH_CONFIG_DIR`). Cela fonctionne de la même manière pour une copie installée et pour un checkout des sources. Chaque paramètre est lu dans cet ordre, le dernier l'emportant : valeur intégrée, fichier, variable d'environnement.

`providers.json` définit le backbone par défaut et modifie ou ajoute des profils :

```json
{
  "default": "gpt",
  "profiles": {
    "gpt": { "model": "gpt-5.6" },
    "local": { "model": "my-model", "base_url": "http://127.0.0.1:8000/v1",
               "api_key_literal": "EMPTY", "reader_profile": "local" }
  }
}
```

`runtime.json` définit les limites d'exécution et la lecture des pages. Seules les clés à modifier sont nécessaires :

```json
{
  "limits": { "max_rounds": 60 },
  "reader": { "max_chars": 200000 },
  "fetch": { "sec_user_agent": "Example Research admin@example.com" }
}
```

- `reader.max_chars` : nombre de caractères d'une page envoyés au lecteur. `null` (par défaut) le dimensionne selon la fenêtre de contexte du lecteur (`context_window` dans un profil, sinon `recovery.context_window`).
- `fetch.sec_user_agent` (ou `FH_SEC_USER_AGENT`) : User-Agent envoyé à sec.gov. La SEC demande aux clients automatisés un nom et une adresse e-mail de contact.

Un fichier `runtime.json` inutilisable est ignoré dans son ensemble. Un profil invalide est ignoré ; s'il surcharge un profil intégré, celui intégré est conservé. Chaque cas émet un avertissement sur stderr. Les sections de `runtime.json` et leurs valeurs par défaut sont les modèles définis dans [`financeharness/runtime/config.py`](financeharness/runtime/config.py).

### Exécuter

Recherche ponctuelle. Le rapport sourcé est envoyé sur stdout et la progression sur stderr, afin que stdout reste redirigeable par tube :

```bash
fh -p "Estimate NVDA's intrinsic value with a DCF."
fh -p "Apple's competitive position in 2026?" --mode research
fh -p "..." --profile gpt --save run.json  # switch backbone; persist trajectory
echo "What's AAPL's P/E?" | fh -p          # question piped via stdin
fh --list                                  # backbones + skills; confirms the install
```

Options : `--mode {auto|research|analytical}`, `--profile NAME`, `--reader NAME`, `--save PATH`, `--quiet`. Le code de sortie vaut `0` lorsque l'agent a produit une réponse, `1` sinon.

### Modes

Les modes sont des variantes de prompt sur un registre d'outils constant, donc changer de mode n'interrompt jamais une trajectoire. Définissez-le avec `--mode`.

| Mode | Focus |
|---|---|
| `auto` | Boîte à outils complète ; l'agent décide |
| `research` | Recherche approfondie orientée Web en priorité |
| `analytical` | Les chiffres d'abord : outils de données et de valorisation, Web pour le contexte |

Un appel ponctuel `-p` utilise `research` par défaut.

## Outils

Sept outils sont toujours visibles ; les autres restent dans un catalogue et sont chargés à la demande avec `load_tool`.

| Groupe | Outils |
|---|---|
| **Recherche Web** | `search`, `visit`, `compose_citations` |
| **Cœur** | `calc`, `update_plan`, `load_tool`, `load_skill` |
| **Données actions** | `data_equity_reference`, `data_equity_prices`, `data_equity_fundamentals`, `data_equity_ratios`, `data_equity_comps`, `data_equity_estimates` |
| **Données de marché** | `data_market_rates`, `data_market_indices` |
| **Données d'options** | `data_options_chain` |
| **Valorisation** | `compute_valuation_dcf`, `compute_valuation_dcf_sensitivity`, `compute_valuation_wacc` |
| **Risque** | `compute_risk_correlation`, `compute_risk_var`, `compute_risk_beta` |
| **Options** | `compute_options_black_scholes`, `compute_options_implied_vol` |

Les données d'entreprises, de marché et de chaînes d'options proviennent de `yfinance` ; les cotations d'options sont différées et ne contiennent pas les grecques, qui sont calculées par les outils d'options. `data_equity_prices` renvoie `close` tel que négocié et `adj_close` ajusté des dividendes. Les outils de risque prennent ses `bars` en entier, apparient les séries par date et lisent `adj_close`.

## Étendre avec des compétences (skills)

Une **compétence (skill)** est un fichier `SKILL.md` (en-tête YAML + corps Markdown) qui orchestre les outils existants en un workflow réutilisable, sans code requis. Le modèle en charge une avec `load_skill` lorsqu'elle correspond à la tâche. Incluses :

| Compétence | Ce qu'elle fait |
|---|---|
| `ticker-snapshot` | Aperçu structuré rapide d'une action (identité, ratios, cours/tendance). |
| `dcf-valuation` | Valeur intrinsèque par DCF : fondamentaux → CAPM/WACC → projection et actualisation. |
| `relative-valuation` | Multiples médians des pairs appliqués à l'entreprise pour obtenir une fourchette implicite. |
| `consensus-check` | Point de vue sell-side (objectifs, estimations, notations) recoupé sur le Web. |
| `equity-deep-dive` | Le workflow complet : analyse qualitative + fondamentaux + DCF + comparables + consensus. |
| `options-pricing` | Chaîne d'options, taux sans risque et volatilité réalisée transformés en prix Black-Scholes, grecques et volatilité implicite, comparés au marché. |

La découverte s'effectue par ordre croissant de priorité : `financeharness/skills/` intégré → `./skills/` d'un projet → `FH_SKILLS_DIR`. Une compétence de projet surcharge une compétence intégrée de même nom, et une compétence mal formée est ignorée sans erreur fatale.

## Service HTTP + SSE (optionnel)

Le paquet fournit également un service HTTP+SSE pour un client distant ou un usage programmatique ; il est totalement distinct de la CLI :

```bash
fh serve  # HTTP+SSE on 127.0.0.1:8080
```

## Benchmark

Le benchmark **FinanceGym** et le classement sont maintenus sur [google-research/finance_harness](https://github.com/google-research/google-research/tree/master/finance_harness).

## Citation

Si *FinanceHarness* vous est utile, veuillez citer nos travaux.

```bibtex
@misc{xiao2026financeharnessautonomousfinancialdeep,
      title={FinanceHarness: Autonomous Financial Deep Research Framework}, 
      author={Yijia Xiao and Rujun Han and Yanfei Chen and Zifeng Wang and Ke Jiang and Zhongying CuiZhu and Vishy Tirumalashetty and Wei Wang and Burak Gokturk and Tomas Pfister and Chen-Yu Lee},
      year={2026},
      eprint={2607.27853},
      archivePrefix={arXiv},
      primaryClass={cs.CL},
      url={https://arxiv.org/abs/2607.27853}, 
}
```
