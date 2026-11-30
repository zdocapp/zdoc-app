<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark.svg">
        <img alt="DeepEval." src="assets/hero/wordmark-light.svg" width="520">
    </picture>
</p>

<p align="center">
    <h1 align="center">Le framework d'évaluation des LLMs</h1>
</p>

<p align="center">
<a href="https://trendshift.io/repositories/5917" target="_blank"><img src="https://trendshift.io/api/badge/repositories/5917" alt="confident-ai%2Fdeepeval | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://www.reddit.com/r/deepeval/">
        <img alt="reddit-community" src="https://img.shields.io/badge/Reddit-r%2Fdeepeval-FF4500?logo=reddit&logoColor=white">
    </a>
</p>

<h4 align="center">
    <p>
        <a href="https://deepeval.com/docs/getting-started?utm_source=GitHub">Documentation</a> |
        <a href="#-metrics-and-features">Métriques et fonctionnalités</a> |
        <a href="#-quickstart">Démarrage rapide</a> |
        <a href="#-integrations">Intégrations</a> |
        <a href="https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=header_nav&ref_page=github/readme">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepeval/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/release/confident-ai/deepeval.svg?color=violet">
    </a>
    <a href="https://colab.research.google.com/drive/1PPxYEBa6eu__LquGoFFJZkhYgWVYE6kh?usp=sharing">
        <img alt="Essayer le démarrage rapide dans Colab" src="https://colab.research.google.com/assets/colab-badge.svg">
    </a>
    <a href="https://github.com/confident-ai/deepeval/blob/master/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepeval.svg?color=yellow">
    </a>
    <a href="https://x.com/deepeval">
        <img alt="Twitter Follow" src="https://img.shields.io/twitter/follow/deepeval?style=social&logo=x">
    </a>
</p>

<p align="center">
    <!-- Keep these links. Translations will automatically update with the README. -->
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=zh">中文</a>
</p>

**DeepEval** est un framework open-source et simple d'utilisation pour l'évaluation des systèmes basés sur les grands modèles de langage (LLM). Il est similaire à Pytest, mais spécialisé dans les tests unitaires d'applications LLM. DeepEval intègre les dernières recherches pour exécuter des évaluations via des métriques telles que G-Eval, task completion, answer relevancy, hallucination, etc., qui utilisent LLM-as-a-judge et d'autres modèles NLP exécutés **localement sur votre machine**.

Que vous construisiez des agents IA, des agents vocaux, des chatbots multi-tours, des pipelines RAG ou tout autre système via LangChain ou OpenAI, DeepEval est fait pour vous. Avec lui, vous pouvez facilement évaluer :

- **Des applications LLM de bout en bout** comme des boîtes noires
- **Des trajectoires complètes d'agents IA** à travers chaque décision et action
- **Des étapes individuelles d'agents IA** telles que les appels LLM, l'utilisation d'outils, la récupération (retrieval) et les transferts entre sous-agents

Utilisez ces évaluations pour déterminer les modèles, prompts et architectures optimaux afin d'améliorer la qualité de votre IA, d'éviter la dérive des prompts (prompt drifting) ou même de passer d'OpenAI à Claude en toute confiance.

> Jev est désormais disponible dans DeepEval, à la fois dans les métriques existantes et dans le dernier [JevEval.](https://deepeval.com/docs/metrics-jev-eval)

> [!IMPORTANT]
> Si vous êtes déjà en production, [Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=signup_callout&ref_page=github/readme) détecte les traces défaillantes avant même que quiconque n'ait écrit une évaluation pour elles, les regroupe en modes de défaillance et les transforme en votre prochaine évaluation.
>
> ![GIF de démonstration](assets/demo.gif)

<br />

# 🔥 Métriques et fonctionnalités

- 📐 Large éventail de métriques d'évaluation LLM prêtes à l'emploi (toutes avec explications), propulsées par **N'IMPORTE QUEL** LLM de votre choix, des méthodes statistiques ou des modèles NLP s'exécutant **localement sur votre machine**, couvrant tous les cas d'usage :

  - **Métriques personnalisées et polyvalentes :**

    - [JevEval](https://deepeval.com/docs/metrics-jev-eval) — une métrique personnalisée notée par Jev, un modèle System One qui répond à vos questions avec des probabilités calibrées plutôt qu'avec du texte généré
    - [G-Eval](https://deepeval.com/docs/metrics-llm-evals) — une métrique LLM-as-a-judge issue de la recherche pour évaluer n'importe quel critère personnalisé avec une précision proche de celle d'un humain
    - [DAG](https://deepeval.com/docs/metrics-dag) — le constructeur de métriques déterministes LLM-as-a-judge basé sur des graphes de DeepEval

  - <details>
    <summary><b>Métriques d'agents IA</b></summary>

    - [Task Completion](https://deepeval.com/docs/metrics-task-completion) — évalue si un agent IA a accompli son objectif
    - [Tool Correctness](https://deepeval.com/docs/metrics-tool-correctness) — vérifie si les bons outils ont été appelés avec les bons arguments
    - [Goal Accuracy](https://deepeval.com/docs/metrics-goal-accuracy) — mesure la précision avec laquelle l'agent a atteint l'objectif visé
    - [Step Efficiency](https://deepeval.com/docs/metrics-step-efficiency) — évalue si l'agent a effectué des étapes inutiles
    - [Plan Adherence](https://deepeval.com/docs/metrics-plan-adherence) — vérifie si l'agent a suivi le plan attendu
    - [Plan Quality](https://deepeval.com/docs/metrics-plan-quality) — évalue la qualité du plan de l'agent
    - [Tool Use](https://deepeval.com/docs/metrics-tool-use) — mesure la qualité de l'utilisation des outils
    - [Argument Correctness](https://deepeval.com/docs/metrics-argument-correctness) — valide les arguments des appels d'outils

    </details>

  - <details>
    <summary><b>Métriques d'agents vocaux</b></summary>

    - [Agent Responsiveness](https://deepeval.com/docs/metrics-agent-responsiveness) — vérifie si l'agent vocal a répondu lorsqu'on lui a parlé
    - [Turn-Taking Naturalness](https://deepeval.com/docs/metrics-turn-taking-naturalness) — mesure la latence de réponse et les interruptions tout au long de l'appel
    - [Voice Naturalness](https://deepeval.com/docs/metrics-voice-naturalness) — évalue à quel point l'agent vocal semble naturel
    - [Transcription Accuracy](https://deepeval.com/docs/metrics-transcription-accuracy) — vérifie si la reconnaissance vocale de l'agent a correctement entendu l'appelant
    - [Audio Glitch](https://deepeval.com/docs/metrics-audio-glitch) — détecte les artefacts audio dans la parole de l'agent vocal

    </details>

  - <details>
    <summary><b>Métriques multi-tours</b></summary>

    - [Knowledge Retention](https://deepeval.com/docs/metrics-knowledge-retention) — évalue si le chatbot retient les informations factuelles tout au long d'une conversation
    - [Conversation Completeness](https://deepeval.com/docs/metrics-conversation-completeness) — mesure si le chatbot répond aux besoins de l'utilisateur tout au long d'une conversation
    - [Turn Relevancy](https://deepeval.com/docs/metrics-turn-relevancy) — évalue si le chatbot génère des réponses systématiquement pertinentes au fil d'une conversation
    - [Turn Faithfulness](https://deepeval.com/docs/metrics-turn-faithfulness) — vérifie si les réponses du chatbot sont factuellement ancrées dans le contexte de récupération à travers les tours
    - [Role Adherence](https://deepeval.com/docs/metrics-role-adherence) — évalue si le chatbot respecte le rôle qui lui a été assigné tout au long de la conversation

    </details>

  - <details>
    <summary><b>Métriques RAG</b></summary>

    - [Answer Relevancy](https://deepeval.com/docs/metrics-answer-relevancy) — mesure la pertinence de la sortie par rapport à l'entrée
    - [Faithfulness](https://deepeval.com/docs/metrics-faithfulness) — évalue si la sortie du pipeline RAG s'aligne factuellement sur le contexte de récupération
    - [Contextual Recall](https://deepeval.com/docs/metrics-contextual-recall) — mesure dans quelle mesure le contexte de récupération du pipeline RAG correspond à la sortie attendue
    - [Contextual Precision](https://deepeval.com/docs/metrics-contextual-precision) — évalue si les nœuds pertinents du contexte de récupération du pipeline RAG sont mieux classés
    - [Contextual Relevancy](https://deepeval.com/docs/metrics-contextual-relevancy) — mesure la pertinence globale du contexte de récupération du pipeline RAG par rapport à l'entrée
    - [RAGAS](https://deepeval.com/docs/metrics-ragas) — moyenne de answer relevancy, faithfulness, contextual precision et contextual recall

    </details>

  - <details>
    <summary><b>Métriques MCP</b></summary>

    - [MCP Task Completion](https://deepeval.com/docs/metrics-mcp-task-completion) — évalue l'efficacité avec laquelle un agent basé sur MCP accomplit une tâche
    - [MCP Use](https://deepeval.com/docs/metrics-mcp-use) — mesure l'efficacité avec laquelle un agent utilise ses serveurs MCP disponibles
    - [Multi-Turn MCP Use](https://deepeval.com/docs/metrics-multi-turn-mcp-use) — évalue l'utilisation des serveurs MCP à travers les tours de conversation

    </details>

  - <details>
    <summary><b>Métriques multimodales</b></summary>

    - [Text to Image](https://deepeval.com/docs/multimodal-metrics-text-to-image) — évalue la qualité de génération d'images selon la cohérence sémantique et la qualité perceptuelle
    - [Image Editing](https://deepeval.com/docs/multimodal-metrics-image-editing) — évalue la qualité d'édition d'images selon la cohérence sémantique et la qualité perceptuelle
    - [Image Coherence](https://deepeval.com/docs/multimodal-metrics-image-coherence) — mesure dans quelle mesure les images correspondent au texte qui les accompagne
    - [Image Helpfulness](https://deepeval.com/docs/multimodal-metrics-image-helpfulness) — évalue l'efficacité avec laquelle les images contribuent à la compréhension du texte par l'utilisateur
    - [Image Reference](https://deepeval.com/docs/multimodal-metrics-image-reference) — évalue la précision avec laquelle les images sont référencées ou expliquées par le texte accompagnant

    </details>

  - <details>
    <summary><b>Autres métriques</b></summary>

    - [Hallucination](https://deepeval.com/docs/metrics-hallucination) — vérifie si le LLM génère des informations factuellement exactes par rapport au contexte fourni
    - [Summarization](https://deepeval.com/docs/metrics-summarization) — évalue si les résumés sont factuellement exacts et incluent les détails nécessaires
    - [Bias](https://deepeval.com/docs/metrics-bias) — détecte les biais de genre, raciaux ou politiques dans les sorties des LLM
    - [Toxicity](https://deepeval.com/docs/metrics-toxicity) — évalue la toxicité dans les sorties des LLM
    - [JSON Correctness](https://deepeval.com/docs/metrics-json-correctness) — vérifie si la sortie correspond à un schéma JSON attendu
    - [Prompt Alignment](https://deepeval.com/docs/metrics-prompt-alignment) — mesure si la sortie respecte les instructions du modèle de prompt

    </details>

- 🎯 Prend en charge l'évaluation des LLMs de bout en bout comme au niveau des composants.
- 🧩 Créez vos propres métriques personnalisées automatiquement intégrées à l'écosystème DeepEval.
- 🔮 Générez des jeux de données synthétiques mono-tour et multi-tours, et simulez des appels vocaux en direct face à votre agent vocal.
- 🔗 S'intègre parfaitement dans **N'IMPORTE QUEL** environnement CI/CD.
- 🧬 Optimisez vos prompts automatiquement à partir des résultats d'évaluation.
- 🏆 Évaluez facilement **N'IMPORTE QUEL** LLM sur les benchmarks populaires en [moins de 10 lignes de code](https://deepeval.com/docs/benchmarks-introduction?utm_source=GitHub), notamment MMLU, HellaSwag, DROP, BIG-Bench Hard, TruthfulQA, HumanEval, GSM8K.

<br />

# 🔌 Intégrations

DeepEval s'intègre à n'importe quel framework LLM — OpenAI Agents, LangChain, CrewAI, et bien d'autres — ainsi qu'aux stacks vocales telles que Vapi, ElevenLabs, LiveKit et Pipecat. Les mêmes traces peuvent être envoyées vers **Confident AI** une fois en production, où les évaluations s'exécutent sur chaque trace réelle.

## Frameworks

- [LangChain](https://www.deepeval.com/integrations/frameworks/langchain?utm_source=GitHub) — évaluez vos applications LangChain avec un callback handler
- [LangGraph](https://www.deepeval.com/integrations/frameworks/langgraph?utm_source=GitHub) — évaluez vos agents LangGraph avec un callback handler
- [Pydantic AI](https://www.deepeval.com/integrations/frameworks/pydanticai?utm_source=GitHub) — évaluez vos agents Pydantic AI avec validation typée
- [CrewAI](https://www.deepeval.com/integrations/frameworks/crewai?utm_source=GitHub) — évaluez vos systèmes multi-agents CrewAI
- [Anthropic](https://www.deepeval.com/integrations/frameworks/anthropic?utm_source=GitHub) — évaluez et tracez vos applications Claude via un wrapper client
- [AWS AgentCore](https://www.deepeval.com/integrations/frameworks/agentcore?utm_source=GitHub) — évaluez les agents déployés sur Amazon AgentCore
- [Google ADK](https://www.deepeval.com/integrations/frameworks/google-adk?utm_source=GitHub) — évaluez les agents Google ADK et les workflows multi-agents
- [AI SDK](https://www.deepeval.com/integrations/frameworks/ai-sdk?utm_source=GitHub) — évaluez les générations AI SDK et les trajectoires de boucles d'outils
- [Mastra](https://www.deepeval.com/integrations/frameworks/mastra?utm_source=GitHub) — évaluez les agents et workflows Mastra avec traçage natif
- [OpenAI](https://www.deepeval.com/integrations/frameworks/openai?utm_source=GitHub) — évaluez et tracez vos applications OpenAI via un wrapper client
- [OpenAI Agents](https://www.deepeval.com/integrations/frameworks/openai-agents?utm_source=GitHub) — évaluez OpenAI Agents de bout en bout en moins d'une minute
- [LlamaIndex](https://www.deepeval.com/integrations/frameworks/llamaindex?utm_source=GitHub) — évaluez les agents IA et applications RAG construits avec LlamaIndex

## Connecteurs d'agents vocaux

- [Vapi](https://www.deepeval.com/integrations/voice-agent-connectors/vapi?utm_source=GitHub) — simulez des appels vers un assistant Vapi via son transport WebSocket
- [ElevenLabs](https://www.deepeval.com/integrations/voice-agent-connectors/elevenlabs?utm_source=GitHub) — simulez des appels vers un agent conversationnel ElevenLabs
- [LiveKit](https://www.deepeval.com/integrations/voice-agent-connectors/livekit?utm_source=GitHub) — rejoignez la salle LiveKit de votre agent et échangez de l'audio via WebRTC
- [Pipecat](https://www.deepeval.com/integrations/voice-agent-connectors/pipecat?utm_source=GitHub) — connectez-vous à votre pipeline Pipecat via son transport WebSocket

## ☁️ Plateforme + Écosystème

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=platform_section&ref_page=github/readme) est la solution de monitoring IA pour les applications en production. DeepEval teste ce que vous savez devoir tester avant la mise en ligne ; Confident AI découvre ce que vous n'aviez pas anticipé, indépendamment du modèle et du framework.

- Les traces défaillantes remontent avant que quiconque n'ait écrit d'évaluation pour elles, regroupées en modes de défaillance avec le sentiment et le comportement utilisateur sur l'ensemble des traces.
- Les traces défaillantes sont routées vers les bons annotateurs et deviennent des goldens, transformant les incidents de production en votre prochaine évaluation.
- Pour les équipes d'entreprise, un système unique pour la qualité de l'IA : évaluations, monitoring, annotation humaine et observabilité vocale native, avec la gouvernance comme jalons de mise en production.
- Vous préférez rester dans votre éditeur ? Inspectez les traces défaillantes et récupérez les jeux de données associés dans Claude Code ou Cursor via le [serveur MCP](https://github.com/confident-ai/confident-mcp-server) de Confident AI.

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Architecture MCP de Confident AI" width="500">
</p>

<br />

# 🤖 Démarrage rapide Vibe-Coder

Vous voulez que votre agent de code ajoute des évaluations et corrige les erreurs à votre place ? Installez la skill DeepEval, pointez-la vers votre agent IA, agent vocal, chatbot multi-tours, pipeline RAG ou toute autre application LLM, et demandez-lui de générer un jeu de données, d'écrire la suite d'évaluations, d'exécuter `deepeval test run` et d'itérer sur les métriques en échec.

[Commencez avec le guide vibe-coder en 5 minutes](https://deepeval.com/docs/vibe-coder-quickstart?utm_source=GitHub).

<br />

# 🚀 Démarrage rapide humain

Imaginons que votre application LLM soit un agent IA de support client ; voici comment DeepEval peut vous aider à tester ce que vous avez développé.

## Installation

DeepEval fonctionne avec **Python>=3.10+**.

```
pip install -U deepeval
```

## Créer un compte (fortement recommandé)

L'utilisation de la plateforme `deepeval` vous permettra de générer des rapports de test partageables dans le cloud. C'est gratuit, ne nécessite aucun code supplémentaire à configurer, et nous vous recommandons vivement d'essayer.

Pour vous connecter, exécutez :

```
deepeval login
```

Suivez les instructions dans la CLI pour créer un compte, copiez votre clé API et collez-la dans la CLI. Tous les cas de test seront automatiquement enregistrés (plus d'informations sur la confidentialité des données [ici](https://deepeval.com/docs/data-privacy?utm_source=GitHub)).

## Écrire votre premier cas de test

Créez un fichier de test :

```bash
touch test_ai_agent.py
```

Ouvrez `test_ai_agent.py` et écrivez votre premier cas de test pour exécuter une évaluation **de bout en bout** avec DeepEval, qui traite votre application LLM comme une boîte noire :

```python
import pytest
from deepeval import assert_test
from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCase, SingleTurnParams

def test_case():
    correctness_metric = GEval(
        name="Correctness",
        criteria="Determine if the 'actual output' is correct based on the 'expected output'.",
        evaluation_params=[SingleTurnParams.ACTUAL_OUTPUT, SingleTurnParams.EXPECTED_OUTPUT],
        threshold=0.5
    )
    test_case = LLMTestCase(
        input="What if these shoes don't fit?",
        # Replace this with the actual output from your LLM application
        actual_output="You have 30 days to get a full refund at no extra cost.",
        expected_output="We offer a 30-day full refund at no extra costs.",
    )
    assert_test(test_case, [correctness_metric])
```

Définissez votre `OPENAI_API_KEY` en tant que variable d'environnement (vous pouvez également évaluer avec votre propre modèle personnalisé ; pour plus de détails, consultez [cette section de notre documentation](https://deepeval.com/docs/metrics-introduction#using-a-custom-llm?utm_source=GitHub)) :

```
export OPENAI_API_KEY="..."
```

Et enfin, exécutez `test_ai_agent.py` dans la CLI :

```
deepeval test run test_ai_agent.py
```

**Félicitations ! Votre cas de test devrait avoir réussi ✅** Décomposons ce qui s'est passé.

- La variable `input` simule une entrée utilisateur, et `actual_output` représente ce que votre application est censée produire à partir de cette entrée.
- La variable `expected_output` représente la réponse idéale pour un `input` donné, et [`GEval`](https://deepeval.com/docs/metrics-llm-evals) est une métrique issue de la recherche fournie par `deepeval` pour évaluer les sorties de votre LLM selon n'importe quel critère personnalisé avec une précision proche de l'humain.
- Dans cet exemple, le critère `criteria` est l'exactitude de `actual_output` par rapport à `expected_output` fourni.
- Tous les scores de métriques vont de 0 à 1, où `threshold=0.5` détermine finalement si votre test a réussi ou non.

[Consultez notre documentation](https://deepeval.com/docs/getting-started?utm_source=GitHub) pour plus d'informations !

<br />

## Évaluations avec traçabilité complète

Utilisez `evals_iterator()` pour exécuter le même jeu de données à travers votre application, que vous l'instrumentiez manuellement ou via l'une des intégrations de frameworks de DeepEval. Comme le traçage capture la séquence ordonnée des décisions du modèle, des appels d'outils et des étapes intermédiaires, vous pouvez exécuter des [évaluations basées sur la trajectoire](https://deepeval.com/docs/evaluation-trajectory-based-llm-evals?utm_source=GitHub) sur le chemin complet emprunté par votre agent IA.

Voici un exemple d'instrumentation manuelle :

```python
from deepeval.tracing import observe, update_current_span
from deepeval.test_case import LLMTestCase
from deepeval.metrics import TaskCompletionMetric

@observe()
def inner_component(input: str):
    output = "result"
    update_current_span(test_case=LLMTestCase(input=input, actual_output=output))
    return output

@observe()
def app(input: str):
    return inner_component(input)

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    app(golden.input)
```

<details>
<summary><b>OpenAI</b></summary>

```python
from deepeval.openai import OpenAI
from deepeval.tracing import trace
from deepeval.metrics import TaskCompletionMetric

client = OpenAI()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    with trace(metrics=[TaskCompletionMetric()]):
        client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": golden.input}],
        )
```

</details>

<details>
<summary><b>OpenAI Agents</b></summary>

```python
from agents import Runner
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    Runner.run_sync(agent, golden.input)
```

</details>

<details>
<summary><b>AI SDK (TypeScript)</b></summary>

```typescript
import { generateText } from "ai";
import { configureAiSdkTracing } from "deepeval/integrations/ai-sdk";
import { TaskCompletionMetric } from "deepeval/metrics";

const tracer = configureAiSdkTracing({ name: "my-agent" });

const ask = (input: string) =>
  generateText({
    model,
    prompt: input,
    experimental_telemetry: { isEnabled: true, tracer },
  });

// This metric evaluates the complete trajectory captured for this run.
for await (const golden of dataset.evalsIterator({
  metrics: [new TaskCompletionMetric()],
})) {
  await ask(golden.input);
}
```

</details>

<details>
<summary><b>Mastra (TypeScript)</b></summary>

```typescript
import { Mastra } from "@mastra/core/mastra";
import { Observability } from "@mastra/observability";
import { DeepEvalExporter } from "deepeval/integrations/mastra";
import { TaskCompletionMetric } from "deepeval/metrics";

const mastra = new Mastra({
  agents: { agent },
  observability: new Observability({
    configs: {
      deepeval: { exporters: [new DeepEvalExporter()] },
    },
  }),
});

// This metric evaluates the complete trajectory captured for this run.
for await (const golden of dataset.evalsIterator({
  metrics: [new TaskCompletionMetric()],
})) {
  await mastra.getAgent("agent").generate(golden.input);
}
```

</details>

<details>
<summary><b>Anthropic</b></summary>

```python
from deepeval.anthropic import Anthropic
from deepeval.tracing import trace
from deepeval.metrics import TaskCompletionMetric

client = Anthropic()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    with trace(metrics=[TaskCompletionMetric()]):
        client.messages.create(
            model="claude-sonnet-4-5",
            max_tokens=1024,
            messages=[{"role": "user", "content": golden.input}],
        )
```

</details>

<details>
<summary><b>LangChain</b></summary>

```python
from deepeval.integrations.langchain import CallbackHandler
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    llm.invoke(
        golden.input,
        config={"callbacks": [CallbackHandler(metrics=[TaskCompletionMetric()])]},
    )
```

</details>

<details>
<summary><b>LangGraph</b></summary>

```python
from deepeval.integrations.langchain import CallbackHandler
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    agent.invoke(
        {"messages": [{"role": "user", "content": golden.input}]},
        config={"callbacks": [CallbackHandler(metrics=[TaskCompletionMetric()])]},
    )
```

</details>

<details>
<summary><b>Pydantic AI</b></summary>

```python
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    agent.run_sync(golden.input)
```

</details>

<details>
<summary><b>CrewAI</b></summary>

```python
from deepeval.integrations.crewai import instrument_crewai
from deepeval.metrics import TaskCompletionMetric

instrument_crewai()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    crew.kickoff({"input": golden.input})
```

</details>

<details>
<summary><b>AWS AgentCore</b></summary>

```python
from deepeval.integrations.agentcore import instrument_agentcore
from deepeval.metrics import TaskCompletionMetric

instrument_agentcore()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    invoke({"prompt": golden.input})
```

</details>

<details>
<summary><b>LlamaIndex</b></summary>

```python
import asyncio
from deepeval.evaluate.configs import AsyncConfig
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(
    async_config=AsyncConfig(run_async=True),
    metrics=[TaskCompletionMetric()],
):
    task = asyncio.create_task(agent.run(golden.input))
    dataset.evaluate(task)
```

</details>

<details>
<summary><b>Google ADK</b></summary>

```python
import asyncio
from deepeval.evaluate.configs import AsyncConfig
from deepeval.integrations.google_adk import instrument_google_adk
from deepeval.metrics import TaskCompletionMetric

instrument_google_adk()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(
    async_config=AsyncConfig(run_async=True),
    metrics=[TaskCompletionMetric()],
):
    task = asyncio.create_task(run_agent(golden.input))
    dataset.evaluate(task)
```

</details>

<details>
<summary><b>Strands</b></summary>

```python
from deepeval.integrations.strands import instrument_strands
from deepeval.metrics import TaskCompletionMetric

instrument_strands()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    agent(golden.input)
```

</details>

En savoir plus sur les évaluations au niveau des composants [ici.](https://www.deepeval.com/docs/evaluation-component-level-llm-evals)

<br />

## Évaluer sans intégration Pytest

Vous pouvez également évaluer sans Pytest, ce qui est plus adapté à un environnement de type notebook.

```python
from deepeval import evaluate
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase

answer_relevancy_metric = AnswerRelevancyMetric(threshold=0.7)
test_case = LLMTestCase(
    input="What if these shoes don't fit?",
    # Replace this with the actual output from your LLM application
    actual_output="We offer a 30-day full refund at no extra costs.",
    retrieval_context=["All customers are eligible for a 30 day full refund at no extra costs."]
)
evaluate([test_case], [answer_relevancy_metric])
```

## Utiliser des métriques autonomes

DeepEval est extrêmement modulaire, ce qui permet à chacun d'utiliser facilement n'importe laquelle de nos métriques. En reprenant l'exemple précédent :

```python
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase

answer_relevancy_metric = AnswerRelevancyMetric(threshold=0.7)
test_case = LLMTestCase(
    input="What if these shoes don't fit?",
    # Replace this with the actual output from your LLM application
    actual_output="We offer a 30-day full refund at no extra costs.",
    retrieval_context=["All customers are eligible for a 30 day full refund at no extra costs."]
)

answer_relevancy_metric.measure(test_case)
print(answer_relevancy_metric.score)
# All metrics also offer an explanation
print(answer_relevancy_metric.reason)
```

Notez que certaines métriques sont conçues pour des cas d'usage spécifiques, tels que les agents IA, les agents vocaux, les chatbots multi-tours, le RAG, etc. Consultez notre documentation pour choisir celle qui convient à votre cas d'usage.

## Remarque sur les variables d'environnement (.env / .env.local)

DeepEval charge automatiquement `.env.local` puis `.env` depuis le répertoire de travail courant **lors de l'importation**.
**Priorité :** environnement du processus -> `.env.local` -> `.env`.
Désactivez ce comportement avec `DEEPEVAL_DISABLE_DOTENV=1`.

```bash
cp .env.example .env.local
# then edit .env.local (ignored by git)
```

# DeepEval avec Confident AI

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=cli_login_section&ref_page=github/readme) surveille les applications d'IA en production. Les évaluations s'exécutent sur chaque trace de production, les traces défaillantes sont regroupées par modes de défaillance, et chacune peut être routée vers les bons annotateurs — ingénieurs, QA, experts métier ou PM — et transformée en golden pour votre prochaine évaluation. Les traces que votre application produit déjà avec DeepEval y sont diffusées sans aucune modification de code.

Connectez-vous depuis la CLI :

```bash
deepeval login
```

Les exécutions de tests apparaissent également sur la plateforme une fois connecté.

![GIF de démonstration](assets/demo.gif)

Vous préférez rester dans votre IDE ? Inspectez les traces défaillantes et récupérez les jeux de données générés via le [serveur MCP de Confident AI](https://github.com/confident-ai/confident-mcp-server) sans quitter votre éditeur.

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Architecture MCP de Confident AI" width="500">
</p>

En savoir plus dans la [documentation de Confident AI](https://www.confident-ai.com/docs?utm_source=deepeval&utm_medium=github&utm_content=cloud_docs&ref_page=github/readme).

<br />

# Contribuer

Veuillez lire [CONTRIBUTING.md](https://github.com/confident-ai/deepeval/blob/main/CONTRIBUTING.md) pour consulter notre code de conduite et la procédure de soumission de pull requests.

<br />

# Feuille de route

Fonctionnalités :

- [x] Intégration avec Confident AI
- [x] Implémentation de G-Eval
- [x] Implémentation des métriques RAG
- [x] Implémentation des métriques conversationnelles
- [x] Création de jeux de données d'évaluation
- [x] Red-Teaming
- [ ] Métriques personnalisées DAG
- [ ] Guardrails

<br />

# Auteurs

Conçu par les fondateurs de Confident AI. Contactez jeffreyip@confident-ai.com pour toute demande.

<br />

# Licence

DeepEval est distribué sous licence Apache 2.0 — consultez le fichier [LICENSE.md](https://github.com/confident-ai/deepeval/blob/main/LICENSE.md) pour plus de détails.
