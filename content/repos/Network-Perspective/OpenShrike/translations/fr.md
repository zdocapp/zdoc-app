![OpenShrike logo](docs/openshrike-logo.png)

<div align="center">
  <a href="https://network-perspective.github.io/OpenShrike/"><img src="https://img.shields.io/badge/Website-5865F2?style=for-the-badge&logoColor=white" alt="Website"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike"><img src="https://img.shields.io/badge/VSCode-Add-5865F2?style=for-the-badge&logoColor=white" alt="VsCode"></a>
  <a href="https://www.npmjs.com/package/@networkperspective/openshrike"><img src="https://img.shields.io/badge/NPM-Install-5865F2?style=for-the-badge&logoColor=white" alt="NPM"></a>
  <a href="https://discord.gg/4MKThAVsy2"><img src="https://img.shields.io/badge/Discord-Join-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord"></a><br/>
  <a href="https://github.com/Network-Perspective/OpenShrike/releases/latest"><img src="https://img.shields.io/github/v/release/Network-Perspective/OpenShrike?style=for-the-badge&color=20B2AA" alt="Latest release"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/actions/workflows/release-bundles.yml"><img src="https://img.shields.io/github/actions/workflow/status/Network-Perspective/OpenShrike/release-bundles.yml?style=for-the-badge&label=build" alt="Build status"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/blob/main/LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-20B2AA?style=for-the-badge" alt="MIT License"></a>
  <br/>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=zh">中文</a>
</div>

## Transformez les bonnes pratiques d'ingénierie en revues de code automatisées et prévisibles

La génération de code est rapide. La revue de code est le nouveau goulot d'étranglement. Les LLM produisent des pull requests en quelques minutes ; les relire en profondeur prend toujours des heures. Les équipes sont soit submergées par les revues, soit basculent en mode YOLO — et les outils existants ne comblent pas ce fossé. Les linters détectent la syntaxe. Les tests unitaires vérifient le comportement. L'objectif d'OpenShrike est de vérifier systématiquement qu'une modification respecte les décisions d'architecture, les pratiques de sécurité et les standards d'ingénierie définis par votre équipe.

OpenShrike est un outil de revue de code auto-hébergé et axé sur la sécurité qui comble ce fossé. Vos standards vivent dans le dépôt sous forme de vérifications et de politiques Markdown versionnées dans [best_practices/](best_practices/). `shrike init` déploie les politiques sélectionnées sous forme de fichiers Markdown locaux dans `.openshrike/checks/`, afin que les vérifications réellement exécutées puissent être relues en revue de code et modifiées ou étendues par les mainteneurs. OpenShrike exécute ensuite ces vérifications locales avec [OpenCode](https://github.com/sst/opencode) et produit des constats accompagnés de preuves, de justifications et de remédiations — en local ou en CI, avec le fournisseur de LLM de votre choix.

> **Fonctionnement :** OpenShrike est la couche de politiques, pas le moteur d'exécution du modèle. Il orchestre [OpenCode](https://github.com/sst/opencode) pour exécuter vos vérifications locales sur un diff, puis normalise les résultats dans un rapport structuré. Vous fournissez le modèle (voir [Sécurité et confidentialité](#sécurité-et-confidentialité)).

### Extension VS Code — [installer depuis le marketplace](https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike)
![scan screenshot](docs/vscode.png)

### Application terminal — instructions d'installation ci-dessous
![scan screenshot](docs/scan-screenshot.png)

## Pourquoi OpenShrike

- **Des vérifications prévisibles.** Vous savez exactement ce qui est vérifié sur chaque PR, et non ce qu'un prompt `/review` libre a décidé d'examiner cette fois-ci.
- **Des exigences en Markdown.** Les standards vivent dans le dépôt, versionnés et auditables — aucun DSL propriétaire, aucun tableau de bord externe.
- **Au-delà des linters et des tests.** Appliquez les frontières architecturales, la discipline de test, la validation aux frontières, l'hygiène des secrets, les délais d'expiration et l'annulation, l'observabilité et la sécurité des API.
- **Correction automatique par agents.** `shrike fix` lance un agent pour corriger les vérifications en échec avant qu'une PR n'atteigne un relecteur humain.
- **BYOK.** Apportez votre propre clé et votre modèle — OpenAI, Anthropic, Bedrock, Azure, Ollama, LMStudio et tout autre fournisseur pris en charge par OpenCode.
- **Auto-hébergé.** Fonctionne en local ou en CI avec les runtimes `native` et `docker`. Avec un modèle local, rien ne quitte votre machine ; avec un fournisseur hébergé, seuls le diff et les définitions de vérification que vous choisissez d'envoyer sont transmis à ce fournisseur avec votre propre clé. Voir [Sécurité et confidentialité](#sécurité-et-confidentialité).

## Installation

Prérequis : [Node.js 22+](https://nodejs.org/en/download).

Installer la CLI via npm :

```bash
npm install -g @networkperspective/openshrike
```

Installer l'extension VS Code :

```bash
code --install-extension networkperspective.openshrike
```

Ou installer le dernier bundle depuis les releases GitHub :

```bash
curl -fsSL https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install | bash
```

Sous Windows PowerShell :

```powershell
irm https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install.ps1 | iex
```

> Rediriger un script d'installation vers votre shell exécute du code distant. Si cela n'est pas acceptable dans votre environnement, privilégiez l'installation npm ci-dessus ou [compilez depuis les sources](#compiler-depuis-les-sources) après avoir examiné le dépôt.

## Workflow simple

En supposant que `shrike` soit dans votre `PATH`. Si vous exécutez directement depuis ce dépôt, utilisez `./shrike` à la place.

```bash
shrike init
shrike scan
```

- `shrike init` est interactif. Il détecte le projet, aide à configurer l'accès au fournisseur d'IA, vous laisse choisir les valeurs par défaut, écrit `.openshrike/project.json`, `.openshrike/opencode.json` et initialise `.openshrike/checks/`.
- `shrike scan` utilise automatiquement ces paramètres enregistrés et lit les vérifications Markdown depuis `.openshrike/checks/`. Par défaut, il analyse les modifications non commitées dans le dépôt courant. S'il n'y a aucune modification non commitée, un simple `shrike scan` demande s'il faut exécuter une analyse complète du dépôt à la place.
- Relancez `shrike init` lorsque vous souhaitez initialiser des vérifications à partir d'autres politiques ou modifier le modèle, le mode d'exécution ou le parallélisme par défaut.

## Ce qui est vérifié

Les politiques OpenShrike sont des ensembles de vérifications couvrant notamment :

- les frontières d'architecture et de dépendances,
- des tests couvrant le comportement et déterministes,
- la validation aux frontières et l'hygiène des secrets,
- les budgets de temps, les tentatives (retries) et l'annulation,
- la déployabilité, les signaux de santé et l'observabilité,
- la sécurité des API et de la mise en forme des données.

La bibliothèque fournie est documentée dans [best_practices/README.md](best_practices/README.md). L'objectif n'est pas de dupliquer les linters, mais d'appliquer les pratiques qui gardent réellement les systèmes sûrs, maintenables, observables et fiables.

## Politique d'exemple : baseline shared foundation

Les politiques sont simplement des groupes de vérifications. La [baseline shared foundation](best_practices/policies/baseline-shared-foundation.md) est le socle multi-langages que `shrike init` déploie par défaut — 19 vérifications à fort signal, indépendantes du langage, qui offrent à un nouveau dépôt une couverture pertinente sans adopter toute la bibliothèque d'un coup :

**Sécurité**
- [`sec-006`](best_practices/checks/shared/sec/sec-006-boundary-auth-and-principal-scoping.md) — Les opérations protégées appliquent l'authentification, l'autorisation et le périmètre du principal à la frontière.
- [`bp-sec-001`](best_practices/checks/shared/sec/bp-sec-001-boundary-input-validation.md) — Les entrées externes sont validées aux frontières de confiance.
- [`bp-sec-004`](best_practices/checks/shared/sec/bp-sec-004-sensitive-data-not-emitted-to-logs-or-traces.md) — Les données sensibles ne sont pas émises dans les journaux ou les traces.
- [`sec-008`](best_practices/checks/shared/sec/sec-008-public-responses-do-not-leak-secrets-or-internals.md) — Les erreurs visibles par le client, les URL et les réponses publiques ne divulguent ni secrets ni détails internes.

**Fiabilité**
- [`bp-rel-001`](best_practices/checks/shared/rel/bp-rel-001-outbound-dependencies-have-explicit-time-budgets.md) — Les dépendances sortantes disposent de budgets de temps explicites.
- [`bp-rel-002`](best_practices/checks/shared/rel/bp-rel-002-retries-are-bounded-deliberate-and-safe.md) — Les tentatives sont bornées, délibérées et sûres pour l'opération.
- [`rel-006`](best_practices/checks/shared/rel/rel-006-retried-or-redelivered-work-is-idempotent-or-deduplicated.md) — Le travail réessayé ou relivré est idempotent ou dédupliqué.
- [`rel-017`](best_practices/checks/shared/rel/rel-017-side-effects-run-after-durable-commit.md) — Les effets de bord et les tâches en aval ne s'exécutent qu'après une validation durable.
- [`rel-008`](best_practices/checks/shared/rel/rel-008-overload-work-and-resource-consumption-are-bounded.md) — Le travail susceptible de provoquer une surcharge et la consommation de ressources sont bornés.

**Architecture**
- [`bp-arch-001`](best_practices/checks/shared/arch-core/bp-arch-001-modules-depend-through-explicit-reviewable-seams.md) — Les modules dépendent les uns des autres via des interfaces explicites et auditables.
- [`bp-arch-002`](best_practices/checks/shared/arch-core/bp-arch-002-dependency-direction-follows-the-architecture-instead-of-bypassing-it.md) — Le sens des dépendances suit l'architecture au lieu de la contourner.

**API**
- [`api-004`](best_practices/checks/shared/api/api-004-retried-mutating-operations-idempotent-end-to-end.md) — Les opérations de mutation réessayées sont idempotentes de bout en bout.
- [`api-009`](best_practices/checks/shared/api/api-009-published-api-contracts-backward-compatible.md) — Les contrats d'API publiés restent rétrocompatibles au sein d'une même version.
- [`bp-api-001`](best_practices/checks/shared/api/bp-api-001-machine-readable-error-contracts.md) — Les API externes renvoient des contrats d'erreur lisibles par machine.

**Données**
- [`data-011`](best_practices/checks/shared/data/data-011-durable-state-mutations-are-atomic-rollback-safe-and-concurrency-correct.md) — Les mutations d'état durable sont atomiques, sûres en cas de rollback et correctes face à la concurrence.

**Opérations**
- [`ops-022`](best_practices/checks/shared/ops/ops-022-configuration-is-semantically-validated-before-apply.md) — La configuration est validée sémantiquement avant d'être appliquée.
- [`bp-ops-001`](best_practices/checks/shared/ops/bp-ops-001-meaningful-health-signals.md) — Les services exposent des signaux de santé significatifs.
- [`ops-017`](best_practices/checks/shared/ops/ops-017-per-unit-production-telemetry-is-structured-and-complete.md) — La télémétrie de production par unité est structurée et complète.
- [`ops-018`](best_practices/checks/shared/ops/ops-018-cross-boundary-work-preserves-correlation-and-dependency-attribution.md) — Le travail traversant les frontières préserve la corrélation et l'attribution des dépendances.

Ce n'est qu'une politique parmi d'autres. Parcourez l'ensemble des vérifications et politiques — y compris les socles par langage — dans la **[bibliothèque de bonnes pratiques](https://openshrike.networkperspective.ai/library/)**.

### À quoi ressemble un constat

Chaque vérification exécutée produit un résultat structuré. Une vérification en échec ressemble à ceci (à titre d'exemple) :

```text
SEC-INPUT-VALIDATION  v3   status: fail   confidence: HIGH

evidence:     src/api/orders.ts:42 — request body passed to the handler
              without validation before reaching the persistence layer.
rationale:    External input crosses a trust boundary unvalidated, which is a
              direct injection and data-integrity risk.
remediation:  Validate and type the request body at the boundary (e.g. a schema
              parser) before it is used downstream.
```

Les vérifications renvoient `pass`, `fail` ou `unknown`. `unknown` est utilisé lorsqu'une règle ne s'applique pas au diff ou que les preuves sont trop faibles pour justifier un `fail` — OpenShrike privilégie `unknown` aux faux positifs.

## Référence des commandes

Chaque commande dispose d'un drapeau `--help` avec la liste complète des options. Les exemples ci-dessous couvrent les cas courants.

### `shrike init`

Initialise de manière interactive les paramètres par défaut de Shrike dans le répertoire local `.openshrike`.

```bash
shrike init           # first-time setup
shrike init --force   # re-seed and overwrite existing files
shrike init --help    # full reference
```

### `shrike scan`

Exécute une vérification ou un ensemble de politiques sur un dépôt. Après `shrike init`, un simple `shrike scan` utilise les paramètres enregistrés dans `.openshrike/project.json` et exécute les vérifications Markdown dans `.openshrike/checks/`.

```bash
shrike scan                          # use saved defaults on uncommitted changes
shrike scan --scope branch \
  --target main                      # scan the current branch vs. main
shrike scan --scope pr \
  --target develop...HEAD            # PR-style diff scan
shrike scan --scope full             # scan the whole repository
shrike scan --policy baseline-lang-csharp # run a specific policy
shrike scan --runtime docker         # run in an ephemeral container
shrike scan --help                   # full reference
```

### `shrike fix`

Corrige les vérifications en échec une par une et les revérifie. Utile pour traiter la longue traîne des violations mécaniques avant une revue humaine.

```bash
shrike fix                # fix using saved defaults
shrike fix --last-scan    # reuse .openshrike/last-scan.json instead of rescanning
shrike fix --scope branch \
  --target main           # fix changes on the current branch vs. main
shrike fix --help         # full reference
```

## Sortie et codes de retour

- `--output markdown` est la valeur par défaut et produit des rapports et messages d'erreur lisibles par l'humain.
- `--output json` produit des rapports et enveloppes d'erreur lisibles par machine.

Les analyses sans interface (`shrike scan --no-ui`) enregistrent également une revue de PR dans `.openshrike/review.md` et `.openshrike/review.json`. La sortie Markdown inclut la revue ; la sortie JSON sur stdout reste le rapport d'analyse d'origine. Une analyse native comportant des vérifications en échec effectue une requête supplémentaire au modèle configuré en utilisant le Markdown d'analyse enregistré. Les analyses Docker, les analyses sans échec et les synthèses échouées utilisent un résumé local à la place. `--last-scan` rejoue la sortie enregistrée sans appeler le modèle.
- Code de retour `0` : aucune vérification en échec.
- Code de retour `1` : erreur de commande ou d'exécution.
- Code de retour `2` : une ou plusieurs vérifications en échec.

## Sécurité et confidentialité

OpenShrike est auto-hébergé et stocke sa configuration et ses vérifications dans votre dépôt sous `.openshrike/`. Deux points méritent d'être explicités :

- **Votre fournisseur de modèle voit ce que vous lui envoyez.** OpenShrike fonctionne en mode BYOK. Lorsque vous configurez un fournisseur hébergé (OpenAI, Anthropic, Bedrock, Azure, …), le diff examiné et les définitions de vérification pertinentes sont envoyés à l'API de ce fournisseur avec votre propre clé et selon sa politique de données. Pour une revue entièrement locale où rien ne quitte la machine, configurez un modèle local tel qu'Ollama ou LMStudio.
- **Le runtime `docker` isole l'exécution, pas la sortie réseau.** Il exécute les vérifications dans un conteneur éphémère ; il n'empêche pas à lui seul l'appel au modèle d'atteindre un fournisseur hébergé.

Pour signaler un problème de sécurité, veuillez consulter [SECURITY.md](SECURITY.md). <!-- TODO: add SECURITY.md with a contact/process -->

## Compiler depuis les sources

Prérequis : [Node.js 22+](https://nodejs.org/en/download).

```bash
npm install
npm run build
scripts/install-local.sh --source ./shrike --link
```

Si `~/.local/bin` n'est pas dans votre `PATH`, ajoutez-le dans votre profil shell. `shrike init` attend un terminal interactif.

### Développement

```bash
npm run dev -- scan --policy baseline-lang-csharp --path .
npm run build
npm run typecheck
npm test
```

Le lanceur `./shrike` utilise `tsx src/cli.ts` lorsqu'il est disponible et se rabat sur `dist/cli.js`.

Conservez la logique partagée d'analyse, de correction et de configuration dans `src/lib`. La CLI relie `src/commands` à l'interface Ink dans `src/ui` ; les workers sans interface ignorent l'UI. L'extension VS Code dans `src/vscode` utilise directement la bibliothèque, et non la CLI. Exécutez `npx vitest run tests/architecture.test.ts` pour vérifier les imports et les cycles.

### Publier un bundle

Créer un bundle local du framework :

```bash
scripts/publish.sh
```

Installer depuis le bundle du framework publié :

```bash
scripts/install-local.sh --source .artifacts/publish/framework
```

## Contribuer

Les issues et pull requests sont les bienvenues. Si vous ajoutez ou modifiez des vérifications, consultez les règles de rédaction dans [best_practices/README.md](best_practices/README.md).

## Licence

Publié sous la [Licence MIT](LICENSE).
