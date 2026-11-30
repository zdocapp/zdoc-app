<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark.svg">
        <img alt="DeepEval." src="assets/hero/wordmark-light.svg" width="520">
    </picture>
</p>

<p align="center">
    <h1 align="center">O framework de avaliação de LLMs</h1>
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
        <a href="https://deepeval.com/docs/getting-started?utm_source=GitHub">Documentação</a> |
        <a href="#-metrics-and-features">Métricas e recursos</a> |
        <a href="#-quickstart">Início rápido</a> |
        <a href="#-integrations">Integrações</a> |
        <a href="https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=header_nav&ref_page=github/readme">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepeval/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/release/confident-ai/deepeval.svg?color=violet">
    </a>
    <a href="https://colab.research.google.com/drive/1PPxYEBa6eu__LquGoFFJZkhYgWVYE6kh?usp=sharing">
        <img alt="Testar o início rápido no Colab" src="https://colab.research.google.com/assets/colab-badge.svg">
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

**DeepEval** é um framework de avaliação de LLMs de código aberto e fácil de usar para avaliar sistemas baseados em grandes modelos de linguagem. Ele é semelhante ao Pytest, mas especializado em testes unitários de aplicações LLM. O DeepEval incorpora as pesquisas mais recentes para executar avaliações por meio de métricas como G-Eval, task completion, answer relevancy, hallucination, etc., que utilizam LLM-as-a-judge e outros modelos de NLP executados **localmente na sua máquina**.

Esteja você construindo agentes de IA, agentes de voz, chatbots multiturno, pipelines RAG ou qualquer outra solução implementada via LangChain ou OpenAI, o DeepEval atende às suas necessidades. Com ele, você pode avaliar facilmente:

- **Aplicações LLM de ponta a ponta** como caixas-pretas
- **Trajetórias completas de agentes de IA** em cada decisão e ação
- **Etapas individuais de agentes de IA**, como chamadas de LLM, uso de ferramentas, recuperação (retrieval) e transferências entre subagentes

Use essas avaliações para determinar os modelos, prompts e arquiteturas ideais para melhorar a qualidade da sua IA, evitar o desvio de prompts (prompt drifting) ou até mesmo migrar da OpenAI para o Claude com confiança.

> O Jev agora está disponível no DeepEval, tanto nas métricas existentes quanto no mais recente [JevEval.](https://deepeval.com/docs/metrics-jev-eval)

> [!IMPORTANT]
> Se você já está em produção, o [Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=signup_callout&ref_page=github/readme) expõe traces com falha antes que alguém tenha escrito uma avaliação para eles, agrupa-os em modos de falha e os transforma na sua próxima avaliação.
>
> ![GIF de demonstração](assets/demo.gif)

<br />

# 🔥 Métricas e recursos

- 📐 Grande variedade de métricas de avaliação de LLMs prontas para uso (todas com explicações) alimentadas por **QUALQUER** LLM de sua escolha, métodos estatísticos ou modelos de NLP que rodam **localmente na sua máquina**, cobrindo todos os casos de uso:

  - **Métricas personalizadas e de uso geral:**

    - [JevEval](https://deepeval.com/docs/metrics-jev-eval) — uma métrica personalizada pontuada pelo Jev, um modelo System One que responde às suas perguntas com probabilidades calibradas em vez de texto gerado
    - [G-Eval](https://deepeval.com/docs/metrics-llm-evals) — uma métrica LLM-as-a-judge baseada em pesquisa para avaliar qualquer critério personalizado com precisão semelhante à humana
    - [DAG](https://deepeval.com/docs/metrics-dag) — o construtor determinístico de métricas LLM-as-a-judge baseado em grafos do DeepEval

  - <details>
    <summary><b>Métricas de agentes de IA</b></summary>

    - [Task Completion](https://deepeval.com/docs/metrics-task-completion) — avalia se um agente de IA atingiu seu objetivo
    - [Tool Correctness](https://deepeval.com/docs/metrics-tool-correctness) — verifica se as ferramentas corretas foram chamadas com os argumentos corretos
    - [Goal Accuracy](https://deepeval.com/docs/metrics-goal-accuracy) — mede com que precisão o agente alcançou o objetivo pretendido
    - [Step Efficiency](https://deepeval.com/docs/metrics-step-efficiency) — avalia se o agente executou etapas desnecessárias
    - [Plan Adherence](https://deepeval.com/docs/metrics-plan-adherence) — verifica se o agente seguiu o plano esperado
    - [Plan Quality](https://deepeval.com/docs/metrics-plan-quality) — avalia a qualidade do plano do agente
    - [Tool Use](https://deepeval.com/docs/metrics-tool-use) — mede a qualidade do uso de ferramentas
    - [Argument Correctness](https://deepeval.com/docs/metrics-argument-correctness) — valida os argumentos de chamadas de ferramentas

    </details>

  - <details>
    <summary><b>Métricas de agentes de voz</b></summary>

    - [Agent Responsiveness](https://deepeval.com/docs/metrics-agent-responsiveness) — verifica se o agente de voz respondeu quando falaram com ele
    - [Turn-Taking Naturalness](https://deepeval.com/docs/metrics-turn-taking-naturalness) — mede a latência de resposta e interrupções ao longo da chamada
    - [Voice Naturalness](https://deepeval.com/docs/metrics-voice-naturalness) — avalia quão natural o agente de voz soa
    - [Transcription Accuracy](https://deepeval.com/docs/metrics-transcription-accuracy) — verifica se o reconhecimento de fala do agente ouviu o interlocutor corretamente
    - [Audio Glitch](https://deepeval.com/docs/metrics-audio-glitch) — detecta artefatos de áudio na fala do agente de voz

    </details>

  - <details>
    <summary><b>Métricas multiturno</b></summary>

    - [Knowledge Retention](https://deepeval.com/docs/metrics-knowledge-retention) — avalia se o chatbot retém informações factuais ao longo de uma conversa
    - [Conversation Completeness](https://deepeval.com/docs/metrics-conversation-completeness) — mede se o chatbot atende às necessidades do usuário ao longo de uma conversa
    - [Turn Relevancy](https://deepeval.com/docs/metrics-turn-relevancy) — avalia se o chatbot gera respostas consistentemente relevantes ao longo de uma conversa
    - [Turn Faithfulness](https://deepeval.com/docs/metrics-turn-faithfulness) — verifica se as respostas do chatbot estão factualmente fundamentadas no contexto de recuperação entre turnos
    - [Role Adherence](https://deepeval.com/docs/metrics-role-adherence) — avalia se o chatbot adere ao seu papel atribuído ao longo de uma conversa

    </details>

  - <details>
    <summary><b>Métricas RAG</b></summary>

    - [Answer Relevancy](https://deepeval.com/docs/metrics-answer-relevancy) — mede quão relevante a saída é para a entrada
    - [Faithfulness](https://deepeval.com/docs/metrics-faithfulness) — avalia se a saída do pipeline RAG se alinha factualmente com o contexto de recuperação
    - [Contextual Recall](https://deepeval.com/docs/metrics-contextual-recall) — mede quão bem o contexto de recuperação do pipeline RAG se alinha com a saída esperada
    - [Contextual Precision](https://deepeval.com/docs/metrics-contextual-precision) — avalia se nós relevantes no contexto de recuperação do pipeline RAG são classificados mais alto
    - [Contextual Relevancy](https://deepeval.com/docs/metrics-contextual-relevancy) — mede a relevância geral do contexto de recuperação do pipeline RAG para a entrada
    - [RAGAS](https://deepeval.com/docs/metrics-ragas) — média de answer relevancy, faithfulness, contextual precision e contextual recall

    </details>

  - <details>
    <summary><b>Métricas MCP</b></summary>

    - [MCP Task Completion](https://deepeval.com/docs/metrics-mcp-task-completion) — avalia com que eficácia um agente baseado em MCP realiza uma tarefa
    - [MCP Use](https://deepeval.com/docs/metrics-mcp-use) — mede com que eficácia um agente usa seus servidores MCP disponíveis
    - [Multi-Turn MCP Use](https://deepeval.com/docs/metrics-multi-turn-mcp-use) — avalia o uso de servidores MCP ao longo dos turnos de conversa

    </details>

  - <details>
    <summary><b>Métricas multimodais</b></summary>

    - [Text to Image](https://deepeval.com/docs/multimodal-metrics-text-to-image) — avalia a qualidade de geração de imagens com base na consistência semântica e qualidade perceptual
    - [Image Editing](https://deepeval.com/docs/multimodal-metrics-image-editing) — avalia a qualidade de edição de imagens com base na consistência semântica e qualidade perceptual
    - [Image Coherence](https://deepeval.com/docs/multimodal-metrics-image-coherence) — mede quão bem as imagens se alinham ao texto que as acompanha
    - [Image Helpfulness](https://deepeval.com/docs/multimodal-metrics-image-helpfulness) — avalia quão eficazmente as imagens contribuem para a compreensão do texto pelo usuário
    - [Image Reference](https://deepeval.com/docs/multimodal-metrics-image-reference) — avalia com que precisão as imagens são referenciadas ou explicadas pelo texto acompanhante

    </details>

  - <details>
    <summary><b>Outras métricas</b></summary>

    - [Hallucination](https://deepeval.com/docs/metrics-hallucination) — verifica se o LLM gera informações factualmente corretas em relação ao contexto fornecido
    - [Summarization](https://deepeval.com/docs/metrics-summarization) — avalia se os resumos são factualmente corretos e incluem os detalhes necessários
    - [Bias](https://deepeval.com/docs/metrics-bias) — detecta viés de gênero, racial ou político nas saídas de LLM
    - [Toxicity](https://deepeval.com/docs/metrics-toxicity) — avalia a toxicidade nas saídas de LLM
    - [JSON Correctness](https://deepeval.com/docs/metrics-json-correctness) — verifica se a saída corresponde a um esquema JSON esperado
    - [Prompt Alignment](https://deepeval.com/docs/metrics-prompt-alignment) — mede se a saída está alinhada às instruções do modelo de prompt

    </details>

- 🎯 Suporta avaliação de LLMs de ponta a ponta e em nível de componente.
- 🧩 Crie suas próprias métricas personalizadas integradas automaticamente ao ecossistema DeepEval.
- 🔮 Gere conjuntos de dados sintéticos de turno único e multiturno, e simule chamadas de voz ao vivo contra seu agente de voz.
- 🔗 Integra-se perfeitamente com **QUALQUER** ambiente de CI/CD.
- 🧬 Otimize prompts automaticamente com base nos resultados da avaliação.
- 🏆 Avalie facilmente **QUALQUER** LLM em benchmarks populares em [menos de 10 linhas de código](https://deepeval.com/docs/benchmarks-introduction?utm_source=GitHub), incluindo MMLU, HellaSwag, DROP, BIG-Bench Hard, TruthfulQA, HumanEval, GSM8K.

<br />

# 🔌 Integrações

O DeepEval se conecta a qualquer framework de LLM — OpenAI Agents, LangChain, CrewAI e outros — e a stacks de voz como Vapi, ElevenLabs, LiveKit e Pipecat. Os mesmos traces podem ir para o **Confident AI** quando estiver em produção, onde as avaliações são executadas em cada trace real.

## Frameworks

- [LangChain](https://www.deepeval.com/integrations/frameworks/langchain?utm_source=GitHub) — avalie aplicações LangChain com um callback handler
- [LangGraph](https://www.deepeval.com/integrations/frameworks/langgraph?utm_source=GitHub) — avalie agentes LangGraph com um callback handler
- [Pydantic AI](https://www.deepeval.com/integrations/frameworks/pydanticai?utm_source=GitHub) — avalie agentes Pydantic AI com validação com segurança de tipos
- [CrewAI](https://www.deepeval.com/integrations/frameworks/crewai?utm_source=GitHub) — avalie sistemas multiagente CrewAI
- [Anthropic](https://www.deepeval.com/integrations/frameworks/anthropic?utm_source=GitHub) — avalie e traceie aplicações Claude por meio de um wrapper de cliente
- [AWS AgentCore](https://www.deepeval.com/integrations/frameworks/agentcore?utm_source=GitHub) — avalie agentes implantados no Amazon AgentCore
- [Google ADK](https://www.deepeval.com/integrations/frameworks/google-adk?utm_source=GitHub) — avalie agentes Google ADK e fluxos multiagente
- [AI SDK](https://www.deepeval.com/integrations/frameworks/ai-sdk?utm_source=GitHub) — avalie gerações do AI SDK e trajetórias de loops de ferramentas
- [Mastra](https://www.deepeval.com/integrations/frameworks/mastra?utm_source=GitHub) — avalie agentes e fluxos de trabalho Mastra com tracing nativo
- [OpenAI](https://www.deepeval.com/integrations/frameworks/openai?utm_source=GitHub) — avalie e traceie aplicações OpenAI por meio de um wrapper de cliente
- [OpenAI Agents](https://www.deepeval.com/integrations/frameworks/openai-agents?utm_source=GitHub) — avalie OpenAI Agents de ponta a ponta em menos de um minuto
- [LlamaIndex](https://www.deepeval.com/integrations/frameworks/llamaindex?utm_source=GitHub) — avalie agentes de IA e aplicações RAG construídas com LlamaIndex

## Conectores para agentes de voz

- [Vapi](https://www.deepeval.com/integrations/voice-agent-connectors/vapi?utm_source=GitHub) — simule chamadas para um assistente Vapi sobre seu transporte WebSocket
- [ElevenLabs](https://www.deepeval.com/integrations/voice-agent-connectors/elevenlabs?utm_source=GitHub) — simule chamadas para um agente conversacional da ElevenLabs
- [LiveKit](https://www.deepeval.com/integrations/voice-agent-connectors/livekit?utm_source=GitHub) — entre na sala LiveKit do seu agente e troque áudio via WebRTC
- [Pipecat](https://www.deepeval.com/integrations/voice-agent-connectors/pipecat?utm_source=GitHub) — conecte-se ao seu pipeline Pipecat sobre seu transporte WebSocket

## ☁️ Plataforma + Ecossistema

O [Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=platform_section&ref_page=github/readme) é monitoramento de IA para aplicações em produção. O DeepEval testa o que você sabe que deve testar antes de lançar; o Confident AI encontra o que você não previu, e é agnóstico a modelo e framework.

- Traces com falha surgem antes que alguém tenha escrito uma avaliação para eles, agrupados em modos de falha, com sentimento e comportamento do usuário entre os traces.
- Traces com falha são direcionados aos anotadores certos e tornam-se goldens, de modo que problemas de produção viram sua próxima avaliação.
- Para equipes corporativas, um único sistema para qualidade de IA: avaliações, monitoramento, anotação humana e observabilidade nativa de voz, com governança como portões de lançamento.
- Prefere permanecer no seu editor? Inspecione traces com falha e obtenha os conjuntos de dados construídos a partir deles no Claude Code ou Cursor através do [servidor MCP](https://github.com/confident-ai/confident-mcp-server) do Confident AI.

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Arquitetura MCP do Confident AI" width="500">
</p>

<br />

# 🤖 Início rápido para Vibe-Coder

Quer que seu agente de programação adicione avaliações e corrija falhas para você? Instale a skill do DeepEval, aponte-a para seu agente de IA, agente de voz, chatbot multiturno, pipeline RAG ou qualquer outro app LLM e peça para gerar um conjunto de dados, escrever a suíte de avaliação, executar `deepeval test run` e iterar nas métricas com falha.

[Comece com o guia de 5 minutos para vibe-coders](https://deepeval.com/docs/vibe-coder-quickstart?utm_source=GitHub).

<br />

# 🚀 Início rápido humano

Vamos imaginar que sua aplicação LLM é um agente de IA de suporte ao cliente; veja como o DeepEval pode ajudar a testar o que você construiu.

## Instalação

O DeepEval funciona com **Python>=3.10+**.

```
pip install -U deepeval
```

## Crie uma conta (altamente recomendado)

Usar a plataforma `deepeval` permitirá gerar relatórios de teste compartilháveis na nuvem. É gratuito, não exige código adicional para configurar e recomendamos fortemente experimentar.

Para fazer login, execute:

```
deepeval login
```

Siga as instruções na CLI para criar uma conta, copie sua chave de API e cole-a na CLI. Todos os casos de teste serão registrados automaticamente (saiba mais sobre privacidade de dados [aqui](https://deepeval.com/docs/data-privacy?utm_source=GitHub)).

## Escreva seu primeiro caso de teste

Crie um arquivo de teste:

```bash
touch test_ai_agent.py
```

Abra `test_ai_agent.py` e escreva seu primeiro caso de teste para executar uma avaliação **de ponta a ponta** usando o DeepEval, que trata seu app LLM como uma caixa-preta:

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

Defina sua `OPENAI_API_KEY` como variável de ambiente (você também pode avaliar usando seu próprio modelo personalizado; para mais detalhes visite [esta parte da nossa documentação](https://deepeval.com/docs/metrics-introduction#using-a-custom-llm?utm_source=GitHub)):

```
export OPENAI_API_KEY="..."
```

E, por fim, execute `test_ai_agent.py` na CLI:

```
deepeval test run test_ai_agent.py
```

**Parabéns! Seu caso de teste deve ter passado ✅** Vamos entender o que aconteceu.

- A variável `input` simula uma entrada de usuário e `actual_output` é um marcador de posição para o que sua aplicação deve retornar com base nessa entrada.
- A variável `expected_output` representa a resposta ideal para um determinado `input`, e [`GEval`](https://deepeval.com/docs/metrics-llm-evals) é uma métrica baseada em pesquisa fornecida pelo `deepeval` para você avaliar as saídas do seu LLM em qualquer critério personalizado com precisão semelhante à humana.
- Neste exemplo, o `criteria` da métrica é a correção do `actual_output` com base no `expected_output` fornecido.
- Todas as pontuações de métricas variam de 0 a 1, onde `threshold=0.5` determina, em última instância, se o teste passou ou não.

[Leia nossa documentação](https://deepeval.com/docs/getting-started?utm_source=GitHub) para mais informações!

<br />

## Avaliações com rastreabilidade completa

Use `evals_iterator()` para executar o mesmo conjunto de dados por meio da sua aplicação, quer você a instrumente manualmente ou por meio de uma das integrações de frameworks do DeepEval. Como o tracing captura a sequência ordenada de decisões do modelo, chamadas de ferramentas e etapas intermediárias, você pode executar [avaliações baseadas em trajetória](https://deepeval.com/docs/evaluation-trajectory-based-llm-evals?utm_source=GitHub) sobre o caminho completo percorrido pelo seu agente de IA.

Aqui está um exemplo de instrumentação manual:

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

Saiba mais sobre avaliações em nível de componente [aqui.](https://www.deepeval.com/docs/evaluation-component-level-llm-evals)

<br />

## Avaliar sem integração com Pytest

Como alternativa, você pode avaliar sem o Pytest, o que é mais adequado para um ambiente de notebook.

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

## Usando métricas autônomas

O DeepEval é extremamente modular, facilitando o uso de qualquer uma das nossas métricas. Continuando do exemplo anterior:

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

Observe que algumas métricas são criadas para casos de uso específicos, como agentes de IA, agentes de voz, chatbots multiturno, RAG e muito mais. Certifique-se de usar nossa documentação para escolher a métrica certa para o seu caso de uso.

## Uma nota sobre variáveis de ambiente (.env / .env.local)

O DeepEval carrega automaticamente `.env.local` e depois `.env` do diretório de trabalho atual **no momento da importação**.
**Precedência:** env do processo -> `.env.local` -> `.env`.
Desative com `DEEPEVAL_DISABLE_DOTENV=1`.

```bash
cp .env.example .env.local
# then edit .env.local (ignored by git)
```

# DeepEval com Confident AI

O [Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=cli_login_section&ref_page=github/readme) monitora aplicações de IA em produção. As avaliações rodam em cada trace de produção, traces com falha são agrupados em modos de falha, e cada um pode ser direcionado aos anotadores certos — engenheiros, QA, especialistas de domínio ou PMs — e transformado em um golden para sua próxima avaliação. Os traces que sua aplicação já produz com o DeepEval são transmitidos para ele sem alterações no código.

Faça login pela CLI para conectar:

```bash
deepeval login
```

As execuções de teste também aparecem na plataforma depois que você estiver conectado.

![GIF de demonstração](assets/demo.gif)

Prefere ficar na sua IDE? Inspecione traces com falha e obtenha os conjuntos de dados construídos a partir deles através do [servidor MCP do Confident AI](https://github.com/confident-ai/confident-mcp-server) sem sair do seu editor.

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Arquitetura MCP do Confident AI" width="500">
</p>

Saiba mais na [documentação do Confident AI](https://www.confident-ai.com/docs?utm_source=deepeval&utm_medium=github&utm_content=cloud_docs&ref_page=github/readme).

<br />

# Contribuindo

Leia [CONTRIBUTING.md](https://github.com/confident-ai/deepeval/blob/main/CONTRIBUTING.md) para detalhes sobre nosso código de conduta e o processo para enviar pull requests.

<br />

# Roteiro

Recursos:

- [x] Integração com Confident AI
- [x] Implementar G-Eval
- [x] Implementar métricas RAG
- [x] Implementar métricas conversacionais
- [x] Criação de conjuntos de dados de avaliação
- [x] Red-Teaming
- [ ] Métricas personalizadas DAG
- [ ] Guardrails

<br />

# Autores

Construído pelos fundadores da Confident AI. Entre em contato pelo jeffreyip@confident-ai.com para todas as consultas.

<br />

# Licença

O DeepEval é licenciado sob Apache 2.0 — consulte o arquivo [LICENSE.md](https://github.com/confident-ai/deepeval/blob/main/LICENSE.md) para mais detalhes.
