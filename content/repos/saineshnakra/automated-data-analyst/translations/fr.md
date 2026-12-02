# ADA : le bras mathématique des LLM

<!-- mcp-name: io.github.saineshnakra/automated-data-analyst -->

[![PyPI](https://img.shields.io/pypi/v/automated-data-analyst?color=635bff)](https://pypi.org/project/automated-data-analyst/)
[![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.12%20%7C%203.13-3776ab?logo=python&logoColor=white)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-20a779.svg)](https://github.com/saineshnakra/automated-data-analyst/blob/main/LICENSE)
[![Stars](https://img.shields.io/github/stars/saineshnakra/automated-data-analyst?style=flat&logo=github&color=f5b731)](https://github.com/saineshnakra/automated-data-analyst/stargazers)
[![Agent skill: Claude Code and Codex](https://img.shields.io/badge/agent%20skill-Claude%20Code%20%C2%B7%20Codex-0e0f13)](#use-it-from-claude-code-or-codex)
[![Tool calling: Ollama, vLLM, llama.cpp, LM Studio](https://img.shields.io/badge/tool%20calling-Ollama%20%C2%B7%20vLLM%20%C2%B7%20llama.cpp%20%C2%B7%20LM%20Studio-0e0f13)](docs/llm-tools.md)
[![MCP server](https://img.shields.io/badge/MCP-server-0e0f13)](docs/llm-tools.md#apps-that-take-mcp-servers)

<p align="center">
  <a href="https://github.com/saineshnakra/automated-data-analyst"><b>⭐ Mettre une étoile à ADA</b></a> s'il vous fait gagner un après-midi ·
  <a href="https://automated-data-analyst.streamlit.app/">Essayer dans le navigateur</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/docs/README.md">Documentation</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/CHANGELOG.md">Nouveautés de la 0.8.0</a>
  <br>
  <sub>Lire ceci en <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=zh">中文</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ja">日本語</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ko">한국어</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=es">Español</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=pt">Português</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=de">Deutsch</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=fr">Français</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ru">Русский</a></sub>
</p>

ADA (Automated Data Analyst) est la partie d'un modèle de langage qui effectue
les calculs mathématiques. Pointez-le vers des données CSV ou Excel et posez
votre question en langage courant : il calcule la réponse avec pandas, SciPy
et statsmodels et renvoie le nombre accompagné de son calcul et des lignes
sous-jacentes, ou refuse en indiquant la raison. Il vérifie aussi les chiffres
énoncés à propos des données : vérifiés, ou non vérifiés avec le motif et
l'unique question qui permettrait de trancher.

Un modèle n'a plus jamais besoin de faire du calcul mental. Cela aide Claude
et Codex, et cela aide encore plus les modèles open source : un petit modèle
local exécuté avec Ollama, llama.cpp, vLLM ou LM Studio n'a qu'à choisir
l'outil et lire la réponse. ADA est un paquet Python, un outil en ligne de
commande et un ensemble de définitions d'outils utilisables par tout modèle
doté du function calling.

```bash
pip install automated-data-analyst     # Python 3.11 or newer
```

## Donner un bras mathématique à un modèle de langage

**Discuter avec un modèle local.** Avec [Ollama](https://ollama.com) en cours
d'exécution :

```bash
ollama pull qwen3:1.7b       # any model with tool calling works
ada chat penguins.csv        # ask in plain words; the model asks ADA for every number
```

```console
$ ada chat penguins.csv
ADA chat: qwen3:1.7b at http://localhost:11434/v1, reading penguins.csv. Ask about the data; Ctrl-D or 'exit' leaves.
> Which species has the longest bills on average?
  ADA ada_ask(path="penguins.csv", question="average bill_length_mm by species")
    -> answered: Chinstrap has the highest average bill_length_mm of any species, at 48.83 (n = 68). The species groups do differ (Welch ANOVA, p < 0.001; η² = 0.71). Based on the 342 rows with bill_length_mm recorded, of 344 rows. Each: Chinstrap 48.83; Gentoo 47.50; Adelie 38.79.
The species with the longest average bill length is **Chinstrap**, with an average of **48.83 mm** (n = 68). This result is based on the mean calculation of `bill_length_mm` grouped by species, sorted in descending order. The data spans 342 rows, and the values are as follows:
- **Chinstrap**: 48.83 mm
- **Gentoo**: 47.50 mm
- **Adelie**: 38.79 mm

The p-value indicates significant differences between species (p < 0.001), confirming the observed trends.
```

Le modèle, de 1,4 Go sur quatre cœurs CPU sans GPU, a choisi l'outil ; ADA a
calculé chaque chiffre et montré comment il a été obtenu. Chaque appel d'outil
et son résultat sont affichés au-dessus de la réponse.

**Ajouter ADA à une application compatible avec les serveurs MCP** : LM Studio,
Jan, Claude Desktop, Cursor, VS Code, Cline et d'autres. Ajoutez ceci dans son
`mcp.json` :

```json
{"mcpServers": {"ada": {"command": "uvx", "args": ["automated-data-analyst", "mcp"]}}}
```

Pour Open WebUI, lancez `ada mcp --http` et ajoutez `http://127.0.0.1:8000/mcp`
comme serveur MCP (Streamable HTTP) dans External Tools.

**Dans votre propre code**, `ada.chat.chat(question, "penguins.csv", model=...)`
exécute toute la boucle, ou vous pouvez fournir `tools.definitions()` au
modèle et exécuter ses appels avec `tools.run` :

```python
from ada import tools

tools.definitions()                    # four tools for function calling: ask, check a claim, scan, compute
tools.run("ada_check_claim", {"path": "flights.csv", "claim": "The average departure delay was about 13 minutes."})
tools.langchain(root="data")           # the same tools for LangChain and LangGraph: pip install "automated-data-analyst[langchain]"
```

[ADA comme outil mathématique d'un modèle de langage](docs/llm-tools.md)
présente la configuration pour chaque application, les modèles locaux qui
fonctionnent, les boucles avec l'API Anthropic, LangChain et LangGraph, ainsi
que le format des résultats renvoyés.

## Vérifier un chiffre

```console
$ ada claim flights.csv "The average departure delay was about 13 minutes."
verified: The average departure delay was about 13 minutes.
  12.63907026 (328,521 rows) from mean(dep_delay) lies in 12 to 14, which about 13 minutes stands for.
  calc: mean(dep_delay)
  assumes: Read "departure delay" as dep_delay.
  assumes: Left out 8,255 rows with dep_delay missing.
  assumes: Read "about" as 12 to 14.
  assumes: The unit "minutes" comes from the claim; the check compares numbers only.

$ ada claim flights.csv "The average delay was 13 minutes."
unverified: The average delay was 13 minutes.
  The claim's words fit more than one column, and they give different answers: dep_delay gives 12.63907026; arr_delay gives 6.895376757.
  to check it: Which column is meant: dep_delay or arr_delay?
```

`verified` signifie ce chiffre, à partir de ces lignes, par ce calcul, avec les
hypothèses énumérées. `unverified` ne veut pas dire faux : seule la raison
`failed_check` indique que les données donnent un autre chiffre. `--json`
renvoie l'enregistrement complet, et `ada.check_claim(...)` fait de même en
Python. Voir [Vérification des affirmations](docs/reference/claims.md) pour les
motifs, intervalles et unités.

## Faire l'arithmétique avec exactitude

```bash
ada compute "0.15 * (1200 - 300)"      # 135, with each step
ada compute "1/3 + 1/6"                # 0.5 = 1/2: fractions stay exact
ada compute "6/2(1+2)"                 # refused: it reads as 9 or as 1
ada compute "x + y = 10; x - y = 2"    # x = 6, y = 4, each step, and a check
```

`ada compute`, `ada.compute()` et l'outil `ada_compute` évaluent une expression
avec des fractions et des entiers exacts, écrivent chaque étape avec les
valeurs combinées et indiquent chaque convention utilisée (-2^2 vaut -4). Une
expression admettant deux lectures est refusée avec les deux valeurs, tout
comme ce qui n'est pas un nombre réel. Un modèle écrit l'expression et lit la
réponse au lieu de manipuler les chiffres lui-même. Voir
[Arithmétique exacte](docs/reference/compute.md).

Si une équation est fournie, la même commande et le même outil la résolvent :
équations et systèmes linéaires à inconnues d'une lettre, équations
polynomiales à une inconnue et systèmes d'équations polynomiales ayant un nombre
fini de solutions, en conservant les fractions exactes, en excluant les
valeurs provoquant une division par zéro et en vérifiant chaque réponse à la
dernière étape. `x^2 - 3x + 1 = 0` donne (3 - sqrt(5))/2 et (3 + sqrt(5))/2, et
`x*y = 6; x + y = 5` donne x = 2, y = 3 ou x = 3, y = 2 ; une valeur sans forme
exacte est accompagnée d'un intervalle dans lequel elle se situe. Une formule est
résolue pour l'une de ses variables : `solve h = v*t - g*t^2/2 for t` donne
t = (v ± sqrt(-2g*h + v^2))/g avec les conditions requises (g ≠ 0 et radicande
non négatif). Voir [Algèbre](docs/reference/algebra.md).

`ada.check_arithmetic(text)` vérifie chaque équation d'une réponse détaillée,
afin qu'un modèle puisse raisonner avec ses propres mots et être averti de
chaque erreur avec la valeur exacte. Il lit le texte brut et le LaTeX utilisé
dans les réponses aux problèmes de compétition (`\frac{14}{3}`, `\sqrt{27} =
3\sqrt{3}`, `\binom{6}{2}`). Sur treize petits modèles locaux évalués sur
GSM8K et GSM-Hard, la vérification a transformé 167 mauvaises réponses en
bonnes et 5 bonnes réponses en mauvaises. Lorsque les nombres sont grands, un
modèle qui formule le problème sous forme d'équations à résoudre par ADA obtient
des résultats encore meilleurs : llama3.2:3b résout ainsi 195 des 300 problèmes
de GSM-Hard, contre 86 seul ([benchmarks](benchmarks/README.md)).

## Calculer une réponse ou cartographier un dossier

```bash
ada scan lahman/ --template answers.yml      # the files, how they join, the questions to ask first
ada ask flights.csv "average dep_delay by origin" --json   # the numbers, the calculation, the rows used
ada claim lahman/ "Barry Bonds hit 73 home runs in 2001." --answers answers.yml
```

`ada scan` demande ce que l'analyse doit déterminer, ce que représente une
ligne et chaque choix qu'ADA ferait autrement par défaut, avec sa réponse
proposée ; `ada ask` et `ada claim` utilisent le fichier modifié. Lorsqu'une
réponse repose sur un choix, comme l'exclusion des lignes World et régionales
d'une moyenne, elle l'indique, et `--decide` sélectionne l'autre option
([Décisions](docs/reference/decisions.md)). Une question ou une affirmation sur
un dossier trouve sa réponse dans le fichier qui convient, ou dans deux fichiers
joints le long d'un lien dont ADA est certain. Une question à laquelle ADA ne
peut répondre est refusée avec la raison. Voir
[Interroger ADA](docs/reference/ask-ada.md) et
[Lire un dossier de tables](docs/reference/folder.md).

Avant de répondre, ADA signale les lignes écartées et pourquoi, compte chaque
sujet une seule fois lorsque plusieurs lignes proviennent d'un même sujet,
indique quand des sous-groupes inversent une moyenne agrégée, additionne la
colonne de comptage d'un tableau d'effectifs et donne une raison plutôt qu'un
nombre lorsque les données sont trop minces.

`ada analyze data.csv` jette un premier coup d'œil à n'importe quelle table :
problèmes dans les données, groupes qui diffèrent, corrélations et évolutions
dans le temps, chacun accompagné de son calcul.

## L'utiliser depuis Claude Code ou Codex

```bash
ada skill               # .claude/skills/ada (Claude Code) and .agents/skills/ada (Codex)
ada skill --user        # the same in your home folder, for every project
```

Il s'installe aussi comme plugin
([comment](plugins/automated-data-analyst/README.md)). Le
[skill](ada/skills/ada/SKILL.md) demande à l'assistant de laisser ADA faire
l'arithmétique, de vérifier chaque nombre avancé avec `ada claim` et de vous
poser la question d'ADA plutôt que de choisir une interprétation arbitraire.

## Ce qu'il ne fait pas encore

Les nombres nécessitant une jointure de trois fichiers, de nombreuses
formulations (« horsepower » pour `hp`, pentes, plusieurs nombres dans une même
affirmation) et certaines colonnes d'années lues comme des nombres plutôt que
des dates. Ces cas reviennent non vérifiés ou refusés avec une raison. Voir
[Pas encore pris en charge](docs/reference/claims.md#not-covered-yet).

## Avancement

73 cas sur 20 jeux de données publics, chaque valeur attendue étant calculée
séparément avec pandas, SciPy et statsmodels ; un cinquième des cas de chaque
jeu de données sont des cas de validation (holdout), uniquement notés
([détails](results/verification/README.md)).

| | ADA 0.5.0 | Maintenant |
|---|---|---|
| Cas de développement | 9/58 | 50/58 |
| Cas holdout | 0/15 | 14/15 |
| Verdicts erronés sur affirmations | | 0/35 |
| Affirmations vraies vérifiées | 0/25 | 23/25 |
| Affirmations fausses détectées | 0/7 | 6/7 |

Chaque modification est aussi évaluée sur des séries de nouvelles données
publiques, six jeux de données à la fois issus d'instituts statistiques, de
portails municipaux et de projets de recherche, avec des affirmations rédigées
comme dans les rapports ; la pull request donne les scores.

Ceci est un projet personnel. Toutes les opinions exprimées sont les miennes
et ne représentent pas mon employeur.
## ADA Lab

Le workflow de recherche (tableaux, figures et brouillon de méthode pour un
article à partir d'un `study.yml`), le mode de modélisation (`ada model`) et
l'application navigateur se trouvent dans
[ADA Lab](https://github.com/saineshnakra/ada-lab) : `pip install ada-lab`.
Une fois installé, `ada init`, `ada build`, `ada model` et `ada app`
fonctionnent également depuis la commande `ada`.

## Plus

[Toute la documentation](docs/README.md) · [Contribuer](CONTRIBUTING.md) ·
[Crédits](docs/credits.md) · [Citer](CITATION.cff) · [Licence](LICENSE) MIT
