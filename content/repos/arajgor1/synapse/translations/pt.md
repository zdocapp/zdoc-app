<div align="center">

<img src="synapse-logo.svg" alt="Synapse" width="520"/>

**Auditoria · Observabilidade · Conflito · Intenção · Raciocínio — para equipes agênticas entre fornecedores.**
Uma sessão do Synapse, dez SDKs de frameworks diferentes, um log unificado de envelopes.

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/)
[![PyPI](https://img.shields.io/pypi/v/synapse-protocol-py.svg?label=PyPI)](https://pypi.org/project/synapse-protocol-py/)
[![npm](https://img.shields.io/npm/v/synapse-protocol.svg?label=npm)](https://www.npmjs.com/package/synapse-protocol)
[![Downloads](https://static.pepy.tech/badge/synapse-protocol-py)](https://pepy.tech/project/synapse-protocol-py)
[![Spec: v1.0](https://img.shields.io/badge/spec-v1.0-green.svg)](spec/protocol-v1.0/)
[![Tests](https://img.shields.io/badge/tests-374%20passing-brightgreen.svg)](sdk-python/tests/)
[![Adapters](https://img.shields.io/badge/adapters-10%20Python%20%2B%201%20Node-brightgreen.svg)](sdk-python/synapse/frameworks/)
[![Cooperative build](https://img.shields.io/badge/cross--vendor%20build-10%2F10%20%E2%9C%93-brightgreen.svg)](bench/results/v32_app_bundle/)
[![App runs](https://img.shields.io/badge/Flask%20app-GET%20%2Ftodos%20%E2%86%92%20200-brightgreen.svg)](bench/results/v32_app_bundle/main.py)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2?logo=discord&logoColor=white)](https://github.com/arajgor1/synapse/discussions)
[![X](https://img.shields.io/badge/X-Follow-black?logo=x&logoColor=white)](https://github.com/arajgor1/synapse)

### ⭐ Star · 🍴 Fork · 💬 [Discussions](https://github.com/arajgor1/synapse/discussions) · 📖 [Benchmark](bench/PUBLIC_BENCHMARK.md) · 🧪 [v32 bundle](bench/results/v32_app_bundle/)

> **Audite o que fizeram. Observe-os ao vivo. Detecte seus conflitos. Persista cada intenção. Capture seu raciocínio. Em qualquer SDK de fornecedor.** O Synapse fica acima de AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK e Hermes — e emite um log unificado de envelopes, independentemente de em qual deles os seus agentes rodaram.

🌍 [🇺🇸 English](README.md) · [🇩🇪 DE](https://readme-i18n.com/arajgor1/synapse?lang=de) · [🇫🇷 FR](https://readme-i18n.com/arajgor1/synapse?lang=fr) · [🇪🇸 ES](https://readme-i18n.com/arajgor1/synapse?lang=es) · [🇨🇳 ZH](https://readme-i18n.com/arajgor1/synapse?lang=zh) · [🇯🇵 JA](https://readme-i18n.com/arajgor1/synapse?lang=ja) · [🇰🇷 KO](https://readme-i18n.com/arajgor1/synapse?lang=ko) · [🇮🇳 HI](https://readme-i18n.com/arajgor1/synapse?lang=hi) · [🇸🇦 AR](https://readme-i18n.com/arajgor1/synapse?lang=ar) · [🇷🇺 RU](https://readme-i18n.com/arajgor1/synapse?lang=ru) · [🇧🇷 PT](https://readme-i18n.com/arajgor1/synapse?lang=pt) · [🇮🇹 IT](https://readme-i18n.com/arajgor1/synapse?lang=it)

</div>

---

## O problema

Equipes agênticas de IA hoje abrangem múltiplos SDKs de fornecedores. Não existe uma camada de auditoria que os atravesse todos.

- ❌ **Rastreamentos específicos de fornecedor** — LangSmith registra LangChain; Phoenix registra OpenInference; Helicone registra OpenAI. Nenhum deles abrange dez SDKs em uma única sessão.
- ❌ **Sem `who did what` unificado** — quando um agente AutoGen e um agente CrewAI colaboram na mesma tarefa, nenhuma ferramenta entrega ambos em um único log.
- ❌ **Colisões silenciosas** — dois agentes escrevem no mesmo escopo; o último a escrever vence; ninguém percebe até que a produção quebre.
- ❌ **Sem artefato de conformidade** — quando um regulador pergunta “o que a equipe agêntica fez?”, você não consegue entregar uma única fonte da verdade.
- ❌ **Sem captura de raciocínio** — mesmo quando os modelos emitem blocos de pensamento (Anthropic extended thinking, raciocínio da série o), a maioria dos pipelines os descarta.

## A solução

O Synapse é um protocolo leve de coordenação + auditoria que você adiciona **acima** dos seus SDKs de frameworks existentes.

- ✅ **Um log de envelopes entre fornecedores** — envelopes INTENTION, THOUGHT, RESOLUTION, CONFLICT, PIVOT, BELIEF e COST_REPORT de cada adaptador chegam a um único par Postgres + Redis.
- ✅ **10 SDKs de fornecedores comprovadamente cooperando** — veja o [pacote de build cooperativo v32](bench/results/v32_app_bundle/), onde 10 agentes de frameworks construíram em conjunto um app Flask que realmente funciona.
- ✅ **Raciocínio de LLM capturado nativamente** — Anthropic extended thinking + raciocínio da série o + fallback PSEUDO_THOUGHT para modelos de texto simples. Logits/attention/hidden-states do HuggingFace para auto-hospedagem.
- ✅ **Detecção de conflitos + auto-merge** — o roteador L2 intercepta colisões antes que corrompam sua saída. `MergePolicy.auto_merge` usa seu LLM para reconciliar.
- ✅ **Audite também rastreamentos existentes** — `synapse audit ./traces.json` lê OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL.

> Fica ao lado — não contra — das ferramentas de observabilidade que você já usa. Elas são a camada de rastreamento em nível de chamada; nós somos a camada de envelopes entre fornecedores (auditoria · observabilidade · conflito · intenção · raciocínio). Elas se complementam.

---

## O que acabou de chegar (v0.2.8)

**Dez agentes de dez SDKs de frameworks diferentes colaboraram em uma sessão do Synapse
para construir um app Todo em Flask — e o app realmente funciona.**

O arquivo produzido [`bench/results/v32_app_bundle/main.py`](bench/results/v32_app_bundle/main.py)
atende `GET /todos → 200`. O [`envelopes.jsonl`](bench/results/v32_app_bundle/envelopes.jsonl)
carrega envelopes INTENTION de `autogen_default`, `backend_engineer`
(crewai), `tools` (langgraph), `agent` (pydantic_ai) e outros — um
log de auditoria unificado entre fornecedores. Linha do tempo ponta a ponta em
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md#phase-10--v028-zero-backlog-convergence-v21v28-2026-05-12).

| | Resultado |
|---|---|
| SDKs de fornecedores cooperando | **10** — AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK, Hermes |
| Arquivos produzidos | **10/10** (8 diretos + 2 via fallback) |
| INTENTIONs do Synapse persistidas | **8** no Postgres, todas com tag de fornecedor |
| App roda (Flask test_client) | ✅ `GET /todos → 200` |
| Benchmark de convergência (v26 ↔ v27) | **10/10 V1_PASS determinístico, reproduzível byte a byte** |

Reproduza localmente em ~10 segundos:

```bash
git clone https://github.com/arajgor1/synapse && cd synapse
pip install flask
cd bench/results/v32_app_bundle
python -c "import main; print(main.app.test_client().get('/todos').status_code)"
# → 200
```

---

## Experimente em 60 segundos — sem infraestrutura, sem variáveis de ambiente

```bash
pip install synapse-protocol-py

# Terminal 1: live coordination dashboard, browser auto-opens
synapse watch --session demo

# Terminal 2: run any agent code in the same project tree
SYNAPSE_SESSION_ID=demo python your_agent_script.py
```

É isso. **Sem Redis, sem Postgres, sem variáveis de ambiente.** Modo zero-infra (barramento em memória + SQLite automático em `~/.synapse/state.db` + roteador L2 em processo iniciado automaticamente) para que um novo usuário veja valor real de coordenação em dois comandos no terminal.

O painel atualiza ao vivo: toda chamada `synapse.intend()` aparece; toda colisão entre agentes que o roteador em processo captura surge com atribuição completa e informações de escopo.

Para coordenação multiprocesso, defina `SYNAPSE_REDIS_URL` e `SYNAPSE_POSTGRES_DSN` e você terá o modo ao vivo. O mesmo código.

### Ou: audite exportações de rastreamentos existentes

```bash
pip install synapse-protocol-py
synapse audit ./traces.json
```

Suporta OpenInference / OTel · LangSmith · AWS Bedrock Agents · GCP Vertex Agent Builder · Azure AI Agent Service · JSONL simples — detectados automaticamente.

Sem rastreamento? Experimente a [ferramenta de auditoria hospedada](launch/hosted-audit/) (arraste e solte um JSON de rastreamento no navegador, zero instalação).

### Capture uma colisão real no seu próprio código (demo de 60 segundos)

```bash
git clone https://github.com/arajgor1/synapse
cd synapse/examples/crewai-marketing
python crew_no_synapse.py    # control: silently loses one writer's text
python crew.py               # with synapse: BOTH writers' work survives
```

`crew.py` executa três agentes (Researcher → Writer → Editor) em um diretório compartilhado `drafts/`. Sem o Synapse, o Editor sobrescreve silenciosamente o Writer. Com o Synapse, o roteador em processo captura a colisão de arquivo, `IntentionHandle.has_conflicts` do segundo escritor é True, e a demo alterna para uma variante por agente via `MergePolicy.work_on_different_scope`.

---

## Estado da arte e como o Synapse se diferencia

**O Synapse é uma implementação open-source de nível de produção na categoria *semantic-consensus* formalizada recentemente por Vivek Acharya** (["Semantic Consensus: Process-Aware Conflict Detection and Resolution for Enterprise Multi-Agent LLM Systems"](https://arxiv.org/abs/2604.16339), arXiv 2604.16339, março de 2026).

Compartilhamos a taxonomia de conflitos e as métricas alinhadas ao SCF:
- **Resource Contention** ↔ `scope_overlap`
- **Causal Violation** ↔ `stale_base_overwrite`
- **Contradictory Intent** ↔ caminho de divergência BELIEF
- Além da dica de nível de resolução SCF (política / capacidade / temporal) e da pontuação de desvio SAS em cada auditoria.

Diferimo-nos em três pontos:
1. **Auditoria sobre exportações de rastreamentos existentes** sem implantação de middleware, sem patch no runtime de agentes e sem modelo de processo escrito manualmente. O SCF exige bloqueio em linha; o Synapse roda a posteriori sobre o que seus agentes já emitem.
2. **Caminho de observador de sistema de arquivos para agentes de IDE/CLI** (Claude Code, Cursor, Codex CLI, Aider) que não expõem hooks de coordenação ao vivo.
3. **Evidências reais em SDKs reais publicados.** Todos os 11 adaptadores de frameworks (10 Python + 1 Node) foram verificados por meio de despacho real guiado por LLM com INTENTIONs persistidas de ponta a ponta em um sandbox Modal — autogen, crewai, langgraph, smolagents, agno, llama_index, pydantic_ai, openai_agents, google_adk, hermes (Python) + openclaw (TypeScript). A prova de build cooperativo entre fornecedores em [`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) mostra todos os 10 adaptadores Python colaborando em uma sessão do Synapse para produzir um app Flask executável, com reprodutibilidade byte a byte entre execuções (v26 ↔ v27). Histórico completo em [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md). A avaliação do SCF, em contraste, usa agentes simulados.

### Cobertura de frameworks (10 Python + 1 Node)

| Framework | Synapse v0.2.8 | Ponto de hook |
|---|---|---|
| **AutoGen** (Microsoft) | ✅ entregue | `FunctionTool.run` |
| **CrewAI** | ✅ entregue | `Task.execute` |
| **LangGraph** (LangChain) | ✅ entregue | `register_configure_hook` + patch `Runnable.ainvoke` |
| **smolagents** (HuggingFace) | ✅ entregue | `Tool.__call__` |
| **Agno** | ✅ entregue | `FunctionCall.execute` |
| **LlamaIndex** | ✅ entregue | `BaseWorkflowAgent._call_tool` + `AgentWorkflow._call_tool` |
| **Pydantic AI** | ✅ entregue | `AbstractToolset.call_tool` |
| **OpenAI Agents SDK** | ✅ entregue | `function_tool` (com `tool_choice="required"`) |
| **Google ADK** | ✅ entregue | `BaseTool.run_async` |
| **Hermes Agent** | ✅ entregue | `wrap_tool_call_for_synapse` |
| **OpenClaw** (TypeScript) | ✅ entregue | Hook do SDK Node |

Todos os 10 adaptadores Python atingiram **10/10 V1_PASS determinístico** com reprodutibilidade byte a byte
entre execuções (v26 ↔ v27 confirmado). As contagens de intenções por adaptador
correspondem exatamente: `autogen=2 crewai=2 langgraph=2 hermes=0 smolagents=3 agno=2
llama_index=5 pydantic_ai=5 openai_agents=1 google_adk=1` — 23 no total, 9 envelopes THOUGHT
capturados na rota da Anthropic. Histórico completo de benchmarks:
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

Também avaliamos no conjunto de dados **AgenticFlict** (Allamanis et al., arXiv 2604.03551 — 142.652 PRs reais de agentes de codificação com IA, 29.609 em conflito). Em 5.408 PRs pareados, o Synapse atinge **F1 = 0.865, recall = 1.000, precision = 0.763** na subtarefa estrutural de sobreposição de escopo. Por agente: Claude Code F1 = 1.000, Cursor 0.970, Copilot 0.940, Devin 0.944, OpenAI Codex 0.786. Resultados completos: [`bench/results/agenticflict_benchmark.json`](bench/results/agenticflict_benchmark.json).

---

## O caso empírico (multiorquestrador)

Dois engenheiros, cada um executando seu próprio agente de IA no mesmo repositório, irão se sobrescrever silenciosamente e divergir sem perceber no esquema. **Nenhuma das alternativas detecta isso. O Synapse detecta.**

Mantenha o comportamento dos agentes constante (execução real multiorquestrador com LangGraph, 8 de maio de 2026). Varie a estratégia de coordenação.

| Estratégia | Perda silenciosa de arquivos | Conflitos ruidosos | Divergências de crença detectadas |
|---|---|---|---|
| Sem coordenação | **4 de 8 arquivos** | 0 | 0 de 3 |
| Branches Git + merge ingênuo | 0 | 4 (ruidosos) | **0 de 3** |
| PR + CI com pytest em loop | 3 | 1 | **1 de 3** (apenas em formato de esquema) |
| coordination.md compartilhado | 2 | 0 | 0 de 3 |
| **Synapse `MergePolicy.auto_merge`** | **0** | **4 mesclados automaticamente** | **3 de 3** |

Dados de origem + oráculo de pontuação: [`bench/results/v02_pitch_phase1/`](bench/results/v02_pitch_phase1/RESULTS_REAL.md). Verificação honesta de confiança em mundo real sobre cada afirmação: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

---

## Para que serve o Synapse

Quando agentes de IA compartilham estado — o mesmo repositório, o mesmo banco de dados, o mesmo cliente — eles colidem. Dois agentes reescrevem o mesmo arquivo com ideias diferentes. Três agentes decidem de forma independente por três fórmulas de receita diferentes. O último a escrever vence, contribuições desaparecem silenciosamente e ninguém percebe até que a produção quebre.

O Synapse é o protocolo + bibliotecas open-source que **detectam, auditam e resolvem essas colisões** antes que corrompam sua saída.

Ele fica ao lado — não contra — das ferramentas de observabilidade que você já usa. As colisões que LangSmith / Arize Phoenix / Langfuse registram, o Synapse captura e resolve.

## O que o Synapse NÃO é

- Não é outra ferramenta de observabilidade de chamadas de LLM. Use [LangSmith](https://www.langchain.com/langsmith) / [Phoenix](https://phoenix.arize.com) / [Langfuse](https://langfuse.com) para rastreamentos e avaliações. Nós ficamos por cima.
- Não é um framework de grafo de conhecimento / GraphRAG / ontologia. Use [Semantica](https://github.com/Hawksight-AI/semantica) / [LangChain-LlamaIndex](https://www.llamaindex.ai/) para isso — o Synapse coordena os *agentes* que consultam esses grafos, não os grafos em si. São camadas complementares.
- Não é um padrão de interoperabilidade de agentes entre fornecedores. O [A2A](https://github.com/a2aproject/A2A) cobre isso.
- Não é um padrão de acesso a ferramentas. O [MCP](https://modelcontextprotocol.io) cobre isso.
- Não é um novo framework de agentes. Envolvemos os que você já utiliza ([LangGraph](https://github.com/langchain-ai/langgraph), [CrewAI](https://github.com/crewAIInc/crewAI), [AutoGen](https://github.com/microsoft/autogen), [Vercel AI SDK](https://sdk.vercel.ai) e mais 7).

## Três camadas, um produto

```
┌────────────────────────────────────────────────────────────┐
│  AUDIT (the wedge)                                         │
│    synapse audit ./traces.json                             │
│  → free, no install, reads OpenInference / LangSmith / JSONL │
│  → output: HTML report listing every silent collision      │
│    in your existing logs                                   │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ once you see the problem
┌────────────────────────────────────────────────────────────┐
│  STANDARD + LIBRARY (the protocol)                         │
│    synapse-protocol v1.0 — open spec + Python + TS SDKs    │
│  → 11 framework adapters: LangGraph, CrewAI, AutoGen,      │
│    OpenAI Agents SDK, Pydantic AI, smolagents, Vercel AI   │
│    SDK, LangGraph.js, Hermes, Paperclip, OpenClaw          │
│  → BYO-LLM, self-hosted, Apache 2.0                        │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ wire it in, get
┌────────────────────────────────────────────────────────────┐
│  SAFETY (the value-add)                                    │
│  → MergePolicy.auto_merge — LLM-mediated reconciliation    │
│  → critical_scopes — hard-block on production paths        │
│  → BELIEF divergence — catches semantic conflicts          │
│    that file-overlap detection misses                      │
└────────────────────────────────────────────────────────────┘
```

## Olá mundo em 60 segundos

### 1. Audite seus logs existentes (sem infraestrutura necessária)

```bash
pip install synapse-protocol-py
synapse audit ./your-langsmith-export.json
```

```
Found 23 silent conflicts across 8 sessions.
Estimated waste: ~15.4k tokens / ~$0.31.
Full report: ./synapse-audit-2026-05-08.html
```

A CLI de auditoria lê JSON OTel OpenInference, JSON de exportação do LangSmith ou JSONL genérico. **Sem Redis. Sem Postgres. Sem integração ao vivo.** Apenas aponte para os dados de rastreamento que você já possui.

### 2. Conecte na sua stack ao vivo (3 linhas)

Assim que identificar o problema, instale o runtime ao vivo e adicione 3 linhas ao código existente do seu agente:

```bash
pip install 'synapse-protocol-py[live]'   # adds Redis + Postgres clients
synapse up                              # starts local stack via Docker Compose
```

```python
import synapse
from anthropic import AsyncAnthropic

synapse.set_llm(synapse.from_anthropic(AsyncAnthropic()))   # bring your own LLM
synapse.install(framework="langgraph")                      # one of: langgraph, crewai,
                                                            # autogen, openai_agents,
                                                            # pydantic_ai, smolagents,
                                                            # vercel-ai, hermes, ...
# ... your normal agent code, now with safety semantics ...
```

### 3. Ative o auto-merge para o caso que importa

```python
synapse.install(
    framework="langgraph",
    merge_policy=synapse.MergePolicy.auto_merge,   # LLM-mediated merge on collision
    critical_scopes=["billing.*", "prod.deploy.*"],  # hard-block on these scopes
    emit_beliefs_from_tool_results=True,             # catch semantic conflicts
)
```

Essa é toda a superfície. **Traga seu próprio LLM**, auto-hospedado por design, nunca cobra automaticamente a sua conta.

## Onde o Synapse ajuda (e onde não ajuda)

Cinco capacidades, um substrato agnóstico a frameworks. Escopo honesto a partir dos benchmarks da v0.2.8:

### O que o Synapse entrega

| Capacidade | O que oferece a você | Prova neste repositório |
|---|---|---|
| 🔎 **Auditoria** | Lê rastreamentos existentes de OTel / OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL e expõe colisões silenciosas. Zero infraestrutura. | `synapse audit ./traces.json` — veja [bench/results/agenticflict_benchmark.json](bench/results/agenticflict_benchmark.json) (F1 = 0.865 em 5.408 PRs pareados) |
| 📡 **Observabilidade** | Um log de envelopes unificado entre todos os SDKs de fornecedores. Painel ao vivo + REST + WebSocket + MCP. | A página [`/builds/v32`](ui/src/app/builds/v32/) renderiza o build cooperativo de 10 fornecedores a partir de um log de envelopes estático |
| ⚠️ **Detecção de conflitos** | L1 (regras) + L2 (roteador) + L3 (semântico) intercepta sobreposições de escopo, sobrescritas em base desatualizada e divergências BELIEF antes que corrompam a saída. | 10/10 V1_PASS determinístico em 10 adaptadores de frameworks (v26 ↔ v27 reproduzível byte a byte — 23 intenções, 9 THOUGHTs) |
| 🎯 **Captura de intenções** | Todo envelope INTENTION do agente persiste com escopo, ação e resultado esperado — com tag do fornecedor. | [v32 cooperative-build envelopes.jsonl](bench/results/v32_app_bundle/envelopes.jsonl) — 8 INTENTIONs de 4 SDKs de fornecedores distintos em uma sessão |
| 🧠 **Captura de NLA / raciocínio** | Anthropic extended thinking + raciocínio da série o + fallback PSEUDO_THOUGHT para modelos simples + logits/attention/hidden-states do HuggingFace para auto-hospedagem. | `synapse.wrap_anthropic_for_thoughts` + `wrap_openai_for_thoughts` + `wrap_hf_model_for_nla` |

### Onde ele se encaixa na sua stack

| Padrão | Valor do Synapse |
|---|---|
| **Equipes agênticas entre fornecedores** (10 SDKs diferentes em uma sessão) | ✅ **O principal caso de uso.** O [pacote v32](bench/results/v32_app_bundle/) é a prova de existência. |
| **Multiequipe / multiorquestrador** compartilhando uma base de código | ✅ **Segurança real.** Benchmark SDLC: coerência 0.33 → 0.93 com `auto_merge`. |
| **Geração de subagentes** (estilo Hermes, padrões de enxame) | ✅ **Segurança real + auditoria.** Filhos não se conhecem entre si; o Synapse dá ao pai + a cada filho um único log. |
| **Auditar dados de rastreamentos existentes** em busca de colisões passadas | ✅ **Auditoria real.** Sem falsos positivos, roda sem infraestrutura. |
| **Orquestrador hierárquico + trabalhadores** (supervisor LangGraph, hierarquia CrewAI) | ✅ **Observabilidade + intenção + NLA.** Um orquestrador competente lida com a maior parte da desconflictualização; o Synapse adiciona o log unificado de envelopes, persistência de intenções e captura de raciocínio entre quantos SDKs de fornecedores os trabalhadores usarem. |
| **Agente único** | ❌ **Não instale.** O Synapse corretamente não faz nada em fluxos de agente único. Use quando ≥2 agentes compartilharem estado. |

O histórico completo de benchmarks — incluindo cada iteração que não funcionou e a correção que a fez funcionar — está em [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

## Instalações

| Instalação | O que você recebe | Dependências pesadas |
|---|---|---|
| `pip install synapse-protocol-py` | CLI `synapse audit` + pipeline de auditoria somente leitura | nenhuma (apenas pydantic + jsonschema) |
| `pip install 'synapse-protocol-py[live]'` | Acima + Bus + StateGraph + adaptadores de frameworks + painel | cliente Redis, asyncpg, python-ulid |
| `pip install 'synapse-protocol-py[live,hosted]'` | Acima + pontes Anthropic / OpenAI / Gemini | + SDKs de provedores |
| `pip install 'synapse-protocol-py[all]'` | Tudo | tudo acima |

```bash
# JavaScript / TypeScript ecosystem
npm install synapse-protocol
```

## Frameworks suportados (11 adaptadores entre Python + TypeScript)

| Framework | Python | TypeScript |
|---|---|---|
| AutoGen (Microsoft) | ✅ | — |
| CrewAI | ✅ | — |
| LangGraph (LangChain) | ✅ | ✅ (LangGraph.js) |
| smolagents (HuggingFace) | ✅ | — |
| Agno | ✅ | — |
| LlamaIndex | ✅ | — |
| Pydantic AI | ✅ | — |
| OpenAI Agents SDK | ✅ | — |
| Google ADK | ✅ | — |
| Hermes Agent | ✅ | — |
| OpenClaw | — | ✅ |

Não vê o seu? `synapse.intend()` (Python) e `synapse.intendWith()` (TypeScript) são APIs universais de gerenciador de contexto que funcionam em *qualquer* base de código.

## Status

**v0.2.9 — versão atual publicada no PyPI + npm.**

O lançamento v0.2.8 entregou a prova de build cooperativo entre fornecedores (veja o
[pacote v32](bench/results/v32_app_bundle/)). A v0.2.9 é o primeiro patch:
move `python-ulid` dos extras `[live]` para as dependências base
para que o modo zero-infra (barramento em memória + SQLite automático) realmente funcione após
um simples `pip install synapse-protocol-py` sem precisar dos extras `[live]`.

- Especificação do protocolo: [`spec/protocol-v1.0/`](spec/protocol-v1.0/) (congelada na v1.0)
- SDK Python: 374 testes aprovados
- 11 adaptadores de frameworks verificados de ponta a ponta (10 Python + 1 Node)
- Prova de build cooperativo entre fornecedores: [`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) — 10 agentes de fornecedores → 1 app Flask executando
- Histórico público de benchmarks: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)
- Decisões de arquitetura em [`spec/adr/`](spec/adr/)
- Roteiro: [`docs/roadmap/`](docs/roadmap/)

## Testes

```
Python:     374 tests passing
v0.2.6 → v0.2.8 regressions: 0
```

Execute com `cd sdk-python && python -m pytest -q`.

## Benchmarks ao vivo (chamadas reais de LLM, sandboxes reais do Modal)

| # | Demo | Destaque |
|---|---|---|
| 1 | **Build cooperativo de app entre fornecedores (v32)** | **10 SDKs de fornecedores → 1 app Flask, `GET /todos → 200`** |
| 2 | **Benchmark de convergência em 10 adaptadores (v26 ↔ v27)** | **10/10 V1_PASS determinístico, reproduzível byte a byte** |
| 3 | Backend clone do Instagram (4 engenheiros) | 3 sobrescritas em base desatualizada capturadas |
| 4 | Pipeline de análise de dados (3 agentes, arquivos disjuntos) | 2 divergências BELIEF capturadas (conflitos semânticos que sobreposição de escopo não vê) |
| 5 | Demo de auto-merge (3 engenheiros + mesmo arquivo) | 3/3 campos preservados (vs 2/3 da linha de base) |
| 6 | Teste entre frameworks (LangGraph + CrewAI em uma sessão) | 3 conflitos incluindo 2 entre frameworks |
| 7 | **Benchmark SDLC — plataforma SaaS de cobrança multilocatário (6 agentes, 4 estágios)** | **Coerência 0.33 → 0.93** (melhoria de 2,8x) |
| 8 | Benchmark AgenticFlict (5.408 PRs reais de agentes de codificação com IA) | **F1 = 0.865, recall = 1.000** em sobreposição estrutural de escopo |

Números completos + artefatos de captura: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md), [`bench/benchmarks.md`](bench/benchmarks.md) e [`bench/results/`](bench/results/).

## Auto-hospedado por design

O Synapse nunca faz uma chamada paga de LLM sem sua configuração explícita de `set_llm()`. Não existe Synapse SaaS. Rode na sua própria infraestrutura com `synapse up`.

## Licença

Apache 2.0 — veja [`LICENSE`](LICENSE).

## Contribuição

Issues + PRs são bem-vindos. Veja [`CONTRIBUTING.md`](CONTRIBUTING.md) + [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md). Mudanças na especificação do protocolo passam por [`spec/adr/`](spec/adr/) — abra um ADR antes de propor mudanças incompatíveis.

Para problemas de segurança, veja [`SECURITY.md`](SECURITY.md). Para ajuda, veja [`SUPPORT.md`](SUPPORT.md).

---

Construído por Aadit Rajgor · v0.2.9 · 2026
