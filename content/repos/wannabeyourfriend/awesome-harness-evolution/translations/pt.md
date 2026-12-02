<div align="center">
  <img src="assets/banner.jpg" alt="Awesome Harness Evolution" width="100%">
  <h1>Awesome Harness Evolution</h1>
  <p>Uma lista de leitura sobre o harness de agentes e a pesquisa que o automatiza.</p>
  <p>
    <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-CC0-lightgrey.svg" alt="License: CC0"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/stargazers"><img src="https://img.shields.io/github/stars/wannabeyourfriend/awesome-harness-evolution?style=social" alt="GitHub Stars"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/network/members"><img src="https://img.shields.io/github/forks/wannabeyourfriend/awesome-harness-evolution?style=social" alt="GitHub Forks"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/commits/main"><img src="https://img.shields.io/github/last-commit/wannabeyourfriend/awesome-harness-evolution" alt="Last Commit"></a>
  </p>
  <p>
    <a href="https://zdoc.app/de/wannabeyourfriend/awesome-harness-evolution">Deutsch</a> |
    <a href="https://zdoc.app/en/wannabeyourfriend/awesome-harness-evolution">English</a> |
    <a href="https://zdoc.app/es/wannabeyourfriend/awesome-harness-evolution">Español</a> |
    <a href="https://zdoc.app/fr/wannabeyourfriend/awesome-harness-evolution">Français</a> |
    <a href="https://zdoc.app/ja/wannabeyourfriend/awesome-harness-evolution">日本語</a> |
    <a href="https://zdoc.app/ko/wannabeyourfriend/awesome-harness-evolution">한국어</a> |
    <a href="https://zdoc.app/pt/wannabeyourfriend/awesome-harness-evolution">Português</a> |
    <a href="https://zdoc.app/ru/wannabeyourfriend/awesome-harness-evolution">Русский</a> |
    <a href="https://zdoc.app/zh/wannabeyourfriend/awesome-harness-evolution">中文</a>
  </p>
</div>

**O harness de agente** é o andaime (scaffold) de tempo de execução em torno de um modelo de linguagem: montagem de prompts, interfaces de ferramentas, gerenciamento de contexto, loop de controle, orquestração de subagentes, memória e análise de saída. Para um modelo fixo, ele costuma ser a maior alavanca no desempenho ponta a ponta do agente; [O Harness como variável](#the-harness-as-a-variable) reúne os benchmarks que mantêm o modelo fixo e variam o harness. Até 2025, ele era projetado quase inteiramente à mão.

---

## Linha do tempo da pesquisa

<p align="center">
  <a href="assets/research-timeline.svg"><img src="assets/research-timeline.png" alt="Pesquisas selecionadas sobre evolução de harness de 2022 a setembro de 2026, agrupadas por período da primeira submissão e direção de pesquisa" width="100%"></a>
</p>

<p align="center"><em>Linha do tempo da pesquisa em evolução de harness: fundamentos, treinamento e avaliação acima; métodos de evolução de harness abaixo.</em></p>

<details>
<summary>Logotipos de instituições e notas de fonte</summary>

[Fontes de afiliação dos artigos](assets/timeline-affiliations.json) · [Fontes dos logotipos](assets/institutions.json). Os logotipos permanecem propriedade de seus respectivos titulares.

</details>

---

## Conteúdo

- [🗺️ Linha do tempo da pesquisa](#research-timeline)
- [🏛️ Fundamentos](#foundations)
  - [♾️ Linhagem autorreferencial](#self-referential-lineage)
- [🧬 Evolução de Harness](#harness-evolution)
  - [🔍 Busca e otimização antecipada (Ahead-of-Time)](#ahead-of-time-search--optimization)
  - [🔄 Evolução em tempo de teste e online](#test-time--online-evolution)
  - [🌀 Meta-Harness e evolução recursiva](#meta-harness--recursive-evolution)
  - [🛠️ Reparo, diagnóstico e atribuição](#repair-diagnosis--attribution)
- [🔗 Coevolução Modelo–Harness](#modelharness-co-evolution)
- [🎓 Treinamento de modelos para Engenharia de Harness](#training-models-for-harness-engineering)
  - [✏️ Políticas de edição de Harness](#harness-editing-policies)
  - [🛠️ Infraestrutura de RL nativa de Harness](#harness-native-rl-infrastructure)
  - [⚖️ Otimização conjunta de Harness e pesos](#joint-harnessweight-optimization)
  - [🧭 Orquestração e topologia aprendidas](#learned-orchestration--topology)
  - [🏗️ Design automatizado de agentes e reescrita de scaffolds](#automated-agent-design--scaffold-rewriting)
- [🧩 Primitivas de Harness](#harness-primitives)
  - [🔄 Loop e controle do agente](#agent-loop--control)
  - [📦 Entrega e compactação de contexto](#context-delivery--compaction)
  - [🧠 Memória e estado](#memory--state)
  - [🔧 Interfaces de ferramentas](#tool-interfaces)
  - [🔌 Habilidades (Skills)](#skills)
  - [⚙️ Orquestração e subagentes](#orchestration--sub-agents)
- [📐 Arquitetura e estudos empíricos](#architecture--empirical-studies)
- [📊 Benchmarks e avaliação](#benchmarks--evaluation)
  - [🔬 O Harness como variável](#the-harness-as-a-variable)
  - [🛠️ Capacidade de Engenharia de Harness](#harness-engineering-capability)
  - [🧪 Benchmarks de tarefas agênticas](#agentic-task-benchmarks)
- [⚖️ Evidências e críticas](#evidence--critique)
- [🌍 Ambientes e evolução de ambientes](#environments--environment-evolution)
- [🏭 Harnesses e infraestrutura no mundo real](#real-world-harnesses--infrastructure)
- [🔭 Levantamentos (Surveys)](#surveys)
- [✍️ Artigos de posição e blogs técnicos](#position-papers--technical-blogs)
  - [📜 Textos fundadores](#founding-texts)
  - [🔧 Evolução de Harness na prática](#harness-evolution-in-practice)
  - [🧱 Engenharia de contexto e ferramentas](#context-and-tool-engineering)
  - [📄 Artigos de posição](#position-papers)
- [📚 Listas Awesome relacionadas](#related-awesome-lists)
- [🤝 Contribuindo](#contributing)
- [📄 Licença](#license)

---
## Fundamentos

Trabalhos definicionais e de linhagem: o que *é* um harness e os programas que primeiro aprimoraram seu próprio scaffolding.

1. What makes a harness a harness: necessary and sufficient conditions for an agent harness. [[Paper]](https://arxiv.org/abs/2606.10106) `arXiv 2026-06`
1. Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems. [[Paper]](https://arxiv.org/abs/2609.00006) `arXiv 2026-09`
1. ReAct: Synergizing Reasoning and Acting in Language Models. [[Paper]](https://arxiv.org/abs/2210.03629) `arXiv 2022-10`
1. Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation. [[Paper]](https://arxiv.org/abs/2310.02304) `arXiv 2023-10`
1. Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents. [[Paper]](https://arxiv.org/abs/2505.22954) `arXiv 2025-05`
1. Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering. [[Paper]](https://arxiv.org/abs/2604.08224) `arXiv 2026-04`
1. Code as Agent Harness. [[Paper]](https://arxiv.org/abs/2605.18747) `arXiv 2026-05`
1. Natural-Language Agent Harnesses. [[Paper]](https://arxiv.org/abs/2603.25723) `arXiv 2026-03`
1. Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics. [[Paper]](https://arxiv.org/abs/2603.01209) `arXiv 2026-03`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **What makes a harness a harness: necessary and sufficient conditions for an agent harness** — Macedo, 2026-06. Observa que "harness" tornou-se polissêmico (às vezes o produto entregue, às vezes o scaffold de avaliação) e propõe quatro elementos necessários e suficientes, verificados em Claude Code, Codex CLI, Aider, Cline, OpenHands e SWE-agent. O teste de inclusão mais direto disponível.
- **Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems** — Barbaste et al., 2026-09. Faz engenharia reversa de onze agentes de codificação em produção em uma anatomia comum de harness (loop, ferramentas, gerenciamento de contexto, controles de segurança, orquestração, superfícies de extensão). A melhor base empírica disponível sobre o que realmente é a *superfície editável* sobre a qual qualquer método de evolução precisa operar.
- **ReAct: Synergizing Reasoning and Acting in Language Models** — Yao et al., 2022-10. O loop Thought/Action/Observation que quase todo harness implementa. Posicionamento histórico: o loop é o substrato fixo que a evolução de harness agora edita.
- **Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation** — Zelikman et al., 2023-10. Um programa de scaffolding que melhora seu próprio scaffolding. O precedente direto mais antigo de toda essa linha.
- **Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents** — Zhang et al., 2025-05. Automodificação aberta baseada em arquivo com o modelo congelado e o harness autoeditado. O ancestral mais citado da evolução de harness e a declaração mais clara de que o artefato automodificado é o scaffold, não os pesos.
- **Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering** — Zhou et al., 2026-04. Enquadra o progresso de agentes como um movimento "dos pesos para o contexto e para o harness", situando a engenharia de harness ao lado de memória, habilidades e protocolos como eixos de externalização.
- **Code as Agent Harness** — Ning et al., 2026-05. Posiciona o código como substrato operacional para raciocínio, ação e verificação do agente, em vez de meramente a saída, organizado como interface → mecanismos → escalonamento sobre artefatos de código compartilhados. O argumento mais claro de *por que* harnesses executáveis são evoluíveis de uma forma que scaffolds baseados apenas em prompts não são.
- **Natural-Language Agent Harnesses** — Pan et al., 2026-03. Externaliza a lógica de controle como artefatos portáteis em linguagem natural executados por um runtime compartilhado, permitindo que o design do harness seja inspecionado, versionado e transferido em vez de ficar enterrado em código de controlador sob medida.
- **Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics** — May et al., 2026-03. Experimento controlado isolando a persistência de estado do interpretador: desalinhar a persistência em implantação da semântica de treinamento do modelo gera ~80% de erros de variável ausente ou ~3,5× de sobrecarga de tokens. Evidência de que algumas escolhas de harness são semânticas aprendidas que devem ser honradas, não parâmetros livres.

</details>

### Linhagem autorreferencial

1. Language Agents as Optimizable Graphs. [[Paper]](https://arxiv.org/abs/2402.16823) `arXiv 2024-02`
1. Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement. [[Paper]](https://arxiv.org/abs/2410.04444) `arXiv 2024-10`
1. SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification. [[Paper]](https://arxiv.org/abs/2510.10232) `arXiv 2025-10`
1. The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators. [[Paper]](https://arxiv.org/abs/2606.26294) `arXiv 2026-06`
1. Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution. [[Paper]](https://arxiv.org/abs/2608.07645) `arXiv 2026-08`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **Language Agents as Optimizable Graphs** — Zhuge et al., 2024-02. GPTSwarm modela agentes como grafos computacionais e otimiza prompts de nós *e* conectividade do grafo, o ponto de origem para tratar topologia como um objeto pesquisável.
- **Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement** — Yin et al., 2024-10. Agentes alteram sua própria lógica guiados apenas por prompting de alto nível, sem rotina de otimização predefinida.
- **SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification** — Wu et al., 2025-10. Substitui provas de máquinas de Gödel por testes de confiança e um orçamento global de erro, admitindo autoedições apenas quando a superioridade é certificada. A resposta formal para "quando é seguro manter uma autoedição".
- **The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators** — Iacob et al., 2026-06. Ataca a suposição de verificador fixo da qual todo outro loop de autoaprimoramento depende, coevoluindo o avaliador junto com o agente. Inclui evidência direta de que um revisor fixo aceita em excesso.
- **Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution** — Liu et al., 2026-08. Adiciona mutação multitarefa e hibridização entre linhagens à automodificação clonal, com provas de convergência sob uma paisagem de aptidão aditiva.

</details>

---

## Evolução de Harness

### Busca e otimização antecipada (Ahead-of-Time)

O harness é encontrado antes da implantação, por busca ou por um loop externo de otimização.

1. JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution. [[Paper]](https://arxiv.org/abs/2608.25593) `arXiv 2026-08`
1. Meta-Harness: End-to-End Optimization of Model Harnesses. [[Paper]](https://arxiv.org/abs/2603.28052) `arXiv 2026-03`
1. AutoHarness: improving LLM agents by automatically synthesizing a code harness. [[Paper]](https://arxiv.org/abs/2603.03329) `arXiv 2026-03`
1. Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses. [[Paper]](https://arxiv.org/abs/2604.25850) `arXiv 2026-04`
1. HARBOR: Automated Harness Optimization. [[Paper]](https://arxiv.org/abs/2604.20938) `arXiv 2026-04`
1. HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.01918) `arXiv 2026-08`
1. StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments. [[Paper]](https://arxiv.org/abs/2608.24804) `arXiv 2026-08`
1. DarwinX: Evolving Agent Harnesses Through Natural Selection. [[Paper]](https://arxiv.org/abs/2608.07545) `arXiv 2026-08`
1. HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution. [[Paper]](https://arxiv.org/abs/2607.13683) `arXiv 2026-07`
1. AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces. [[Paper]](https://arxiv.org/abs/2608.23041) `arXiv 2026-08`
1. Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents. [[Paper]](https://arxiv.org/abs/2609.11677) `arXiv 2026-09`
1. HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry. [[Paper]](https://arxiv.org/abs/2606.14249) `arXiv 2026-06`
1. Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation. [[Paper]](https://arxiv.org/abs/2607.08938) `arXiv 2026-07`
1. Scaling Laws for Agent Harnesses via Effective Feedback Compute. [[Paper]](https://arxiv.org/abs/2605.29682) `arXiv 2026-05`
1. Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification. [[Paper]](https://arxiv.org/abs/2608.27311) `arXiv 2026-08`
1. AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation. [[Paper]](https://arxiv.org/abs/2609.35530) `arXiv 2026-09`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution** — Zhang et al., 2026-08. Treina um modelo de harness para sintetizar harnesses adaptativos à tarefa em tempo real para LLMs agênticos arbitrários prontos para uso, formalizando o harness como um artefato gerável por máquina sob um protocolo fixo de quatro módulos. Relata ganhos no DeepSearchQA, PinchBench e OdysseyBench, além de harnesses competitivos com runtimes maduros.
- **Meta-Harness: End-to-End Optimization of Model Harnesses** — Lee et al., 2026-03. Um otimizador de loop externo sobre o código que decide o que armazenar, recuperar e apresentar ao modelo, motivado pela observação de que otimizadores de texto existentes comprimem feedback de forma agressiva demais para esse cenário.
- **AutoHarness: improving LLM agents by automatically synthesizing a code harness** — Lou et al., 2026-03. Sintetiza código de restrição em tempo de execução a partir de esquemas de ferramentas e especificações de tarefas, motivado por dados concretos de falhas (78% das derrotas do Gemini-2.5-Flash em uma competição de xadrez Kaggle GameArena vieram de jogadas ilegais). Move a aplicação de restrições da validação estática de esquema para guardas de código sintetizados.
- **Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses** — Lin et al., 2026-04. Um loop fechado para evoluir harnesses de agentes de codificação, nomeando três obstáculos que dificultam a automação: um espaço de ações heterogêneo entre componentes editáveis, trajetórias volumosas demais para atribuir culpa e edições cujo efeito é difícil de isolar. Observabilidade é a resposta proposta.
- **HARBOR: Automated Harness Optimization** — Sengupta & Wang, 2026-04. Argumenta que o design de harness (compactação de contexto, cache de ferramentas, memória semântica, reuso de trajetórias, predição especulativa de ferramentas) é um problema de aprendizado de máquina de primeira classe, já que o harness domina agentes de longo horizonte em linhas de código e complexidade operacional.
- **HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses** — Zhang et al., 2026-08. Identifica dois modos de falha na evolução automática de harness existente (sobreajuste às tarefas de evolução e dependência exclusiva de sinais derivados de trajetórias) e adiciona orientação para combatê-los.
- **StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments** — Esakkiraja et al., 2026-08. Estratifica a busca por modo de falha de linha de base e separa estritamente conjuntos de tarefas visíveis ao propositor, invisíveis ao propositor e reservados (held-out), com os pesos do modelo fixos. A separação treino/held-out mais rigorosa dessa linha.
- **DarwinX: Evolving Agent Harnesses Through Natural Selection** — Zhang et al., 2026-08. Busca de harness baseada em população em vez de linhagem única, com um contrato preserve-and-extend e um arquivo de recombinação. Motivado explicitamente pela lacuna entre pontuações proxy no loop e desempenho held-out.
- **HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution** — Luo et al., 2026-07. Trata a evolução de harness como recuperação mais verificação: um banco reutilizável de edições de harness com verificação controlada (gated), em vez de propostas novas a cada rodada.
- **AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces** — Park et al., 2026-08. Enquadra a melhoria de harness como aprendizado offline sobre mini-lotes de falhas (diagnóstico de traços, patches estruturados de código, seleção controlada por validação) para que as atualizações sejam duráveis em vez de reativas.
- **Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents** — Yue et al., 2026-09. Usa agregação em lote de falhas entre instâncias para separar deficiências específicas do modelo daquelas no nível do harness, que é o problema de atribuição enfrentado por todo treinador de harness.
- **HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry** — Chen et al., 2026-06. Uma fundição (foundry) em vez de um método único: composição mais adaptação mais evolução, voltada à situação em que cada novo modelo ou tarefa ainda exige scaffolding sob medida e traços de execução raramente são destilados de volta em melhoria.
- **Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation** — Yang et al., 2026-07. Mapeia modos de falha para estratégias de adaptação de harness e mira em custo em vez de acurácia máxima. A evidência mais forte do lado do custo de que a escolha do harness pode substituir parcialmente a escala do modelo.
- **Scaling Laws for Agent Harnesses via Effective Feedback Compute** — Zhang et al., 2026-05. Argumenta que o gasto bruto em tempo de teste não consegue distinguir feedback útil de interação redundante e propõe computação de feedback efetiva como a grandeza mensurável.
- **Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification** — Xu et al., 2026-08. Ataca o principal gargalo computacional da área: o custo de verificar edições candidatas de harness.
- **AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation** — Oshima et al., 2026-09. Em vez de retreinar geradores de imagem, o AutoRef otimiza automaticamente o harness agêntico ao redor deles. Ao aprimorar prompting, rascunhos diversos, diagnóstico de falhas, revisão e seleção, eleva substancialmente a geração multirreferência com modelos congelados.
</details>

### Evolução em tempo de teste e online

1. TTHE: Test-Time Harness Evolution. [[Paper]](https://arxiv.org/abs/2607.08124) `arXiv 2026-07`
1. Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams. [[Paper]](https://arxiv.org/abs/2606.01770) `arXiv 2026-06`
1. Self-Harness: Harnesses That Improve Themselves. [[Paper]](https://arxiv.org/abs/2606.09498) `arXiv 2026-06`
1. Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference. [[Paper]](https://arxiv.org/abs/2606.05922) `arXiv 2026-06`
1. EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement. [[Paper]](https://arxiv.org/abs/2608.04968) `arXiv 2026-08`
1. Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.08466) `arXiv 2026-08`
1. Continual Harness: Online Adaptation for Self-Improving Foundation Agents. [[Paper]](https://arxiv.org/abs/2605.09998) `arXiv 2026-05`
1. Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents. [[Paper]](https://arxiv.org/abs/2605.22166) `arXiv 2026-05`
1. Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2607.05458) `arXiv 2026-07`
1. PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2608.26530) `arXiv 2026-08`
1. Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.24876) `arXiv 2026-08`
1. Harness Continual Learning: Continual Adaptation Beyond Model Parameters. [[Paper]](https://arxiv.org/abs/2608.19013) `arXiv 2026-08`
1. Living-Harness Is an Interactive-Agent Evolver. [[Paper]](https://arxiv.org/abs/2607.26598) `arXiv 2026-07`
1. EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.28363) `arXiv 2026-08`
1. DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations. [[Paper]](https://arxiv.org/abs/2605.24539) `arXiv 2026-05`
1. DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution. [[Paper]](https://arxiv.org/abs/2607.26722) `arXiv 2026-07`
1. HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution. [[Paper]](https://arxiv.org/abs/2609.00829) `arXiv 2026-09`
1. RobustSGPO: Search-Space Control for Agent Harness Evolution. [[Paper]](https://arxiv.org/abs/2609.09646) `arXiv 2026-09`
1. From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis. [[Paper]](https://arxiv.org/abs/2608.25661) `arXiv 2026-08`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **TTHE: Test-Time Harness Evolution** — Nie et al., 2026-07. Argumenta que otimizar um harness antes da implantação e congelá-lo limita a adaptação, e evolui o harness executável em tempo de teste. Uma das exposições mais limpas da divisão entre AOT e tempo de teste.
- **Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams** — Liu et al., 2026-06. Aponta que sistemas de auto-harness como A-Evolve, GEPA e Meta-Harness são avaliados em benchmarks offline fixos, enquanto implantações reais apresentam fluxos de tarefas abertos com históricos crescentes e requisitos heterogêneos.
- **Self-Harness: Harnesses That Improve Themselves** — Zhang et al., 2026-06. Executa um loop iterativo de minerar fraquezas → propor harness → validar proposta sem engenheiro humano e sem agente supervisor mais forte, motivado pelo fato de que o design eficaz de harness é específico do modelo e portanto não escala manualmente.
- **Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference** — Pan et al., 2026-06. Remove o conjunto de validação com gabarito (ground-truth) que quase todo método de otimização de harness pressupõe, usando autopreferência sobre trajetórias retrospectivas. Relevante sempre que não existam dados rotulados para a tarefa-alvo.
- **EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement** — Nie et al., 2026-08. Desafia a suposição de que toda experiência de execução deve ir para um único otimizador, evoluindo uma rede de harnesses de forma colaborativa.
- **Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses** — Zhou, 2026-08. Dá a cada família de tarefas seu próprio harness, trocado a quente por meio de uma costura de injeção fixa e reescrito a partir do feedback do ambiente, com o modelo congelado o tempo todo.
- **Continual Harness: Online Adaptation for Self-Improving Foundation Agents** — Karten et al., 2026-05. Adaptação online de harness sem reset *dentro de um único episódio*, para agentes corporificados diante de observabilidade parcial de longo horizonte. O artigo mais claro sobre "adaptar durante a execução, não entre execuções".
- **Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents** — Xu et al., 2026-05. Posiciona a adaptação de interface em tempo de execução como um complemento mais barato ao treinamento de agentes centrado no modelo.
- **Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning** — Yi & Song, 2026-07. Formaliza a operação de harness como um MDP de Harness de horizonte finito, com um controlador leve selecionando ações estruturais de execução enquanto o LLM permanece congelado. O enquadramento de teoria de controle mais explícito da operação de harness.
- **PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents** — Xiao et al., 2026-08. Melhora a partir da experiência durante a execução, em vez de apenas após o término do episódio.
- **Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses** — Yu et al., 2026-08. Mira especificamente o componente de memória e gerenciamento de contexto, motivado por históricos crescentes que obscurecem o estado da tarefa e desalinham a invocação de habilidades.
- **Harness Continual Learning: Continual Adaptation Beyond Model Parameters** — Kang et al., 2026-08. Reenquadra o aprendizado contínuo como algo que acontece no harness em vez de nos pesos. Uma âncora conceitual útil para toda a lista.
- **Living-Harness Is an Interactive-Agent Evolver** — Du et al., 2026-07. Aborda a observação de que falhas pós-episódio se repetem porque a experiência não é incorporada de volta ao harness, tornando a evolução contínua em vez de baseada em rodadas.
- **EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses** — Sah et al., 2026-08. Adiciona restrições de recuperabilidade para que edições prejudiciais no harness possam ser desfeitas, o enquadramento de segurança do mesmo loop.
- **DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations** — Che et al., 2026-05. Estuda a evolução de harness como adaptação rápida eficiente em amostras e injeta demonstrações para lidar com feedback escalar esparso.
- **DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution** — Guo et al., 2026-07. Comprime e recalibra a experiência histórica em vez de reproduzi-la em estado bruto, um contraponto ao padrão de "manter todo traço em um sistema de arquivos".
- **HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution** — Jiang et al., 2026-09. Ancora edições de harness em trajetórias de referência, mirando as edições não confiáveis e sem fundamento que assolam loops de autoevolução.
- **RobustSGPO: Search-Space Control for Agent Harness Evolution** — Zhao et al., 2026-09. Restringe o *espaço de busca* em vez da política de proposta, deixando o escopo de edição e a escolha de operação menos irrestritos do que a otimização por gradiente semântico.
- **From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis** — Huang et al., 2026-08. Uma vertical de domínio em produção: um harness autoevolutivo para análise de causa raiz, em que o agente geral é especializado evoluindo seu harness em vez de seus pesos.

</details>

### Meta-Harness e evolução recursiva

O próprio loop de evolução torna-se o objeto de otimização.

1. The Last Harness You'll Ever Build. [[Paper]](https://arxiv.org/abs/2604.21003) `arXiv 2026-04`
1. SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering. [[Paper]](https://arxiv.org/abs/2607.27994) `arXiv 2026-07`
1. Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable. [[Paper]](https://arxiv.org/abs/2607.13285) `arXiv 2026-07`
1. AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design. [[Paper]](https://arxiv.org/abs/2608.13560) `arXiv 2026-08`
1. MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems. [[Paper]](https://arxiv.org/abs/2605.22794) `arXiv 2026-05`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **The Last Harness You'll Ever Build** — Seong et al., 2026-04. Aninha um loop interno de evolução de harness dentro de um loop externo de metaevolução. A declaração mais clara do enquadramento recursivo e o artigo que mais diretamente convida a crítica "isso realmente se acumula?".
- **SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering** — Luo, 2026-07. Enquadra a engenharia de harness como um problema de escalonamento em tempo de teste com uma mistura de habilidades sobre múltiplos agentes editores.
- **Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable** — Wang et al., 2026-07. Trata a *legibilidade* do harness como o gargalo para edição automatizada, complementando a abordagem de observabilidade.
- **AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design** — Luo et al., 2026-08. Estende a otimização de meta-harness além de codificação e QA para tarefas de design multimodal de longo horizonte.
- **MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems** — Cai et al., 2026-05. Reescreve todo o sistema agêntico no nível de código-fonte, sob o argumento de que sistemas agênticos implantados são, de outra forma, estáticos e falhas recorrentes persistem até que um humano publique uma atualização.

</details>

### Reparo, diagnóstico e atribuição

Harnesses evoluídos quebram. Antes de poder consertar um, é preciso saber o que está quebrado.

1. From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws. [[Paper]](https://arxiv.org/abs/2606.06324) `arXiv 2026-06`
1. Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories. [[Paper]](https://arxiv.org/abs/2608.02276) `arXiv 2026-08`
1. Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures. [[Paper]](https://arxiv.org/abs/2607.28802) `arXiv 2026-07`
1. Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality. [[Paper]](https://arxiv.org/abs/2607.03691) `arXiv 2026-07`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws** — Chen et al., 2026-06. Constrói uma representação de traço consciente do harness ligando passos de execução aos artefatos que os moldaram e então aplica operadores de reparo delimitados com validação consciente de regressão. Argumenta que métodos existentes modificam o harness sem primeiro diagnosticar qual componente falhou.
- **Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories** — Shao et al., 2026-08. Edição de harness condicionada a falhas e consciente do ciclo de vida: o modelo aprende a editar o harness executável a partir das falhas que produziu. O exemplo mais claro de *treinar* em vez de apenas instruir por prompt um engenheiro de harness.
- **Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures** — Raj et al., 2026-07. Taxonomia de atribuição para decidir se uma falha pertence ao modelo ou ao harness, a camada de diagnóstico da qual todo o loop de evolução depende.
- **Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality** — Sghaier et al., 2026-07. Estudo empírico que quantifica quanto da variância de qualidade de agentes de codificação é impulsionada pelo harness em vez do modelo. Leia em conjunto com a seção de críticas.

</details>

---

## Coevolução Modelo–Harness

Trabalhos que se recusam a manter o modelo fixo. O harness torna-se um objeto de tempo de treinamento porque determina de quais traços o modelo aprende.

1. Recursive Harness Self-Improvement. [[Paper]](https://arxiv.org/abs/2607.15524) `arXiv 2026-07`
1. WHALE: A Simple Recipe for Joint Harness-Weight Optimization. [[Paper]](https://arxiv.org/abs/2609.00196) `arXiv 2026-09`
1. HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems. [[Paper]](https://arxiv.org/abs/2606.01779) `arXiv 2026-06`
1. HELIX: Model-Harness Co-evolution for Recursive Self-Improvement. [[Paper]](https://arxiv.org/abs/2608.13951) `arXiv 2026-08`
1. Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails. [[Paper]](https://arxiv.org/abs/2609.09134) `arXiv 2026-09`
1. SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment. [[Paper]](https://arxiv.org/abs/2609.02786) `arXiv 2026-09`
1. Harnesses for Inference-Time Alignment over Execution Trajectories. [[Paper]](https://arxiv.org/abs/2605.21516) `arXiv 2026-05`
1. Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding. [[Blog]](https://ornith.ai/ornith_1_0.html) `Blog 2026-06`
1. Ornith-1.5: From Self-Scaffolding to Self-Improvement. [[Blog]](https://ornith.ai/ornith_1_5.html) `Blog 2026-08`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **Recursive Harness Self-Improvement** — Lee et al., 2026-07. Introduz o aprendizado harness-in-the-loop: harnesses são componentes geradores de dados cujos traços moldam futuros modelos fundacionais, devendo portanto ser otimizados tanto pela qualidade dos traços quanto pelo desempenho imediato.
- **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09. Otimiza conjuntamente harness e pesos do modelo, argumentando que a otimização isolada de qualquer um deles deixa desempenho na mesa. Compartilha autores com o Meta-Harness, posicionando-se como a direção sucessora.
- **HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems** — Chen et al., 2026-06. Coevolui harness e política em conjunto, relatando ganhos sobre linhas de base apenas de harness e apenas de política, e argumentando que a compatibilidade harness–política é ela própria essencial.
- **HELIX: Model-Harness Co-evolution for Recursive Self-Improvement** — Fan & Huang, 2026-08. Coevolução enquadrada explicitamente como autoaprimoramento recursivo.
- **Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails** — Yu et al., 2026-09. Descobre que a correção on-policy na coevolução de harness ajuda desproporcionalmente modelos mais fracos, um resultado com sabor de lei de escala para o eixo do harness.
- **SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment** — Mao et al., 2026-09. Coevolução com um objetivo de alinhamento de segurança, observando que a coevolução expõe novos riscos tanto no modelo quanto no harness.
- **Harnesses for Inference-Time Alignment over Execution Trajectories** — Wang et al., 2026-05. Conecta o design de harness ao alinhamento em tempo de inferência sobre trajetórias de execução, tratando o harness como o mecanismo que mantém alinhado o comportamento de longo horizonte.
- **Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding** — Ornith Team, 2026-06. Modelos de codificação agêntica de pesos abertos (9B/31B densos, 35B/397B MoE) que tratam o scaffold como um objeto aprendível coevoluindo com a política: cada passo de RL propõe um scaffold refinado condicionado à tarefa e ao scaffold usado anteriormente para ela, gera uma solução sob esse scaffold e propaga a recompensa do rollout de volta a ambos os estágios. Treinado com GRPO no nível de token ponderado por staleness sobre rollouts em pipeline assíncrono, com reward hacking no nível de scaffold contido por três camadas — um limite de confiança externo imutável sobre o ambiente, superfície de ferramentas e isolamento de testes; um monitor determinístico que zera violações de limite e as remove da vantagem; e um juiz LLM congelado atuando como veto acima do verificador. Reportado pelo fornecedor no lançamento: 397B com 77,5 no Terminal-Bench 2.1 e 82,4 no SWE-bench Verified.
- **Ornith-1.5: From Self-Scaffolding to Self-Improvement** — Ornith Team, 2026-08. Estende o Ornith-1.0 gerando também as tarefas de treinamento: cada ciclo propõe uma tarefa além da fronteira atual, constrói um scaffold específico para a tarefa e executa rollouts de soluções, com todos os três estágios otimizados por GRPO sob recompensas separadas. A recompensa da tarefa multiplica validade (uma trava rígida — uma tarefa inválida pontua zero), dificuldade de fronteira (uma gaussiana sobre a taxa de sucesso do rollout, mirando 0,2) e novidade contra um buffer de tarefas anteriores; a recompensa do harness multiplica alinhamento à tarefa, fidelidade de recompensa e resistência a hacks. Reportado pelo fornecedor: 397B com 86,1 no Terminal-Bench 2.1 e 56,0 no DeepSWE, contra 8,0 no DeepSWE para o modelo 1.0 do mesmo tamanho.

</details>

---
## Treinamento de modelos para Engenharia de Harness

### Políticas de edição de Harness

O espaço de ações do modelo *é* a modificação do harness.

1. **Harness-R1** — Shao et al., 2026-08. Listado por completo em [Reparo, diagnóstico e atribuição](#repair-diagnosis--attribution); o caso mais claro de um modelo treinado para editar harnesses executáveis a partir de suas próprias falhas.
1. EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2608.05446) `arXiv 2026-08`
1. Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions. [[Paper]](https://arxiv.org/abs/2607.03935) `arXiv 2026-07`
1. ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation. [[Paper]](https://arxiv.org/abs/2602.07883) `arXiv 2026-02`
1. SkillMaster: Toward Autonomous Skill Mastery in LLM Agents. [[Paper]](https://arxiv.org/abs/2605.08693) `arXiv 2026-05`
1. PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2607.21419) `arXiv 2026-07`
1. ExecCritic: Learn to Test, Test to Improve for Coding Agents. [[Paper]](https://arxiv.org/abs/2609.09133) `arXiv 2026-09`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents** — Ning et al., 2026-08. Dois estágios: ajuste fino supervisionado de harness ensina o espaço de ações do harness e, em seguida, GRPO consciente de custos aprende *quando* ler, atualizar e consolidar o estado do agente. Documenta notavelmente o "annealing de harness", em que padrões recorrentes do harness são absorvidos de volta para os pesos, um mecanismo concreto para o argumento da coevolução.
- **Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions** — Luo et al., 2026-07. RL agêntico em que um único modelo resolve a tarefa ou edita componentes do harness, em um único espaço de ações multiturno. A tentativa mais direta de tornar a edição de harness uma ação de RL em vez de um pipeline separado.
- **ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation** — Zhou et al., 2026-02. Abstrai mudanças de configuração em tempo de execução (subobjetivos, caixas de ferramentas, modos de gerenciamento de contexto) como uma ferramenta no próprio espaço de ações da política, treinada com SFT por amostragem de rejeição e depois RL no nível de trajetória.
- **SkillMaster: Toward Autonomous Skill Mastery in LLM Agents** — Yang et al., 2026-05. Treina agentes para criar, refinar e selecionar suas próprias habilidades, com estimativas de vantagem separadas para decisões de resolução de tarefas e de *edição* de habilidades.
- **PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning** — Shi et al., 2026-07. O scaffold de *treinamento* adapta-se online a partir de estatísticas de sucesso da política, mantido deliberadamente fora do objetivo diferenciável. Um caso raro em que o scaffold evolui durante o treinamento em vez de durante a implantação.
- **ExecCritic: Learn to Test, Test to Improve for Coding Agents** — Tao et al., 2026-09. Treina dois papéis de scaffold separadamente (um agente de Teste escrevendo testes nativos do repositório e um agente de Reparo editando código) com um harness fail-closed congelando os testes para que o agente não possa enfraquecer sua própria verificação.

</details>

### Infraestrutura de RL nativa de Harness

Treinar *dentro* do harness com o qual o agente será realmente implantado, em vez de um ambiente sob medida que não compartilha nada com ele.

1. Agent Lightning v1.0: Towards Harnessed Agentic RL. [[Paper]](https://arxiv.org/abs/2608.17528) `arXiv 2026-08`
1. OpenForgeRL: Train Harness-native Agents in Any Environment. [[Paper]](https://arxiv.org/abs/2607.21557) `arXiv 2026-07`
1. LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents. [[Paper]](https://arxiv.org/abs/2608.17393) `arXiv 2026-08`
1. ClawGym II: Exploring Black-Box RL on Agent Harness. [[Paper]](https://arxiv.org/abs/2608.16798) `arXiv 2026-08`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **Agent Lightning v1.0: Towards Harnessed Agentic RL** — He et al., 2026-08. Nomeia e formaliza "harnessed agentic RL": o harness de implantação detém o loop de interação e apenas pares requisição–resposta do LLM chegam ao treinador.
- **OpenForgeRL: Train Harness-native Agents in Any Environment** — Yu et al., 2026-07. Emparelha qualquer harness com qualquer ambiente para RL e relata que a escolha do harness molda fortemente a *aprendibilidade*: alguns harnesses mostram-se muito mais difíceis de treinar do que outros.
- **LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents** — Du et al., 2026-08. Proxy de LLM em processo mais orquestração de sandbox para treinar diretamente dentro de harnesses nativos de codificação.
- **ClawGym II: Exploring Black-Box RL on Agent Harness** — Song et al., 2026-08. RL caixa-preta sobre harnesses não modificáveis com reconstrução de trajetória por árvore de prefixos, contornando o fato de que harnesses de produção são fechados.

</details>

### Otimização conjunta de Harness e pesos

Recusando-se a manter qualquer um dos lados fixo.

1. **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09. Listado por completo em [Coevolução Modelo–Harness](#modelharness-co-evolution).
1. SIA: Self Improving AI with Harness & Weight Updates. [[Paper]](https://arxiv.org/abs/2605.27276) `arXiv 2026-05`
1. MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves. [[Paper]](https://arxiv.org/abs/2609.06396) `arXiv 2026-09`
1. In-the-Flow Agentic System Optimization for Effective Planning and Tool Use. [[Paper]](https://arxiv.org/abs/2510.05592) `arXiv 2025-10`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **SIA: Self Improving AI with Harness & Weight Updates** — Hebbar et al., 2026-05. Faz explicitamente a ponte entre os dois silos: um agente de feedback reescreve o scaffold *e* seleciona qual método de RL atualiza os pesos, com o loop combinado superando o uso apenas de scaffold. Alerta para o Goodharting coevolutivo acoplado.
- **MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves** — Tan et al., 2026-09. Escalona três operadores tipados em um único loop (dados, harness e modelo) sem professor externo e com o modelo-alvo desempenhando todos os papéis.
- **In-the-Flow Agentic System Optimization for Effective Planning and Tool Use** — Li et al., 2025-10. Treina apenas o planejador em um sistema de quatro módulos, transmitindo um único resultado no nível de trajetória para cada turno. Resultado negativo notável: o SFT offline entrou em colapso onde o RL in-the-flow melhorou.

</details>

### Orquestração e topologia aprendidas

O orquestrador é otimizado como um componente por direito próprio.

1. AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation. [[Paper]](https://arxiv.org/abs/2602.17100) `arXiv 2026-02`
1. EASy: Towards Efficient LLM-Based Agentic System. [[Paper]](https://arxiv.org/abs/2608.04588) `arXiv 2026-08`
1. Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization. [[Paper]](https://arxiv.org/abs/2512.24615) `arXiv 2025-12`
1. Sakana Fugu Technical Report. [[Paper]](https://arxiv.org/abs/2606.21228) `arXiv 2026-06`
1. Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization. [[Paper]](https://arxiv.org/abs/2603.28342) `arXiv 2026-03`
1. EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2606.26327) `arXiv 2026-06`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation** — Wang et al., 2026-02. Um orquestrador otimizado por RL emite topologias DAG em camadas adaptadas à tarefa em vez de executar um scaffold fixo.
- **EASy: Towards Efficient LLM-Based Agentic System** — Liu et al., 2026-08. Um orquestrador treinado por RL que otimiza sucesso *e* custo conjuntamente, ciente do perfil de capacidade e custo de cada executor.
- **Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization** — Shi et al., 2025-12. Um modo meta-agente produz automaticamente código de ferramenta, prompts e configurações; um loop híbrido combina experiência não paramétrica com um módulo de RL.
- **Sakana Fugu Technical Report** — Tang et al., 2026-06. Modelos orquestradores que concebem scaffolds agênticos dinamicamente sobre uma equipe de LLMs de diferentes provedores.
- **Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization** — Du et al., 2026-03. Emparelha um agente evolutivo com pós-treinamento que converte trajetórias longas de evolução em supervisão centrada em passos: treinando sobre o *processo de busca*, não apenas executando-o. Uma receita transferível para a evolução de harness.
- **EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning** — Zhang et al., 2026-06. Em dois níveis: um loop interno treina pesos em baixa fidelidade enquanto um agente externo de design baseado em LLM sofre mutação sobre programas de arquitetura executáveis.

</details>

### Design automatizado de agentes e reescrita de scaffolds

A linhagem da qual a evolução de harness surgiu.

1. TodoEvolve: Learning to Architect Agent Planning Systems. [[Paper]](https://arxiv.org/abs/2602.07839) `arXiv 2026-02`
1. Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly? [[Paper]](https://arxiv.org/abs/2511.13646) `arXiv 2025-11`
1. EvoX: Meta-Evolution for Automated Discovery. [[Paper]](https://arxiv.org/abs/2602.23413) `arXiv 2026-02`
1. MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution. [[Paper]](https://arxiv.org/abs/2607.05297) `arXiv 2026-07`
1. SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems. [[Paper]](https://arxiv.org/abs/2606.01314) `arXiv 2026-06`
1. Automated Design of Agentic Systems. [[Paper]](https://arxiv.org/abs/2408.08435) `arXiv 2024-08`
1. AFlow: Automating Agentic Workflow Generation. [[Paper]](https://arxiv.org/abs/2410.10762) `arXiv 2024-10`
1. AgentSquare: Automatic LLM Agent Search in Modular Design Space. [[Paper]](https://arxiv.org/abs/2410.06153) `arXiv 2024-10`
1. EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms. [[Paper]](https://arxiv.org/abs/2406.14228) `arXiv 2024-06`
1. Multi-agent Architecture Search via Agentic Supernet. [[Paper]](https://arxiv.org/abs/2502.04180) `arXiv 2025-02`
1. AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement. [[Paper]](https://arxiv.org/abs/2502.00757) `arXiv 2025-02`
1. AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search. [[Paper]](https://arxiv.org/abs/2506.06017) `arXiv 2025-06`
1. EvoAgentX: An Automated Framework for Evolving Agentic Workflows. [[Paper]](https://arxiv.org/abs/2507.03616) `arXiv 2025-07`
1. TextGrad: Automatic "Differentiation" via Text. [[Paper]](https://arxiv.org/abs/2406.07496) `arXiv 2024-06`
1. DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines. [[Paper]](https://arxiv.org/abs/2310.03714) `arXiv 2023-10`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **TodoEvolve: Learning to Architect Agent Planning Systems** — Liu et al., 2026-02. Um paradigma de metaplanejamento que sintetiza e revisa estruturas de planejamento em vez de depender de estruturas fixas feitas à mão.
- **Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly?** — Xia et al., 2025-11. Parte de um scaffold mínimo apenas com bash e reescreve sua própria implementação de scaffold em tempo de execução.
- **EvoX: Meta-Evolution for Automated Discovery** — Liu et al., 2026-02. Otimiza seu próprio processo de evolução, evoluindo conjuntamente soluções candidatas *e* as estratégias de busca que as geram.
- **MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution** — Wang et al., 2026-07. Cada ramo carrega uma habilidade de tarefa mais uma meta-habilidade; habilidades de tarefa evoluem rápido e meta-habilidades lentamente sobre um único backbone congelado.
- **SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems** — Wei et al., 2026-06. Rompe a suposição de camada de ferramentas fixa ao modificar conjuntamente habilidades *e* ferramentas sob um modelo de utilidade ecológica.
- **Automated Design of Agentic Systems** — Hu et al., 2024-08. O ponto de origem: um meta-agente que programa novos sistemas agênticos em código e itera. A evolução de harness é essa ideia especializada para o scaffold de tempo de execução.
- **AFlow: Automating Agentic Workflow Generation** — Zhang et al., 2024-10. Busca no espaço de fluxos de trabalho com busca em árvore de Monte Carlo sobre fluxos de trabalho agênticos representados em código.
- **AgentSquare: Automatic LLM Agent Search in Modular Design Space** — Shang et al., 2024-10. Define um espaço de design modular de agentes e faz busca nele, indo explicitamente além de agentes únicos projetados à mão.
- **EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms** — Yuan et al., 2024-06. Estende um único agente para um sistema multiagente por busca evolutiva sobre a população de agentes.
- **Multi-agent Architecture Search via Agentic Supernet** — Zhang et al., 2025-02. Substitui pipelines multiagente de tamanho único por uma distribuição sobre arquiteturas amostradas por consulta.
- **AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement** — Rosser & Foerster, 2025-02. Evolução de qualidade-diversidade sobre scaffolds multiagente, com a segurança como objetivo explícito em vez de uma reflexão tardia.
- **AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search** — Li et al., 2025-06. Seleção hierárquica guiada por valor para reduzir o custo de avaliação da busca de arquitetura de agentes.
- **EvoAgentX: An Automated Framework for Evolving Agentic Workflows** — Wang et al., 2025-07. Framework ponta a ponta para evoluir fluxos de trabalho multiagente.
- **TextGrad: Automatic "Differentiation" via Text** — Yuksekgonul et al., 2024-06. Retropropaga gradientes em linguagem natural através de sistemas compostos, o mecanismo que a maioria dos otimizadores de harness usa para transformar feedback de execução em edições.
- **DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines** — Khattab et al., 2023-10. Reenquadra pipelines de LM como programas compilados a partir de módulos declarativos. A forma mais antiga amplamente adotada de "o scaffold é o artefato".

</details>

---

## Primitivas de Harness

Componentes que os métodos de evolução editam.

### Loop e controle do agente

1. SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering. [[Paper]](https://arxiv.org/abs/2405.15793) `arXiv 2024-05`
1. Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems. [[Paper]](https://arxiv.org/abs/2604.14228) `arXiv 2026-04`
1. Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned. [[Paper]](https://arxiv.org/abs/2603.05344) `arXiv 2026-03`
1. AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents. [[Paper]](https://arxiv.org/abs/2605.13357) `arXiv 2026-05`
1. Harness Engineering as Categorical Architecture. [[Paper]](https://arxiv.org/abs/2605.12239) `arXiv 2026-05`
1. It's Not the Size: Harness Design Determines Operational Stability in Small Language Models. [[Paper]](https://arxiv.org/abs/2605.12129) `arXiv 2026-05`
1. Recursive Language Models. [[Paper]](https://arxiv.org/abs/2512.24601) `arXiv 2025-12`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering** — Yang et al., 2024-05. A demonstração canônica de que a interface agente–computador, e não a capacidade bruta do modelo, governa o desempenho em engenharia de software.
- **Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems** — Liu et al., 2026-04. Faz engenharia reversa da arquitetura de um agente de produção e a compara com sistemas open-source independentes, documentando decisões de design normalmente invisíveis do lado de fora.
- **Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned** — Bui, 2026-03. Relato de praticante sobre design de harness nativo de terminal: scaffolding de construção ansiosa, roteamento composto multimodelo e subagentes de planejamento filtrados por esquema que impõem restrições pelo esquema da ferramenta em vez de em tempo de execução.
- **AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents** — Zhong et al., 2026-05. Argumenta que a explicação dominante para a falta de confiabilidade dos agentes é a ausência de substrato de runtime, e especifica um.
- **Harness Engineering as Categorical Architecture** — Banu, 2026-05. Um tratamento formal do harness como prompts, ferramentas, memória e lógica de orquestração, raro em uma linha que é majoritariamente empírica.
- **It's Not the Size: Harness Design Determines Operational Stability in Small Language Models** — Cho, 2026-05. Experimentos sobre como o nível de engenharia de harness afeta a estabilidade operacional em modelos de 2–3B. Contraponto útil a explicações baseadas apenas em escalonamento de capacidade.
- **Recursive Language Models** — Zhang et al., 2025-12. Permite que um modelo processe prompts arbitrariamente longos decompondo-os e delegando-os recursivamente, tornando a própria política de decomposição o harness.

</details>

### Entrega e compactação de contexto

1. ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization. [[Paper]](https://arxiv.org/abs/2509.13313) `arXiv 2025-09`
1. AgentFold: Long-Horizon Web Agents with Proactive Context Management. [[Paper]](https://arxiv.org/abs/2510.24699) `arXiv 2025-10`
1. Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2510.12635) `arXiv 2025-10`
1. HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model. [[Paper]](https://arxiv.org/abs/2408.09559) `arXiv 2024-08`
1. Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction. [[Paper]](https://arxiv.org/abs/2608.11242) `arXiv 2026-08`
1. Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2606.22528) `arXiv 2026-06`
1. Context as an Environment: Programmatic Context Management for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2608.21690) `arXiv 2026-08`
1. CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2607.05378) `arXiv 2026-07`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization** — Wu et al., 2025-09. Nomeia o conflito central para agentes web (exploração ilimitada sob um contexto limitado) e o resolve com sumarização periódica para um contexto reiniciado.
- **AgentFold: Long-Horizon Web Agents with Proactive Context Management** — Ye et al., 2025-10. Torna o gerenciamento de contexto uma ação explícita do agente em vez de um log ReAct apenas de acréscimo, de modo que o agente decide o que dobrar/arquivar.
- **Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks** — Zhang et al., 2025-10. A mesma mudança de política imposta pelo harness para ação controlada pelo modelo, motivada pela diluição da atenção à medida que a memória de trabalho cresce.
- **HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model** — Hu et al., 2024-08. Substitui o prompting de histórico completo por memória de trabalho delimitada por subobjetivo, uma formulação inicial e amplamente citada do problema de compactação.
- **Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction** — Wang et al., 2026-08. Identifica uma classe de instruções emitidas pelo usuário que a compactação descarta silenciosamente: restrições declaradas de passagem que nunca ressurgem. A declaração mais clara de que a compactação tem perdas de maneiras que o agente não consegue detectar.
- **Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents** — Chen, 2026-06. O mesmo modo de falha pelo lado da segurança: a compactação apaga restrições de governança sem qualquer sinal observável. Quem estiver evoluindo um harness que faz compactação deve ler ambos.
- **Context as an Environment: Programmatic Context Management for Long-Horizon Agents** — Lin et al., 2026-08. Argumenta que a compressão deve ser substituída dando ao agente a janela de contexto como um ambiente programável, em vez de uma visão resumida com perdas.
- **CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents** — Li et al., 2026-07. Treina *sob* compactação em vez de tratá-la como uma etapa fixa de pré-processamento, para que a política aprenda a operar com a perda de informação que realmente enfrentará.

</details>

### Memória e estado

1. Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory. [[Paper]](https://arxiv.org/abs/2504.19413) `arXiv 2025-04`
1. MemEvolve: Meta-Evolution of Agent Memory Systems. [[Paper]](https://arxiv.org/abs/2512.18746) `arXiv 2025-12`
1. MemoHarness: Agent Harnesses That Learn from Experience. [[Paper]](https://arxiv.org/abs/2607.14159) `arXiv 2026-07`
1. EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning. [[Paper]](https://arxiv.org/abs/2601.02163) `arXiv 2026-01`
1. MemoBrain: Executive Memory as an Agentic Brain for Reasoning. [[Paper]](https://arxiv.org/abs/2601.08079) `arXiv 2026-01`
1. General Agentic Memory Via Deep Research. [[Paper]](https://arxiv.org/abs/2511.18423) `arXiv 2025-11`
1. Memory in the Age of AI Agents. [[Paper]](https://arxiv.org/abs/2512.13564) `arXiv 2025-12`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory** — Chhikara et al., 2025-04. Camada de memória de longo prazo orientada à produção e o sistema mais frequentemente usado como linha de base de memória em trabalhos de harness.
- **MemEvolve: Meta-Evolution of Agent Memory Systems** — Zhang et al., 2025-12. Evolui o próprio sistema de memória em vez de projetá-lo à mão, o análogo em memória da evolução de harness e um modelo para estruturar o mesmo argumento para outro componente.
- **MemoHarness: Agent Harnesses That Learn from Experience** — Huang et al., 2026-07. Trata o harness como a camada que aprende com a experiência, abrangendo contexto, ferramentas, orquestração, memória e tratamento de saída.
- **EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning** — Hu et al., 2026-01. Trata a memória como um sistema operacional com estrutura auto-organizável, visando coerência ao longo de interação estendida em vez de dentro de uma única janela de contexto.
- **MemoBrain: Executive Memory as an Agentic Brain for Reasoning** — Qian et al., 2026-01. Separa a memória executiva do contexto de trabalho, abordando o acúmulo de traços de raciocínio e artefatos transitórios de ferramentas que sobrecarregam a memória de trabalho limitada.
- **General Agentic Memory Via Deep Research** — Yan et al., 2025-11. Argumenta que memória estática pré-construída sofre grave perda de informação e torna a própria construção de memória um processo de pesquisa agêntica.
- **Memory in the Age of AI Agents** — Hu et al., 2025-12. Levantamento sobre memória de agentes e a citação padrão para o enquadramento episódico/semântico/procedural.

</details>

### Interfaces de ferramentas

1. Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives. [[Paper]](https://arxiv.org/abs/2609.01736) `arXiv 2026-09`
1. ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs. [[Paper]](https://arxiv.org/abs/2307.16789) `arXiv 2023-07`
1. ToolRL: Reward is All Tool Learning Needs. [[Paper]](https://arxiv.org/abs/2504.13958) `arXiv 2025-04`
1. Acting Less is Reasoning More! Teaching Model to Act Efficiently. [[Paper]](https://arxiv.org/abs/2504.14870) `arXiv 2025-04`
1. DeepAgent: A General Reasoning Agent with Scalable Toolsets. [[Paper]](https://arxiv.org/abs/2510.21618) `arXiv 2025-10`
1. Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward. [[Paper]](https://arxiv.org/abs/2602.12430) `arXiv 2026-02`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives** — Jin et al., 2026-09. Trata a metade de interface de ferramentas do harness como sua própria superfície de design, em vez de um subproduto do loop.
- **ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs** — Qin et al., 2023-07. Escalonou o treinamento de uso de ferramentas para uma grande coleção de APIs reais, razão pela qual "milhares de ferramentas" tornou-se uma restrição de design para harnesses de seleção de ferramentas.
- **ToolRL: Reward is All Tool Learning Needs** — Qian et al., 2025-04. Mostra que o aprendizado por reforço generaliza para cenários desconhecidos e complexos de uso de ferramentas onde o ajuste fino supervisionado não funciona.
- **Acting Less is Reasoning More! Teaching Model to Act Efficiently** — Wang et al., 2025-04. Mira na economia de chamadas de ferramentas em raciocínio integrado a ferramentas, uma alavanca direta sobre o custo do harness. *(Listado na bibliografia inicial como "OTC: Optimal Tool Calls"; o registro do arXiv traz o título acima.)*
- **DeepAgent: A General Reasoning Agent with Scalable Toolsets** — Li et al., 2025-10. Escala o conjunto de ferramentas mantendo a seleção tratável, o gargalo recorrente assim que harnesses expõem muitas ferramentas.
- **Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward** — Xu & Yan, 2026-02. Trata habilidades (skills) como uma classe de artefatos implantáveis com arquitetura e modelo de ameaças próprios, em vez de fragmentos de prompt.

</details>

### Habilidades (Skills)

1. SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills. [[Paper]](https://arxiv.org/abs/2504.07079) `arXiv 2025-04`
1. SoK: Agentic Skills — Beyond Tool Use in LLM Agents. [[Paper]](https://arxiv.org/abs/2602.20867) `arXiv 2026-02`
1. Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale. [[Paper]](https://arxiv.org/abs/2603.02176) `arXiv 2026-03`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents. [[Paper]](https://arxiv.org/abs/2608.12851) `arXiv 2026-08`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills** — Zheng et al., 2025-04. Autoaprimoramento por meio de habilidades descobertas e reutilizáveis: o mecanismo que trabalhos posteriores de evolução de harness elevam a uma ação explícita de edição.
- **SoK: Agentic Skills — Beyond Tool Use in LLM Agents** — Jiang et al., 2026-02. Sistematização da linha de habilidades; o melhor ponto de entrada para habilidades como um componente do harness.
- **Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale** — Li et al., 2026-03. Aborda o que acontece depois que as habilidades proliferam: como organizar, rotear e avaliar por benchmark um ecossistema em vez de um punhado delas.
- **Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents** — Mao et al., 2026-08. Documenta a degradação de segurança decorrente de loops de autoaprimoramento, nos quais um sucesso inseguro torna-se política reutilizável depois que sua entrada desencadeadora desaparece. O modo de falha que qualquer pessoa implantando evolução de habilidades deveria ler primeiro.

</details>

### Orquestração e subagentes

1. AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration. [[Paper]](https://arxiv.org/abs/2602.03786) `arXiv 2026-02`
1. ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems. [[Paper]](https://arxiv.org/abs/2602.01848) `arXiv 2026-02`
1. Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2604.11753) `arXiv 2026-04`
1. Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution. [[Paper]](https://arxiv.org/abs/2509.25301) `arXiv 2025-09`
1. HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search. [[Paper]](https://arxiv.org/abs/2507.02652) `arXiv 2025-07`
1. Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks. [[Paper]](https://arxiv.org/abs/2503.09572) `arXiv 2025-03`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration** — Ruan et al., 2026-02. Automatiza a criação de subagentes em vez de fixar o elenco de delegação com antecedência.
- **ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems** — Alzu'bi et al., 2026-02. Atribui a fragilidade da orquestração sequencial em profundidade ao design do framework e a substitui por decomposição recursiva.
- **Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks** — Lee et al., 2026-04. Estuda como agregar rollouts paralelos, em que a política de agregação é ela própria parte do harness.
- **Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution** — Qin et al., 2025-09. Substitui a invocação sequencial de ferramentas por execução paralela escalonada por DAG, uma mudança estrutural no loop, não uma mudança de prompting.
- **HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search** — Jin et al., 2025-07. Desacopla o planejamento da execução com um armazenamento de memória externo entre os estágios.
- **Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks** — Erdogan et al., 2025-03. Divide o harness em um planejador e um executor que podem ser especializados independentemente: tamanhos de modelo, acesso a ferramentas e orçamentos de raciocínio diferentes por camada.

</details>

---

## Arquitetura e estudos empíricos

O que os harnesses realmente contêm e o que varia entre eles.

1. Architectural Design Decisions in AI Agent Harnesses. [[Paper]](https://arxiv.org/abs/2604.18071) `arXiv 2026-04`
1. OAgents: An Empirical Study of Building Effective Agents. [[Paper]](https://arxiv.org/abs/2506.15741) `arXiv 2025-06`
1. Toward Efficient Agents: Memory, Tool learning, and Planning. [[Paper]](https://arxiv.org/abs/2601.14192) `arXiv 2026-01`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **Architectural Design Decisions in AI Agent Harnesses** — Wei, 2026-04. Estudo fundamentado em código-fonte de 70 sistemas agênticos públicos em cinco dimensões recorrentes (arquitetura de subagentes, gerenciamento de contexto, sistemas de ferramentas, mecanismos de segurança, orquestração), sintetizando cinco padrões arquiteturais. A melhor classe de referência disponível para comparar designs de harness.
- **OAgents: An Empirical Study of Building Effective Agents** — Zhu et al., 2025-06. Argumenta que a pesquisa atual de agentes carece de padronização e rigor, e reconstrói os componentes centrais sob comparação controlada. Leia em conjunto com qualquer ablação de harness que pareça boa demais.
- **Toward Efficient Agents: Memory, Tool learning, and Planning** — Yang et al., 2026-01. Faz um levantamento dos três componentes sob a lente da eficiência, o eixo que a evolução de harness mais frequentemente melhora sem tocar na acurácia.

</details>

---
## Benchmarks e avaliação

### O Harness como variável

Benchmarks que mantêm o modelo fixo e variam o harness.

1. Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows. [[Paper]](https://arxiv.org/abs/2605.27922) `arXiv 2026-05`
1. Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation. [[Paper]](https://arxiv.org/abs/2510.11977) `arXiv 2025-10`
1. The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation. [[Paper]](https://arxiv.org/abs/2607.22585) `arXiv 2026-07`
1. Same Model, Different Harness: Different Coding-Agent Results. [[Paper]](https://arxiv.org/abs/2608.26218) `arXiv 2026-08`
1. The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean. [[Paper]](https://arxiv.org/abs/2609.09218) `arXiv 2026-09`
1. Agent psychometrics: Task-level performance prediction in agentic coding benchmarks. [[Paper]](https://arxiv.org/abs/2604.00594) `arXiv 2026-04`
1. SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints. [[Paper]](https://arxiv.org/abs/2509.09853) `arXiv 2025-09`
1. Failure as a Process: An Anatomy of CLI Coding Agent Trajectories. [[Paper]](https://arxiv.org/abs/2607.09510) `arXiv 2026-07`
1. DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds. [[Paper]](https://arxiv.org/abs/2608.06113) `arXiv 2026-08`
1. Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses. [[Paper]](https://arxiv.org/abs/2609.05736) `arXiv 2026-09`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows** — Yao et al., 2026-05. Um benchmark diagnóstico de 106 tarefas em sandbox verificáveis por oráculo, executadas em configurações representativas de harness × múltiplos backends de modelo sob ambientes e orçamentos compartilhados, preservando o comportamento de execução nativo de cada harness. Ao longo de 5.194 trajetórias, encontra variação substancial em conclusão, qualidade de processo, eficiência e comportamento de falha entre pares modelo–harness, e argumenta que a capacidade do agente deve ser reportada no nível da configuração, em vez de atribuída apenas ao modelo base. Também nomeia *falhas de alinhamento de execução*, em que raciocínios plausíveis se desacoplam do feedback de ferramentas ou de contratos de saída verificáveis.
- **Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation** — Kapoor et al., 2025-10. Um harness de avaliação padronizado orquestrando execuções paralelas em centenas de VMs, validado com 21.730 rollouts em 9 modelos × 9 benchmarks a cerca de US$ 40.000, com 2,5 bilhões de tokens de logs liberados. Sua análise tridimensional abrange modelos, scaffolds e benchmarks em conjunto, a implementação de referência da comparação controlada por scaffold. Achado negativo notável: maior esforço de raciocínio reduziu a acurácia na maioria das execuções.
- **The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation** — Vats & Golev, 2026-07. Dois modelos × três harnesses abertos em um subconjunto do Terminal-Bench Pro, encontrando grandes variações em tokens por tarefa resolvida e impressões digitais de falha replicáveis que são propriedades do scaffold, não do modelo.
- **Same Model, Different Harness: Different Coding-Agent Results** — Lewis, 2026-08. Uma ablação de harness de variável única: o tratamento encurta mecanicamente resultados de ferramentas mais antigos conforme o contexto enche e responde a trabalho estagnado. Sob uma janela apertada (169 tarefas do SWE-bench Verified, contexto de 20.480 tokens), a fração média de fail-to-pass por tarefa sobe de 28% para 49% e as soluções completas de 43 para 72, e o tratamento congelado transfere-se para três outros modelos sem reajuste. Em comparações de janela ampla, os braços ficam próximos — um exemplo limpo de um efeito que é real, porém condicional. Conclui que modelo e harness devem ser tratados juntos como o solucionador testado.
- **The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean** — Zhang et al., 2026-09. Argumenta que pontuações médias calculadas entre scaffolds são duplamente confundidas e propõe pontuação sem scaffold com relato de confiabilidade além da média.
- **Agent psychometrics: Task-level performance prediction in agentic coding benchmarks** — Ge et al., 2026-04. Extensão da teoria de resposta ao item que decompõe a habilidade do agente em componentes aditivos de modelo e scaffold, permitindo predição para pares modelo–scaffold não vistos.
- **SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints** — Fan et al., 2025-09. Comparação normalizada por custo e chamadas de API, mostrando que scaffolds ajustados para modelos fortes desperdiçam recursos nos fracos.
- **Failure as a Process: An Anatomy of CLI Coding Agent Trajectories** — Zhao et al., 2026-07. Uma taxonomia de falhas dependente de scaffold sobre 1.794 trajetórias anotadas de 7 modelos × 3 scaffolds no Terminal-Bench.
- **DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds** — Thangarajah et al., 2026-08. Intercepta tráfego de API para emparelhar qualquer scaffold CLI com qualquer backend e quantifica diretamente o sobreajuste ao scaffold.
- **Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses** — Zhao et al., 2026-09. Medição e otimização de parâmetros ajustáveis no nível do harness para agentes de ferramentas sob um modelo fixo.

</details>

### Capacidade de Engenharia de Harness

Benchmarks que medem o *modelo* como engenheiro de harness: ele consegue criar e evoluir um harness, e quão bem? Estes tornam a engenharia de harness uma capacidade pontuável, em vez de artesanal.

1. HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness? [[Paper]](https://arxiv.org/abs/2609.01437) `arXiv 2026-09`
1. HarnessOpt-Bench: Evaluating LLMs at Harness Optimization. [[Paper]](https://arxiv.org/abs/2608.06301) `arXiv 2026-08`
1. Evo-Bench: Can Language Models Improve Agent Harness? [[Paper]](https://arxiv.org/abs/2608.09096) `arXiv 2026-08`
1. EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness? [[Paper]](https://arxiv.org/abs/2609.04280) `arXiv 2026-09`
1. LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering. [[Paper]](https://arxiv.org/abs/2608.28281) `arXiv 2026-08`
1. LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation. [[Paper]](https://arxiv.org/abs/2608.00267) `arXiv 2026-08`
1. SEAGym: An Evaluation Environment for Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2606.17546) `arXiv 2026-06`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness?** — Wu et al., 2026-09. Desloca a unidade de avaliação das saídas de tarefa para a *infraestrutura executável*, em dois estágios: Criação, onde o agente constrói um sistema de execução completo a partir de uma semente mínima e alguns casos, e Evolução, onde revisa iterativamente seu próprio harness usando feedback de execução downstream. Pontuado em capacidade (sucesso em tarefas held-out) e eficiência (custo de tokens de execução) em seis LLMs criadores, quatro domínios e cinco benchmarks downstream totalizando 2.207 instâncias. Harnesses gerados permanecem substancialmente atrás de referências maduras feitas por humanos em código e em busca e pesquisa, enquanto igualam ou superam em escrita e experimentação de ML; ganhos de evolução são instáveis, transferem-se apenas parcialmente para tarefas held-out e dependem fortemente do modelo que executa o harness.
- **HarnessOpt-Bench: Evaluating LLMs at Harness Optimization** — Ursekar et al., 2026-08. Um modelo otimizador recebe um harness semente, feedback graduado e um orçamento fixo de avaliação-alvo, então edita e indica um candidato final, o primeiro protocolo comum para a tarefa de otimização de harness sob avaliação cara e estocástica.
- **Evo-Bench: Can Language Models Improve Agent Harness?** — Huang et al., 2026-08. O primeiro benchmark para capacidade *intrínseca* de evolução de harness, usando construção de tarefas guiada por harness para isolar ganhos de harness da força do modelo base e evitar sobreajuste específico de tarefa, nos domínios Search, Office e General.
- **EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness?** — Ke et al., 2026-09. Coloca a não estacionariedade no *harness* em vez de no fluxo de tarefas, o inverso dos benchmarks padrão de aprendizado contínuo para agentes. Construído a partir de 17 fluxos de harness multiestágio (802 tarefas, 520 ferramentas, 42 habilidades, 62 agentes) expandindo em ferramentas, habilidades e agentes, com configurações separadas de implantação e adaptação autoevolutiva. Relata três lacunas persistentes: a expansão do harness por si só degrada tarefas resolvidas anteriormente (*esquecimento induzido por harness*), ganhos de adaptação são inconsistentes entre estágios e eixos de capacidade, e retenção e adaptação puxam em direções opostas.
- **LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering** — Wang et al., 2026-08. Trata o modelo como o controlador de tempo de execução do loop do agente e o avalia nesse papel.
- **LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation** — Li et al., 2026-08. Propõe "engenharia de loop" como uma unidade de avaliação acima da engenharia de harness, para agentes de codificação em desenvolvimento contínuo.
- **SEAGym: An Evaluation Environment for Self-Evolving LLM Agents** — Zheng et al., 2026-06. Um protocolo de avaliação que separa validação, transferência dentro da distribuição e fora da distribuição, a separação que falta na maioria dos artigos de evolução de harness.

</details>

### Benchmarks de tarefas agênticas

O substrato sobre o qual artigos de harness reportam resultados.

1. Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces. [[Paper]](https://arxiv.org/abs/2601.11868) `arXiv 2026-01`
1. xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations. [[Paper]](https://arxiv.org/abs/2506.13651) `arXiv 2025-06`
1. AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios. [[Paper]](https://arxiv.org/abs/2601.20613) `arXiv 2026-01`
1. DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents. [[Paper]](https://arxiv.org/abs/2601.20975) `arXiv 2026-01`
1. BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent. [[Paper]](https://arxiv.org/abs/2508.06600) `arXiv 2025-08`
1. OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows. [[Paper]](https://arxiv.org/abs/2508.09124) `arXiv 2025-08`
1. OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation. [[Paper]](https://arxiv.org/abs/2407.19056) `arXiv 2024-07`
1. DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints. [[Paper]](https://arxiv.org/abs/2601.18137) `arXiv 2026-01`
1. WebWalker: Benchmarking LLMs in Web Traversal. [[Paper]](https://arxiv.org/abs/2501.07572) `arXiv 2025-01`
1. PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR. [[Paper]](https://arxiv.org/abs/2601.18207) `arXiv 2026-01`
1. TaskCraft: Automated Generation of Agentic Tasks. [[Paper]](https://arxiv.org/abs/2506.10055) `arXiv 2025-06`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces** — Merrill et al., 2026-01. Tarefas de terminal; o ponto de comparação mais comum para trabalhos de harness sob um backbone fixo.
- **xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations** — Chen et al., 2025-06. Avaliação alinhada a profissões construída para acompanhar a produtividade em vez da saturação de benchmarks.
- **AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios** — Chen et al., 2026-01. Seguimento de instruções no nível de tarefa para cenários cotidianos de horizonte mais longo.
- **DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents** — Gupta et al., 2026-01. 900 prompts em 17 áreas para busca de informação em múltiplos passos, mirando abrangência em vez de recuperação de resposta única.
- **BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent** — Chen et al., 2025-08. Corrige problemas de transparência e equidade na avaliação de navegação web ao controlar o corpus de recuperação.
- **OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows** — Wang et al., 2025-08. Fluxos de trabalho de escritório de longo horizonte abrangendo múltiplos aplicativos.
- **OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation** — Wang et al., 2024-07. O benchmark anterior de escritório multiaplicativo que o OdysseyBench estende.
- **DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints** — Zhang et al., 2026-01. Testa otimização global com restrições (tempo e orçamento) em vez de correção em nível de passo, que é onde a qualidade do harness aparece.
- **WebWalker: Benchmarking LLMs in Web Traversal** — Wu et al., 2025-01. Profundidade de travessia em vez de amplitude de recuperação, isolando o que o RAG raso não consegue alcançar.
- **PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR** — Burgess et al., 2026-01. Busca sobre literatura científica com RL de recompensa verificável supervisionando o processo de busca em vez de apenas a resposta final.
- **TaskCraft: Automated Generation of Agentic Tasks** — Shi et al., 2025-06. Geração automatizada de tarefas para avaliação agêntica, abordando a escassez de dados de uso de ferramentas em múltiplos passos.

</details>

---

## Evidências e críticas

Os artigos que testam se a evolução de harness funciona.

1. Rethinking the Evaluation of Harness Evolution for Agents. [[Paper]](https://arxiv.org/abs/2607.12227) `arXiv 2026-07`
1. Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2605.30621) `arXiv 2026-05`
1. Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2609.02889) `arXiv 2026-09`
1. Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0. [[Paper]](https://arxiv.org/abs/2607.14004) `arXiv 2026-07`
1. Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits. [[Paper]](https://arxiv.org/abs/2609.08175) `arXiv 2026-09`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents — Mao et al., 2026-08. Listado por completo em [Habilidades (Skills)](#skills); o modo de falha pelo lado da segurança de qualquer loop de autoaprimoramento.


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **Rethinking the Evaluation of Harness Evolution for Agents** — Wang et al., 2026-07. **O principal contrapeso cético.** Apresenta dois argumentos: a evolução de harness é ela própria uma busca iterativa, devendo ser comparada a linhas de base simples de busca em nível de tarefa sob orçamentos equiparados de feedback e inferência; e como a busca e a avaliação final compartilham o mesmo benchmark, os ganhos reportados correm risco de sobreajuste a esse conjunto de tarefas. Comparando com linhas de base de escalonamento em tempo de teste e descoberta no Terminal-Bench 2.1 com GPT-5.4 e Claude Opus 4.6, descobre que a evolução de harness não as supera consistentemente, com generalização limitada para tarefas held-out. O artigo isolado mais importante desta seção.
- **Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents** — Lin et al., 2026-05. Separa a Capacidade de *Atualização* do Harness da Capacidade de *Benefício* do Harness, mostra que são empiricamente desacopladas e descobre que muitas atualizações automáticas degradam silenciosamente o desempenho sem uma trava (gate) de benefício. Qualifica diretamente os resultados de AHE e Adaptive-Auto-Harness.
- **Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents** — Nguyen et al., 2026-09. Argumenta que os ganhos são localizados e que dividir o orçamento de avaliação entre estágios é uma armadilha, uma crítica de alocação de orçamento ao loop padrão.
- **Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0** — Wang et al., 2026-07. A maioria dos ganhos reportados é de tiro único: um agente otimizado contra um benchmark fixo. Testa se rodadas sucessivas realmente se acumulam, desafiando a premissa da evolução recursiva.
- **Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits** — Cai et al., 2026-09. Tratamento formal de quando a autoevolução de harness é viável e onde ela comprovadamente falha.

</details>

---

## Ambientes e evolução de ambientes

O ambiente coevolui com o harness, ou o harness não tem contra o que melhorar.

1. EnvHarness: Awakening Static Worlds for Agent Learning. [[Paper]](https://arxiv.org/abs/2608.19880) `arXiv 2026-08`
1. Environment Evolution for Terminal Agents. [[Paper]](https://arxiv.org/abs/2609.04128) `arXiv 2026-09`
1. EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis. [[Paper]](https://arxiv.org/abs/2601.05808) `arXiv 2026-01`
1. ClawGym: A Scalable Framework for Building Effective Claw Agents. [[Paper]](https://arxiv.org/abs/2604.26904) `arXiv 2026-04`
1. Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents. [[Paper]](https://arxiv.org/abs/2607.08448) `arXiv 2026-07`
1. Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer. [[Paper]](https://arxiv.org/abs/2606.09416) `arXiv 2026-06`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **EnvHarness: Awakening Static Worlds for Agent Learning** — Huang et al., 2026-08. Ambientes estáticos construídos à mão são cegos às fraquezas de um agente e são superados rapidamente; em vez disso, torna os ambientes adaptativos.
- **Environment Evolution for Terminal Agents** — Fan et al., 2026-09. Coevolui o ambiente junto com o agente, sob o argumento de que ambientes sintetizados do zero deixam de ser úteis à medida que modelos de fronteira melhoram.
- **EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis** — Song et al., 2026-01. Síntese programática de sandboxes interativos com ferramentas, o lado do ambiente do mesmo problema de escassez de dados.
- **ClawGym: A Scalable Framework for Building Effective Claw Agents** — Bai et al., 2026-04. Framework para fluxos de trabalho em múltiplos passos sobre arquivos locais, ferramentas e estado persistente de workspace, com síntese verificável de dados de treinamento e avaliação diagnóstica.
- **Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents** — Zhang et al., 2026-07. Leva a ideia de harness para a robótica: uma camada de agente guiada por memória ao redor de modelos visão-linguagem-ação congelados, visando perturbações de implantação para as quais o VLA não foi treinado.
- **Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer** — Lee et al., 2026-06. Argumenta que o middleware de robô *é* a camada de harness para sistemas corporificados. Um contraexemplo útil à definição de harness como loop de ferramentas.

</details>

---

## Harnesses e infraestrutura no mundo real

1. The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents. [[Paper]](https://arxiv.org/abs/2511.03690) `arXiv 2025-11`
1. Polar: Agentic RL on Any Harness at Scale. [[Paper]](https://arxiv.org/abs/2605.24220) `arXiv 2026-05`
1. Harness Engineering for Agentic AI Coding Tools: An Exploratory Study. [[Paper]](https://arxiv.org/abs/2602.14690) `arXiv 2026-02`
1. Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations. [[Paper]](https://arxiv.org/abs/2609.07360) `arXiv 2026-09`
1. The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities. [[Paper]](https://arxiv.org/abs/2607.05743) `arXiv 2026-07`
1. From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution. [[Paper]](https://arxiv.org/abs/2604.11378) `arXiv 2026-04`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents** — Wang et al., 2025-11. O harness de linha de base aberto de fato (execução em sandbox, controle de ciclo de vida, roteamento multi-LLM) e o scaffold mais comumente trocado em avaliação controlada por harness.
- **Polar: Agentic RL on Any Harness at Scale** — Xu et al., 2026-05. Treinamento de RL diretamente em harnesses reais arbitrários; a ponte entre sistemas de harness implantados e pós-treinamento.
- **Harness Engineering for Agentic AI Coding Tools: An Exploratory Study** — Galster et al., 2026-02. Documenta oito mecanismos de configuração (arquivos de contexto, habilidades, subagentes, comandos, regras, configurações, hooks, MCP) entre Claude Code, Copilot, Cursor CLI, Gemini CLI e Codex CLI, em 2.853 repositórios. O melhor mapa disponível da *superfície editável que os praticantes realmente usam*.
- **Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations** — Kapner et al., 2026-09. Análise estática que descobre e tipifica componentes de harness em oito layouts de agentes de codificação e encontra defeitos neles. A contraparte de segurança da entrada acima.
- **The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities** — Rashidi, 2026-07. Sistematização de 39 artigos sobre isolamento, controle de acesso e vulnerabilidades time-of-check-to-time-of-use em agentes de codificação em produção.
- **From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution** — Wei, 2026-04. Formaliza o próprio loop de controle, mapeando padrões de execução em um modelo unificado de escalonador para que a compensação entre controlabilidade e expressividade fique explícita.

</details>

---

## Levantamentos (Surveys)

1. From Question Answering to Task Completion: A Survey on Agent System and Harness Design. [[Paper]](https://arxiv.org/abs/2606.20683) `arXiv 2026-06`
1. Self-Improvements in Modern Agentic Systems: A Survey. [[Paper]](https://arxiv.org/abs/2607.13104) `arXiv 2026-07`
1. Terminal Agents: A Survey of AI Agents in Command-Line Environments. [[Paper]](https://arxiv.org/abs/2608.20485) `arXiv 2026-08`
1. **Memory in the Age of AI Agents** — Hu et al., 2025-12. Levantamento sobre memória de agentes. Listado por completo em [Memória e estado](#memory--state).
1. Large Language Model Agent: A Survey on Methodology, Applications and Challenges. [[Paper]](https://arxiv.org/abs/2503.21460) `arXiv 2025-03`
1. Large Language Models for Planning: A Comprehensive and Systematic Survey. [[Paper]](https://arxiv.org/abs/2505.19683) `arXiv 2025-05`
1. Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review. [[Paper]](https://arxiv.org/abs/2506.05364) `arXiv 2025-06`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **From Question Answering to Task Completion: A Survey on Agent System and Harness Design** — Guo et al., 2026-06. Traça quatro paradigmas (engenharia de prompt → fluxos de trabalho e engenharia de contexto → engenharia de harness → treinamento nativo de agentes com coevolução) e decompõe o runtime em seis responsabilidades: observação, contexto, controle, ação, estado e verificação.
- **Self-Improvements in Modern Agentic Systems: A Survey** — Ren et al., 2026-07. Enquadra o agente como modelo fundacional + scaffold (prompts, memória, ferramentas, lógica de controle) e formaliza o autoaprimoramento como um operador de atualização autoinduzido sobre parâmetros ou scaffold. A taxonomia existente mais limpa para esta lista e o acompanhamento natural para ela.
- **Terminal Agents: A Survey of AI Agents in Command-Line Environments** — Bin et al., 2026-08. Levantamento do cenário de harness CLI e seus benchmarks, o ambiente em que a maioria das comparações de harness acontece.
- **Large Language Model Agent: A Survey on Methodology, Applications and Challenges** — Luo et al., 2025-03. Levantamento amplo de metodologia; citação de referência útil sobre arquitetura de agentes em geral.
- **Large Language Models for Planning: A Comprehensive and Systematic Survey** — Cao et al., 2025-05. Levantamento específico de planejamento cobrindo o componente mais frequentemente editado por otimizadores de harness.
- **Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review** — Sarkar & Sarkar, 2025-06. Lê a comunicação agente–ferramenta por meio de padrões clássicos de design de software, que é o registro certo para infraestrutura de harness.

</details>

---
## Artigos de posição e blogs técnicos

### Textos fundadores

1. My AI Adoption Journey. [[Blog]](https://mitchellh.com/writing/my-ai-adoption-journey) `Blog 2026-02`
1. Harness engineering: leveraging Codex in an agent-first world. [[Blog]](https://openai.com/index/harness-engineering/) `Blog 2026-02`
1. Harness Engineering — first thoughts. [[Blog]](https://martinfowler.com/articles/exploring-gen-ai/harness-engineering-memo.html) `Blog 2026-02`
1. Harness engineering for coding agent users. [[Blog]](https://martinfowler.com/articles/harness-engineering.html) `Blog 2026-04`
1. Agent Harness Engineering. [[Blog]](https://addyosmani.com/blog/agent-harness-engineering/) `Blog 2026-04`
1. Harness Engineering for Self-Improvement. [[Blog]](https://lilianweng.github.io/posts/2026-07-04-harness/) `Blog 2026-07`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **My AI Adoption Journey** — Mitchell Hashimoto, 2026-02. A cunhagem do termo. O Passo 5, "Engineer the Harness", define a prática como: toda vez que o agente comete um erro, crie uma solução de engenharia para que ele nunca mais cometa esse erro, como um prompt implícito ou uma ferramenta programática. O texto fundador da evolução de harness como *prática*, precedendo a linha de pesquisa em meses.
- **Harness engineering: leveraging Codex in an agent-first world** — Ryan Lopopolo, OpenAI, 2026-02. O post que desencadeou o discurso de 2026: uma equipe construindo uma grande base de código com zero código escrito manualmente, e as práticas de harness que a fizeram funcionar: repositório como sistema de registro, um `AGENTS.md` de ~100 linhas como índice em vez de manual, arquitetura imposta mecanicamente via lints personalizados e testes estruturais, observabilidade legível por agentes e agentes em segundo plano para deriva de documentação.
- **Harness Engineering — first thoughts** — Birgitta Böckeler, 2026-02. Uma leitura inicial de terceiros sobre o post da OpenAI, publicada dias depois. Observa que a palavra "harness" aparece apenas uma vez naquele texto, classifica a prática em engenharia de contexto, restrições arquiteturais e agentes de limpeza, e a critica por omitir verificação funcional.
- **Harness engineering for coding agent users** — Birgitta Böckeler, Thoughtworks, 2026-04. Enquadra o harness como um governador cibernético de uma base de código: *guias* (feedforward) versus *sensores* (feedback), cada um *computacional* ou *inferencial*, divididos entre manutenibilidade, adequação arquitetural e comportamento. Introduz "harnessability" como critério de seleção de tecnologia e "harness templates" como sucessores dos templates de serviço.
- **Agent Harness Engineering** — Addy Osmani, 2026-04. A declaração mais bem sintetizada da posição: "Agent = Model + Harness. If you're not the model, you're the harness." Introduz a **catraca (ratchet)** (cada linha em um bom `AGENTS.md` deve remontar a algo específico que deu errado) e argumenta que harnesses *se realocam* em vez de encolher conforme os modelos melhoram. Cita números de benchmark em segunda mão, portanto trate seus números como ponteiros e não como evidência.
- **Harness Engineering for Self-Improvement** — Lilian Weng, 2026-07. Conecta a engenharia de harness à tradição de autoaprimoramento recursivo (Good 1965, Yudkowsky 2008) e argumenta que o harness é a camada onde o autoaprimoramento é atualmente tratável. Organiza o espaço em padrões de design (automação de fluxo de trabalho, sistema de arquivos como memória persistente, subagentes e tarefas em segundo plano), a questão da camada de harness versus inteligência central e quatro rotas de otimização (engenharia de contexto, design de fluxo de trabalho, harness autoaprimorável e busca evolutiva), encerrando com otimização conjunta com pesos do modelo. Seu apêndice de benchmarks é, por si só, um índice útil.

</details>

### Evolução de Harness na prática

1. Improving Deep Agents with harness engineering. [[Blog]](https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering) `Blog 2026-02`
1. Harness design for long-running application development. [[Blog]](https://www.anthropic.com/engineering/harness-design-long-running-apps) `Blog 2026-03`
1. The Anatomy of an Agent Harness. [[Blog]](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness) `Blog 2026-03`
1. We removed 80% of our agent's tools. [[Blog]](https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools) `Blog 2025-12`
1. Context Engineering for AI Agents: Lessons from Building Manus. [[Blog]](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) `Blog 2025-07`
1. Ralph Wiggum as a "software engineer". [[Blog]](https://ghuntley.com/ralph/) `Blog 2025-07`
1. Vibe engineering. [[Blog]](https://simonwillison.net/2025/Oct/7/vibe-engineering/) `Blog 2025-10`
1. How StrongDM's AI team build serious software without even looking at the code. [[Blog]](https://simonwillison.net/2026/Feb/7/software-factory/) `Blog 2026-02`
1. Multi-Agents: What's Actually Working. [[Blog]](https://cognition.com/blog/multi-agents-working) `Blog 2026-04`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **Improving Deep Agents with harness engineering** — Vivek Trivedy, LangChain, 2026-02. O resultado publicado mais forte apenas com harness: com o modelo fixo em `gpt-5.2-codex` e apenas prompts, ferramentas e middleware alterados, o Terminal Bench 2.0 subiu 52,8% → 63,6% → 66,5%. Intervenções nomeadas incluem uma lista de verificação pré-conclusão que força a verificação antes da saída, middleware de detecção de loop, injeção de contexto e um "sanduíche de raciocínio" que concentra esforço no planejamento e na verificação. Também descreve uma habilidade trace-analyzer que minera traços de execução e propõe edições de harness — autoaprimoramento de harness em produção.
- **Harness design for long-running application development** — Prithvi Rajasekaran, Anthropic, 2026-03. Um harness planejador/gerador/avaliador com contratos de sprint e avaliação em nível de usuário orientada por navegador. Relata um criador de jogos retrô em que apenas a versão com harness produziu um resultado jogável e uma execução discriminada de US$ 124,70 em uma DAW no navegador. Seu argumento central é aquele sobre o qual esta lista foi construída: componentes de harness codificam suposições sobre limitações do modelo que expiram, de modo que o espaço de harnesses interessantes se realoca em vez de encolher à medida que os modelos melhoram.
- **The Anatomy of an Agent Harness** — Vivek Trivedy, LangChain, 2026-03. O texto de taxonomia: deriva cada componente do harness de uma limitação específica do modelo: sistema de arquivos, bash como ferramenta de propósito geral, sandboxes, mitigações de apodrecimento de contexto (context rot), o loop Ralph, subagentes. Fonte da formulação "if you're not the model, you're the harness" e da observação de que modelos passam por pós-treinamento acoplados a harnesses específicos.
- **We removed 80% of our agent's tools** — Andrew Qu, Vercel, 2025-12. Substituiu ferramentas text-to-SQL sob medida por bash mais acesso ao sistema de arquivos sobre uma camada semântica, deixando duas ferramentas. O ponto de dado canônico de "simplificação de harness vence elaboração de harness". Números amplamente citados variam entre relatos secundários; trate-os como direcionais.
- **Context Engineering for AI Agents: Lessons from Building Manus** — Yichao Ji, Manus, 2025-07. Relato em primeira mão de um harness de produção reconstruído repetidamente, um processo que o autor chama de "Stochastic Graduate Descent". Argumenta que a taxa de acertos do cache KV é a métrica de produção mais importante e defende mascarar ferramentas em vez de removê-las, sistema de arquivos como contexto e manter ações com falha no contexto.
- **Ralph Wiggum as a "software engineer"** — Geoffrey Huntley, 2025-07. Origem do "loop Ralph": executar o agente em uma janela de contexto nova a cada iteração e empurrar todo o estado para arquivos e git. Enquadra o determinismo como vindo de compiladores, testes e linters atuando como contrapressão. A primitiva mais citada em trabalhos posteriores de harness.
- **Vibe engineering** — Simon Willison, 2025-10. Precede o rótulo "harness" e apresenta o mesmo argumento pelo lado do praticante: as práticas que os LLMs recompensam (test-first, planejamento, documentação, controle de versão, CI, cultura de revisão) são exatamente o que um harness institucionaliza.
- **How StrongDM's AI team build serious software without even looking at the code** — Simon Willison, 2026-02. Documenta um harness em que o código nunca é lido ou revisado por humanos: a validação muda de "testes verdes" para cenários probabilísticos, com um gêmeo digital de API clonada como substrato de teste. Notável por uma métrica de harness denominada em dólares e pelo próprio ceticismo de Willison sobre a economia disso.
- **Multi-Agents: What's Actually Working** — Cognition, 2026-04. O contrapeso à linha multiagente: argumenta que a engenharia de contexto, e não a contagem de agentes, impulsiona a confiabilidade, com base em dois princípios: compartilhar traços completos e tratar ações como portadoras de decisões implícitas. Relata um agente de revisão com contexto limpo superando o codificador original na revisão, atribuído ao apodrecimento de contexto.

</details>

### Engenharia de contexto e ferramentas

1. Building Effective AI Agents. [[Blog]](https://www.anthropic.com/engineering/building-effective-agents) `Blog 2024-12`
1. Effective context engineering for AI agents. [[Blog]](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) `Blog 2025-09`
1. Writing effective tools for AI agents—using AI agents. [[Blog]](https://www.anthropic.com/engineering/writing-tools-for-agents) `Blog 2025-09`
1. Code execution with MCP: building more efficient AI agents. [[Blog]](https://www.anthropic.com/engineering/code-execution-with-mcp) `Blog 2025-11`
1. How we built our multi-agent research system. [[Blog]](https://www.anthropic.com/engineering/multi-agent-research-system) `Blog 2025-06`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **Building Effective AI Agents** — Erik Schluntz & Barry Zhang, Anthropic, 2024-12. A cautela fundadora: as implantações mais bem-sucedidas usaram padrões simples e componíveis em vez de frameworks, e a complexidade só deve ser adicionada quando comprovadamente ajuda.
- **Effective context engineering for AI agents** — Anthropic, 2025-09. A fonte de vocabulário para "context rot" e "attention budget", e as três técnicas de longo horizonte (compactação, tomada de notas estruturada e arquiteturas de subagentes) que trabalhos posteriores de harness tratam como componentes.
- **Writing effective tools for AI agents—using AI agents** — Anthropic, 2025-09. Trata a interface de ferramentas como a superfície de maior alavancagem do harness e fecha o loop usando agentes para otimizar suas próprias descrições de ferramentas contra conjuntos held-out, um loop inicial de evolução de harness.
- **Code execution with MCP: building more efficient AI agents** — Anthropic, 2025-11. Apresenta servidores MCP como arquivos em disco que o agente chama a partir do código, em vez de definições de ferramentas consumidoras de contexto. Relata uso de tokens caindo de cerca de 150.000 para 2.000 em um fluxo de trabalho com grandes resultados intermediários.
- **How we built our multi-agent research system** — Anthropic, 2025-06. Orquestrador-trabalhador com contextos de subagentes isolados; relata que apenas o uso de tokens explica a maior parte da variância de desempenho, e um agente testador de ferramentas que reescreveu descrições MCP e reduziu o tempo de conclusão de uma tarefa posterior, outro resultado inicial de otimização de harness.

</details>

### Artigos de posição

1. Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime. [[Paper]](https://www.preprints.org/manuscript/202603.1756/v1) `Preprint 2026-03`
1. Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them. [[Paper]](https://zenodo.org/records/21537407) `Preprint 2026-07`


<details>
<summary>Notas de leitura — autores, mecanismos e evidências</summary>

- **Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime** — He et al., 2026-03. *(O editor bloqueia verificação automatizada; metadados conforme a página inicial do preprint.)* O tratamento não-arXiv mais formalizado: define o harness como uma tripla de controle, agência e runtime, e argumenta que ele deve ser reportado como um objeto de primeira classe em vez de resíduo oculto de implementação. Propõe o **HarnessCard**, um artefato de relato para separar efeitos de harness de efeitos de modelo, o análogo não-arXiv do problema de medição em [O Harness como variável](#the-harness-as-a-variable).
- **Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them** — Aram Faghfouri, 2026-07. Propõe restrições impostas em sistemas autoaprimoráveis (juízes LLM devem vir de uma família de modelos diferente, travas de aceitação held-out, relato obrigatório de riscos) e relata uma **lacuna de Goodhart** na qual um otimizador autoavaliador certifica um ganho held-out que um oráculo independente mede como zero. Diretamente relevante para as preocupações de avaliação em [Evidências e críticas](#evidence--critique).

</details>

---
## Listas Awesome relacionadas

- [awesome-harness-engineering](https://github.com/ai-boost/awesome-harness-engineering) — Voltada para praticantes: ensaios de fundamentos, primitivas de design, implementações de referência, segurança e modelos para construir harnesses. O layout desta lista segue o dela. ![Stars](https://img.shields.io/github/stars/ai-boost/awesome-harness-engineering?style=flat-square&label=★&color=yellow)
- [awesome-agent-harness](https://github.com/RUCAIBox/awesome-agent-harness) — Companheira do levantamento do RUCAIBox mapeando o design de harness em fluxos de trabalho, memória, bibliotecas de habilidades e orquestração, com mais de 500 referências. ![Stars](https://img.shields.io/github/stars/RUCAIBox/awesome-agent-harness?style=flat-square&label=★&color=yellow)
- [Awesome Code as Agent Harness Papers](https://github.com/YennNing/Awesome-Code-as-Agent-Harness-Papers) — Companheira do levantamento *Code as Agent Harness*, organizada por interface, mecanismos e escalonamento. ![Stars](https://img.shields.io/github/stars/YennNing/Awesome-Code-as-Agent-Harness-Papers?style=flat-square&label=★&color=yellow)
- [awesome-rsi](https://github.com/lobehub/awesome-rsi) — Mapa de autoaprimoramento recursivo com uma seção dedicada à evolução de harness e scaffold, ao lado de modelos, sistemas corporificados e segurança. ![Stars](https://img.shields.io/github/stars/lobehub/awesome-rsi?style=flat-square&label=★&color=yellow)
- [awesome-agent-evolution](https://github.com/Shiyao-Huang/awesome-agent-evolution) — Mapa de evidências para autoevolução de agentes enquadrada como um loop de mudança sobre prompts, memória, fluxos de trabalho, código ou pesos. ![Stars](https://img.shields.io/github/stars/Shiyao-Huang/awesome-agent-evolution?style=flat-square&label=★&color=yellow)
- [Awesome-Self-Improving-Agents](https://github.com/FrontisAI/Awesome-Self-Improving-Agents) — Agentes na era da experiência, com uma seção de meta-agentes e orquestração de evolução. ![Stars](https://img.shields.io/github/stars/FrontisAI/Awesome-Self-Improving-Agents?style=flat-square&label=★&color=yellow)
- [Awesome-Agent-Engineering](https://github.com/ggjy/Awesome-Agent-Engineering) — Coleção companheira do levantamento sobre design de sistemas agênticos e harness. ![Stars](https://img.shields.io/github/stars/ggjy/Awesome-Agent-Engineering?style=flat-square&label=★&color=yellow)

---

## Contribuindo

Veja [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Licença

[CC0](LICENSE)
