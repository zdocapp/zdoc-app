# 🍲 Framework O-ALL-WANT (OAW)

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/lihowfun/O-ALL-WANT?style=social)](https://github.com/lihowfun/O-ALL-WANT/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/commits/main)
[![Issues](https://img.shields.io/github/issues/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/issues)
[![test](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml/badge.svg)](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml)

</div>

<div align="center">
  <a href="README.md">English</a> |
  <a href="README.zh.md">中文</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=es">Español</a>
</div>

> Pourquoi choisir quand on peut tout avoir ?
> Les enfants choisissent. Les builders veulent toute la stack.

<p align="center">
  <img src="docs/assets/oboi_meme.png" width="400" alt="Ingénierie de harness : je veux tout">
</p>

> **v2.0.1 est la première version de la ligne V2 ; 2.0.0 n'a jamais été publié.** [Guide de mise à niveau](docs/UPGRADING.md) · [Référence CLI](docs/CLI_Reference.md) · [Plan d'exécution](docs/plans/v2.0.1-release-path.md)

**OAW v2 inclut EGM**, les preuves projet, un wiki optionnel et des portes d'amélioration.
La recette par défaut expose les sept skills EGM épinglés ainsi que `oaw-add`, `oaw-codemap`, `oaw-evidence` et `oaw-review` ;
les utilisateurs peuvent choisir leur propre recette. EGM reste explicitement invoqué, comme le spécifie l'amont. L'intégration d'un workflow ne prouve pas un avantage qualité ou en tokens.
[Résultats et limites Codex](docs/validation/egm-oaw-codex-2026-10-30.md) ·
[Protocole d'acceptation partagé Codex/Claude](docs/SHARED_ACCEPTANCE_PROTOCOL.md).

M1 (sauvegarde en fin de session), M2 (guidage de l'hôte en cas de rappel vide) et R2 (un tour de revue de code approfondie) ont été implémentés, n'ont pas atteint les seuils de régression pré-enregistrés lors de l'unique contrôle FIXCHECK et ont été rétablis. M3 (mémoire en attente uniquement liée aux permissions), R1 (revue Codex native de même famille avec commandes explicites entre familles) et le correctif d'audit de chemin littéral #18 sont livrés.

FIXCHECK utilise des tâches de diagnostic H1 gelées, le bras O et une réponse comptée par tâche. Les 24 lignes sont comptées et le calculateur gelé rapporte `fail` : deux limites de tokens de petits changements (`codex/t01`, `claude/t12`) et les seuils de mémoire des deux cellules. Avec une seule réponse par tâche, ni ces échecs ni les différences mesurées dans l'autre sens ne peuvent être séparés de la variation d'exécution ; c'est une porte de régression, pas un verdict d'efficacité.
[Enregistrement des résultats](https://github.com/lihowfun/O-ALL-WANT/blob/e05c4d5a9238fe3ef4529552a27ce9095ead6a3b/records/v2.0.1-experiments/FIXCHECK/RESULT.md) ·
[Disposition et validation](docs/validation/v2.0.1-final.md).

## Présentation en 20 secondes

OAW ajoute ce que votre agent de codage ne peut pas reconstruire à partir du seul code, et laisse tout le reste à l'agent :

- **Preuves projet** : décisions, contraintes externes et expériences, rappelées avec leurs sources quand une tâche en a besoin.
- **Skills natifs** : paquets standard `SKILL.md` pour Claude Code et Codex, installés depuis une seule source.
- **Wiki optionnel** : notes brutes rendues en pages de connaissance consultables.
- **Améliorations sous porte de preuve** : un changement de règle ou de skill nécessite un diff concret et des preuves A/B appariées avant que vous l'acceptiez.

Claude Code ou Codex conserve la boucle d'agent, les sessions, la compaction, la mémoire personnelle, les permissions et la découverte des skills.

```bash
git clone https://github.com/lihowfun/O-ALL-WANT.git OAW
python3 OAW/scripts/oaw.py init --target /path/to/project --host both
python3 OAW/scripts/oaw.py doctor --target /path/to/project
```

## Pourquoi êtes-vous ici ?

C'est un harness pour des codeurs agents sans complexe et gourmands.

Si vous sautez entre les plateformes de codage IA et traitez l'efficacité des tokens comme un sport de compétition, vous connaissez probablement le cœur brisé : le chat s'allonge, l'agent devient stupide, la session se réinitialise, et soudain vous payez des tokens premium juste pour réexpliquer le dépôt avant qu'un vrai travail commence. Vous n'atteignez même pas la partie difficile avant de voir `You have hit your limit`.

OAW est ma réponse à ce gaspillage.

Il est né de trop nombreuses nuits tardives à pousser Claude Code et Codex plus fort que tout collègue raisonnable ne le supporterait, puis à prendre les parties les plus nettes du travail public des autres — Context Hub, MemPalace, les modèles de wiki LLM style Karpathy, le cadre thin-harness / fat-skills de Garry Tan — et à les mijoter dans un hot pot surchargé sans complexe.

**v2 est le même hot pot après un nettoyage en profondeur.** Claude Code et Codex cuisinent désormais eux-mêmes le bouillon de base : sessions, compaction, mémoire et découverte des skills sont natifs. OAW a donc cessé de les recuire et n'ajoute que ce que l'hôte ne peut pas savoir : pourquoi votre projet est tel qu'il est, et une preuve avant qu'une quelconque « amélioration » ne s'enracine.

L'objectif reste simple : **dépensez des tokens coûteux en vraie raisonnement et en vraie sortie** — pas en rejouant un travail terminé ni en réapprenant le projet à chaque mort de session.

> **Vous ne voulez qu'un morceau ?** Forkez le projet d'origine qui fait le mieux cette seule chose (voir la lignée des sources ci-dessous). Ce dépôt est pour ceux qui veulent tout le hot pot. Pour une carte de positionnement rapide, voir [En quoi OAW diffère](docs/COMPARISON.md).

---

## 🍲 Qu'y a-t-il dans le hot pot ? (v2.0.1)

| | Ingrédient | Ce qu'il fait dans v2 | Comment l'obtenir |
|---|---|---|---|
| 🧭 | **Cœur natif d'abord** | Un `AGENTS.md` court pour les contraintes non évidentes et les vraies commandes de vérification ; `CLAUDE.md` ne fait que l'importer. Pas de routeur, pas de lecture de démarrage obligatoire | par défaut |
| 🧾 | **Rappel de preuves (Context Hub)** | `context_hub.py memory recall` renvoie du JSON ou du texte borné avec emplacements de source, troncature et curseur de continuation. Les notes sont des preuves à vérifier contre le code actuel, jamais des instructions qui vous remplacent | par défaut |
| 🧩 | **Skills natifs** | Sept paquets `SKILL.md` EGM et sept OAW, avec une recette active explicitement sélectionnable. `--host codex\|claude\|both` installe `.agents/skills` et/ou `.claude/skills` depuis une source rédigée unique | sept EGM + quatre points d'entrée OAW par défaut ; bugbash/wiki/improve optionnels |
| 📚 | **Wiki LLM** | `wiki_sync.py` rend de façon déterministe `docs/raw/` dans `docs/knowledge/` et lint les liens, métadonnées et fraîcheur. C'est un rendu, pas un résumeur LLM | `--profile knowledge` |
| 🔬 | **Auto-amélioration pilotée par preuves** | Hypothèse + diff concret → cas fixes sur exécutions de base/candidate appariées → votre acceptation ou refus explicite. Les régressions, preuves manquantes ou modifiées bloquent l'acceptation ; rien n'est jamais appliqué automatiquement | `--with-improve` |
| 🛟 | **Cycle de vie sûr** | `init` protège le contenu existant ; `migrate` prévisualise par défaut et `--apply` conserve sauvegardes, reçus, retour arrière et propositions de conflit ; `doctor` signale la santé | toujours |
| 🔒 | **Écritures sûres** | Lecture-modification-écriture verrouillée, remplacement atomique et refus des symlinks/jonctions ou échappements de chemin | toujours |
| 📉 | **Sortie compacte** | Les budgets `search --compact` et `--max-chars` maintiennent la sortie des outils courte | par défaut |
| ✅ | **Porte de preuve** | `harness_check.py` : 9 groupes de vérification, chaque module de test requis, un nombre minimum de tests et [aucun saut inattendu](docs/CLI_Reference.md#repository-validation) ; CI sur Ubuntu, macOS et Windows avec Python 3.10 et 3.13 | ce dépôt |

### 🥄 Retiré du pot dans v2

| Retiré | Pourquoi |
|---|---|
| Routeur maître `CLAUDE.md` et ses voies | L'hôte décide lui-même quoi lire et découvre nativement les skills |
| `AI_CONTEXT.md`, `ROADMAP.md`, `VERSION.json` racine de remplacement | Les miroirs d'état sont devenus obsolètes. Ils ne sont plus créés ; vos fichiers existants sont conservés |
| Machine à états `do_not_rerun` | Les notes historiques sont de l'histoire, pas des restrictions d'exécution permanentes |
| Skills scannés par déclencheurs plats et dispatch « Skills-First » par mot-clé | Remplacé par la découverte native `SKILL.md` |
| Écritures de mémoire obligatoires, rapports de fin de session et rappels de revue des skills | La mémoire personnelle est désormais native ; n'enregistrez que les preuves projet réutilisables |
| Fichiers pointeurs Copilot / Cursor / Windsurf / Gemini | v2 cible Claude Code et Codex ; les anciens adaptateurs non modifiés passent en sauvegarde lors de la migration |
| Le titre « 86–87 % moins de contexte de démarrage » | Une comparaison v1 entre Markdown sélectionné et chargement de tout ; conservée comme historique, pas comme référence v2 |

---

## 🏗️ Architecture

**En fonctionnement** : l'hôte exécute l'agent. OAW apporte une politique courte, le runtime EGM épinglé, des skills natifs sélectionnables et de petits outils de bibliothèque standard qui lisent et écrivent les fichiers du projet.

```mermaid
flowchart TB
    subgraph HOST["Claude Code / Codex — agent loop, sessions, compaction, personal memory, permissions"]
        CL["CLAUDE.md<br/>@AGENTS.md"] --> AG["AGENTS.md<br/>short project policy"]
        SK["Native skill discovery<br/>.agents/skills · .claude/skills"]
    end
    SK --> E["oaw-evidence<br/>default"]
    SK --> W["oaw-wiki<br/>--profile knowledge"]
    SK --> I["oaw-improve<br/>--with-improve"]
    E --> CH["context_hub.py<br/>memory recall · add · get · search"]
    CH --> MEM[".agents/memory.md"]
    CH --> KN["docs/knowledge/"]
    W --> WS["wiki_sync.py<br/>build · refresh · lint"]
    RAW["docs/raw/<br/>source notes"] --> WS --> KN
    I --> IM["improvement.py<br/>propose · compare · decide"]
    IM --> IR[".oaw/improvements/<br/>hypothesis · diff · A/B evidence"]
    CH & WS & IM -.-> COM["oaw_common.py<br/>locks · atomic writes · path boundaries"]
```

**À l'installation et à la mise à niveau** : chaque écriture est prévisualisée, sauvegardée ou refusée.

```mermaid
flowchart LR
    NEW["New project"] --> INIT["oaw.py init<br/>--profile · --host · --with-improve"]
    OLD["v1 or older v2 project"] --> MIG["oaw.py migrate<br/>preview only"]
    MIG -->|"--apply"| APPLY["backups · receipts · rollback<br/>conflict proposals"]
    INIT --> MAN[".oaw/install.json<br/>managed file hashes"]
    APPLY --> MAN
    MAN --> DOC["oaw.py doctor<br/>healthy · unhealthy"]
```

### 🛡️ Trois principes porteurs (v2)

| Principe | Implémentation | Problème résolu |
|---|---|---|
| **Natif d'abord** | `AGENTS.md` court ; skills chargés à la demande ; pas de second runtime d'agent | Deux systèmes qui se disputent sessions, mémoire et contexte de démarrage |
| **Preuves, pas instructions** | Le rappel renvoie sources et révisions ; les notes sont vérifiées contre le code actuel ; le texte récupéré ne remplace jamais l'utilisateur | Notes obsolètes ou injectées qui dirigent l'agent |
| **Preuve avant promotion** | Les améliorations nécessitent un diff et des preuves A/B appariées ; les changements d'installateur passent la porte ; rien ne s'applique tout seul | Une « auto-amélioration » qui ne fait qu'accumuler des règles |

---

## 🔁 Ce qu'OAW ajoute au-dessus d'un hôte natif

v1 a été construit quand les agents de codage oubliaient tout entre les sessions. Aujourd'hui Claude Code et Codex lisent les fichiers d'instructions du projet, conservent leur propre mémoire et découvrent nativement les skills. La comparaison honnête n'est donc pas « avec ou sans OAW », mais « hôte natif seul » contre « hôte natif + OAW ».

| Quand l'agent a besoin… | Hôte natif seul | Hôte natif + OAW v2 |
|---|---|---|
| Des règles du projet et de vraies commandes de vérification | Lit son propre fichier d'instructions (`AGENTS.md` pour Codex, `CLAUDE.md` pour Claude Code) | Un seul `AGENTS.md` court partagé par les deux hôtes ; `CLAUDE.md` ne fait que l'importer |
| De vos préférences personnelles entre sessions | La mémoire propre de l'hôte, là où elle est activée | Laissé à l'hôte ; OAW n'ajoute rien ici volontairement |
| Pourquoi le projet a pris une décision | Mémoire personnelle ou historique de chat : pas dans le dépôt, pas partagé avec l'équipe ou l'autre hôte | Preuves projet dans le dépôt avec source, révision et portée ; `memory recall` renvoie des extraits bornés |
| Faire confiance à une vieille note | Au jugement de l'agent | Le skill de preuve indique de la vérifier contre le code actuel et de marquer les conclusions dépassées |
| Des mêmes skills dans les deux hôtes | Un dossier et une copie séparés par hôte | Une source rédigée installe `.agents/skills` et `.claude/skills` ; `doctor` les vérifie |
| D'une nouvelle règle ou d'un nouveau skill | Ajouté quand quelqu'un l'écrit | `oaw-improve` optionnel : un diff, des preuves A/B appariées et votre acceptation explicite |

> La comparaison H1 gelée d'OAW a utilisé 12 tâches dans un dépôt Python avec Claude Code + Opus 5.5 et Codex CLI + gpt-6.1-sol. Le verdict combiné était non concluant : la condition Codex remplissait les critères de bénéfice H1 ; la condition Claude n'a pas établi de bénéfice. Les tokens logiques totaux, y compris les lectures de cache et les sous-agents, étaient 2,58× la moyenne native pour Claude et 1,92× pour Codex, principalement en raison de gros changements. Ce sont des mesures H1, pas une affirmation générale d'économie de tokens. [Résultats H1](https://github.com/lihowfun/O-ALL-WANT/blob/268429d/records/v2.0.1-experiments/H1/RESULT.md).
>
> D45 conserve les valeurs par défaut comme décision produit ; la disposition FIXCHECK ci-dessus conserve M3/R1 et rétablit M1/M2/R2. FIXCHECK vérifie les réparations une fois sur des tâches de diagnostic et ne peut pas établir un verdict d'efficacité indépendant. La découverte native et les permissions restent dépendantes de l'hôte/version. [Plan de réparation](docs/plans/v2.0.1-release-path.md).

---

## ⚡ Démarrage rapide

Nécessite Python 3.10+ ; le runtime n'utilise que la bibliothèque standard. Depuis le checkout OAW :

```bash
python3 scripts/oaw.py init --target /path/to/project            # Codex skills (default)
python3 scripts/oaw.py init --target /path/to/project --host both
python3 scripts/oaw.py doctor --target /path/to/project
```

L'installation par défaut place un `AGENTS.md` court, l'import de compatibilité Claude, le runtime EGM épinglé complet avec sept points d'entrée natifs, les quatre points d'entrée OAW listés ci-dessus et Context Hub avec son assistant partagé. Elle ne crée pas de journal de mémoire, d'architecture de remplacement ni de workflow de session obligatoire. Le contenu existant différent est protégé.

Le localisateur de checkout optionnel hors du projet n'est écrit qu'avec `--remember-checkout`. Sa destination et son consentement sont décrits dans la [référence CLI](docs/CLI_Reference.md#optional-checkout-locator). Les installations par défaut le laissent inchangé.

Les capacités optionnelles s'ajoutent de façon additive à une installation existante :

```bash
python3 scripts/oaw.py init --target /path/to/project --profile knowledge   # wiki renderer + wiki skill
python3 scripts/oaw.py init --target /path/to/project --with-improve        # proof-gated improvements
```

Le raccourci Bash, exécuté depuis le projet cible, est `bash /path/to/O-ALL-WANT/install.sh`. Exemples : [minimal](example/minimal-project/) · [connaissance et amélioration](example/public-hybrid-demo/)

### 📂 Mettre à niveau un projet OAW existant

```bash
python3 scripts/oaw.py migrate --target /path/to/project           # preview only
python3 scripts/oaw.py migrate --target /path/to/project --apply   # backups + proposals
```

Les fichiers de framework connus non modifiés sont mis à jour. Les politiques et skills personnalisés deviennent des propositions et ne sont jamais écrasés. La mémoire, les connaissances, les notes brutes, `AI_CONTEXT.md`, `ROADMAP.md` et `VERSION.json` racine restent les vôtres. Examinez les propositions non résolues avant de considérer la migration terminée. Voir [UPGRADING](docs/UPGRADING.md).

### ➕ Ajoutez vos propres skills

```bash
python3 scripts/oaw.py add <GitHub URL | folder | name> ... --target /path/to/project   # one question, then installs
python3 scripts/oaw.py list --target /path/to/project                                   # what is installed, tested or not, how to remove
python3 scripts/oaw.py remove <name> --target /path/to/project                          # back to how it was before
```

Sans terminal, `add` imprime cette unique question et la commande qui y répond. Les hooks, serveurs MCP et scripts fournis ne s'installent qu'avec votre consentement ; rien de récupéré n'est exécuté. Voir la [Référence CLI](docs/CLI_Reference.md#your-own-skills-add-list-remove).

### 🔌 Hôtes

| Hôte | Fichier de politique | Dossier des skills |
|---|---|---|
| **OpenAI Codex** | `AGENTS.md` | `.agents/skills/` (`--host codex`, par défaut) |
| **Claude Code** | `CLAUDE.md` → `@AGENTS.md` | `.claude/skills/` (`--host claude`) |
| Les deux | même politique partagée | les deux dossiers depuis une source (`--host both`) |

OAW ne modifie pas silencieusement les paramètres de l'hôte. `doctor` signale séparément ce qui est supporté et ce qui est activé. Les tests de schéma locaux ne prouvent pas la découverte de skills en direct dans un hôte. Voir le [Guide des skills](docs/Skill_Guide.md).

---

## 🔧 CLI directe

Exécutez-les depuis un projet installé :

| Commande | Objectif |
|---|---|
| `python3 scripts/context_hub.py memory recall "cache decision" --json --max-chars 12000` | Rappel borné avec sources et continuation |
| `python3 scripts/context_hub.py memory add "[DECISION] Keep the cache local — evidence: docs/experiment.md"` | Enregistrer une preuve durable |
| `python3 scripts/context_hub.py get Cache_Decision` | Lire une page de connaissance |
| `python3 scripts/context_hub.py search "keyword" --compact` | Recherche de sujet sur une ligne |
| `python3 scripts/oaw_mode.py suggest` · `show deep` | Choisir light, standard ou deep depuis le diff (light par défaut ; EGM uniquement pour deep) |
| `python3 scripts/wiki_sync.py refresh Topic` · `lint` | Rendre et vérifier le wiki (profil knowledge) |
| `python3 scripts/improvement.py --help` | Proposer, comparer et décider des améliorations (`--with-improve`) |

Liste complète : [Référence CLI](docs/CLI_Reference.md) · [Guide d'auto-amélioration](docs/SELF_IMPROVEMENT.md)

---

## 🧪 Ajouter des skills via le pipeline d'intake (prototype v0)

Chaque skill qu'OAW reçoit désormais suit un processus officiel : repérage hebdomadaire ou un dépôt que vous nommez, un instantané scellé hors du projet qui n'est jamais exécuté, des vérifications statiques gratuites, un plan de test, des verdicts par composant (absorber, excréter ou retenir), votre approbation et un build nommé que vous pouvez restaurer en une étape. La page locale anime ce pipeline et place les actions de chaque étape dessus.

```bash
python3 scripts/catalog.py ui --target /path/to/project     # the animated pipeline on 127.0.0.1
python3 scripts/catalog.py menu --target /path/to/project   # the same stages and actions in a terminal
```

v0 planifie des tests payants et la revue Goldfish à contexte zéro mais ne les exécute pas ; ces étapes sont donc marquées comme planifiées et la qualité s'affiche toujours comme « non mesurée ». Le texte de skill orienté modèle nécessite un A/B comportemental avant d'être absorbé ; v0 retient donc chaque skill alimentaire au stade du verdict. Le processus, ce qui est automatisé aujourd'hui, comment l'opérer, les règles de sécurité et l'emplacement des données : [SKILL_INTAKE](docs/SKILL_INTAKE.md) (chinois traditionnel).

---

## 🐕 Auto-hébergement : le dépôt est son propre premier utilisateur

Les `AGENTS.md` et `CLAUDE.md` à la racine sont les copies de travail propres de l'équipe OAW, pas le modèle que vous installez. La version installable vit dans `templates/`, et les exemples générés sont vérifiés octet par octet contre l'installateur.

```bash
python3 scripts/harness_check.py
python3 scripts/sync_examples.py --write
```

Les quatre façons dont OAW mesure un harness ou un skill, et les règles qu'ils partagent, ouvrent le
[protocole de mesure](docs/EVAL_PROTOCOL.md) (chinois traditionnel).
Depuis un checkout source, la [comptabilité d'évaluation](docs/EVAL_LEDGER.md) rapporte
la couverture planifiée, les coûts des tentatives échouées et l'effort d'étude manquant, avec un pont optionnel vers le comparateur apparié existant. Il n'exécute aucun modèle et n'ajoute aucune règle de démarrage installée :

```bash
python3 scripts/eval_ledger.py report bundle.json --format markdown
```

Voir [CONTRIBUTING](CONTRIBUTING.md) et [CHANGELOG](CHANGELOG.md).

---

## Lignée des sources (debout sur les épaules de géants)

Versions exactes et statut d'utilisation : [registre des sources v2.0.1](docs/releases/2.0.1-sources.md).
EGM **0.1.0** à [`f0ba151b252c9abf1318d9fe857a43265d06de89`](https://github.com/google/elephant-goldfish-model/tree/f0ba151b252c9abf1318d9fe857a43265d06de89)
est inclus dans V2 et installé dans `.oaw/integrations/egm/` quand la recette sélectionne un skill EGM. Les fichiers d'exécution amont
conservent les octets exacts, la licence Apache-2.0 et les hachages individuels. Les adaptateurs de point d'entrée natif
sont documentés séparément dans le registre des sources.
Voir les [décisions de revue et de remplacement](docs/reviews/2026-10-29-pr4-egm.md).

Guides EGM fournis avec la source épinglée : [premiers pas](vendor/egm/docs/getting_started.md), [Codex](vendor/egm/docs/codex.md), [Claude](vendor/egm/docs/claude.md) et [environnements supportés](vendor/egm/docs/harnesses.md). Un projet installé les conserve sous `.oaw/integrations/egm/docs/` ; résolvez les liens des guides amont depuis ce répertoire.

**Influences conceptuelles historiques conservées dans v2** (les versions amont n'ont pas été
enregistrées ; ces liens sont des pointeurs de lecture, pas des dépendances d'exécution épinglées)

- 📉 **[andrewyng/context-hub](https://github.com/andrewyng/context-hub)** — l'architecture de `context_hub.py` : connaissance consultable, annotations, récupération
- 🧠 **[MemPalace](https://github.com/MemPalace/mempalace)** — le format d'entrée étiquetée de `.agents/memory.md`
- 📚 **[Wiki LLM style Karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)** — la séparation notes brutes contre wiki compilé derrière `docs/raw/` → `docs/knowledge/`
- ⚡ **[thin harness / fat skills (Garry Tan)](https://x.com/garrytan/status/2042925773300908103)** — une politique courte avec le travail poussé dans les skills, désormais des paquets natifs `SKILL.md`
- 🤝 **[RTK (rtk-ai/rtk)](https://github.com/rtk-ai/rtk)** — référence conceptuelle pour raccourcir la sortie des outils (`--compact`) ; OAW n'inclut pas RTK
- 🧰 **[Pi](https://github.com/earendil-works/pi)**, **[Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview)**, **[Hermes](https://hermes-agent.nousresearch.com/docs/)** — sortie d'outils bornée et frontières de cycle de vie ; leurs runtimes ne sont pas intégrés

**Plus utilisés dans v2**

- 🔄 **[self-improving-agent / ClawHub](https://clawhub.ai/skills/self-improver)** — le `do_not_rerun`, les rapports de fin de session et la journalisation des échecs de v1 provenaient de ce modèle ; v2 les a remplacés par des améliorations sous porte de preuve
- 🧠 La discipline de clôture de MemPalace — supprimée avec le workflow de session obligatoire ; seul son format d'entrée subsiste

Lecture approfondie : [Origines de l'architecture](docs/Architecture_Origins.md) · [Principes de conception](docs/Design_Principles.md)

## Licence

Licence MIT.
