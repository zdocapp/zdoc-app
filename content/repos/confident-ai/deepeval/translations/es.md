<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark.svg">
        <img alt="DeepEval." src="assets/hero/wordmark-light.svg" width="520">
    </picture>
</p>

<p align="center">
    <h1 align="center">El framework de evaluación de LLMs</h1>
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
        <a href="https://deepeval.com/docs/getting-started?utm_source=GitHub">Documentación</a> |
        <a href="#-metrics-and-features">Métricas y características</a> |
        <a href="#-quickstart">Inicio rápido</a> |
        <a href="#-integrations">Integraciones</a> |
        <a href="https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=header_nav&ref_page=github/readme">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepeval/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/release/confident-ai/deepeval.svg?color=violet">
    </a>
    <a href="https://colab.research.google.com/drive/1PPxYEBa6eu__LquGoFFJZkhYgWVYE6kh?usp=sharing">
        <img alt="Prueba el inicio rápido en Colab" src="https://colab.research.google.com/assets/colab-badge.svg">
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

**DeepEval** es un framework de evaluación de LLMs de código abierto y fácil de usar para evaluar sistemas basados en modelos de lenguaje grandes. Es similar a Pytest, pero especializado en pruebas unitarias de aplicaciones LLM. DeepEval incorpora las últimas investigaciones para ejecutar evaluaciones mediante métricas como G-Eval, task completion, answer relevancy, hallucination, etc., que utilizan LLM-as-a-judge y otros modelos de NLP que se ejecutan **localmente en tu máquina**.

Ya sea que estés construyendo agentes de IA, agentes de voz, chatbots multiturno, pipelines RAG o cualquier otra solución implementada con LangChain u OpenAI, DeepEval te respalda. Con él, puedes evaluar fácilmente:

- **Aplicaciones LLM de extremo a extremo** como cajas negras
- **Trayectorias completas de agentes de IA** a través de cada decisión y acción
- **Pasos individuales de agentes de IA** como llamadas a LLM, uso de herramientas, recuperación (retrieval) y transferencias entre subagentes

Utiliza estas evaluaciones para determinar los modelos, prompts y arquitecturas óptimos para mejorar la calidad de tu IA, evitar la desviación de prompts (prompt drifting) o incluso migrar de OpenAI a Claude con confianza.

> Jev ya está disponible en DeepEval, tanto en métricas existentes como en el nuevo [JevEval.](https://deepeval.com/docs/metrics-jev-eval)

> [!IMPORTANT]
> Si ya estás en producción, [Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=signup_callout&ref_page=github/readme) detecta trazas con fallos antes de que nadie haya escrito una evaluación para ellas, las agrupa en modos de fallo y las convierte en tu próxima evaluación.
>
> ![GIF de demostración](assets/demo.gif)

<br />

# 🔥 Métricas y características

- 📐 Gran variedad de métricas de evaluación de LLMs listas para usar (todas con explicaciones) impulsadas por **CUALQUIER** LLM de tu elección, métodos estadísticos o modelos de NLP que se ejecutan **localmente en tu máquina**, cubriendo todos los casos de uso:

  - **Métricas personalizadas y de propósito general:**

    - [JevEval](https://deepeval.com/docs/metrics-jev-eval) — una métrica personalizada puntuada por Jev, un modelo System One que responde a tus preguntas con probabilidades calibradas en lugar de texto generado
    - [G-Eval](https://deepeval.com/docs/metrics-llm-evals) — una métrica LLM-as-a-judge respaldada por investigación para evaluar cualquier criterio personalizado con precisión similar a la humana
    - [DAG](https://deepeval.com/docs/metrics-dag) — el constructor determinista de métricas LLM-as-a-judge basado en grafos de DeepEval

  - <details>
    <summary><b>Métricas de agentes de IA</b></summary>

    - [Task Completion](https://deepeval.com/docs/metrics-task-completion) — evalúa si un agente de IA cumplió su objetivo
    - [Tool Correctness](https://deepeval.com/docs/metrics-tool-correctness) — comprueba si se llamaron las herramientas correctas con los argumentos adecuados
    - [Goal Accuracy](https://deepeval.com/docs/metrics-goal-accuracy) — mide con qué precisión el agente logró el objetivo previsto
    - [Step Efficiency](https://deepeval.com/docs/metrics-step-efficiency) — evalúa si el agente dio pasos innecesarios
    - [Plan Adherence](https://deepeval.com/docs/metrics-plan-adherence) — comprueba si el agente siguió el plan esperado
    - [Plan Quality](https://deepeval.com/docs/metrics-plan-quality) — evalúa la calidad del plan del agente
    - [Tool Use](https://deepeval.com/docs/metrics-tool-use) — mide la calidad del uso de herramientas
    - [Argument Correctness](https://deepeval.com/docs/metrics-argument-correctness) — valida los argumentos de llamada a herramientas

    </details>

  - <details>
    <summary><b>Métricas de agentes de voz</b></summary>

    - [Agent Responsiveness](https://deepeval.com/docs/metrics-agent-responsiveness) — comprueba si el agente de voz respondió cuando se le habló
    - [Turn-Taking Naturalness](https://deepeval.com/docs/metrics-turn-taking-naturalness) — mide la latencia de respuesta e interrupciones durante la llamada
    - [Voice Naturalness](https://deepeval.com/docs/metrics-voice-naturalness) — evalúa qué tan natural suena el agente de voz
    - [Transcription Accuracy](https://deepeval.com/docs/metrics-transcription-accuracy) — comprueba si el reconocimiento de voz del agente escuchó correctamente al interlocutor
    - [Audio Glitch](https://deepeval.com/docs/metrics-audio-glitch) — detecta artefactos de audio en el habla del agente de voz

    </details>

  - <details>
    <summary><b>Métricas multiturno</b></summary>

    - [Knowledge Retention](https://deepeval.com/docs/metrics-knowledge-retention) — evalúa si el chatbot retiene información factual a lo largo de una conversación
    - [Conversation Completeness](https://deepeval.com/docs/metrics-conversation-completeness) — mide si el chatbot satisface las necesidades del usuario durante toda la conversación
    - [Turn Relevancy](https://deepeval.com/docs/metrics-turn-relevancy) — evalúa si el chatbot genera respuestas consistentemente relevantes durante una conversación
    - [Turn Faithfulness](https://deepeval.com/docs/metrics-turn-faithfulness) — comprueba si las respuestas del chatbot están fundamentadas factualmente en el contexto de recuperación entre turnos
    - [Role Adherence](https://deepeval.com/docs/metrics-role-adherence) — evalúa si el chatbot mantiene su rol asignado durante toda la conversación

    </details>

  - <details>
    <summary><b>Métricas RAG</b></summary>

    - [Answer Relevancy](https://deepeval.com/docs/metrics-answer-relevancy) — mide qué tan relevante es la salida respecto a la entrada
    - [Faithfulness](https://deepeval.com/docs/metrics-faithfulness) — evalúa si la salida del pipeline RAG se alinea factualmente con el contexto de recuperación
    - [Contextual Recall](https://deepeval.com/docs/metrics-contextual-recall) — mide qué tan bien se alinea el contexto de recuperación del pipeline RAG con la salida esperada
    - [Contextual Precision](https://deepeval.com/docs/metrics-contextual-precision) — evalúa si los nodos relevantes en el contexto de recuperación del pipeline RAG tienen un rango superior
    - [Contextual Relevancy](https://deepeval.com/docs/metrics-contextual-relevancy) — mide la relevancia general del contexto de recuperación del pipeline RAG respecto a la entrada
    - [RAGAS](https://deepeval.com/docs/metrics-ragas) — promedio de answer relevancy, faithfulness, contextual precision y contextual recall

    </details>

  - <details>
    <summary><b>Métricas MCP</b></summary>

    - [MCP Task Completion](https://deepeval.com/docs/metrics-mcp-task-completion) — evalúa con qué eficacia un agente basado en MCP completa una tarea
    - [MCP Use](https://deepeval.com/docs/metrics-mcp-use) — mide con qué eficacia un agente utiliza sus servidores MCP disponibles
    - [Multi-Turn MCP Use](https://deepeval.com/docs/metrics-multi-turn-mcp-use) — evalúa el uso de servidores MCP a lo largo de los turnos de conversación

    </details>

  - <details>
    <summary><b>Métricas multimodales</b></summary>

    - [Text to Image](https://deepeval.com/docs/multimodal-metrics-text-to-image) — evalúa la calidad de generación de imágenes según la consistencia semántica y calidad perceptual
    - [Image Editing](https://deepeval.com/docs/multimodal-metrics-image-editing) — evalúa la calidad de edición de imágenes según la consistencia semántica y calidad perceptual
    - [Image Coherence](https://deepeval.com/docs/multimodal-metrics-image-coherence) — mide qué tan bien se alinean las imágenes con su texto acompañante
    - [Image Helpfulness](https://deepeval.com/docs/multimodal-metrics-image-helpfulness) — evalúa con qué eficacia contribuyen las imágenes a la comprensión del texto por parte del usuario
    - [Image Reference](https://deepeval.com/docs/multimodal-metrics-image-reference) — evalúa con qué precisión se referencian o explican las imágenes en el texto acompañante

    </details>

  - <details>
    <summary><b>Otras métricas</b></summary>

    - [Hallucination](https://deepeval.com/docs/metrics-hallucination) — comprueba si el LLM genera información factualmente correcta frente al contexto proporcionado
    - [Summarization](https://deepeval.com/docs/metrics-summarization) — evalúa si los resúmenes son factualmente correctos e incluyen los detalles necesarios
    - [Bias](https://deepeval.com/docs/metrics-bias) — detecta sesgos de género, raciales o políticos en las salidas del LLM
    - [Toxicity](https://deepeval.com/docs/metrics-toxicity) — evalúa la toxicidad en las salidas del LLM
    - [JSON Correctness](https://deepeval.com/docs/metrics-json-correctness) — comprueba si la salida coincide con un esquema JSON esperado
    - [Prompt Alignment](https://deepeval.com/docs/metrics-prompt-alignment) — mide si la salida se alinea con las instrucciones de la plantilla de prompt

    </details>

- 🎯 Soporta evaluación de LLMs tanto de extremo a extremo como a nivel de componente.
- 🧩 Crea tus propias métricas personalizadas integradas automáticamente en el ecosistema de DeepEval.
- 🔮 Genera conjuntos de datos sintéticos de un solo turno y multiturno, y simula llamadas de voz en vivo contra tu agente de voz.
- 🔗 Se integra sin problemas con **CUALQUIER** entorno CI/CD.
- 🧬 Optimiza prompts automáticamente según los resultados de evaluación.
- 🏆 Evalúa fácilmente **CUALQUIER** LLM en benchmarks populares en [menos de 10 líneas de código](https://deepeval.com/docs/benchmarks-introduction?utm_source=GitHub), incluyendo MMLU, HellaSwag, DROP, BIG-Bench Hard, TruthfulQA, HumanEval y GSM8K.

<br />

# 🔌 Integraciones

DeepEval se conecta a cualquier framework de LLMs — OpenAI Agents, LangChain, CrewAI y más — y a stacks de voz como Vapi, ElevenLabs, LiveKit y Pipecat. Las mismas trazas pueden enviarse a **Confident AI** una vez en producción, donde las evaluaciones se ejecutan sobre cada traza real.

## Frameworks

- [LangChain](https://www.deepeval.com/integrations/frameworks/langchain?utm_source=GitHub) — evalúa aplicaciones LangChain con un callback handler
- [LangGraph](https://www.deepeval.com/integrations/frameworks/langgraph?utm_source=GitHub) — evalúa agentes LangGraph con un callback handler
- [Pydantic AI](https://www.deepeval.com/integrations/frameworks/pydanticai?utm_source=GitHub) — evalúa agentes Pydantic AI con validación con seguridad de tipos
- [CrewAI](https://www.deepeval.com/integrations/frameworks/crewai?utm_source=GitHub) — evalúa sistemas multiagente CrewAI
- [Anthropic](https://www.deepeval.com/integrations/frameworks/anthropic?utm_source=GitHub) — evalúa y traza aplicaciones Claude mediante un wrapper de cliente
- [AWS AgentCore](https://www.deepeval.com/integrations/frameworks/agentcore?utm_source=GitHub) — evalúa agentes desplegados en Amazon AgentCore
- [Google ADK](https://www.deepeval.com/integrations/frameworks/google-adk?utm_source=GitHub) — evalúa agentes Google ADK y flujos multiagente
- [AI SDK](https://www.deepeval.com/integrations/frameworks/ai-sdk?utm_source=GitHub) — evalúa generaciones de AI SDK y trayectorias de bucles de herramientas
- [Mastra](https://www.deepeval.com/integrations/frameworks/mastra?utm_source=GitHub) — evalúa agentes y flujos de trabajo de Mastra con trazado nativo
- [OpenAI](https://www.deepeval.com/integrations/frameworks/openai?utm_source=GitHub) — evalúa y traza aplicaciones OpenAI mediante un wrapper de cliente
- [OpenAI Agents](https://www.deepeval.com/integrations/frameworks/openai-agents?utm_source=GitHub) — evalúa OpenAI Agents de extremo a extremo en menos de un minuto
- [LlamaIndex](https://www.deepeval.com/integrations/frameworks/llamaindex?utm_source=GitHub) — evalúa agentes de IA y aplicaciones RAG construidas con LlamaIndex

## Conectores para agentes de voz

- [Vapi](https://www.deepeval.com/integrations/voice-agent-connectors/vapi?utm_source=GitHub) — simula llamadas a un asistente de Vapi sobre su transporte WebSocket
- [ElevenLabs](https://www.deepeval.com/integrations/voice-agent-connectors/elevenlabs?utm_source=GitHub) — simula llamadas a un agente conversacional de ElevenLabs
- [LiveKit](https://www.deepeval.com/integrations/voice-agent-connectors/livekit?utm_source=GitHub) — únete a la sala LiveKit de tu agente e intercambia audio mediante WebRTC
- [Pipecat](https://www.deepeval.com/integrations/voice-agent-connectors/pipecat?utm_source=GitHub) — conéctate a tu pipeline de Pipecat sobre su transporte WebSocket

## ☁️ Plataforma + Ecosistema

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=platform_section&ref_page=github/readme) es monitoreo de IA para aplicaciones en producción. DeepEval prueba lo que sabes que debes probar antes de lanzar; Confident AI encuentra lo que no previstes, y es agnóstico al modelo y al framework.

- Las trazas con fallos aparecen antes de que nadie haya escrito una evaluación para ellas, agrupadas en modos de fallo, con sentimiento y comportamiento del usuario a través de las trazas.
- Las trazas con fallos se dirigen a los anotadores adecuados y se convierten en goldens, por lo que los problemas de producción se transforman en tu próxima evaluación.
- Para equipos empresariales, un solo sistema para la calidad de la IA: evaluaciones, monitoreo, anotación humana y observabilidad nativa de voz, con gobernanza como puertas de lanzamiento.
- ¿Prefieres quedarte en tu editor? Inspecciona trazas con fallos y obtén los conjuntos de datos generados a partir de ellas en Claude Code o Cursor mediante el [servidor MCP](https://github.com/confident-ai/confident-mcp-server) de Confident AI.

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Arquitectura MCP de Confident AI" width="500">
</p>

<br />

# 🤖 Inicio rápido para Vibe-Coder

¿Quieres que tu agente de programación añada evaluaciones y corrija fallos por ti? Instala la skill de DeepEval, apúntala a tu agente de IA, agente de voz, chatbot multiturno, pipeline RAG o cualquier otra aplicación LLM, y pídele que genere un conjunto de datos, escriba la suite de evaluación, ejecute `deepeval test run` e itere sobre las métricas fallidas.

[Comienza con la guía de 5 minutos para vibe-coders](https://deepeval.com/docs/vibe-coder-quickstart?utm_source=GitHub).

<br />

# 🚀 Inicio rápido para humanos

Supongamos que tu aplicación LLM es un agente de IA de soporte al cliente; así es como DeepEval puede ayudarte a probar lo que has construido.

## Instalación

DeepEval funciona con **Python>=3.10+**.

```
pip install -U deepeval
```

## Crea una cuenta (muy recomendable)

Usar la plataforma `deepeval` te permitirá generar informes de pruebas compartibles en la nube. Es gratis, no requiere código adicional para configurarse y te recomendamos encarecidamente probarlo.

Para iniciar sesión, ejecuta:

```
deepeval login
```

Sigue las instrucciones en la CLI para crear una cuenta, copia tu clave API y pégala en la CLI. Todos los casos de prueba se registrarán automáticamente (encuentra más información sobre privacidad de datos [aquí](https://deepeval.com/docs/data-privacy?utm_source=GitHub)).

## Escribe tu primer caso de prueba

Crea un archivo de prueba:

```bash
touch test_ai_agent.py
```

Abre `test_ai_agent.py` y escribe tu primer caso de prueba para ejecutar una evaluación **de extremo a extremo** usando DeepEval, que trata tu aplicación LLM como una caja negra:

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

Configura tu `OPENAI_API_KEY` como variable de entorno (también puedes evaluar usando tu propio modelo personalizado; para más detalles visita [esta sección de nuestra documentación](https://deepeval.com/docs/metrics-introduction#using-a-custom-llm?utm_source=GitHub)):

```
export OPENAI_API_KEY="..."
```

Y finalmente, ejecuta `test_ai_agent.py` en la CLI:

```
deepeval test run test_ai_agent.py
```

**¡Felicidades! Tu caso de prueba debería haber pasado ✅** Desglosemos lo que ocurrió.

- La variable `input` simula una entrada de usuario y `actual_output` es un marcador de posición para lo que se supone que debe devolver tu aplicación a partir de esa entrada.
- La variable `expected_output` representa la respuesta ideal para un `input` dado, y [`GEval`](https://deepeval.com/docs/metrics-llm-evals) es una métrica respaldada por investigación que ofrece `deepeval` para evaluar las salidas de tu LLM bajo cualquier criterio personalizado con precisión similar a la humana.
- En este ejemplo, la métrica `criteria` es la corrección de `actual_output` en función del `expected_output` proporcionado.
- Todas las puntuaciones de las métricas van de 0 a 1, donde `threshold=0.5` determina finalmente si tu prueba ha pasado o no.

[Lee nuestra documentación](https://deepeval.com/docs/getting-started?utm_source=GitHub) para más información.

<br />

## Evaluaciones con trazabilidad completa

Usa `evals_iterator()` para ejecutar el mismo conjunto de datos a través de tu aplicación, ya sea que la instrumentes manualmente o mediante una de las integraciones de frameworks de DeepEval. Dado que el trazado captura la secuencia ordenada de decisiones del modelo, llamadas a herramientas y pasos intermedios, puedes ejecutar [evaluaciones basadas en trayectorias](https://deepeval.com/docs/evaluation-trajectory-based-llm-evals?utm_source=GitHub) sobre la ruta completa que toma tu agente de IA.

Aquí tienes un ejemplo de instrumentación manual:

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

Obtén más información sobre evaluaciones a nivel de componente [aquí.](https://www.deepeval.com/docs/evaluation-component-level-llm-evals)

<br />

## Evaluar sin integración con Pytest

Alternativamente, puedes evaluar sin Pytest, lo cual es más adecuado para un entorno de notebook.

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

## Uso de métricas independientes

DeepEval es extremadamente modular, lo que facilita a cualquiera usar cualquiera de nuestras métricas. Continuando con el ejemplo anterior:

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

Ten en cuenta que algunas métricas están diseñadas para casos de uso específicos, como agentes de IA, agentes de voz, chatbots multiturno, RAG y más. Asegúrate de consultar nuestra documentación para elegir la adecuada para tu caso de uso.

## Nota sobre variables de entorno (.env / .env.local)

DeepEval carga automáticamente `.env.local` y luego `.env` desde el directorio de trabajo actual **al momento de importar**.
**Precedencia:** entorno del proceso -> `.env.local` -> `.env`.
Desactívalo con `DEEPEVAL_DISABLE_DOTENV=1`.

```bash
cp .env.example .env.local
# then edit .env.local (ignored by git)
```

# DeepEval con Confident AI

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=cli_login_section&ref_page=github/readme) monitorea aplicaciones de IA en producción. Las evaluaciones se ejecutan sobre cada traza de producción, las trazas con fallos se agrupan en modos de fallo y cada una puede enviarse a los anotadores adecuados — ingenieros, QA, expertos de dominio o PMs — y convertirse en un golden para tu próxima evaluación. Las trazas que tu aplicación ya genera con DeepEval se transmiten sin cambios en el código.

Inicia sesión desde la CLI para conectarte:

```bash
deepeval login
```

Las ejecuciones de pruebas también aparecerán en la plataforma una vez que hayas iniciado sesión.

![GIF de demostración](assets/demo.gif)

¿Prefieres quedarte en tu IDE? Inspecciona trazas con fallos y obtén los conjuntos de datos construidos a partir de ellas mediante el [servidor MCP de Confident AI](https://github.com/confident-ai/confident-mcp-server) sin salir de tu editor.

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Arquitectura MCP de Confident AI" width="500">
</p>

Obtén más información en la [documentación de Confident AI](https://www.confident-ai.com/docs?utm_source=deepeval&utm_medium=github&utm_content=cloud_docs&ref_page=github/readme).

<br />

# Contribuir

Lee [CONTRIBUTING.md](https://github.com/confident-ai/deepeval/blob/main/CONTRIBUTING.md) para conocer nuestro código de conducta y el proceso para enviarnos pull requests.

<br />

# Hoja de ruta

Características:

- [x] Integración con Confident AI
- [x] Implementar G-Eval
- [x] Implementar métricas RAG
- [x] Implementar métricas conversacionales
- [x] Creación de conjuntos de datos de evaluación
- [x] Red-Teaming
- [ ] Métricas personalizadas DAG
- [ ] Guardrails

<br />

# Autores

Construido por los fundadores de Confident AI. Contacta a jeffreyip@confident-ai.com para cualquier consulta.

<br />

# Licencia

DeepEval está licenciado bajo Apache 2.0; consulta el archivo [LICENSE.md](https://github.com/confident-ai/deepeval/blob/main/LICENSE.md) para más detalles.
