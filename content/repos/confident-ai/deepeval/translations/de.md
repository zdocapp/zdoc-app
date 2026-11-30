<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark.svg">
        <img alt="DeepEval." src="assets/hero/wordmark-light.svg" width="520">
    </picture>
</p>

<p align="center">
    <h1 align="center">Das LLM-Evaluierungsframework</h1>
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
        <a href="https://deepeval.com/docs/getting-started?utm_source=GitHub">Dokumentation</a> |
        <a href="#-metrics-and-features">Metriken und Funktionen</a> |
        <a href="#-quickstart">Erste Schritte</a> |
        <a href="#-integrations">Integrationen</a> |
        <a href="https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=header_nav&ref_page=github/readme">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepeval/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/release/confident-ai/deepeval.svg?color=violet">
    </a>
    <a href="https://colab.research.google.com/drive/1PPxYEBa6eu__LquGoFFJZkhYgWVYE6kh?usp=sharing">
        <img alt="Schnellstart in Colab testen" src="https://colab.research.google.com/assets/colab-badge.svg">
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

**DeepEval** ist ein benutzerfreundliches Open-Source-Framework zur Evaluierung von Large-Language-Model-Systemen. Es ähnelt Pytest, ist jedoch speziell auf Unit-Tests für LLM-Anwendungen ausgerichtet. DeepEval integriert aktuelle Forschungsergebnisse für Evaluierungen anhand von Metriken wie G-Eval, Task Completion, Answer Relevancy, Hallucination usw., die LLM-as-a-Judge sowie andere NLP-Modelle verwenden, welche **lokal auf Ihrem Rechner** ausgeführt werden.

Egal, ob Sie KI-Agenten, Sprachagenten, Multi-Turn-Chatbots, RAG-Pipelines oder andere Systeme mit LangChain oder OpenAI entwickeln – DeepEval unterstützt Sie dabei. Damit können Sie ganz einfach evaluieren:

- **LLM-Apps End-to-End** als Blackbox
- **Vollständige KI-Agenten-Trajektorien** über jede Entscheidung und Aktion hinweg
- **Einzelne Schritte von KI-Agenten** wie LLM-Aufrufe, Tool-Nutzung, Retrieval und Sub-Agent-Übergaben

Nutzen Sie diese Evaluierungen, um die optimalen Modelle, Prompts und Architekturen zur Verbesserung Ihrer KI-Qualität zu bestimmen, Prompt-Drifting zu verhindern oder sicher von OpenAI zu Claude zu wechseln.

> Jev ist jetzt in DeepEval verfügbar, sowohl in bestehenden Metriken als auch im neuen [JevEval.](https://deepeval.com/docs/metrics-jev-eval)

> [!IMPORTANT]
> Wenn Sie bereits in der Produktion sind, deckt [Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=signup_callout&ref_page=github/readme) fehlerhafte Traces auf, bevor jemand eine Evaluierung dafür geschrieben hat, gruppiert sie in Fehlermodi und verwandelt sie in Ihre nächste Evaluierung.
>
> ![Demo-GIF](assets/demo.gif)

<br />

# 🔥 Metriken und Funktionen

- 📐 Große Auswahl an sofort einsatzbereiten LLM-Evaluierungsmetriken (alle mit Erklärungen), unterstützt durch **JEDES** LLM Ihrer Wahl, statistische Methoden oder NLP-Modelle, die **lokal auf Ihrem Rechner** laufen, für alle Anwendungsfälle:

  - **Benutzerdefinierte, universelle Metriken:**

    - [JevEval](https://deepeval.com/docs/metrics-jev-eval) — eine benutzerdefinierte Metrik, bewertet von Jev, einem System-One-Modell, das Ihre Fragen mit kalibrierten Wahrscheinlichkeiten statt generiertem Text beantwortet
    - [G-Eval](https://deepeval.com/docs/metrics-llm-evals) — eine forschungsbasierte LLM-as-a-Judge-Metrik zur Evaluierung beliebiger benutzerdefinierter Kriterien mit menschenähnlicher Genauigkeit
    - [DAG](https://deepeval.com/docs/metrics-dag) — DeepEvals graphbasierter deterministischer LLM-as-a-Judge-Metrik-Builder

  - <details>
    <summary><b>KI-Agenten-Metriken</b></summary>

    - [Task Completion](https://deepeval.com/docs/metrics-task-completion) — bewertet, ob ein KI-Agent sein Ziel erreicht hat
    - [Tool Correctness](https://deepeval.com/docs/metrics-tool-correctness) — prüft, ob die richtigen Tools mit den richtigen Argumenten aufgerufen wurden
    - [Goal Accuracy](https://deepeval.com/docs/metrics-goal-accuracy) — misst, wie genau der Agent das beabsichtigte Ziel erreicht hat
    - [Step Efficiency](https://deepeval.com/docs/metrics-step-efficiency) — bewertet, ob der Agent unnötige Schritte unternommen hat
    - [Plan Adherence](https://deepeval.com/docs/metrics-plan-adherence) — prüft, ob der Agent dem erwarteten Plan gefolgt ist
    - [Plan Quality](https://deepeval.com/docs/metrics-plan-quality) — bewertet die Qualität des Plans des Agenten
    - [Tool Use](https://deepeval.com/docs/metrics-tool-use) — misst die Qualität der Tool-Nutzung
    - [Argument Correctness](https://deepeval.com/docs/metrics-argument-correctness) — validiert Argumente von Tool-Aufrufen

    </details>

  - <details>
    <summary><b>Sprachagenten-Metriken</b></summary>

    - [Agent Responsiveness](https://deepeval.com/docs/metrics-agent-responsiveness) — prüft, ob der Sprachagent geantwortet hat, wenn er angesprochen wurde
    - [Turn-Taking Naturalness](https://deepeval.com/docs/metrics-turn-taking-naturalness) — misst Antwortlatenz und Unterbrechungen während des Gesprächs
    - [Voice Naturalness](https://deepeval.com/docs/metrics-voice-naturalness) — bewertet, wie natürlich der Sprachagent klingt
    - [Transcription Accuracy](https://deepeval.com/docs/metrics-transcription-accuracy) — prüft, ob die Spracherkennung des Sprachagenten den Anrufer korrekt verstanden hat
    - [Audio Glitch](https://deepeval.com/docs/metrics-audio-glitch) — erkennt Audio-Artefakte in der Sprache des Sprachagenten

    </details>

  - <details>
    <summary><b>Multi-Turn-Metriken</b></summary>

    - [Knowledge Retention](https://deepeval.com/docs/metrics-knowledge-retention) — bewertet, ob der Chatbot Fakteninformationen über ein Gespräch hinweg behält
    - [Conversation Completeness](https://deepeval.com/docs/metrics-conversation-completeness) — misst, ob der Chatbot die Bedürfnisse der Nutzer im gesamten Gespräch erfüllt
    - [Turn Relevancy](https://deepeval.com/docs/metrics-turn-relevancy) — bewertet, ob der Chatbot während eines Gesprächs konsistent relevante Antworten generiert
    - [Turn Faithfulness](https://deepeval.com/docs/metrics-turn-faithfulness) — prüft, ob die Antworten des Chatbots über Gesprächsrunden hinweg faktisch im Retrieval-Kontext verankert sind
    - [Role Adherence](https://deepeval.com/docs/metrics-role-adherence) — bewertet, ob der Chatbot seine zugewiesene Rolle während des gesamten Gesprächs einhält

    </details>

  - <details>
    <summary><b>RAG-Metriken</b></summary>

    - [Answer Relevancy](https://deepeval.com/docs/metrics-answer-relevancy) — misst, wie relevant die Ausgabe für die Eingabe ist
    - [Faithfulness](https://deepeval.com/docs/metrics-faithfulness) — bewertet, ob die Ausgabe der RAG-Pipeline faktisch mit dem Retrieval-Kontext übereinstimmt
    - [Contextual Recall](https://deepeval.com/docs/metrics-contextual-recall) — misst, wie gut der Retrieval-Kontext der RAG-Pipeline mit der erwarteten Ausgabe übereinstimmt
    - [Contextual Precision](https://deepeval.com/docs/metrics-contextual-precision) — bewertet, ob relevante Knoten im Retrieval-Kontext der RAG-Pipeline höher eingestuft werden
    - [Contextual Relevancy](https://deepeval.com/docs/metrics-contextual-relevancy) — misst die allgemeine Relevanz des Retrieval-Kontexts der RAG-Pipeline für die Eingabe
    - [RAGAS](https://deepeval.com/docs/metrics-ragas) — Durchschnitt aus Answer Relevancy, Faithfulness, Contextual Precision und Contextual Recall

    </details>

  - <details>
    <summary><b>MCP-Metriken</b></summary>

    - [MCP Task Completion](https://deepeval.com/docs/metrics-mcp-task-completion) — bewertet, wie effektiv ein MCP-basierter Agent eine Aufgabe erfüllt
    - [MCP Use](https://deepeval.com/docs/metrics-mcp-use) — misst, wie effektiv ein Agent seine verfügbaren MCP-Server nutzt
    - [Multi-Turn MCP Use](https://deepeval.com/docs/metrics-multi-turn-mcp-use) — bewertet die Nutzung von MCP-Servern über mehrere Gesprächsrunden hinweg

    </details>

  - <details>
    <summary><b>Multimodale Metriken</b></summary>

    - [Text to Image](https://deepeval.com/docs/multimodal-metrics-text-to-image) — bewertet die Bildgenerierungsqualität anhand semantischer Konsistenz und wahrnehmungsbezogener Qualität
    - [Image Editing](https://deepeval.com/docs/multimodal-metrics-image-editing) — bewertet die Bildbearbeitungsqualität anhand semantischer Konsistenz und wahrnehmungsbezogener Qualität
    - [Image Coherence](https://deepeval.com/docs/multimodal-metrics-image-coherence) — misst, wie gut Bilder zum begleitenden Text passen
    - [Image Helpfulness](https://deepeval.com/docs/multimodal-metrics-image-helpfulness) — bewertet, wie effektiv Bilder zum Textverständnis der Nutzer beitragen
    - [Image Reference](https://deepeval.com/docs/multimodal-metrics-image-reference) — bewertet, wie genau Bilder im begleitenden Text referenziert oder erklärt werden

    </details>

  - <details>
    <summary><b>Weitere Metriken</b></summary>

    - [Hallucination](https://deepeval.com/docs/metrics-hallucination) — prüft, ob das LLM anhand des bereitgestellten Kontexts faktisch korrekte Informationen generiert
    - [Summarization](https://deepeval.com/docs/metrics-summarization) — bewertet, ob Zusammenfassungen faktisch korrekt sind und notwendige Details enthalten
    - [Bias](https://deepeval.com/docs/metrics-bias) — erkennt geschlechtsspezifische, rassistische oder politische Verzerrungen in LLM-Ausgaben
    - [Toxicity](https://deepeval.com/docs/metrics-toxicity) — bewertet Toxizität in LLM-Ausgaben
    - [JSON Correctness](https://deepeval.com/docs/metrics-json-correctness) — prüft, ob die Ausgabe einem erwarteten JSON-Schema entspricht
    - [Prompt Alignment](https://deepeval.com/docs/metrics-prompt-alignment) — misst, ob die Ausgabe den Anweisungen in der Prompt-Vorlage entspricht

    </details>

- 🎯 Unterstützt sowohl End-to-End- als auch komponentenbasierte LLM-Evaluierung.
- 🧩 Erstellen Sie eigene benutzerdefinierte Metriken, die automatisch in das DeepEval-Ökosystem integriert werden.
- 🔮 Generieren Sie synthetische Single- und Multi-Turn-Datensätze und simulieren Sie Live-Sprachanrufe gegen Ihren Sprachagenten.
- 🔗 Nahtlose Integration in **JEDE** CI/CD-Umgebung.
- 🧬 Optimieren Sie Prompts automatisch basierend auf Evaluierungsergebnissen.
- 🏆 Benchmarken Sie **JEDES** LLM mühelos auf beliebten LLM-Benchmarks in [weniger als 10 Codezeilen](https://deepeval.com/docs/benchmarks-introduction?utm_source=GitHub), einschließlich MMLU, HellaSwag, DROP, BIG-Bench Hard, TruthfulQA, HumanEval, GSM8K.

<br />

# 🔌 Integrationen

DeepEval lässt sich in jedes LLM-Framework – OpenAI Agents, LangChain, CrewAI und mehr – sowie in Voice-Stacks wie Vapi, ElevenLabs, LiveKit und Pipecat einbinden. Dieselben Traces können nach dem Live-Gang an **Confident AI** gesendet werden, wo Evaluierungen auf jedem Produktions-Trace ausgeführt werden.

## Frameworks

- [LangChain](https://www.deepeval.com/integrations/frameworks/langchain?utm_source=GitHub) — LangChain-Anwendungen mit einem Callback-Handler evaluieren
- [LangGraph](https://www.deepeval.com/integrations/frameworks/langgraph?utm_source=GitHub) — LangGraph-Agenten mit einem Callback-Handler evaluieren
- [Pydantic AI](https://www.deepeval.com/integrations/frameworks/pydanticai?utm_source=GitHub) — Pydantic-AI-Agenten mit typsicherer Validierung evaluieren
- [CrewAI](https://www.deepeval.com/integrations/frameworks/crewai?utm_source=GitHub) — CrewAI-Multi-Agenten-Systeme evaluieren
- [Anthropic](https://www.deepeval.com/integrations/frameworks/anthropic?utm_source=GitHub) — Claude-Anwendungen über einen Client-Wrapper evaluieren und tracen
- [AWS AgentCore](https://www.deepeval.com/integrations/frameworks/agentcore?utm_source=GitHub) — auf Amazon AgentCore bereitgestellte Agenten evaluieren
- [Google ADK](https://www.deepeval.com/integrations/frameworks/google-adk?utm_source=GitHub) — Google-ADK-Agenten und Multi-Agenten-Workflows evaluieren
- [AI SDK](https://www.deepeval.com/integrations/frameworks/ai-sdk?utm_source=GitHub) — AI-SDK-Generierungen und Tool-Loop-Trajektorien evaluieren
- [Mastra](https://www.deepeval.com/integrations/frameworks/mastra?utm_source=GitHub) — Mastra-Agenten und Workflows mit nativem Tracing evaluieren
- [OpenAI](https://www.deepeval.com/integrations/frameworks/openai?utm_source=GitHub) — OpenAI-Anwendungen über einen Client-Wrapper evaluieren und tracen
- [OpenAI Agents](https://www.deepeval.com/integrations/frameworks/openai-agents?utm_source=GitHub) — OpenAI Agents End-to-End in unter einer Minute evaluieren
- [LlamaIndex](https://www.deepeval.com/integrations/frameworks/llamaindex?utm_source=GitHub) — mit LlamaIndex erstellte KI-Agenten und RAG-Anwendungen evaluieren

## Voice-Agent-Konnektoren

- [Vapi](https://www.deepeval.com/integrations/voice-agent-connectors/vapi?utm_source=GitHub) — Anrufe an einen Vapi-Assistenten über dessen WebSocket-Transport simulieren
- [ElevenLabs](https://www.deepeval.com/integrations/voice-agent-connectors/elevenlabs?utm_source=GitHub) — Anrufe an einen Konversationsagenten von ElevenLabs simulieren
- [LiveKit](https://www.deepeval.com/integrations/voice-agent-connectors/livekit?utm_source=GitHub) — dem LiveKit-Raum Ihres Agenten beitreten und Audio über WebRTC austauschen
- [Pipecat](https://www.deepeval.com/integrations/voice-agent-connectors/pipecat?utm_source=GitHub) — über den WebSocket-Transport mit Ihrer Pipecat-Pipeline verbinden

## ☁️ Plattform + Ökosystem

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=platform_section&ref_page=github/readme) ist KI-Monitoring für Anwendungen in der Produktion. DeepEval testet vor dem Release, was Sie testen müssen; Confident AI findet das, woran Sie nicht gedacht haben – modell- und framework-agnostisch.

- Fehlerhafte Traces werden aufgedeckt, bevor jemand eine Evaluierung dafür geschrieben hat, gruppiert nach Fehlermodi, einschließlich Nutzerstimmung und -verhalten über Traces hinweg.
- Fehlerhafte Traces werden an die richtigen Annotatoren weitergeleitet und zu Goldens gemacht, sodass Produktionsprobleme zu Ihrer nächsten Evaluierung werden.
- Für Enterprise-Teams ein System für KI-Qualität: Evaluierungen, Monitoring, menschliche Annotation und Voice-native Observability mit Governance als Release-Gates.
- Sie bleiben lieber in Ihrem Editor? Untersuchen Sie fehlerhafte Traces und rufen Sie die daraus erstellten Datensätze in Claude Code oder Cursor über den [MCP-Server](https://github.com/confident-ai/confident-mcp-server) von Confident AI ab.

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Confident AI MCP-Architektur" width="500">
</p>

<br />

# 🤖 Vibe-Coder Schnellstart

Möchten Sie, dass Ihr Coding-Agent Evaluierungen hinzufügt und Fehler für Sie behebt? Installieren Sie den DeepEval-Skill, richten Sie ihn auf Ihren KI-Agenten, Sprachagenten, Multi-Turn-Chatbot, Ihre RAG-Pipeline oder jede andere LLM-App und bitten Sie ihn, einen Datensatz zu generieren, die Eval-Suite zu schreiben, `deepeval test run` auszuführen und anhand der fehlgeschlagenen Metriken zu iterieren.

[Starten Sie mit dem 5-Minuten-Vibe-Coder-Leitfaden](https://deepeval.com/docs/vibe-coder-quickstart?utm_source=GitHub).

<br />

# 🚀 Human Schnellstart

Nehmen wir an, Ihre LLM-Anwendung ist ein KI-Agent für den Kundensupport; so hilft Ihnen DeepEval beim Testen Ihrer Entwicklung.

## Installation

DeepEval funktioniert mit **Python>=3.10+**.

```
pip install -U deepeval
```

## Konto erstellen (dringend empfohlen)

Die Nutzung der `deepeval`-Plattform ermöglicht es Ihnen, teilbare Testberichte in der Cloud zu generieren. Es ist kostenlos, erfordert keinen zusätzlichen Code zur Einrichtung und wir empfehlen ausdrücklich, es auszuprobieren.

Führen Sie zur Anmeldung folgenden Befehl aus:

```
deepeval login
```

Folgen Sie den Anweisungen in der CLI, um ein Konto zu erstellen, kopieren Sie Ihren API-Schlüssel und fügen Sie ihn in die CLI ein. Alle Testfälle werden automatisch protokolliert (weitere Informationen zum Datenschutz finden Sie [hier](https://deepeval.com/docs/data-privacy?utm_source=GitHub)).

## Schreiben Sie Ihren ersten Testfall

Erstellen Sie eine Testdatei:

```bash
touch test_ai_agent.py
```

Öffnen Sie `test_ai_agent.py` und schreiben Sie Ihren ersten Testfall für eine **End-to-End**-Evaluierung mit DeepEval, die Ihre LLM-App als Blackbox behandelt:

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

Setzen Sie Ihren `OPENAI_API_KEY` als Umgebungsvariable (Sie können auch mit Ihrem eigenen benutzerdefinierten Modell evaluieren; weitere Details finden Sie in [diesem Teil unserer Dokumentation](https://deepeval.com/docs/metrics-introduction#using-a-custom-llm?utm_source=GitHub)):

```
export OPENAI_API_KEY="..."
```

Und führen Sie schließlich `test_ai_agent.py` in der CLI aus:

```
deepeval test run test_ai_agent.py
```

**Herzlichen Glückwunsch! Ihr Testfall sollte bestanden sein ✅** Lassen Sie uns aufschlüsseln, was passiert ist.

- Die Variable `input` simuliert eine Nutzereingabe und `actual_output` ist ein Platzhalter für die erwartete Ausgabe Ihrer Anwendung basierend auf dieser Eingabe.
- Die Variable `expected_output` steht für die ideale Antwort zu einem gegebenen `input`, und [`GEval`](https://deepeval.com/docs/metrics-llm-evals) ist eine forschungsbasierte Metrik von `deepeval`, mit der Sie Ihre LLM-Ausgaben anhand beliebiger Kriterien mit menschenähnlicher Genauigkeit bewerten können.
- In diesem Beispiel ist die Metrik `criteria` die Korrektheit von `actual_output` basierend auf dem bereitgestellten `expected_output`.
- Alle Metrikwerte liegen zwischen 0 und 1, wobei `threshold=0.5` letztendlich bestimmt, ob Ihr Test bestanden wurde oder nicht.

[Lesen Sie unsere Dokumentation](https://deepeval.com/docs/getting-started?utm_source=GitHub) für weitere Informationen!

<br />

## Evaluierungen mit vollständiger Rückverfolgbarkeit

Verwenden Sie `evals_iterator()`, um denselben Datensatz durch Ihre App laufen zu lassen – unabhängig davon, ob Sie ihn manuell oder über eine der Framework-Integrationen von DeepEval instrumentieren. Da das Tracing die geordnete Abfolge von Modellentscheidungen, Tool-Aufrufen und Zwischenschritten erfasst, können Sie [trajektorienbasierte Evaluierungen](https://deepeval.com/docs/evaluation-trajectory-based-llm-evals?utm_source=GitHub) über den gesamten Pfad Ihres KI-Agenten durchführen.

Hier ist ein Beispiel für eine manuelle Instrumentierung:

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

Erfahren Sie [hier](https://www.deepeval.com/docs/evaluation-component-level-llm-evals) mehr über komponentenbasierte Evaluierungen.

<br />

## Evaluierung ohne Pytest-Integration

Alternativ können Sie auch ohne Pytest evaluieren, was sich besser für eine Notebook-Umgebung eignet.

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

## Verwendung eigenständiger Metriken

DeepEval ist extrem modular aufgebaut, sodass jeder problemlos jede unserer Metriken nutzen kann. Fortsetzung des vorherigen Beispiels:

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

Beachten Sie, dass einige Metriken für bestimmte Anwendungsfälle wie KI-Agenten, Sprachagenten, Multi-Turn-Chatbots, RAG und mehr entwickelt wurden. Nutzen Sie unsere Dokumentation, um die richtige Metrik für Ihren Anwendungsfall auszuwählen.

## Ein Hinweis zu Umgebungsvariablen (.env / .env.local)

DeepEval lädt beim Import automatisch `.env.local` und anschließend `.env` aus dem aktuellen Arbeitsverzeichnis.
**Reihenfolge (Vorrang):** Prozess-Umgebung -> `.env.local` -> `.env`.
Mit `DEEPEVAL_DISABLE_DOTENV=1` können Sie dies deaktivieren.

```bash
cp .env.example .env.local
# then edit .env.local (ignored by git)
```

# DeepEval mit Confident AI

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=cli_login_section&ref_page=github/readme) überwacht KI-Anwendungen in der Produktion. Evaluierungen laufen auf jedem Produktions-Trace, fehlerhafte Traces werden nach Fehlermodi geclustert und jeder einzelne kann an die passenden Annotatoren – Entwickler, QA, Fachexperten oder PMs – weitergeleitet und zu einem Golden für Ihre nächste Evaluierung gemacht werden. Die Traces, die Ihre App bereits mit DeepEval erzeugt, werden ohne Codeänderungen dorthin gestreamt.

Melden Sie sich über die CLI an, um eine Verbindung herzustellen:

```bash
deepeval login
```

Sobald Sie angemeldet sind, erscheinen auch Testläufe auf der Plattform.

![Demo-GIF](assets/demo.gif)

Sie bleiben lieber in Ihrer IDE? Untersuchen Sie fehlerhafte Traces und rufen Sie die daraus erstellten Datensätze über den [MCP-Server von Confident AI](https://github.com/confident-ai/confident-mcp-server) ab, ohne Ihren Editor zu verlassen.

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Confident AI MCP-Architektur" width="500">
</p>

Erfahren Sie mehr in der [Confident AI Dokumentation](https://www.confident-ai.com/docs?utm_source=deepeval&utm_medium=github&utm_content=cloud_docs&ref_page=github/readme).

<br />

# Mitwirken

Bitte lesen Sie [CONTRIBUTING.md](https://github.com/confident-ai/deepeval/blob/main/CONTRIBUTING.md) für Details zu unserem Verhaltenskodex und zum Ablauf beim Einreichen von Pull Requests.

<br />

# Roadmap

Funktionen:

- [x] Integration mit Confident AI
- [x] G-Eval implementieren
- [x] RAG-Metriken implementieren
- [x] Konversationsmetriken implementieren
- [x] Erstellung von Evaluierungsdatensätzen
- [x] Red-Teaming
- [ ] Benutzerdefinierte DAG-Metriken
- [ ] Guardrails

<br />

# Autoren

Entwickelt von den Gründern von Confident AI. Bei allen Anfragen wenden Sie sich an jeffreyip@confident-ai.com.

<br />

# Lizenz

DeepEval ist unter Apache 2.0 lizenziert – Details finden Sie in der Datei [LICENSE.md](https://github.com/confident-ai/deepeval/blob/main/LICENSE.md).
