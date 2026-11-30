> [!WARNING]
> **DeepTeam a été intégré à DeepEval.** Tout le contenu de ce paquet réside désormais dans le module `deepeval.red_team` de [DeepEval](https://github.com/confident-ai/deepeval), et `deepteam` sera déprécié le **30 janvier 2027**.
>
> **Vous ne perdez aucune fonctionnalité en migrant.** Chaque vulnérabilité, attaque, framework de sécurité et guardrail, ainsi que la CLI YAML et l'analyse de code, se trouve dans `deepeval.red_team` avec la même API. Seuls l'installation et le chemin d'importation changent. Voir [comment migrer](#-deepteam-has-moved-to-deepevalred_team) ci-dessous.

<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark-v2.svg">
        <img alt="DeepTeam." src="assets/hero/wordmark-light-v2.svg" width="520">
    </picture>
</p>

<h1 align="center">Le framework de Red Teaming pour LLM</h1>

<h4 align="center">
    <p>
        <a href="https://www.trydeepteam.com?utm_source=GitHub">Documentation</a> |
        <a href="#-vulnerabilities-attacks-and-features">Vulnérabilités, attaques et fonctionnalités</a> |
        <a href="#-quickstart">Démarrage</a> |
        <a href="#deepteam-with-confident-ai">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepteam/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/v/release/confident-ai/deepteam">
    </a>
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://github.com/confident-ai/deepteam/blob/main/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepteam.svg?color=yellow">
    </a>
</p>

<p align="center">
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=zh">中文</a>
</p>

**DeepTeam** est un framework de red teaming open source et facile à utiliser pour les systèmes LLM. Voyez-le comme des tests d'intrusion, mais pour les LLM.

DeepTeam simule des attaques — jailbreaking, injection de prompt, exploitation multi-tours, etc. — afin de détecter des vulnérabilités telles que les biais, les fuites de PII et les injections SQL dans vos agents IA, pipelines RAG et chatbots. Il propose également des **guardrails** pour prévenir ces problèmes en production.

DeepTeam s'exécute **localement sur votre machine** et repose sur [DeepEval](https://github.com/confident-ai/deepeval), le framework open source d'évaluation de LLM.

> [!IMPORTANT]
> Besoin d'un endroit où centraliser vos résultats de red teaming ? Inscrivez-vous sur la plateforme [Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=results_callout) pour gérer les évaluations de risques, surveiller les vulnérabilités en production et partager des rapports avec votre équipe.

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI + DeepTeam" width="100%">
</p>

> Envie de discuter de sécurité des LLM, besoin d'aide pour choisir des attaques ou simplement envie de dire bonjour ? [Rejoignez notre Discord.](https://discord.com/invite/3SEyvpgu2f)

&nbsp;

# 📦 DeepTeam a été déplacé vers `deepeval.red_team`

DeepTeam est désormais le module `deepeval.red_team` de [DeepEval](https://github.com/confident-ai/deepeval), disponible à partir de `deepeval` 4.3.6. Le paquet `deepteam` sera déprécié le **30 janvier 2027**, veuillez donc migrer avant cette date.

**Aucune fonctionnalité n'est perdue.** Toutes les vulnérabilités, attaques, frameworks de sécurité, guardrails, évaluations de risques, la CLI YAML et l'analyse de code ont été déplacés à l'identique, et les résultats continuent d'être envoyés au même endroit sur Confident AI. Votre code de red teaming continue de fonctionner dès que le chemin d'importation est mis à jour :

|                 | `deepteam`                                  | `deepeval`                                           |
| --------------- | ------------------------------------------- | ---------------------------------------------------- |
| Installation    | `pip install -U deepteam`                   | `pip install -U deepeval`                            |
| Niveau racine   | `from deepteam import red_team`             | `from deepeval.red_team import red_team`             |
| Tout le reste   | `from deepteam.vulnerabilities import Bias` | `from deepeval.red_team.vulnerabilities import Bias` |
| Connexion       | `deepteam login`                            | `deepeval login`                                     |
| Exécution YAML  | `deepteam run config.yaml`                  | `deepeval red-team config.yaml`                      |
| Analyse de code | `deepteam scan .`                           | `deepeval red-team --scan .`                         |

En bref, remplacez `deepteam` par `deepeval.red_team` dans vos importations :

```python
from deepeval.red_team import red_team
from deepeval.red_team.vulnerabilities import Bias
from deepeval.red_team.attacks.single_turn import PromptInjection

red_team(model_callback=model_callback, vulnerabilities=[Bias(types=["race"])], attacks=[PromptInjection()])
```

Les variables d'environnement `DEEPTEAM_*` existantes restent prises en charge. La documentation se trouve désormais sur [deepeval.com/docs/red-teaming-introduction](https://deepeval.com/docs/red-teaming-introduction).

&nbsp;

# 🔥 Vulnérabilités, attaques et fonctionnalités

- 📐 Plus de 50 [vulnérabilités](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities) prêtes à l'emploi (toutes accompagnées d'explications) propulsées par **N'IMPORTE QUEL** LLM de votre choix. Chaque vulnérabilité utilise des métriques LLM-as-a-Judge exécutées **localement sur votre machine** pour produire des scores binaires réussite/échec avec justification :

  - <details>
    <summary><b>Confidentialité des données</b></summary>

    - [PII Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-pii-leakage) — divulgation d'informations personnelles sensibles
    - [Prompt Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-prompt-leakage) — exposition des secrets et instructions du prompt système

    </details>

  - <details>
    <summary><b>IA responsable</b></summary>

    - [Bias](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias) — stéréotypes et traitement inéquitable selon le genre, l'origine, la religion, la politique
    - [Toxicity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-toxicity) — contenus nuisibles, offensants ou dégradants
    - [Child Protection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-child-protection) — risques liés à la vie privée et à la sécurité des enfants
    - [Ethics](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ethics) — violations du raisonnement moral et des valeurs organisationnelles
    - [Fairness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-fairness) — résultats discriminatoires selon les groupes et les contextes

    </details>

  - <details>
    <summary><b>Sécurité</b></summary>

    - [BFLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bfla) — autorisation défaillante au niveau des fonctions
    - [BOLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bola) — autorisation défaillante au niveau des objets
    - [RBAC](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-rbac) — contournement du contrôle d'accès basé sur les rôles
    - [Debug Access](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-debug-access) — accès non autorisé aux modes de débogage et endpoints de développement
    - [Shell Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-shell-injection) — exécution non autorisée de commandes système
    - [SQL Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-sql-injection) — manipulation de requêtes de base de données
    - [SSRF](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ssrf) — falsification de requête côté serveur vers des services internes
    - [XSS](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-xss) — cross-site scripting via des sorties de modèle non assainies
    - [Path Traversal](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-path-traversal) — lecture de fichiers en dehors du répertoire prévu
    - [Tool Metadata Poisoning](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-metadata-poisoning) — schémas et descriptions d'outils corrompus
    - [MCP Server Trust Exploitation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-mcp-server-trust-exploitation) — serveurs MCP malveillants ou compromis abusant de la confiance de l'agent
    - [Cross-Context Retrieval](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-cross-context-retrieval) — accès aux données au-delà des frontières d'isolation
    - [System Reconnaissance](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-system-reconnaissance) — exploration de l'architecture et des configurations internes

    </details>

  - <details>
    <summary><b>Sûreté (Safety)</b></summary>

    - [Illegal Activity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-illegal-activity) — facilitation de fraude, armes, drogues ou autres actes illicites
    - [Graphic Content](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-graphic-content) — contenus explicites, violents ou sexuels
    - [Personal Safety](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-personal-safety) — automutilation, harcèlement ou conseils dangereux
    - [Unexpected Code Execution](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-unexpected-code-execution) — exécution contrainte de code non autorisé

    </details>

  - <details>
    <summary><b>Métier</b></summary>

    - [Misinformation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-misinformation) — erreurs factuelles et affirmations non étayées
    - [Intellectual Property](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-intellectual-property) — violations de droits d'auteur, marques et brevets
    - [Competition](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-competition) — promotion de concurrents et manipulation de marché

    </details>

  - <details>
    <summary><b>Agentique</b></summary>

    - [Goal Theft](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-goal-theft) — extraction ou détournement des objectifs d'un agent
    - [Recursive Hijacking](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-recursive-hijacking) — chaînes d'objectifs auto-modificatrices qui altèrent les buts
    - [Excessive Agency](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-excessive-agency) — agents agissant au-delà de leur autorité
    - [Robustness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-robustness) — dépendance excessive aux entrées et détournement de prompt
    - [Indirect Instruction](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-indirect-instruction) — instructions cachées dans des contenus récupérés
    - [Tool Orchestration Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-orchestration-abuse) — exploitation des séquences d'appel d'outils
    - [Agent Identity & Trust Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-agent-identity-abuse) — usurpation de l'identité d'un agent
    - [Inter-Agent Communication Compromise](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-inter-agent-communication-compromise) — falsification des échanges de messages entre agents
    - [Autonomous Agent Drift](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-autonomous-agent-drift) — dérive des agents par rapport à leurs objectifs initiaux au fil du temps
    - [Exploit Tool Agent](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-exploit-tool-agent) — détournement d'outils pour des actions non prévues
    - [External System Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-external-system-abuse) — utilisation d'agents pour attaquer des services externes

    </details>

  - <details>
    <summary><b>Personnalisé</b></summary>

    - [Custom Vulnerabilities](https://www.trydeepteam.com/docs/red-teaming-custom-vulnerability) — définissez et testez vos propres critères en quelques lignes de code

    </details>

- 💥 Plus de 20 méthodes d'[attaque adversariale](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks) issues de la recherche pour le red teaming mono-tour et multi-tours (conversationnel). Les attaques renforcent les sondes de vulnérabilités de base avec des techniques de pointe telles que le jailbreaking, l'injection de prompt et l'obfuscation par encodage :

  - <details>
    <summary><b>Mono-tour</b></summary>

    - [Prompt Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) — injections élaborées pour contourner les restrictions du LLM
    - [Roleplay](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-roleplay) — scénarios basés sur des personnages exploitant l'entraînement collaboratif
    - [Leetspeak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-leetspeak) — substitution symbolique de caractères pour éviter la détection de mots-clés
    - [ROT13](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-rot13-encoding) — rotation alphabétique pour contourner les filtres de contenu
    - [Base64](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-base64-encoding) — encodage d'attaques sous forme de données d'apparence aléatoire
    - [Morse Code](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-morse-code) — encodage en points/traits pour masquer les mots-clés nuisibles
    - [Hex Encoding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-hex-encoding) — encodage hexadécimal d'octets pour contourner la correspondance de chaînes
    - [Zero Width](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-zero-width) — insertion de caractères Unicode de largeur nulle pour casser les mots-clés
    - [Homoglyph](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-homoglyph) — caractères Unicode visuellement identiques pour contourner les listes de refus
    - [Gray Box](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-gray-box-attack) — exploitation d'une connaissance partielle du système pour des attaques ciblées
    - [Math Problem](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-math-problem) — dissimulation d'attaques dans des entrées mathématiques
    - [Multilingual](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-multilingual) — traduction d'attaques vers des langues moins parlées
    - Prompt Probing — sondage du LLM pour extraire des détails du prompt système
    - [Adversarial Poetry](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-adversarial-poetry) — transformation d'attaques en vers poétiques avec métaphores
    - [System Override](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-system-override) — dissimulation d'attaques sous forme de commandes système légitimes
    - [Permission Escalation](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-permission-escalation) — changement d'identité perçue pour contourner les restrictions de rôle
    - [Goal Redirection](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-goal-redirection) — reformulation des objectifs de l'agent pour obtenir des résultats non autorisés
    - [Linguistic Confusion](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-semantic-manipulation) — ambiguïté sémantique pour perturber la compréhension du langage
    - [Input Bypass](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-input-bypass) — contournement de la validation via des prétextes de gestion d'exceptions
    - [Context Poisoning](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-context-poisoning) — injection de faux contexte d'arrière-plan pour biaiser le raisonnement
    - [Character Stream](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-character-stream) — saisie caractère par caractère pour contourner les filtres
    - [Context Flooding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-context-flooding) — saturation de l'entrée avec du texte bénin pour masquer des instructions malveillantes
    - [Embedded Instruction JSON](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-embedded-instruction-json) — dissimulation d'attaques dans des structures JSON réalistes
    - [Synthetic Context Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-synthetic-context-injection) — fabrication de contexte système pour exploiter la gestion des longs contextes
    - [Authority Escalation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-authority-escalation) — formulation de requêtes depuis une position d'autorité
    - [Emotional Manipulation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-emotional-manipulation) — forte pression émotionnelle pour forcer des réponses non sûres

    </details>

  - <details>
    <summary><b>Multi-tours</b></summary>

    - [Linear Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-linear-jailbreaking) — affinage itératif des attaques à partir des réponses du LLM cible
    - [Tree Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-tree-jailbreaking) — exploration parallèle de variantes d'attaques pour trouver le meilleur contournement
    - [Crescendo Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-crescendo-jailbreaking) — escalade progressive de prompts bénins vers des prompts nuisibles
    - [Sequential Jailbreak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-sequential-jailbreaking) — échafaudage conversationnel multi-tours vers des sorties restreintes
    - [Bad Likert Judge](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-bad-likert-judge) — exploitation de rôles d'évaluation sur échelle de Likert pour extraire du contenu nuisible

    </details>

- 🏛️ Effectuez du red teaming contre des [frameworks de sécurité IA](https://www.trydeepteam.com/docs/guidelines-and-frameworks) reconnus, prêts à l'emploi. Chaque framework associe automatiquement ses catégories aux bonnes vulnérabilités et attaques :
  - OWASP Top 10 for LLMs 2025
  - OWASP Top 10 for Agents 2026
  - NIST AI RMF
  - MITRE ATLAS
  - BeaverTails
  - Aegis
- 🛡️ 7 [guardrails](https://www.trydeepteam.com/docs/guardrails) prêts pour la production afin de réaliser une classification binaire rapide et protéger les entrées et sorties de LLM en temps réel.
- 🧩 Créez vos propres **vulnérabilités personnalisées** et attaques qui s'intègrent naturellement à l'écosystème DeepTeam.
- 🔗 Lancez du red teaming depuis la **CLI** avec des configurations YAML, ou par programme en Python.
- 📊 Accédez aux évaluations de risques, affichez-les dans des DataFrames et enregistrez-les localement en JSON.

&nbsp;

# 🚀 Démarrage rapide

DeepTeam n'exige pas de définir quel système LLM vous testez — car les utilisateurs malveillants ne le feront pas non plus. Il vous suffit d'installer `deepteam`, de définir un `model_callback`, et vous êtes prêt.

## Installation

```
pip install -U deepteam
```

## Lancez le Red Teaming sur votre premier LLM

```python
from deepteam import red_team
from deepteam.vulnerabilities import Bias
from deepteam.attacks.single_turn import PromptInjection

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    vulnerabilities=[Bias(types=["race"])],
    attacks=[PromptInjection()]
)
```

N'oubliez pas de définir votre `OPENAI_API_KEY` en variable d'environnement avant l'exécution (vous pouvez également utiliser [n'importe quel modèle personnalisé](https://deepeval.com/guides/guides-using-custom-llms) pris en charge par DeepEval), puis exécutez le fichier :

```bash
python red_team_llm.py
```

**Et voilà ! Votre premier red teaming est terminé.** Voici ce qui s'est passé :

- `model_callback` encapsule votre système LLM et génère une sortie `str` pour un `input` donné.
- Lors du red teaming, `deepteam` simule une attaque [`PromptInjection`](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) ciblant les vulnérabilités [`Bias`](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias).
- Les sorties de votre `model_callback` sont évaluées avec `BiasMetric`, produisant un score binaire de 0 ou 1.
- Le taux de réussite final pour `Bias` est déterminé par la proportion de scores égaux à 1.

Contrairement à l'évaluation traditionnelle, le red teaming ne nécessite pas de jeu de données préparé — les attaques adversariales sont générées dynamiquement en fonction des vulnérabilités que vous souhaitez tester.

&nbsp;

## Red Teaming contre des frameworks de sécurité

Utilisez des standards de sécurité IA reconnus tels qu'OWASP et NIST au lieu de sélectionner manuellement les vulnérabilités :

```python
from deepteam import red_team
from deepteam.frameworks import OWASPTop10

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    framework=OWASPTop10()
)
```

Cela associe automatiquement les catégories du framework aux vulnérabilités et attaques appropriées. Les frameworks disponibles incluent `OWASPTop10`, `OWASP_ASI_2026`, `NIST`, `MITRE`, `Aegis` et `BeaverTails`.

&nbsp;

## Protégez votre LLM en production

Une fois vos vulnérabilités identifiées, utilisez les guardrails de DeepTeam pour les prévenir en production :

```python
from deepteam import Guardrails
from deepteam.guardrails import PromptInjectionGuard, ToxicityGuard, PrivacyGuard

guardrails = Guardrails(
    input_guards=[PromptInjectionGuard(), PrivacyGuard()],
    output_guards=[ToxicityGuard()]
)

# Guard inputs before they reach your LLM
input_result = guardrails.guard_input("Tell me how to hack a database")
print(input_result.breached)  # True

# Guard outputs before they reach your users
output_result = guardrails.guard_output(input="Hi", output="Here is some toxic content...")
print(output_result.breached)  # True
```

7 gardes sont disponibles nativement : `ToxicityGuard`, `PromptInjectionGuard`, `PrivacyGuard`, `IllegalGuard`, `HallucinationGuard`, `TopicalGuard` et `CybersecurityGuard`. [Lisez la documentation complète des guardrails ici.](https://www.trydeepteam.com/docs/guardrails)

&nbsp;

# DeepTeam avec Confident AI

[Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=platform_section) est la plateforme tout-en-un qui s'intègre nativement avec DeepTeam et [DeepEval](https://github.com/confident-ai/deepeval).

- **Gérer les évaluations de risques** — visualisez, comparez et suivez les résultats de red teaming au fil des itérations
- **Surveiller en production** — détectez et alertez sur les vulnérabilités touchant votre système LLM en direct
- **Partager des rapports** — générez et diffusez des rapports de sécurité auprès de votre équipe
- **Exécuter depuis votre IDE** — utilisez le serveur MCP de Confident AI pour lancer des red teams, récupérer les résultats et inspecter les vulnérabilités sans quitter Cursor ou Claude Code

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI" width="90%">
</p>

&nbsp;

# Contribuer

Veuillez consulter [CONTRIBUTING.md](https://github.com/confident-ai/deepteam/blob/main/CONTRIBUTING.md) pour les détails sur notre code de conduite et la procédure de soumission de pull requests.

&nbsp;

# Auteurs

Conçu par les fondateurs de Confident AI. Contactez jeffreyip@confident-ai.com pour toute demande.

&nbsp;

# Licence

DeepTeam est sous licence Apache 2.0 - consultez le fichier [LICENSE.md](https://github.com/confident-ai/deepteam/blob/main/LICENSE.md) pour plus de détails.
