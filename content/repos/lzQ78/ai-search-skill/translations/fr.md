<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/lzQ78/ai-search-skill) |
[Deutsch](https://zdoc.app/de/lzQ78/ai-search-skill) |
[English](https://zdoc.app/en/lzQ78/ai-search-skill) |
[Español](https://zdoc.app/es/lzQ78/ai-search-skill) |
[français](https://zdoc.app/fr/lzQ78/ai-search-skill) |
[日本語](https://zdoc.app/ja/lzQ78/ai-search-skill) |
[한국어](https://zdoc.app/ko/lzQ78/ai-search-skill) |
[Português](https://zdoc.app/pt/lzQ78/ai-search-skill) |
[Русский](https://zdoc.app/ru/lzQ78/ai-search-skill)

# AI Search Skill

AI Search Skill est une CLI locale d'orchestration de recherche multi-fournisseurs pour les agents d'IA.

Elle ne cherche pas à être un énième moteur de réponses de chatbot. Son rôle est de collecter des preuves : interroger plusieurs fournisseurs, récupérer les pages d'origine lorsque c'est possible, dédupliquer les URL, noter les sources, signaler les conflits simples et renvoyer un ensemble JSON stable qu'un agent peut utiliser pour rédiger une réponse sourcée.

Le projet est autonome. La racine du dépôt inclut `SKILL.md`, de sorte que le dépôt lui-même constitue le répertoire de la skill après installation.

L'installation du répertoire de la skill est distincte de l'installation du paquet Python. Le répertoire de la skill contient l'arborescence source, mais Python n'importe pas automatiquement les répertoires de skills Codex. Les commandes destinées à l'agent doivent être exécutées depuis la racine de la skill avec `python aisearch.py ...` ; `python -m aisearch ...` est destiné aux environnements où le paquet a été installé avec `python -m pip install -e .`.

## Pourquoi ce projet existe

Les agents d'IA ont souvent besoin d'informations externes à jour, mais la recherche web brute ne suffit pas. Les extraits de recherche peuvent être obsolètes, dupliqués, orientés par le fournisseur ou générés par un modèle. Ce projet sépare la récupération de la synthèse.

L'idée principale est simple :

1. Planifier la requête.
2. Rechercher via les meilleurs fournisseurs disponibles.
3. Récupérer les sources d'origine lorsque c'est possible.
4. Évaluer les preuves selon la pertinence, la fraîcheur, l'autorité et le signal du fournisseur.
5. Renvoyer du JSON, pas de la prose.

L'agent reste responsable de la réponse finale. `aisearch` fournit la couche de preuves en dessous.

## Ce qu'il fait

- Recherche multi-fournisseurs via Tavily, Brave, Exa, Jina et Perplexity.
- Récupération des pages d'origine via Firecrawl, Jina, Tavily, Exa et MinerU en option.
- Détection d'intention de requête pour les entrées factuelles, de statut, de comparaison, de tutoriel, exploratoires, d'actualités, de ressources, techniques, académiques et d'URL.
- Budgets de recherche basés sur des profils : `quick`, `balanced` et `deep`.
- Canonicalisation et déduplication des URL.
- Notation des sources avec mots-clés, fraîcheur, autorité, bonus de domaine, signal du fournisseur et bonus de récupération.
- Détection de conflits pour les désaccords simples d'année entre sources.
- Extraction des références de fils d'issues/PR GitHub.
- Sortie JSON stable pour les agents en aval.

Perplexity est traité comme `ai_synthesis`. Il peut fournir des pistes, mais ne suffit pas à lui seul pour des affirmations à haute confiance.

## Fournisseurs

| Fournisseur | Recherche | Récupération | Notes |
|---|---:|---:|---|
| Tavily | Oui | Oui | Web général et requêtes sensibles à la fraîcheur. |
| Brave | Oui | Non | Recherche web large. |
| Exa | Oui | Oui | Découverte technique, sémantique, académique et de ressources. |
| Firecrawl | Non | Oui | Solution de repli pour le scraping de pages. |
| Jina | Oui | Oui | La recherche nécessite `JINA_API_KEY` ; la récupération peut fonctionner sans clé. |
| Perplexity | Oui | Non | Synthèse IA uniquement ; traitée comme piste. |
| MinerU | Non | Oui | Solution de repli optionnelle pour les pages à forte friction. |

Les clés de fournisseur manquantes sont autorisées. Les fournisseurs sans identifiants sont ignorés sauf s'ils prennent en charge l'accès non authentifié.

## Structure du projet

```text
ai-search-skill/
├── SKILL.md                # Root skill entry for agent use
├── docs/
│   ├── ARCHITECTURE.md
│   └── INSTALL_SKILL.md
├── src/aisearch/
│   ├── cli.py              # Typer CLI entrypoint
│   ├── config.py           # Environment and provider configuration
│   ├── models.py           # Pydantic output contracts
│   ├── planner.py          # Intent detection, query expansion, budgets
│   ├── router.py           # Provider selection by intent
│   ├── orchestrator.py     # End-to-end research/search/fetch flow
│   ├── reader.py           # Page fetching and fallback order
│   ├── verifier.py         # Deduplication, confidence, conflict checks
│   ├── scoring.py          # Keyword/freshness/authority scoring
│   ├── thread_reader.py    # GitHub/thread reference extraction
│   └── providers/          # Provider adapters
├── examples/
│   └── research-output.example.json
├── tests/
└── pyproject.toml
```

Voir [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) pour la conception au niveau des modules.

## Installation

Python 3.11 ou plus récent est requis.

Pour une utilisation en tant que skill :

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
Copy-Item .env.example .env
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

Pour le développement et les tests :

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
python -m pip install -e .[dev]
Copy-Item .env.example .env
```

Sous macOS ou Linux :

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

`-e` signifie installation éditable. Cela lie l'arborescence source locale dans l'environnement Python, afin que les modifications de code prennent effet immédiatement. `[dev]` ajoute uniquement les dépendances de développement telles que `pytest`.

Exécutez depuis la racine du dépôt via le shim lorsque vous utilisez ceci comme skill d'agent :

```bash
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

Vous avez toujours besoin des dépendances Python de `pyproject.toml` dans votre environnement.

Renseignez uniquement les clés que vous souhaitez utiliser. Le modèle regroupe les variables par usage et marque toutes les clés de fournisseur comme optionnelles :

```env
# Search providers
TAVILY_API_KEY=
BRAVE_API_KEY=
EXA_API_KEY=
JINA_API_KEY=
PERPLEXITY_API_KEY=

# Content fetch and extraction
FIRECRAWL_API_KEY=
MINERU_API_TOKEN=

# Optional GitHub thread enrichment
GITHUB_TOKEN=

# Runtime controls
AISEARCH_REQUEST_TIMEOUT=30
AISEARCH_FETCH_CONCURRENCY=4
AISEARCH_MAX_THREAD_FETCHES=3

# Optional outbound proxy
# Use this when the agent process needs explicit public internet access through
# a local proxy, and the proxy is not enabled globally for child processes.
# HTTP_PROXY=http://127.0.0.1:7890
# HTTPS_PROXY=http://127.0.0.1:7890
# ALL_PROXY=http://127.0.0.1:7890
NO_PROXY=127.0.0.1,localhost
```

Vérifier l'état local des fournisseurs :

```bash
python aisearch.py doctor
```

## Utilisation comme Skill

Ce dépôt dispose d'un fichier `SKILL.md` à la racine. Après avoir cloné le dépôt et installé les dépendances Python, un agent peut utiliser le dépôt lui-même comme répertoire de skill. L'agent doit exécuter les commandes depuis cette racine de skill afin que `aisearch.py` puisse charger l'arborescence source locale et `.env`.

Flux minimal fonctionnel :

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

Exposez ensuite ce dépôt au système de skills de votre agent.

Installez l'ensemble du répertoire du dépôt, pas seulement `SKILL.md`. La skill appelle la CLI locale et a besoin de l'arborescence source et de `.env` à côté.

Voir [docs/INSTALL_SKILL.md](docs/INSTALL_SKILL.md) pour les chemins d'installation dans Cursor, Claude Code et Codex.

## Utilisation de la CLI

Lancer une recherche complète :

```bash
python aisearch.py research --query "latest Python release" --format json
```

Exécuter une requête de comparaison avec bonus de score explicite :

```bash
python aisearch.py research \
  --query "Bun vs Deno" \
  --intent comparison \
  --domain-boost github.com,deno.com,bun.sh \
  --format json
```

Rechercher une issue GitHub et extraire les références du fil :

```bash
python aisearch.py research \
  --query "https://github.com/owner/repo/issues/123" \
  --thread-depth 1 \
  --format json
```

Rechercher uniquement, sans récupération ni vérification :

```bash
python aisearch.py search \
  --query "AI search agents" \
  --providers tavily,brave,exa \
  --format json
```

Récupérer une URL :

```bash
python aisearch.py fetch --url "https://example.com" --format json
```

## Options de recherche

Les profils contrôlent le coût et la profondeur :

| Profil | Comportement |
|---|---|
| `quick` | Moins de fournisseurs, les 2 meilleures récupérations. |
| `balanced` | Par défaut, au maximum 4 fournisseurs de recherche, les 5 meilleures récupérations. |
| `deep` | Utilisation plus large des fournisseurs, les 10 meilleures récupérations. |

Options utiles :

| Option | Signification |
|---|---|
| `--intent auto|factual|status|comparison|tutorial|exploratory|news|resource|technical|academic` | Remplacer la détection automatique d'intention. |
| `--domain-boost github.com,docs.example.com` | Augmenter le score d'autorité pour les domaines sélectionnés. |
| `--thread-depth 0|1|2|3` | Suivre les références de fils. |
| `--max-thread-fetches 3` | Limiter les récupérations de fils. |
| `--content-fallback auto|off|mineru` | Contrôler l'extraction de repli. |

L'intention affecte l'expansion de requête, le routage des fournisseurs, la gestion de la fraîcheur et la notation des sources.

## Contrat de sortie

`research` renvoie du JSON avec cette structure de haut niveau :

```json
{
  "schema_version": "1.1",
  "query": "...",
  "profile": "balanced",
  "intent": "status",
  "plan": {},
  "confidence": "high",
  "claims": [],
  "sources": [],
  "conflicts": [],
  "thread_refs": [],
  "content_artifacts": [],
  "provider_runs": []
}
```

Champs importants :

| Champ | Signification |
|---|---|
| `plan` | Intention détectée, angles de requête générés, fraîcheur et budgets. |
| `sources` | Candidats de preuves dédupliqués. Privilégiez les sources récupérées aux extraits. |
| `claims` | Résumé minimal des preuves pour l'agent. Pas de prose finale. |
| `conflicts` | Conflits simples détectés entre sources. |
| `thread_refs` | Références trouvées dans les issues GitHub, PR ou pages de type fil. À traiter comme des pistes jusqu'à récupération. |
| `content_artifacts` | Sorties traçables d'extracteurs de repli tels que MinerU. |
| `provider_runs` | Statut, durée et erreurs par fournisseur. |

## Diagnostics de réponse

Lorsqu'un agent utilise cette skill, la réponse finale doit commencer par un bloc de diagnostic en chinois construit à partir de `provider_runs`, par exemple :

```text
AI Search Skill 使用情况：
- 状态：已使用
- 成功搜索：tavily, exa
- 成功抓取：firecrawl, tavily
- 跳过：brave 缺少 BRAVE_API_KEY；perplexity 缺少 PERPLEXITY_API_KEY
- 报错：jina search ConnectTimeout；firecrawl fetch 403
- 未使用：mineru
```

Si aucun fournisseur n'a renvoyé de preuve utilisable, l'agent doit l'indiquer explicitement avant de répondre :

```text
AI Search Skill 使用情况：
- 状态：已使用，但未获得可用证据
- 成功搜索：无
- 成功抓取：无
- 跳过：brave 缺少 BRAVE_API_KEY
- 报错：jina search ConnectTimeout
- 未使用：无
```

C'est intentionnel. Cela rend visibles à l'utilisateur les clés manquantes, les clés expirées, les échecs de fournisseurs et les recherches vides.

## Principes de conception

- Les preuves d'abord. La CLI renvoie des données structurées au lieu de rédiger la réponse finale.
- Les défaillances des fournisseurs sont isolées. Un fournisseur en échec ne doit pas faire échouer toute l'exécution.
- La synthèse par IA n'est pas une preuve. Les résultats de recherche générés par modèle sont traités comme une piste.
- La récupération des sources compte. Les extraits sont utiles, mais les pages récupérées ont plus de poids.
- Les contrats restent stables. Les nouveaux champs doivent être additifs lorsque c'est possible.
- Le fichier `SKILL.md` racine est le seul point d'entrée officiel de la skill.

## Tests

```bash
python -m pytest
```

La suite de tests couvre le routage du planificateur, les charges utiles des fournisseurs, le repli du lecteur, la vérification, le comportement de la CLI, la notation et l'extraction des références de fils.

Les tests avec fournisseurs en direct ne sont pas activés par défaut. Utilisez-les uniquement lors de l'ajout de véritables vérifications d'API :

```bash
RUN_LIVE_SEARCH_TESTS=1 python -m pytest
```

PowerShell :

```powershell
$env:RUN_LIVE_SEARCH_TESTS = "1"
python -m pytest
```

## Limites actuelles

- La détection de conflits est volontairement simple. Elle repère les désaccords d'année évidents, pas les contradictions complètes au niveau des affirmations.
- La prise en charge de MinerU est optionnelle et dépend d'un `MINERU_API_TOKEN` valide.
- L'extraction de fils se concentre d'abord sur les références d'issues/PR GitHub. HN, Reddit, V2EX et les pages génériques utilisent une extraction d'URL/références plus légère.
- La sortie est conçue pour les agents. Ce n'est pas un rapport lisible par l'humain par défaut.
