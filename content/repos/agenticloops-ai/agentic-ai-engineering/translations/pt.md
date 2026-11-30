<div align="center">

<!-- ![AI Agents Engineering](.docs/banner.png) -->

<!-- Keep these links. Translations will automatically update with the README. -->
[English](https://zdoc.app/en/agenticloops-ai/agentic-ai-engineering) |
[Deutsch](https://zdoc.app/de/agenticloops-ai/agentic-ai-engineering) |
[Español](https://zdoc.app/es/agenticloops-ai/agentic-ai-engineering) |
[français](https://zdoc.app/fr/agenticloops-ai/agentic-ai-engineering) |
[日本語](https://zdoc.app/ja/agenticloops-ai/agentic-ai-engineering) |
[한국어](https://zdoc.app/ko/agenticloops-ai/agentic-ai-engineering) |
[Português](https://zdoc.app/pt/agenticloops-ai/agentic-ai-engineering) |
[中文](https://zdoc.app/zh/agenticloops-ai/agentic-ai-engineering)

[![GitHub stars](https://img.shields.io/github/stars/agenticloops-ai/agentic-ai-engineering?style=for-the-badge&logo=github&color=e3b341&labelColor=191919)](https://github.com/agenticloops-ai/agentic-ai-engineering/stargazers)
[![Website](https://img.shields.io/badge/Website-agenticloops.ai-green?style=for-the-badge&logo=googlechrome&logoColor=white)](https://agenticloops.ai)
[![Substack](https://img.shields.io/badge/Substack-Blogs_&_Newsletter-orange?style=for-the-badge&logo=substack&logoColor=white)](https://agenticloopsai.substack.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/company/agenticloops-ai)
[![Follow @agenticloops_ai](https://img.shields.io/badge/Follow%20%40agenticloops__ai-black?style=for-the-badge&logo=x&logoColor=white)](https://x.com/agenticloops_ai)

</div>

# Agentic AI Engineering
**Construir agentes de IA é engenharia, não mágica. Pare de ler sobre agentes. Comece a construí-los.**

<img align="right" width="400" src=".docs/agentic-loop.gif" alt="O loop agêntico: um prompt junta-se ao prompt de sistema e aos esquemas de ferramentas no contexto, o LLM raciocina, executa ferramentas, os resultados são adicionados de volta ao contexto e o loop se repete até que ele possa responder" />

Este é o repositório para engenheiros que querem entender o que há por trás de agentes populares como **Claude Code**, **Claude Cowork**, **Codex** e **GitHub Copilot** — e como construir um por conta própria.

- 🔁 **Todo o caminho** — da sua primeira chamada de LLM até um harness de avaliação em produção
- 🧱 **Sem frameworks mirabolantes** — apenas uma API de LLM, algumas ferramentas e um loop
- 🌱 **Sem necessidade de experiência prévia em IA/ML** — noções básicas de Python e **curiosidade** bastam

💡 **Construa um neste fim de semana.** Você entenderá agentes melhor do que lendo 100 posts de blog.

Se você achar útil, uma ⭐️ estrela nos ajuda a saber que estamos no caminho certo. Participe da [💬 discussão](https://github.com/agenticloops-ai/agentic-ai-engineering/discussions) ou relate um [🐛 problema](https://github.com/agenticloops-ai/agentic-ai-engineering/issues) — sua contribuição molda diretamente o que construímos em seguida.

<br clear="both" />

## 🎯 Por que este repositório?

- 📦 **Primeiros princípios, sem caixas-pretas.** Você constrói o loop do agente, o executor de ferramentas, a camada de memória e o harness de avaliação do zero — _antes_ de apresentarmos um único framework. Aprenda o que cada abstração está escondendo antes de deixar que uma esconda de você.
- ⚡ **Executável em um comando.** `uv run --directory <tutorial> python <script>.py`. Sem complicações com conda. Sem caça a kernels do Jupyter.
- 🔬 **Desmontamos agentes de produção.** A série do Substack [_Disassembling AI Agents_](https://agenticloopsai.substack.com) faz engenharia reversa de Claude Code, GitHub Copilot e OpenCode. Você lê como agentes reais funcionam e depois reconstrói as peças aqui.

## ❓ Por que você precisa aprender isso?
Fluência em agentes é a nova entrevista de estruturas de dados. Ensinamos **a partir dos primeiros princípios** — você constrói o loop, as chamadas de ferramentas, a memória e as avaliações por conta própria antes mesmo de apresentarmos um framework. Sem mágica. Sem caixas-pretas. Apenas as primitivas, na ordem em que foram inventadas.

<table>
<tr>
<td width="22%" align="center" valign="middle">
<a href="https://ghuntley.com"><img src="https://avatars.githubusercontent.com/u/127353?v=4" width="72" alt="Geoffrey Huntley" /></a>
<br/>
<b>Geoffrey Huntley</b>
<br/>
<sub>criador do <a href="https://ghuntley.com/ralph/">Ralph Wiggum</a></sub>
</td>
<td width="78%" valign="middle">
<em>Quantos de vocês realmente conseguem ir até um quadro branco e construir um agente para mim? Conseguem me mostrar o loop de inferência?</em>
<br/>
<b><em>Se você não sabe isso, sua carreira está em risco.</em></b>
<br/>
<em>O que é uma chamada de ferramenta (tool call)? Se você não sabe o que é, precisa aprender o que é e todos esses fundamentos básicos. Eu dou preferência a candidatos que sabem o que é uma chamada de ferramenta, como funciona o loop de inferência e vão ao quadro branco — do mesmo jeito que antigamente dizíamos: mostre-me uma lista encadeada, inverta esta estrutura de dados para mim.</em>
<br/>
<em><b>Isso agora é conhecimento básico</b> porque estamos recebendo candidatos que sabem responder a essas coisas.</em>
<br/>
<a href="https://www.youtube.com/clip/UgkxNl2grro6BiM_x9bGSH_xMOSl32fxvthr">▶️ Habilidades e conhecimentos fundamentais que você precisa ter em 2026 para SWE</a>
</td>
</tr>
</table>

**Todas as respostas estão neste repositório.** O que é uma chamada de ferramenta, como funciona o loop de inferência, o que vive no contexto — você não vai apenas ler as respostas, vai construí-las com as próprias mãos, começando em [01 - Fundamentos](01-foundations/README.md). Na próxima entrevista, será você no quadro branco desenhando o loop.

## ⚡ Início rápido em 60 segundos

```bash
brew install uv   # or: pipx install uv
git clone https://github.com/agenticloops-ai/agentic-ai-engineering.git
cd agentic-ai-engineering
cp .env.example .env   # add your Anthropic and/or OpenAI keys

uv run --directory 01-foundations/01-simple-llm-call python 01_llm_call_anthropic.py
```

É isso. Cada tutorial é independente e idempotente — você pode entrar em qualquer ponto. Detalhes completos de configuração em [SETUP.md](SETUP.md). Ou [abra no Codespaces](https://codespaces.new/agenticloops-ai/agentic-ai-engineering) e pule totalmente a configuração local.

---

### 🎓 [01 - Fundamentos](01-foundations/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Seus primeiros passos — de uma única chamada de API até um loop de agente totalmente autônomo. Construa tudo do zero para entender o que realmente acontece nos bastidores.

1. **[Chamada simples de LLM](01-foundations/01-simple-llm-call/)** — Primeira chamada de API com rastreamento de tokens
2. **[Engenharia de prompts](01-foundations/02-prompt-engineering/)** — Orientar o comportamento do modelo
3. **[Chat](01-foundations/03-chat/)** — Chat interativo com histórico de mensagens
4. **[Uso de ferramentas](01-foundations/04-tool-use/)** — Habilitar chamada de funções
5. **[Loop do agente](01-foundations/05-agent-loop/)** — Agentes autônomos que usam ferramentas
6. **[Navegador de base de código](01-foundations/06-codebase-navigator/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — O LLM aumentado com RAG, ferramentas e memória

### 🧩 [02 - Padrões de agentes eficazes](02-effective-agents/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Padrões arquiteturais que separam demos de brinquedo de agentes reais. Baseado em "[Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)" da Anthropic — aprenda quando encadear, rotear, paralelizar ou delegar.

1. **[Encadeamento de prompts](02-effective-agents/01-prompt-chaining/)** — Pipelines sequenciais de múltiplas etapas
2. **[Roteamento](02-effective-agents/02-routing/)** — Classificar a entrada e despachar para manipuladores especializados
3. **[Paralelização](02-effective-agents/03-parallelization/)** — Fan-out/fan-in, chamadas paralelas de ferramentas
4. **[Orquestrador-Trabalhadores](02-effective-agents/04-orchestrator-workers/)** — Decomposição dinâmica de tarefas
5. **[Avaliador-Otimizador](02-effective-agents/05-evaluator-optimizer/)** — Autocrítica e refinamento iterativo
6. **[Humano no loop](02-effective-agents/06-human-in-the-loop/)** — Portões de aprovação, escalonamento e feedback
7. **[Redator de conteúdo](02-effective-agents/07-content-writer/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Agente completo combinando todos os padrões de fluxo agêntico

### 🧬 [03 - Técnicas avançadas](03-advanced-techniques/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Problemas práticos de engenharia que você enfrentará assim que os agentes saírem do estágio de protótipo. Contexto, custo, memória, multimodalidade, segurança — resolvidos um tutorial por vez.

1. **[Saída estruturada](03-advanced-techniques/01-structured-output/)** — Modo JSON, esquemas e geração restrita
2. **[Streaming](03-advanced-techniques/02-streaming/)** — SSE, saída token a token e chamadas de ferramentas em streaming
3. **[Engenharia de contexto](03-advanced-techniques/03-context-engineering/)** — Estratégias de janela, sumarização e contexto de ferramentas
4. **[Otimização de custos](03-advanced-techniques/04-cost-optimization/)** — Cache de prompts e roteamento de modelos
5. **[Memória](03-advanced-techniques/05-memory/)** — Curto prazo, longo prazo e inspeção de memória
6. **[Técnicas RAG](03-advanced-techniques/06-rag-techniques/)** — Busca híbrida e recuperação agêntica
7. **[Multimodal](03-advanced-techniques/07-multimodal/)** — Visão, geração de imagens e áudio
8. **[Guardrails](03-advanced-techniques/08-guardrails/)** — Filtragem de entrada/saída e padrões de segurança

### 🧪 [04 - Testes e avaliação](04-testing-evaluation/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Agentes são não determinísticos — testá-los exige pensar diferente. Meça a qualidade, detecte regressões e construa confiança antes de publicar.

1. **[Testes unitários de agentes](04-testing-evaluation/01-unit-testing-agents/)** — Simulação de LLMs e testes determinísticos
2. **[Avaliações (Evals)](04-testing-evaluation/02-evals/)** — Acurácia, qualidade e benchmarks de regressão
3. **[Rastreamento e depuração](04-testing-evaluation/03-tracing-debugging/)** — Observabilidade durante o desenvolvimento
4. **[Red Teaming e segurança](04-testing-evaluation/04-red-teaming-safety/)** — Testes adversariais e guardrails
5. **[Benchmarking](04-testing-evaluation/05-benchmarking/)** — Comparação direta de modelos, prompts e arquiteturas
6. **[Frameworks de avaliação](04-testing-evaluation/06-eval-frameworks/)** — Integração com Promptfoo, Braintrust e Langfuse
7. **[Eval Harness](04-testing-evaluation/07-eval-harness/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Pipeline completo de avaliação combinando todas as técnicas

### 🔁 [05 - Engenharia de loop](05-loop-engineering/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

Pegue o loop bruto do agente e domine-o. Skills, hooks, sandboxing, MCP, subagentes e compactação — uma superfície de controle por vez — transformam um loop ingênuo em um agente real e extensível.

1. **[Skills](05-loop-engineering/01-skills/)** — Agent Skills em sistema de arquivos e divulgação progressiva
2. **[Hooks e ciclo de vida](05-loop-engineering/02-hooks-lifecycle/)** — Interceptar eventos pré/pós uso de ferramentas e de parada
3. **[Sandboxing](05-loop-engineering/03-sandboxing/)** — Isolar código executado pelo agente com limites de recursos
4. **[Integração MCP](05-loop-engineering/04-mcp/)** — Descobrir ferramentas de servidores MCP e publicar as suas
5. **[Subagentes e delegação](05-loop-engineering/05-subagents/)** — Gerar loops filhos com contexto isolado
6. **[Compactação de contexto](05-loop-engineering/06-context-compaction/)** — Compactar histórico em loops de longa duração
7. **[Agente extensível](05-loop-engineering/07-extensible-agent/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Hooks + sandbox + MCP + subagentes + compactação combinados

### 🏗️ [06 - Frameworks](06-frameworks/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

Um agente, dez implementações. Construa o mesmo sistema com cada framework e compare as escolhas com suas próprias mãos.

1. **[Sem framework](06-frameworks/01-no-framework/)** — Linha de base com SDK puro
2. **[Pi](06-frameworks/02-pi/)** - Harness mínimo de agente
3. **[LangGraph](06-frameworks/03-langgraph/)** — Orquestração baseada em grafos
4. **[Pydantic AI](06-frameworks/04-pydantic-ai/)** — Agentes com segurança de tipos
5. **[Google ADK](06-frameworks/05-google-adk/)** — Agent Development Kit do Google
6. **[AWS Strands](06-frameworks/06-aws-strands/)** — SDK de agentes da AWS
7. **[CrewAI](06-frameworks/07-crewai/)** — Colaboração multiagente baseada em papéis
8. **[AutoGen](06-frameworks/08-autogen/)** — Conversas multiagente
9. **[LlamaIndex](06-frameworks/09-llamaindex/)** — Agentes centrados em dados
10. **[Semantic Kernel](06-frameworks/10-semantic-kernel/)** — Orquestração de IA da Microsoft

### 🏭 [07 - Produção](07-production/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

A distância entre "funciona no meu notebook" e "roda de forma confiável em escala". Princípios, implantação, monitoramento, controle de custos e segurança.

1. **[Agentes 12-Factor](07-production/01-twelve-factor-agents/)** — Princípios para agentes de nível de produção
2. **[Estratégias de implantação](07-production/02-deployment-strategies/)** — Contêineres, serverless e escalabilidade
3. **[Monitoramento e observabilidade](07-production/03-monitoring-observability/)** — Métricas, logs e rastreamento em produção
4. **[Otimização de custos](07-production/04-cost-optimization/)** — Orçamentos de tokens, cache e roteamento de modelos
5. **[Segurança e guardrails](07-production/05-security-guardrails/)** — Autenticação, sandboxing e defesa contra injeção
6. **[Tratamento de erros e resiliência](07-production/06-error-handling-resilience/)** — Tentativas, fallbacks e degradação graciosa


## 🗂️ Estrutura dos tutoriais

Os tutoriais são organizados em **módulos** (`01-foundations`, `02-effective-agents`) que evoluem do básico aos conceitos avançados. Cada módulo contém **tutoriais** numerados que se baseiam nas lições anteriores. Dentro de cada pasta de tutorial, você encontrará:

- **Scripts Python** ![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white) - Exemplos independentes e executáveis demonstrando conceitos-chave
- **README.md** - Explicações detalhadas, explicações passo a passo do código e objetivos de aprendizagem

Você pode explorar scripts individuais de forma independente ou seguir a trilha completa de aprendizado do início ao fim. Cada módulo termina com um projeto ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) que combina todos os conceitos do módulo em um único agente com estilo de produção.

## 📚 Leitura complementar

Os tutoriais ensinam você a construir. Nosso [Substack](https://agenticloopsai.substack.com) oferece o modelo mental primeiro — uma introdução fundamental sobre como os agentes realmente funcionam, seguida por análises detalhadas de agentes reais em produção que você usa todos os dias. **Leia o artigo. Abra o tutorial. Reconstrua o padrão.**

[**How Agents Work: The Patterns Behind the Magic**](https://agenticloopsai.substack.com/p/how-agents-work-the-patterns-behind) - o loop agêntico central a partir dos primeiros princípios. Os quatro níveis de padrões (one-shot → ferramenta única → ReAct → planejamento), o papel do prompt de sistema como design comportamental e o Ralph Mode como loop externo. Se você ler apenas uma coisa antes de abrir o repositório, leia isto. Faz par com → `01-foundations`.

## 💜 Apoie-nos

Se você acha este projeto útil, considere nos apoiar:

[![Sponsor](https://img.shields.io/badge/Sponsor-Support_Us-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/agenticloops-ai)
## 💬 Perguntas frequentes (FAQ)

**Módulo não encontrado?** Execute `uv sync` no diretório da lição.

**Erros de API ou falhas de autenticação?** Você precisa de chaves de API da [Anthropic](https://console.anthropic.com/), da [OpenAI](https://platform.openai.com/) ou de ambas, dependendo de quais exemplos executar. Consulte [SETUP.md](SETUP.md) para detalhes.


## ⚖️ Licença

Este projeto é licenciado sob a Licença MIT — consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
