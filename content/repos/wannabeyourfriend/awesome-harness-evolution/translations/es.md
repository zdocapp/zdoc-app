<div align="center">
  <img src="assets/banner.jpg" alt="Awesome Harness Evolution" width="100%">
  <h1>Awesome Harness Evolution</h1>
  <p>Una lista de lectura sobre el harness de agentes y la investigación que lo automatiza.</p>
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

**El harness del agente** es el andamiaje de ejecución alrededor de un modelo de lenguaje: ensamblaje de prompts, interfaces de herramientas, gestión de contexto, bucle de control, orquestación de subagentes, memoria y análisis de salida. Para un modelo fijo suele ser la palanca de mayor impacto en el rendimiento integral del agente; [El harness como variable](#the-harness-as-a-variable) reúne los benchmarks que mantienen fijo el modelo y varían el harness. Hasta 2025 se diseñó casi por completo a mano.

---

## Línea de tiempo de la investigación

<p align="center">
  <a href="assets/research-timeline.svg"><img src="assets/research-timeline.png" alt="Investigación seleccionada sobre evolución de harness de 2022 a septiembre de 2026, agrupada por periodo de primer envío y dirección de investigación" width="100%"></a>
</p>

<p align="center"><em>Línea de tiempo de la investigación en evolución de harness: fundamentos, entrenamiento y evaluación arriba; métodos de evolución de harness abajo.</em></p>

<details>
<summary>Logotipos institucionales y notas de fuentes</summary>

[Fuentes de afiliación de artículos](assets/timeline-affiliations.json) · [Fuentes de logotipos](assets/institutions.json). Los logotipos siguen siendo propiedad de sus respectivos titulares.

</details>

---

## Contenido

- [🗺️ Línea de tiempo de la investigación](#research-timeline)
- [🏛️ Fundamentos](#foundations)
  - [♾️ Linaje autorreferencial](#self-referential-lineage)
- [🧬 Evolución del harness](#harness-evolution)
  - [🔍 Búsqueda y optimización previa al despliegue](#ahead-of-time-search--optimization)
  - [🔄 Evolución en tiempo de prueba y en línea](#test-time--online-evolution)
  - [🌀 Meta-harness y evolución recursiva](#meta-harness--recursive-evolution)
  - [🛠️ Reparación, diagnóstico y atribución](#repair-diagnosis--attribution)
- [🔗 Coevolución modelo–harness](#modelharness-co-evolution)
- [🎓 Entrenamiento de modelos para ingeniería de harness](#training-models-for-harness-engineering)
  - [✏️ Políticas de edición de harness](#harness-editing-policies)
  - [🛠️ Infraestructura de RL nativa del harness](#harness-native-rl-infrastructure)
  - [⚖️ Optimización conjunta harness–pesos](#joint-harnessweight-optimization)
  - [🧭 Orquestación y topología aprendidas](#learned-orchestration--topology)
  - [🏗️ Diseño automatizado de agentes y reescritura de andamiaje](#automated-agent-design--scaffold-rewriting)
- [🧩 Primitivas del harness](#harness-primitives)
  - [🔄 Bucle del agente y control](#agent-loop--control)
  - [📦 Entrega y compactación de contexto](#context-delivery--compaction)
  - [🧠 Memoria y estado](#memory--state)
  - [🔧 Interfaces de herramientas](#tool-interfaces)
  - [🔌 Habilidades (Skills)](#skills)
  - [⚙️ Orquestación y subagentes](#orchestration--sub-agents)
- [📐 Arquitectura y estudios empíricos](#architecture--empirical-studies)
- [📊 Benchmarks y evaluación](#benchmarks--evaluation)
  - [🔬 El harness como variable](#the-harness-as-a-variable)
  - [🛠️ Capacidad de ingeniería de harness](#harness-engineering-capability)
  - [🧪 Benchmarks de tareas agénticas](#agentic-task-benchmarks)
- [⚖️ Evidencia y crítica](#evidence--critique)
- [🌍 Entornos y evolución de entornos](#environments--environment-evolution)
- [🏭 Harnesses del mundo real e infraestructura](#real-world-harnesses--infrastructure)
- [🔭 Revisiones sistemáticas (Surveys)](#surveys)
- [✍️ Artículos de posición y blogs técnicos](#position-papers--technical-blogs)
  - [📜 Textos fundacionales](#founding-texts)
  - [🔧 Evolución del harness en la práctica](#harness-evolution-in-practice)
  - [🧱 Ingeniería de contexto y herramientas](#context-and-tool-engineering)
  - [📄 Artículos de posición](#position-papers)
- [📚 Listas Awesome relacionadas](#related-awesome-lists)
- [🤝 Contribuir](#contributing)
- [📄 Licencia](#license)

---

## Fundamentos

Trabajos definicionales y de linaje: qué *es* un harness y los programas que por primera vez mejoraron su propio andamiaje.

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
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **What makes a harness a harness: necessary and sufficient conditions for an agent harness** — Macedo, 2026-06. Señala que «harness» se ha vuelto polisémico (a veces designa el producto entregado, a veces el andamiaje de evaluación) y propone cuatro elementos necesarios y suficientes, verificados frente a Claude Code, Codex CLI, Aider, Cline, OpenHands y SWE-agent. La prueba de inclusión más directa disponible.
- **Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems** — Barbaste et al., 2026-09. Aplica ingeniería inversa a once agentes de programación en producción para obtener una anatomía común del harness (bucle, herramientas, gestión de contexto, controles de seguridad, orquestación, superficies de extensión). La mejor fundamentación empírica disponible sobre qué es realmente la *superficie editable* sobre la que debe operar cualquier método de evolución.
- **ReAct: Synergizing Reasoning and Acting in Language Models** — Yao et al., 2022-10. El bucle Thought/Action/Observation que implementa casi todo harness. Ubicación histórica: este bucle es el sustrato fijo que la evolución de harness edita ahora.
- **Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation** — Zelikman et al., 2023-10. Un programa de andamiaje que mejora su propio andamiaje. El precedente directo más temprano de toda esta línea.
- **Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents** — Zhang et al., 2025-05. Automodificación abierta basada en archivo con el modelo congelado y el harness autoeditado. El ancestro más citado de la evolución de harness y la declaración más clara de que el artefacto automodificado es el andamiaje, no los pesos.
- **Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering** — Zhou et al., 2026-04. Enmarca el progreso de los agentes como un movimiento «de los pesos al contexto y de ahí al harness», situando la ingeniería de harness junto a la memoria, las habilidades y los protocolos como ejes de externalización.
- **Code as Agent Harness** — Ning et al., 2026-05. Posiciona el código como el sustrato operativo para el razonamiento, la acción y la verificación del agente en lugar de ser solo la salida, organizado como interfaz → mecanismos → escalado sobre artefactos de código compartidos. El argumento más claro de *por qué* los harnesses ejecutables son evolutivos de una forma en que los andamiajes basados solo en prompts no lo son.
- **Natural-Language Agent Harnesses** — Pan et al., 2026-03. Externaliza la lógica de control como artefactos portátiles en lenguaje natural ejecutados por un entorno de ejecución compartido, de modo que el diseño del harness pueda inspeccionarse, versionarse y transferirse en lugar de quedar enterrado en código de controlador a medida.
- **Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics** — May et al., 2026-03. Experimento controlado que aísla la persistencia de estado del intérprete: desajustar la persistencia en despliegue respecto a la semántica de entrenamiento del modelo produce ~80 % de errores por variables faltantes o ~3,5× de sobrecarga de tokens. Evidencia de que algunas decisiones del harness son semántica aprendida que debe respetarse, no parámetros libres.

</details>

### Linaje autorreferencial

1. Language Agents as Optimizable Graphs. [[Paper]](https://arxiv.org/abs/2402.16823) `arXiv 2024-02`
1. Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement. [[Paper]](https://arxiv.org/abs/2410.04444) `arXiv 2024-10`
1. SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification. [[Paper]](https://arxiv.org/abs/2510.10232) `arXiv 2025-10`
1. The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators. [[Paper]](https://arxiv.org/abs/2606.26294) `arXiv 2026-06`
1. Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution. [[Paper]](https://arxiv.org/abs/2608.07645) `arXiv 2026-08`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **Language Agents as Optimizable Graphs** — Zhuge et al., 2024-02. GPTSwarm modela los agentes como grafos computacionales y optimiza los prompts de los nodos *y* la conectividad del grafo, el punto de origen para tratar la topología como un objeto buscable.
- **Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement** — Yin et al., 2024-10. Los agentes alteran su propia lógica guiados únicamente por prompting de alto nivel, sin una rutina de optimización predefinida.
- **SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification** — Wu et al., 2025-10. Sustituye las demostraciones de máquinas de Gödel por pruebas de confianza y un presupuesto global de error, admitiendo autoediciones solo cuando se certifica su superioridad. La respuesta formal a «cuándo es seguro conservar una autoedición».
- **The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators** — Iacob et al., 2026-06. Ataca la suposición de verificador fijo de la que depende cualquier otro bucle de automejora, haciendo coevolucionar al evaluador junto con el agente. Incluye evidencia directa de que un revisor fijo sobreacepta.
- **Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution** — Liu et al., 2026-08. Añade mutación multitarea e hibridación entre linajes a la automodificación clonal, con pruebas de convergencia bajo un paisaje de aptitud aditivo.

</details>

---

## Evolución del harness

### Búsqueda y optimización previa al despliegue

El harness se encuentra antes del despliegue, mediante búsqueda o mediante un bucle de optimización externo.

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
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution** — Zhang et al., 2026-08. Entrena un modelo de harness para sintetizar harnesses adaptados a la tarea sobre la marcha para LLM agénticos comerciales arbitrarios, formalizando el harness como un artefacto generable por máquina bajo un protocolo fijo de cuatro módulos. Reporta mejoras en DeepSearchQA, PinchBench y OdysseyBench, y harnesses competitivos con entornos de ejecución maduros.
- **Meta-Harness: End-to-End Optimization of Model Harnesses** — Lee et al., 2026-03. Un optimizador de bucle externo sobre el código que decide qué almacenar, recuperar y presentar al modelo, motivado por la observación de que los optimizadores de texto existentes comprimen la retroalimentación de manera demasiado agresiva para este entorno.
- **AutoHarness: improving LLM agents by automatically synthesizing a code harness** — Lou et al., 2026-03. Sintetiza código de restricciones en tiempo de ejecución a partir de esquemas de herramientas y especificaciones de tareas, motivado por datos concretos de fallo (el 78 % de las derrotas de Gemini-2.5-Flash en una competición de ajedrez de Kaggle GameArena provinieron de movimientos ilegales). Traslada la aplicación de restricciones de la validación estática de esquemas a guardas de código sintetizadas.
- **Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses** — Lin et al., 2026-04. Un bucle cerrado para evolucionar harnesses de agentes de programación, nombrando tres obstáculos que dificultan la automatización: un espacio de acciones heterogéneo entre componentes editables, trayectorias demasiado voluminosas para atribuir la culpa y ediciones cuyo efecto es difícil de aislar. La observabilidad es la respuesta propuesta.
- **HARBOR: Automated Harness Optimization** — Sengupta & Wang, 2026-04. Sostiene que el diseño del harness (compactación de contexto, caché de herramientas, memoria semántica, reutilización de trayectorias, predicción especulativa de herramientas) es un problema de aprendizaje automático de primer orden, ya que el harness domina a los agentes de largo horizonte en líneas de código y complejidad operativa.
- **HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses** — Zhang et al., 2026-08. Identifica dos modos de fallo en la evolución automática de harness existente (sobreajuste a las tareas de evolución y dependencia exclusiva de señales derivadas de trayectorias) y añade guía para contrarrestarlos.
- **StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments** — Esakkiraja et al., 2026-08. Estratifica la búsqueda según el modo de fallo base y separa estrictamente los conjuntos de tareas visibles para el proponente, invisibles para el proponente y reservados (held-out), con los pesos del modelo fijos. La separación entrenamiento/evaluación reservada más estricta de esta línea.
- **DarwinX: Evolving Agent Harnesses Through Natural Selection** — Zhang et al., 2026-08. Búsqueda de harness basada en población en lugar de un solo linaje, con un contrato de preservar y extender y un archivo de recombinación. Motivado explícitamente por la brecha entre las puntuaciones proxy dentro del bucle y el rendimiento en conjuntos reservados.
- **HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution** — Luo et al., 2026-07. Trata la evolución del harness como recuperación más verificación: un banco reutilizable de ediciones de harness con verificación controlada por compuertas, en lugar de proponer desde cero en cada ronda.
- **AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces** — Park et al., 2026-08. Enmarca la mejora del harness como aprendizaje fuera de línea sobre minilotes de fallos (diagnóstico de trazas, parches de código estructurados, selección controlada por validación) para que las actualizaciones sean duraderas en lugar de reactivas.
- **Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents** — Yue et al., 2026-09. Utiliza agregación por lotes de fallos entre instancias para separar deficiencias específicas del modelo de las del nivel de harness, que es el problema de atribución que enfrenta todo entrenador de harness.
- **HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry** — Chen et al., 2026-06. Una fundición más que un método: composición más adaptación más evolución, dirigida a la situación en que cada nuevo modelo o tarea aún exige andamiaje a medida y las trazas de ejecución rara vez se destilan de vuelta en mejoras.
- **Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation** — Yang et al., 2026-07. Mapea modos de fallo a estrategias de adaptación del harness y apunta al coste en lugar de a la precisión máxima. La evidencia de costes más sólida de que la elección del harness puede sustituir parcialmente a la escala del modelo.
- **Scaling Laws for Agent Harnesses via Effective Feedback Compute** — Zhang et al., 2026-05. Argumenta que el gasto bruto en tiempo de prueba no distingue la retroalimentación útil de la interacción redundante, y propone el cómputo de retroalimentación efectiva como la cantidad medible.
- **Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification** — Xu et al., 2026-08. Apunta al principal cuello de botella computacional del campo: el coste de verificar ediciones candidatas de harness.
- **AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation** — Oshima et al., 2026-09. En lugar de reentrenar generadores de imágenes, AutoRef optimiza automáticamente el harness del agente a su alrededor. Al mejorar el prompting, el borrador diverso, el diagnóstico de fallos, la revisión y la selección, impulsa sustancialmente la generación multirreferencia con modelos congelados.
</details>

### Evolución en tiempo de prueba y en línea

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
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **TTHE: Test-Time Harness Evolution** — Nie et al., 2026-07. Sostiene que optimizar un harness antes del despliegue y congelarlo limita la adaptación, y evoluciona el harness ejecutable en tiempo de prueba. Una de las formulaciones más limpias de la división entre AOT y tiempo de prueba.
- **Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams** — Liu et al., 2026-06. Señala que los sistemas de auto-harness como A-Evolve, GEPA y Meta-Harness se evalúan en benchmarks fijos fuera de línea, mientras que los despliegues reales presentan flujos de tareas abiertos con historiales crecientes y requisitos heterogéneos.
- **Self-Harness: Harnesses That Improve Themselves** — Zhang et al., 2026-06. Ejecuta un bucle iterativo de minar debilidades → proponer harness → validar propuesta sin ingeniero humano ni agente supervisor más fuerte, motivado por el hecho de que el diseño efectivo del harness es específico de cada modelo y por ello no escala manualmente.
- **Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference** — Pan et al., 2026-06. Elimina el conjunto de validación con verdad fundamental que casi todo método de optimización de harness asume, utilizando autopreferencia sobre trayectorias retrospectivas. Relevante siempre que no existan datos etiquetados para la tarea objetivo.
- **EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement** — Nie et al., 2026-08. Desafía la suposición de que toda experiencia de ejecución debe enrutarse a un único optimizador, haciendo evolucionar colaborativamente una red de harnesses.
- **Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses** — Zhou, 2026-08. Asigna a cada familia de tareas su propio harness, intercambiado en caliente mediante una costura de inyección fija y reescrito a partir de la retroalimentación del entorno, con el modelo congelado en todo momento.
- **Continual Harness: Online Adaptation for Self-Improving Foundation Agents** — Karten et al., 2026-05. Adaptación del harness en línea sin reinicio *dentro de un único episodio*, para agentes corpóreos que enfrentan observabilidad parcial a largo horizonte. El artículo más claro de «adaptarse durante la ejecución, no entre ejecuciones».
- **Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents** — Xu et al., 2026-05. Posiciona la adaptación de interfaz en tiempo de ejecución como un complemento más barato del entrenamiento de agentes centrado en el modelo.
- **Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning** — Yi & Song, 2026-07. Formaliza la operación del harness como un MDP de harness de horizonte finito, con un controlador ligero que selecciona acciones estructurales de ejecución mientras el LLM permanece congelado. El marco de teoría de control más explícito para la operación del harness.
- **PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents** — Xiao et al., 2026-08. Mejora a partir de la experiencia durante la ejecución en lugar de solo después de terminar el episodio.
- **Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses** — Yu et al., 2026-08. Apunta específicamente al componente de memoria y gestión de contexto, motivado por historiales crecientes que oscurecen el estado de la tarea y desalinean la invocación de habilidades.
- **Harness Continual Learning: Continual Adaptation Beyond Model Parameters** — Kang et al., 2026-08. Replantea el aprendizaje continuo como algo que ocurre en el harness en lugar de en los pesos. Un ancla conceptual útil para toda la lista.
- **Living-Harness Is an Interactive-Agent Evolver** — Du et al., 2026-07. Aborda la observación de que los fallos posteriores al episodio se repiten porque la experiencia no se reincorpora al harness, y hace que la evolución sea continua en lugar de por rondas.
- **EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses** — Sah et al., 2026-08. Añade restricciones de recuperabilidad para que las ediciones dañinas del harness puedan deshacerse; el enfoque de seguridad del mismo bucle.
- **DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations** — Che et al., 2026-05. Estudia la evolución del harness como adaptación rápida eficiente en muestras e inyecta demostraciones para manejar retroalimentación escalar dispersa.
- **DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution** — Guo et al., 2026-07. Comprime y recalibra la experiencia histórica en lugar de reproducirla en bruto, un contrapunto al predeterminado de «guardar cada traza en un sistema de archivos».
- **HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution** — Jiang et al., 2026-09. Fundamenta las ediciones del harness en trayectorias de referencia, atacando las ediciones poco fiables y sin fundamento que plagan los bucles de autoevolución.
- **RobustSGPO: Search-Space Control for Agent Harness Evolution** — Zhao et al., 2026-09. Restringe el *espacio de búsqueda* en lugar de la política de propuesta, dejando el alcance de edición y la elección de operación menos libres que la optimización por gradiente semántico.
- **From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis** — Huang et al., 2026-08. Una vertical en dominio de producción: un harness autoevolutivo para análisis de causa raíz, donde el agente general se especializa evolucionando su harness en lugar de sus pesos.

</details>

### Meta-harness y evolución recursiva

El propio bucle de evolución se convierte en el objeto de optimización.

1. The Last Harness You'll Ever Build. [[Paper]](https://arxiv.org/abs/2604.21003) `arXiv 2026-04`
1. SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering. [[Paper]](https://arxiv.org/abs/2607.27994) `arXiv 2026-07`
1. Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable. [[Paper]](https://arxiv.org/abs/2607.13285) `arXiv 2026-07`
1. AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design. [[Paper]](https://arxiv.org/abs/2608.13560) `arXiv 2026-08`
1. MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems. [[Paper]](https://arxiv.org/abs/2605.22794) `arXiv 2026-05`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **The Last Harness You'll Ever Build** — Seong et al., 2026-04. Anida un bucle interno de evolución de harness dentro de un bucle externo de metaevolución. La exposición más clara del enfoque recursivo y el artículo que más directamente invita a la crítica de «¿realmente se acumula de forma compuesta?».
- **SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering** — Luo, 2026-07. Enmarca la ingeniería de harness como un problema de escalado en tiempo de prueba con una mezcla de habilidades sobre múltiples agentes editores.
- **Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable** — Wang et al., 2026-07. Trata la *legibilidad* del harness como el cuello de botella para la edición automatizada, complementando el enfoque de observabilidad.
- **AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design** — Luo et al., 2026-08. Extiende la optimización meta-harness más allá de la programación y las preguntas y respuestas hacia tareas de diseño multimodal de largo horizonte.
- **MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems** — Cai et al., 2026-05. Reescribe todo el sistema agéntico a nivel de código fuente, basándose en que los sistemas agénticos desplegados son de otro modo estáticos y los fallos recurrentes persisten hasta que un humano lanza una actualización.

</details>

### Reparación, diagnóstico y atribución

Los harnesses evolucionados se rompen. Antes de poder reparar uno, hay que saber qué está roto.

1. From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws. [[Paper]](https://arxiv.org/abs/2606.06324) `arXiv 2026-06`
1. Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories. [[Paper]](https://arxiv.org/abs/2608.02276) `arXiv 2026-08`
1. Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures. [[Paper]](https://arxiv.org/abs/2607.28802) `arXiv 2026-07`
1. Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality. [[Paper]](https://arxiv.org/abs/2607.03691) `arXiv 2026-07`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws** — Chen et al., 2026-06. Construye una representación de traza consciente del harness que vincula los pasos en tiempo de ejecución con los artefactos que los moldearon, y luego aplica operadores de reparación acotados con validación consciente de regresiones. Sostiene que los métodos existentes modifican el harness sin diagnosticar primero qué componente falla.
- **Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories** — Shao et al., 2026-08. Edición de harness condicionada a fallos y consciente del ciclo de vida: el modelo aprende a editar el harness ejecutable a partir de los fallos que produjo. El ejemplo más claro de *entrenar* en lugar de hacer prompting a un ingeniero de harness.
- **Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures** — Raj et al., 2026-07. Taxonomía de atribución para decidir si un fallo pertenece al modelo o al harness, la capa de diagnóstico de la que depende todo el bucle de evolución.
- **Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality** — Sghaier et al., 2026-07. Estudio empírico que cuantifica cuánta varianza en la calidad de los agentes de programación está impulsada por el harness y no por el modelo. Léase junto con la sección de crítica.

</details>

---

## Coevolución modelo–harness

Trabajos que se niegan a mantener fijo el modelo. El harness se convierte en un objeto en tiempo de entrenamiento porque determina de qué trazas aprende el modelo.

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
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **Recursive Harness Self-Improvement** — Lee et al., 2026-07. Introduce el aprendizaje con harness en el bucle (harness-in-the-loop): los harnesses son componentes generadores de datos cuyas trazas dan forma a futuros modelos fundacionales, por lo que deben optimizarse tanto por la calidad de las trazas como por el rendimiento inmediato.
- **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09. Optimiza conjuntamente el harness y los pesos del modelo, argumentando que optimizar cualquiera de los dos por separado deja rendimiento sobre la mesa. Comparte autores con Meta-Harness, posicionándose como la dirección sucesora.
- **HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems** — Chen et al., 2026-06. Evoluciona conjuntamente el harness y la política, reportando mejoras sobre líneas base solo de harness y solo de política, y sosteniendo que la compatibilidad harness–política es en sí misma esencial.
- **HELIX: Model-Harness Co-evolution for Recursive Self-Improvement** — Fan & Huang, 2026-08. Coevolución enmarcada explícitamente como automejora recursiva.
- **Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails** — Yu et al., 2026-09. Halla que la corrección on-policy en la coevolución de harness ayuda desproporcionadamente a los modelos más débiles, un resultado con aire de ley de escalado para el eje del harness.
- **SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment** — Mao et al., 2026-09. Coevolución con un objetivo de alineación de seguridad, señalando que la coevolución expone nuevos riesgos tanto en el modelo como en el harness.
- **Harnesses for Inference-Time Alignment over Execution Trajectories** — Wang et al., 2026-05. Conecta el diseño de harness con la alineación en tiempo de inferencia sobre trayectorias de ejecución, tratando el harness como el mecanismo que mantiene alineado el comportamiento a largo horizonte.
- **Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding** — Ornith Team, 2026-06. Modelos de programación agéntica de pesos abiertos (9B/31B densos, 35B/397B MoE) que tratan el andamiaje como un objeto aprendible que coevoluciona con la política: cada paso de RL propone un andamiaje refinado condicionado a la tarea y al andamiaje usado previamente para ella, genera una solución bajo ese andamiaje y propaga la recompensa del rollout de vuelta a ambas etapas. Entrenado con GRPO a nivel de token ponderado por obsolescencia sobre rollouts en pipeline asíncrono, conteniendo el reward hacking a nivel de andamiaje mediante tres capas: un límite de confianza externo inmutable sobre el entorno, la superficie de herramientas y el aislamiento de pruebas; un monitor determinista que anula violaciones de límite y las excluye de la ventaja; y un juez LLM congelado actuando como veto por encima del verificador. Reportado por el proveedor en el lanzamiento: 397B con 77,5 en Terminal-Bench 2.1 y 82,4 en SWE-bench Verified.
- **Ornith-1.5: From Self-Scaffolding to Self-Improvement** — Ornith Team, 2026-08. Extiende Ornith-1.0 generando también las tareas de entrenamiento: cada ciclo propone una tarea más allá de la frontera actual, construye un andamiaje específico para la tarea y ejecuta rollouts de soluciones, optimizando las tres etapas mediante GRPO bajo recompensas separadas. La recompensa de tarea multiplica la validez (una compuerta estricta: una tarea inválida puntúa cero), la dificultad de frontera (una gaussiana sobre la tasa de éxito del rollout, centrada en 0,2) y la novedad frente a un búfer de tareas previas; la recompensa del harness multiplica alineación con la tarea, fidelidad de recompensa y resistencia al hacking. Reportado por el proveedor: 397B con 86,1 en Terminal-Bench 2.1 y 56,0 en DeepSWE, frente a 8,0 en DeepSWE para el modelo 1.0 del mismo tamaño.

</details>

---
## Entrenamiento de modelos para ingeniería de harness

### Políticas de edición de harness

El espacio de acciones del modelo *es* la modificación del harness.

1. **Harness-R1** — Shao et al., 2026-08. Listado completo en [Reparación, diagnóstico y atribución](#repair-diagnosis--attribution); el caso más claro de un modelo entrenado para editar harnesses ejecutables a partir de sus propios fallos.
1. EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2608.05446) `arXiv 2026-08`
1. Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions. [[Paper]](https://arxiv.org/abs/2607.03935) `arXiv 2026-07`
1. ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation. [[Paper]](https://arxiv.org/abs/2602.07883) `arXiv 2026-02`
1. SkillMaster: Toward Autonomous Skill Mastery in LLM Agents. [[Paper]](https://arxiv.org/abs/2605.08693) `arXiv 2026-05`
1. PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2607.21419) `arXiv 2026-07`
1. ExecCritic: Learn to Test, Test to Improve for Coding Agents. [[Paper]](https://arxiv.org/abs/2609.09133) `arXiv 2026-09`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents** — Ning et al., 2026-08. Dos etapas: el ajuste fino supervisado de harness enseña el espacio de acciones del harness, y luego GRPO consciente del coste aprende *cuándo* leer, actualizar y consolidar el estado del agente. Documenta notablemente el «recocido de harness» (harness annealing), donde patrones recurrentes del harness se absorben de vuelta en los pesos, un mecanismo concreto para el argumento de coevolución.
- **Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions** — Luo et al., 2026-07. RL agéntico donde un modelo resuelve la tarea o edita componentes del harness en un único espacio de acciones multiturno. El intento más directo de convertir la edición de harness en una acción de RL en lugar de un pipeline separado.
- **ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation** — Zhou et al., 2026-02. Abstrae los cambios de configuración en tiempo de ejecución (subobjetivos, cajas de herramientas, modos de gestión de contexto) como una herramienta en el propio espacio de acciones de la política, entrenada con SFT mediante muestreo por rechazo y luego RL a nivel de trayectoria.
- **SkillMaster: Toward Autonomous Skill Mastery in LLM Agents** — Yang et al., 2026-05. Entrena agentes para crear, refinar y seleccionar sus propias habilidades, con estimaciones de ventaja separadas para las decisiones de resolución de tareas y de *edición* de habilidades.
- **PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning** — Shi et al., 2026-07. El andamiaje de *entrenamiento* se adapta en línea a partir de estadísticas de éxito de la política, manteniéndose deliberadamente fuera del objetivo diferenciable. Un caso poco común de andamiaje que evoluciona durante el entrenamiento en lugar de durante el despliegue.
- **ExecCritic: Learn to Test, Test to Improve for Coding Agents** — Tao et al., 2026-09. Entrena dos roles de andamiaje por separado (un agente Test que escribe pruebas nativas del repositorio y un agente Repair que edita código) con un harness fail-closed que congela las pruebas para que el agente no pueda debilitar su propia verificación.

</details>

### Infraestructura de RL nativa del harness

Entrenar *dentro* del harness con el que realmente se desplegará el agente, en lugar de un entorno a medida que no comparte nada con él.

1. Agent Lightning v1.0: Towards Harnessed Agentic RL. [[Paper]](https://arxiv.org/abs/2608.17528) `arXiv 2026-08`
1. OpenForgeRL: Train Harness-native Agents in Any Environment. [[Paper]](https://arxiv.org/abs/2607.21557) `arXiv 2026-07`
1. LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents. [[Paper]](https://arxiv.org/abs/2608.17393) `arXiv 2026-08`
1. ClawGym II: Exploring Black-Box RL on Agent Harness. [[Paper]](https://arxiv.org/abs/2608.16798) `arXiv 2026-08`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **Agent Lightning v1.0: Towards Harnessed Agentic RL** — He et al., 2026-08. Nombra y formaliza el «harnessed agentic RL»: el harness de despliegue es dueño del bucle de interacción y solo los pares petición–respuesta del LLM llegan al entrenador.
- **OpenForgeRL: Train Harness-native Agents in Any Environment** — Yu et al., 2026-07. Empareja cualquier harness con cualquier entorno para RL, e informa que la elección del harness moldea fuertemente la *aprendibilidad*: algunos harnesses resultan mucho más difíciles de entrenar que otros.
- **LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents** — Du et al., 2026-08. Proxy de LLM en proceso más orquestación de sandbox para entrenar directamente dentro de harnesses nativos de programación.
- **ClawGym II: Exploring Black-Box RL on Agent Harness** — Song et al., 2026-08. RL de caja negra sobre harnesses no modificables con reconstrucción de trayectorias mediante árbol de prefijos, sorteando el hecho de que los harnesses de producción son cerrados.

</details>

### Optimización conjunta harness–pesos

Negarse a mantener fijo cualquiera de los dos lados.

1. **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09. Listado completo en [Coevolución modelo–harness](#modelharness-co-evolution).
1. SIA: Self Improving AI with Harness & Weight Updates. [[Paper]](https://arxiv.org/abs/2605.27276) `arXiv 2026-05`
1. MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves. [[Paper]](https://arxiv.org/abs/2609.06396) `arXiv 2026-09`
1. In-the-Flow Agentic System Optimization for Effective Planning and Tool Use. [[Paper]](https://arxiv.org/abs/2510.05592) `arXiv 2025-10`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **SIA: Self Improving AI with Harness & Weight Updates** — Hebbar et al., 2026-05. Tiende un puente explícito entre ambos silos: un agente de retroalimentación reescribe el andamiaje *y* selecciona qué método de RL actualiza los pesos, superando el bucle combinado a la mejora solo del andamiaje. Advierte sobre el efecto Goodhart coevolutivo acoplado.
- **MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves** — Tan et al., 2026-09. Programa tres operadores tipados en un mismo bucle (datos, harness y modelo) sin profesor externo y con el modelo objetivo desempeñando todos los roles.
- **In-the-Flow Agentic System Optimization for Effective Planning and Tool Use** — Li et al., 2025-10. Entrena solo el planificador en un sistema de cuatro módulos, difundiendo un único resultado a nivel de trayectoria a cada turno. Resultado negativo destacable: el SFT fuera de línea colapsó donde el RL en flujo mejoró.

</details>

### Orquestación y topología aprendidas

El orquestador se optimiza como un componente por derecho propio.

1. AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation. [[Paper]](https://arxiv.org/abs/2602.17100) `arXiv 2026-02`
1. EASy: Towards Efficient LLM-Based Agentic System. [[Paper]](https://arxiv.org/abs/2608.04588) `arXiv 2026-08`
1. Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization. [[Paper]](https://arxiv.org/abs/2512.24615) `arXiv 2025-12`
1. Sakana Fugu Technical Report. [[Paper]](https://arxiv.org/abs/2606.21228) `arXiv 2026-06`
1. Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization. [[Paper]](https://arxiv.org/abs/2603.28342) `arXiv 2026-03`
1. EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2606.26327) `arXiv 2026-06`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation** — Wang et al., 2026-02. Un orquestador optimizado por RL emite topologías DAG en capas adaptadas a la tarea en lugar de ejecutar un andamiaje fijo.
- **EASy: Towards Efficient LLM-Based Agentic System** — Liu et al., 2026-08. Un orquestador entrenado por RL que optimiza éxito *y* coste conjuntamente, consciente del perfil de capacidad y coste de cada ejecutor.
- **Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization** — Shi et al., 2025-12. Un modo meta-agente produce automáticamente código de herramientas, prompts y configuraciones; un bucle híbrido combina experiencia no paramétrica con un módulo de RL.
- **Sakana Fugu Technical Report** — Tang et al., 2026-06. Modelos orquestadores que idean andamiajes agénticos dinámicamente sobre un equipo de LLMs de distintos proveedores.
- **Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization** — Du et al., 2026-03. Empareja un agente evolutivo con post-entrenamiento que convierte trayectorias largas de evolución en supervisión centrada en pasos: entrenar sobre el *proceso de búsqueda*, no solo ejecutarlo. Una receta transferible para la evolución de harness.
- **EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning** — Zhang et al., 2026-06. Binivel: un bucle interno entrena pesos a baja fidelidad mientras un agente de diseño LLM externo muta programas de arquitectura ejecutables.

</details>

### Diseño automatizado de agentes y reescritura de andamiaje

El linaje del que surgió la evolución de harness.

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
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **TodoEvolve: Learning to Architect Agent Planning Systems** — Liu et al., 2026-02. Un paradigma de metaplanificación que sintetiza y revisa estructuras de planificación en lugar de depender de unas fijas hechas a mano.
- **Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly?** — Xia et al., 2025-11. Parte de un andamiaje mínimo solo con bash y reescribe su propia implementación de andamiaje en tiempo de ejecución.
- **EvoX: Meta-Evolution for Automated Discovery** — Liu et al., 2026-02. Optimiza su propio proceso de evolución, haciendo evolucionar conjuntamente soluciones candidatas *y* las estrategias de búsqueda que las generan.
- **MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution** — Wang et al., 2026-07. Cada rama lleva una habilidad de tarea más una metahabilidad; las habilidades de tarea evolucionan rápido y las metahabilidades despacio sobre una única columna vertebral congelada.
- **SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems** — Wei et al., 2026-06. Rompe la suposición de capa de herramientas fija modificando conjuntamente habilidades *y* herramientas bajo un modelo de utilidad ecológica.
- **Automated Design of Agentic Systems** — Hu et al., 2024-08. El punto de origen: un meta-agente que programa nuevos sistemas agénticos en código e itera. La evolución de harness es esta idea especializada al andamiaje en tiempo de ejecución.
- **AFlow: Automating Agentic Workflow Generation** — Zhang et al., 2024-10. Explora el espacio de flujos de trabajo con búsqueda en árbol de Monte Carlo sobre flujos agénticos representados en código.
- **AgentSquare: Automatic LLM Agent Search in Modular Design Space** — Shang et al., 2024-10. Define un espacio modular de diseño de agentes y busca en él, superando explícitamente los agentes únicos diseñados a mano.
- **EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms** — Yuan et al., 2024-06. Extiende un solo agente a un sistema multiagente mediante búsqueda evolutiva sobre la población de agentes.
- **Multi-agent Architecture Search via Agentic Supernet** — Zhang et al., 2025-02. Sustituye los pipelines multiagente de talla única por una distribución sobre arquitecturas muestreadas por consulta.
- **AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement** — Rosser & Foerster, 2025-02. Evolución de calidad-diversidad sobre andamiajes multiagente, con la seguridad como objetivo explícito en lugar de una ocurrencia tardía.
- **AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search** — Li et al., 2025-06. Selección jerárquica guiada por valor para reducir el coste de evaluación de la búsqueda de arquitecturas de agentes.
- **EvoAgentX: An Automated Framework for Evolving Agentic Workflows** — Wang et al., 2025-07. Framework integral para evolucionar flujos de trabajo multiagente.
- **TextGrad: Automatic "Differentiation" via Text** — Yuksekgonul et al., 2024-06. Retropropaga gradientes en lenguaje natural a través de sistemas compuestos, el mecanismo que la mayoría de los optimizadores de harness usan para convertir retroalimentación de ejecución en ediciones.
- **DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines** — Khattab et al., 2023-10. Replantea los pipelines de LM como programas compilados a partir de módulos declarativos. La forma más temprana ampliamente adoptada de «el andamiaje es el artefacto».

</details>

---

## Primitivas del harness

Componentes que los métodos de evolución editan.

### Bucle del agente y control

1. SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering. [[Paper]](https://arxiv.org/abs/2405.15793) `arXiv 2024-05`
1. Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems. [[Paper]](https://arxiv.org/abs/2604.14228) `arXiv 2026-04`
1. Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned. [[Paper]](https://arxiv.org/abs/2603.05344) `arXiv 2026-03`
1. AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents. [[Paper]](https://arxiv.org/abs/2605.13357) `arXiv 2026-05`
1. Harness Engineering as Categorical Architecture. [[Paper]](https://arxiv.org/abs/2605.12239) `arXiv 2026-05`
1. It's Not the Size: Harness Design Determines Operational Stability in Small Language Models. [[Paper]](https://arxiv.org/abs/2605.12129) `arXiv 2026-05`
1. Recursive Language Models. [[Paper]](https://arxiv.org/abs/2512.24601) `arXiv 2025-12`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering** — Yang et al., 2024-05. La demostración canónica de que la interfaz agente–computadora, y no la capacidad bruta del modelo, gobierna el rendimiento en ingeniería de software.
- **Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems** — Liu et al., 2026-04. Aplica ingeniería inversa a la arquitectura de un agente en producción y la compara con sistemas independientes de código abierto, documentando decisiones de diseño normalmente invisibles desde fuera.
- **Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned** — Bui, 2026-03. Relato de un profesional sobre el diseño de harness nativo de terminal: andamiaje de construcción temprana (eager-construction), enrutamiento multimodelo compuesto y subagentes de planificación filtrados por esquema que imponen restricciones mediante el esquema de herramientas en lugar de en tiempo de ejecución.
- **AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents** — Zhong et al., 2026-05. Sostiene que la explicación dominante de la falta de fiabilidad de los agentes es la ausencia de sustrato de ejecución, y especifica uno.
- **Harness Engineering as Categorical Architecture** — Banu, 2026-05. Un tratamiento formal del harness como prompts, herramientas, memoria y lógica de orquestación, poco común en una línea mayormente empírica.
- **It's Not the Size: Harness Design Determines Operational Stability in Small Language Models** — Cho, 2026-05. Experimentos sobre cómo el nivel de ingeniería de harness afecta la estabilidad operativa en modelos de 2–3B. Contrapeso útil a las explicaciones basadas solo en el escalado de capacidades.
- **Recursive Language Models** — Zhang et al., 2025-12. Permite a un modelo procesar prompts arbitrariamente largos descomponiéndolos y delegándolos recursivamente, haciendo que la propia política de descomposición sea el harness.

</details>

### Entrega y compactación de contexto

1. ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization. [[Paper]](https://arxiv.org/abs/2509.13313) `arXiv 2025-09`
1. AgentFold: Long-Horizon Web Agents with Proactive Context Management. [[Paper]](https://arxiv.org/abs/2510.24699) `arXiv 2025-10`
1. Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2510.12635) `arXiv 2025-10`
1. HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model. [[Paper]](https://arxiv.org/abs/2408.09559) `arXiv 2024-08`
1. Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction. [[Paper]](https://arxiv.org/abs/2608.11242) `arXiv 2026-08`
1. Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2606.22528) `arXiv 2026-06`
1. Context as an Environment: Programmatic Context Management for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2608.21690) `arXiv 2026-08`
1. CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2607.05378) `arXiv 2026-07`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization** — Wu et al., 2025-09. Nombra el conflicto central de los agentes web (exploración ilimitada bajo un contexto acotado) y lo responde con resúmenes periódicos hacia un contexto reiniciado.
- **AgentFold: Long-Horizon Web Agents with Proactive Context Management** — Ye et al., 2025-10. Convierte la gestión del contexto en una acción explícita del agente en lugar de un registro ReAct de solo adición, de modo que el agente decide qué plegar.
- **Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks** — Zhang et al., 2025-10. El mismo cambio de una política impuesta por el harness a una acción controlada por el modelo, motivado por la dilución de la atención conforme crece la memoria de trabajo.
- **HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model** — Hu et al., 2024-08. Sustituye el prompting de historial completo por memoria de trabajo acotada por subobjetivos, una formulación temprana y muy citada del problema de la compactación.
- **Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction** — Wang et al., 2026-08. Identifica una clase de instrucciones emitidas por el usuario que la compactación descarta silenciosamente: restricciones mencionadas de paso que nunca vuelven a aparecer. La afirmación más clara de que la compactación es con pérdida de formas que el agente no puede detectar.
- **Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents** — Chen, 2026-06. El mismo modo de fallo desde el lado de la seguridad: la compactación borra restricciones de gobernanza sin ninguna señal observable. Cualquiera que evolucione un harness que compacta debería leer ambos.
- **Context as an Environment: Programmatic Context Management for Long-Horizon Agents** — Lin et al., 2026-08. Argumenta que la compresión debe reemplazarse dando al agente la ventana de contexto como un entorno programable, en lugar de una vista resumida con pérdida.
- **CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents** — Li et al., 2026-07. Entrena *bajo* compactación en lugar de tratarla como un paso fijo de preprocesamiento, de modo que la política aprende a operar con la pérdida de información que realmente enfrentará.

</details>

### Memoria y estado

1. Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory. [[Paper]](https://arxiv.org/abs/2504.19413) `arXiv 2025-04`
1. MemEvolve: Meta-Evolution of Agent Memory Systems. [[Paper]](https://arxiv.org/abs/2512.18746) `arXiv 2025-12`
1. MemoHarness: Agent Harnesses That Learn from Experience. [[Paper]](https://arxiv.org/abs/2607.14159) `arXiv 2026-07`
1. EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning. [[Paper]](https://arxiv.org/abs/2601.02163) `arXiv 2026-01`
1. MemoBrain: Executive Memory as an Agentic Brain for Reasoning. [[Paper]](https://arxiv.org/abs/2601.08079) `arXiv 2026-01`
1. General Agentic Memory Via Deep Research. [[Paper]](https://arxiv.org/abs/2511.18423) `arXiv 2025-11`
1. Memory in the Age of AI Agents. [[Paper]](https://arxiv.org/abs/2512.13564) `arXiv 2025-12`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory** — Chhikara et al., 2025-04. Capa de memoria a largo plazo orientada a producción y el sistema más utilizado como línea base de memoria en trabajos sobre harness.
- **MemEvolve: Meta-Evolution of Agent Memory Systems** — Zhang et al., 2025-12. Evoluciona el propio sistema de memoria en lugar de diseñarlo a mano; el análogo en memoria de la evolución de harness y una plantilla para estructurar el mismo argumento para otro componente.
- **MemoHarness: Agent Harnesses That Learn from Experience** — Huang et al., 2026-07. Trata el harness como la capa que aprende de la experiencia, abarcando contexto, herramientas, orquestación, memoria y manejo de salidas.
- **EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning** — Hu et al., 2026-01. Trata la memoria como un sistema operativo con estructura autoorganizada, apuntando a la coherencia en interacciones extendidas en lugar de dentro de una sola ventana de contexto.
- **MemoBrain: Executive Memory as an Agentic Brain for Reasoning** — Qian et al., 2026-01. Separa la memoria ejecutiva del contexto de trabajo, abordando la acumulación de trazas de razonamiento y artefactos transitorios de herramientas que tensionan la memoria de trabajo acotada.
- **General Agentic Memory Via Deep Research** — Yan et al., 2025-11. Sostiene que la memoria estática preconstruida sufre una grave pérdida de información y convierte la construcción de memoria en un proceso de investigación agéntico.
- **Memory in the Age of AI Agents** — Hu et al., 2025-12. Revisión sobre memoria de agentes y la cita estándar para el marco episódico/semántico/procedimental.

</details>

### Interfaces de herramientas

1. Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives. [[Paper]](https://arxiv.org/abs/2609.01736) `arXiv 2026-09`
1. ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs. [[Paper]](https://arxiv.org/abs/2307.16789) `arXiv 2023-07`
1. ToolRL: Reward is All Tool Learning Needs. [[Paper]](https://arxiv.org/abs/2504.13958) `arXiv 2025-04`
1. Acting Less is Reasoning More! Teaching Model to Act Efficiently. [[Paper]](https://arxiv.org/abs/2504.14870) `arXiv 2025-04`
1. DeepAgent: A General Reasoning Agent with Scalable Toolsets. [[Paper]](https://arxiv.org/abs/2510.21618) `arXiv 2025-10`
1. Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward. [[Paper]](https://arxiv.org/abs/2602.12430) `arXiv 2026-02`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives** — Jin et al., 2026-09. Trata la mitad de interfaz de herramientas del harness como su propia superficie de diseño en lugar de un subproducto del bucle.
- **ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs** — Qin et al., 2023-07. Escaló el entrenamiento de uso de herramientas a una gran colección de APIs reales, razón por la cual «miles de herramientas» se convirtió en una restricción de diseño para harnesses de selección de herramientas.
- **ToolRL: Reward is All Tool Learning Needs** — Qian et al., 2025-04. Muestra que el aprendizaje por refuerzo generaliza a entornos de uso de herramientas desconocidos y complejos donde el ajuste fino supervisado no lo hace.
- **Acting Less is Reasoning More! Teaching Model to Act Efficiently** — Wang et al., 2025-04. Apunta a la economía de llamadas a herramientas en el razonamiento integrado con herramientas, una palanca directa sobre el coste del harness. *(Listado en la bibliografía inicial como «OTC: Optimal Tool Calls»; el registro de arXiv lleva el título anterior.)*
- **DeepAgent: A General Reasoning Agent with Scalable Toolsets** — Li et al., 2025-10. Escala el conjunto de herramientas manteniendo tratable la selección, el cuello de botella recurrente una vez que los harnesses exponen muchas herramientas.
- **Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward** — Xu & Yan, 2026-02. Trata las habilidades como una clase de artefacto desplegable con su propia arquitectura y modelo de amenazas, en lugar de fragmentos de prompt.

</details>

### Habilidades (Skills)

1. SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills. [[Paper]](https://arxiv.org/abs/2504.07079) `arXiv 2025-04`
1. SoK: Agentic Skills — Beyond Tool Use in LLM Agents. [[Paper]](https://arxiv.org/abs/2602.20867) `arXiv 2026-02`
1. Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale. [[Paper]](https://arxiv.org/abs/2603.02176) `arXiv 2026-03`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents. [[Paper]](https://arxiv.org/abs/2608.12851) `arXiv 2026-08`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills** — Zheng et al., 2025-04. Automejora mediante habilidades descubiertas y reutilizables: el mecanismo que trabajos posteriores de evolución de harness elevan a una acción explícita de edición.
- **SoK: Agentic Skills — Beyond Tool Use in LLM Agents** — Jiang et al., 2026-02. Sistematización de la línea de habilidades; el mejor punto de entrada para las habilidades como componente del harness.
- **Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale** — Li et al., 2026-03. Aborda qué ocurre después de que proliferan las habilidades: cómo organizar, enrutar y evaluar comparativamente un ecosistema en lugar de un puñado.
- **Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents** — Mao et al., 2026-08. Documenta la degradación de seguridad derivada de bucles de automejora, donde un éxito inseguro se convierte en política reutilizable una vez que desaparece su entrada desencadenante. El modo de fallo que cualquiera que despliegue evolución de habilidades debería leer primero.

</details>

### Orquestación y subagentes

1. AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration. [[Paper]](https://arxiv.org/abs/2602.03786) `arXiv 2026-02`
1. ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems. [[Paper]](https://arxiv.org/abs/2602.01848) `arXiv 2026-02`
1. Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2604.11753) `arXiv 2026-04`
1. Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution. [[Paper]](https://arxiv.org/abs/2509.25301) `arXiv 2025-09`
1. HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search. [[Paper]](https://arxiv.org/abs/2507.02652) `arXiv 2025-07`
1. Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks. [[Paper]](https://arxiv.org/abs/2503.09572) `arXiv 2025-03`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration** — Ruan et al., 2026-02. Automatiza la creación de subagentes en lugar de fijar la plantilla de delegación por adelantado.
- **ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems** — Alzu'bi et al., 2026-02. Atribuye la fragilidad de la orquestación secuencial en profundidad al diseño del framework y la sustituye por descomposición recursiva.
- **Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks** — Lee et al., 2026-04. Estudia cómo agregar rollouts paralelos, donde la propia política de agregación forma parte del harness.
- **Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution** — Qin et al., 2025-09. Sustituye la invocación secuencial de herramientas por ejecución paralela planificada en DAG: un cambio estructural en el bucle, no un cambio de prompting.
- **HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search** — Jin et al., 2025-07. Desacopla la planificación de la ejecución con un almacén de memoria externo entre etapas.
- **Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks** — Erdogan et al., 2025-03. Divide el harness en un planificador y un ejecutor que pueden especializarse de forma independiente: diferentes tamaños de modelo, acceso a herramientas y presupuestos de razonamiento por capa.

</details>

---

## Arquitectura y estudios empíricos

Qué contienen realmente los harnesses y qué varía entre ellos.

1. Architectural Design Decisions in AI Agent Harnesses. [[Paper]](https://arxiv.org/abs/2604.18071) `arXiv 2026-04`
1. OAgents: An Empirical Study of Building Effective Agents. [[Paper]](https://arxiv.org/abs/2506.15741) `arXiv 2025-06`
1. Toward Efficient Agents: Memory, Tool learning, and Planning. [[Paper]](https://arxiv.org/abs/2601.14192) `arXiv 2026-01`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **Architectural Design Decisions in AI Agent Harnesses** — Wei, 2026-04. Estudio basado en código fuente de 70 sistemas agénticos públicos en cinco dimensiones recurrentes (arquitectura de subagentes, gestión de contexto, sistemas de herramientas, mecanismos de seguridad, orquestación), sintetizando cinco patrones arquitectónicos. La mejor clase de referencia disponible para comparar diseños de harness.
- **OAgents: An Empirical Study of Building Effective Agents** — Zhu et al., 2025-06. Argumenta que la investigación actual sobre agentes carece de estandarización y rigor, y reconstruye los componentes centrales bajo comparación controlada. Léase junto con cualquier ablación de harness que parezca demasiado buena.
- **Toward Efficient Agents: Memory, Tool learning, and Planning** — Yang et al., 2026-01. Revisa los tres componentes desde una lente de eficiencia, el eje que la evolución de harness mejora con mayor frecuencia sin tocar la precisión.

</details>

---
## Benchmarks y evaluación

### El harness como variable

Benchmarks que mantienen fijo el modelo y varían el harness.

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
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows** — Yao et al., 2026-05. Un benchmark diagnóstico de 106 tareas en sandbox verificables por oráculo ejecutadas en configuraciones representativas de harness × múltiples backends de modelos bajo entornos y presupuestos compartidos, preservando el comportamiento de ejecución nativo de cada harness. A lo largo de 5.194 trayectorias encuentra una variación sustancial en completitud, calidad de proceso, eficiencia y comportamiento de fallo entre emparejamientos modelo–harness, y sostiene que la capacidad del agente debe reportarse a nivel de configuración en lugar de atribuirse solo al modelo base. También nombra los *fallos de alineación de ejecución* (execution-alignment failures), donde el razonamiento plausible se desacopla de la retroalimentación de herramientas o de contratos de salida verificables.
- **Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation** — Kapoor et al., 2025-10. Un harness de evaluación estandarizado que orquesta ejecuciones paralelas en cientos de máquinas virtuales, validado con 21.730 rollouts sobre 9 modelos × 9 benchmarks por unos 40.000 $, con 2,5B de tokens de registros publicados. Su análisis tridimensional abarca conjuntamente modelos, andamiajes y benchmarks, la implementación de referencia de comparación controlada por andamiaje. Hallazgo negativo destacable: un mayor esfuerzo de razonamiento redujo la precisión en la mayoría de las ejecuciones.
- **The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation** — Vats & Golev, 2026-07. Dos modelos × tres harnesses abiertos en un subconjunto de Terminal-Bench Pro, hallando amplias dispersiones en tokens por tarea resuelta y huellas de fallo replicables que son propiedades del andamiaje y no del modelo.
- **Same Model, Different Harness: Different Coding-Agent Results** — Lewis, 2026-08. Una ablación de harness de una sola variable: el tratamiento acorta mecánicamente los resultados antiguos de herramientas a medida que se llena el contexto y responde al trabajo estancado. Bajo una ventana estrecha (169 tareas de SWE-bench Verified, contexto de 20.480 tokens), la fracción media por tarea de fail-to-pass sube del 28 % al 49 % y las soluciones completas de 43 a 72, y el tratamiento congelado se transfiere a otros tres modelos sin reajuste. En comparaciones de ventana amplia los brazos quedan cerca, un ejemplo limpio de un efecto real pero condicional. Concluye que modelo y harness deben tratarse juntos como el solver evaluado.
- **The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean** — Zhang et al., 2026-09. Argumenta que las puntuaciones medias promediadas sobre andamiajes están doblemente confundidas y propone una puntuación desandamiada con reporte de fiabilidad más allá de la media.
- **Agent psychometrics: Task-level performance prediction in agentic coding benchmarks** — Ge et al., 2026-04. Extensión de la teoría de respuesta al ítem que descompone la capacidad del agente en componentes aditivos de modelo y andamiaje, permitiendo predicciones para pares modelo–andamiaje no vistos.
- **SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints** — Fan et al., 2025-09. Comparación normalizada por coste y llamadas a API, que muestra que los andamiajes ajustados para modelos fuertes desperdician recursos en los débiles.
- **Failure as a Process: An Anatomy of CLI Coding Agent Trajectories** — Zhao et al., 2026-07. Una taxonomía de fallos dependiente del andamiaje sobre 1.794 trayectorias anotadas de 7 modelos × 3 andamiajes en Terminal-Bench.
- **DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds** — Thangarajah et al., 2026-08. Intercepta el tráfico de API para emparejar cualquier andamiaje CLI con cualquier backend y cuantifica directamente el sobreajuste al andamiaje.
- **Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses** — Zhao et al., 2026-09. Medición y optimización de perillas a nivel de harness para agentes con herramientas bajo un modelo fijo.

</details>

### Capacidad de ingeniería de harness

Benchmarks que miden al *modelo* como ingeniero de harness: ¿puede crear y evolucionar un harness en absoluto, y qué tan bien? Convierten la ingeniería de harness en una capacidad puntuable en lugar de artesanal.

1. HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness? [[Paper]](https://arxiv.org/abs/2609.01437) `arXiv 2026-09`
1. HarnessOpt-Bench: Evaluating LLMs at Harness Optimization. [[Paper]](https://arxiv.org/abs/2608.06301) `arXiv 2026-08`
1. Evo-Bench: Can Language Models Improve Agent Harness? [[Paper]](https://arxiv.org/abs/2608.09096) `arXiv 2026-08`
1. EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness? [[Paper]](https://arxiv.org/abs/2609.04280) `arXiv 2026-09`
1. LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering. [[Paper]](https://arxiv.org/abs/2608.28281) `arXiv 2026-08`
1. LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation. [[Paper]](https://arxiv.org/abs/2608.00267) `arXiv 2026-08`
1. SEAGym: An Evaluation Environment for Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2606.17546) `arXiv 2026-06`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness?** — Wu et al., 2026-09. Traslada la unidad de evaluación de las salidas de tareas a la *infraestructura ejecutable*, en dos etapas: Creación, donde el agente construye un sistema de ejecución completo a partir de una semilla mínima y unos pocos casos, y Evolución, donde revisa iterativamente su propio harness usando retroalimentación de ejecución posterior. Puntuado por capacidad (éxito en tareas reservadas) y eficiencia (coste en tokens de ejecución) en seis LLMs creadores, cuatro dominios y cinco benchmarks posteriores con un total de 2.207 instancias. Los harnesses generados siguen estando sustancialmente por detrás de las referencias maduras diseñadas por humanos en código y en búsqueda e investigación, mientras que los igualan o superan en escritura y experimentación en ML; las ganancias de evolución son inestables, se transfieren solo parcialmente a tareas reservadas y dependen fuertemente del modelo que ejecuta el harness.
- **HarnessOpt-Bench: Evaluating LLMs at Harness Optimization** — Ursekar et al., 2026-08. Un modelo optimizador recibe un harness semilla, retroalimentación graduada y un presupuesto fijo de evaluación objetivo, luego edita y nomina un candidato final: el primer protocolo común para la tarea de optimización de harness bajo evaluación costosa y estocástica.
- **Evo-Bench: Can Language Models Improve Agent Harness?** — Huang et al., 2026-08. El primer benchmark para la capacidad *intrínseca* de evolución de harness, usando construcción de tareas guiada por harness para aislar las ganancias del harness respecto a la fuerza del modelo base y evitar el sobreajuste específico de la tarea, en los dominios Search, Office y General.
- **EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness?** — Ke et al., 2026-09. Sitúa la no estacionariedad en el *harness* en lugar de en el flujo de tareas, la inversa de los benchmarks estándar de aprendizaje continuo para agentes. Construido a partir de 17 flujos de harness multietapa (802 tareas, 520 herramientas, 42 habilidades, 62 agentes) que se expanden en herramientas, habilidades y agentes, con configuraciones separadas de despliegue y adaptación autoevolutiva. Reporta tres brechas persistentes: la expansión del harness por sí sola degrada tareas previamente resueltas (*olvido inducido por harness*), las ganancias de adaptación son inconsistentes entre etapas y ejes de capacidad, y la retención y la adaptación tiran en direcciones opuestas.
- **LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering** — Wang et al., 2026-08. Trata el modelo como el controlador en tiempo de ejecución del bucle del agente y lo evalúa comparativamente en ese rol.
- **LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation** — Li et al., 2026-08. Propone la «ingeniería de bucles» como unidad de evaluación por encima de la ingeniería de harness para agentes de programación en desarrollo sostenido.
- **SEAGym: An Evaluation Environment for Self-Evolving LLM Agents** — Zheng et al., 2026-06. Un protocolo de evaluación que separa validación, transferencia dentro de distribución y fuera de distribución, la separación que falta en la mayoría de los artículos de evolución de harness.

</details>

### Benchmarks de tareas agénticas

El sustrato sobre el que informan los artículos de harness.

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
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces** — Merrill et al., 2026-01. Tareas de terminal; el punto de comparación más común para trabajos de harness bajo una columna vertebral fija.
- **xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations** — Chen et al., 2025-06. Evaluación alineada con profesiones construida para rastrear la productividad en lugar de la saturación de benchmarks.
- **AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios** — Chen et al., 2026-01. Seguimiento de instrucciones a nivel de tarea para escenarios cotidianos de mayor horizonte.
- **DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents** — Gupta et al., 2026-01. 900 prompts en 17 campos para búsqueda de información multipaso, apuntando a la exhaustividad en lugar de la recuperación de una sola respuesta.
- **BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent** — Chen et al., 2025-08. Corrige problemas de transparencia y equidad en la evaluación de navegación controlando el corpus de recuperación.
- **OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows** — Wang et al., 2025-08. Flujos de trabajo de oficina de largo horizonte que abarcan múltiples aplicaciones.
- **OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation** — Wang et al., 2024-07. El benchmark de oficina multiaplicación anterior que OdysseyBench amplía.
- **DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints** — Zhang et al., 2026-01. Evalúa la optimización global con restricciones (tiempo y presupuesto) en lugar de la corrección paso a paso, que es donde se manifiesta la calidad del harness.
- **WebWalker: Benchmarking LLMs in Web Traversal** — Wu et al., 2025-01. Profundidad de recorrido en lugar de amplitud de recuperación, aislando lo que el RAG superficial no puede alcanzar.
- **PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR** — Burgess et al., 2026-01. Búsqueda sobre literatura científica con RL de recompensa verificable supervisando el proceso de búsqueda y no solo la respuesta final.
- **TaskCraft: Automated Generation of Agentic Tasks** — Shi et al., 2025-06. Generación automatizada de tareas para evaluación agéntica, abordando la escasez de datos multipaso con uso de herramientas.

</details>

---

## Evidencia y crítica

Los artículos que ponen a prueba si la evolución de harness funciona.

1. Rethinking the Evaluation of Harness Evolution for Agents. [[Paper]](https://arxiv.org/abs/2607.12227) `arXiv 2026-07`
1. Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2605.30621) `arXiv 2026-05`
1. Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2609.02889) `arXiv 2026-09`
1. Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0. [[Paper]](https://arxiv.org/abs/2607.14004) `arXiv 2026-07`
1. Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits. [[Paper]](https://arxiv.org/abs/2609.08175) `arXiv 2026-09`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents — Mao et al., 2026-08. Listado completo en [Habilidades (Skills)](#skills); el modo de fallo del lado de la seguridad de cualquier bucle de automejora.


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **Rethinking the Evaluation of Harness Evolution for Agents** — Wang et al., 2026-07. **El principal contrapeso escéptico.** Presenta dos argumentos: la evolución de harness es en sí misma una búsqueda iterativa, por lo que debe compararse con líneas base simples de búsqueda a nivel de tarea bajo presupuestos equivalentes de retroalimentación e inferencia; y dado que la búsqueda y la evaluación final comparten el mismo benchmark, las ganancias reportadas corren el riesgo de sobreajustarse a ese conjunto de tareas. Al comparar con líneas base de escalado en tiempo de prueba y descubrimiento en Terminal-Bench 2.1 con GPT-5.4 y Claude Opus 4.6, encuentra que la evolución de harness no las supera consistentemente, con generalización limitada a tareas reservadas. El artículo individual más importante de esta sección.
- **Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents** — Lin et al., 2026-05. Separa la capacidad de *actualización* del harness de la capacidad de *beneficio* del harness, muestra que están empíricamente desacopladas y encuentra que muchas actualizaciones automatizadas degradan silenciosamente el rendimiento sin una compuerta de beneficio. Matiza directamente los resultados de AHE y Adaptive-Auto-Harness.
- **Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents** — Nguyen et al., 2026-09. Argumenta que las ganancias están localizadas y que dividir el presupuesto de evaluación entre etapas es una trampa, una crítica de asignación de presupuesto al bucle estándar.
- **Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0** — Wang et al., 2026-07. La mayoría de las ganancias reportadas son de un solo disparo: un agente optimizado contra un benchmark fijo. Comprueba si las rondas sucesivas realmente se acumulan de forma compuesta, desafiando la premisa de la evolución recursiva.
- **Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits** — Cai et al., 2026-09. Tratamiento formal de cuándo es factible la autoevolución de harness y dónde falla demostrablemente.

</details>

---

## Entornos y evolución de entornos

El entorno coevoluciona con el harness, o el harness no tiene contra qué mejorar.

1. EnvHarness: Awakening Static Worlds for Agent Learning. [[Paper]](https://arxiv.org/abs/2608.19880) `arXiv 2026-08`
1. Environment Evolution for Terminal Agents. [[Paper]](https://arxiv.org/abs/2609.04128) `arXiv 2026-09`
1. EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis. [[Paper]](https://arxiv.org/abs/2601.05808) `arXiv 2026-01`
1. ClawGym: A Scalable Framework for Building Effective Claw Agents. [[Paper]](https://arxiv.org/abs/2604.26904) `arXiv 2026-04`
1. Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents. [[Paper]](https://arxiv.org/abs/2607.08448) `arXiv 2026-07`
1. Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer. [[Paper]](https://arxiv.org/abs/2606.09416) `arXiv 2026-06`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **EnvHarness: Awakening Static Worlds for Agent Learning** — Huang et al., 2026-08. Los entornos estáticos construidos a mano son ciegos a las debilidades de un agente y se quedan pequeños rápidamente; en su lugar hace que los entornos sean adaptativos.
- **Environment Evolution for Terminal Agents** — Fan et al., 2026-09. Hace coevolucionar el entorno junto con el agente, basándose en que los entornos sintetizados desde cero dejan de ser útiles a medida que mejoran los modelos de frontera.
- **EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis** — Song et al., 2026-01. Síntesis programática de sandboxes interactivas con herramientas, el lado del entorno del mismo problema de escasez de datos.
- **ClawGym: A Scalable Framework for Building Effective Claw Agents** — Bai et al., 2026-04. Framework para flujos de trabajo multipaso sobre archivos locales, herramientas y estado persistente del espacio de trabajo, con síntesis verificable de datos de entrenamiento y evaluación diagnóstica.
- **Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents** — Zhang et al., 2026-07. Lleva la idea de harness a la robótica: una capa de agente guiada por memoria alrededor de modelos visión-lenguaje-acción congelados, dirigida a perturbaciones de despliegue para las que el VLA no fue entrenado.
- **Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer** — Lee et al., 2026-06. Sostiene que el middleware robótico *es* la capa de harness para sistemas corpóreos. Un contraejemplo útil a la definición de harness basada en bucle de herramientas.

</details>

---

## Harnesses del mundo real e infraestructura

1. The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents. [[Paper]](https://arxiv.org/abs/2511.03690) `arXiv 2025-11`
1. Polar: Agentic RL on Any Harness at Scale. [[Paper]](https://arxiv.org/abs/2605.24220) `arXiv 2026-05`
1. Harness Engineering for Agentic AI Coding Tools: An Exploratory Study. [[Paper]](https://arxiv.org/abs/2602.14690) `arXiv 2026-02`
1. Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations. [[Paper]](https://arxiv.org/abs/2609.07360) `arXiv 2026-09`
1. The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities. [[Paper]](https://arxiv.org/abs/2607.05743) `arXiv 2026-07`
1. From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution. [[Paper]](https://arxiv.org/abs/2604.11378) `arXiv 2026-04`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents** — Wang et al., 2025-11. El harness de referencia abierto de facto (ejecución en sandbox, control del ciclo de vida, enrutamiento multi-LLM) y el andamiaje que con más frecuencia se intercambia en la evaluación controlada por harness.
- **Polar: Agentic RL on Any Harness at Scale** — Xu et al., 2026-05. Entrenamiento de RL directamente sobre harnesses reales arbitrarios; el puente entre los sistemas de harness desplegados y el post-entrenamiento.
- **Harness Engineering for Agentic AI Coding Tools: An Exploratory Study** — Galster et al., 2026-02. Documenta ocho mecanismos de configuración (archivos de contexto, habilidades, subagentes, comandos, reglas, ajustes, hooks, MCP) en Claude Code, Copilot, Cursor CLI, Gemini CLI y Codex CLI, sobre 2.853 repositorios. El mejor mapa disponible de la *superficie editable que realmente usan los profesionales*.
- **Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations** — Kapner et al., 2026-09. Análisis estático que descubre y tipifica componentes de harness en ocho diseños de agentes de programación y encuentra defectos en ellos. La contraparte de seguridad de la entrada anterior.
- **The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities** — Rashidi, 2026-07. Sistematización de 39 artículos sobre aislamiento, control de acceso y vulnerabilidades de tiempo de comprobación a tiempo de uso en agentes de programación en producción.
- **From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution** — Wei, 2026-04. Formaliza el propio bucle de control, mapeando patrones de ejecución sobre un modelo unificado de planificador para que la compensación entre controlabilidad y expresividad se vuelva explícita.

</details>

---

## Revisiones sistemáticas (Surveys)

1. From Question Answering to Task Completion: A Survey on Agent System and Harness Design. [[Paper]](https://arxiv.org/abs/2606.20683) `arXiv 2026-06`
1. Self-Improvements in Modern Agentic Systems: A Survey. [[Paper]](https://arxiv.org/abs/2607.13104) `arXiv 2026-07`
1. Terminal Agents: A Survey of AI Agents in Command-Line Environments. [[Paper]](https://arxiv.org/abs/2608.20485) `arXiv 2026-08`
1. **Memory in the Age of AI Agents** — Hu et al., 2025-12. Revisión sobre memoria de agentes. Listado completo en [Memoria y estado](#memory--state).
1. Large Language Model Agent: A Survey on Methodology, Applications and Challenges. [[Paper]](https://arxiv.org/abs/2503.21460) `arXiv 2025-03`
1. Large Language Models for Planning: A Comprehensive and Systematic Survey. [[Paper]](https://arxiv.org/abs/2505.19683) `arXiv 2025-05`
1. Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review. [[Paper]](https://arxiv.org/abs/2506.05364) `arXiv 2025-06`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **From Question Answering to Task Completion: A Survey on Agent System and Harness Design** — Guo et al., 2026-06. Traza cuatro paradigmas (ingeniería de prompts → flujos de trabajo e ingeniería de contexto → ingeniería de harness → entrenamiento nativo de agentes con coevolución) y descompone el entorno de ejecución en seis responsabilidades: observación, contexto, control, acción, estado y verificación.
- **Self-Improvements in Modern Agentic Systems: A Survey** — Ren et al., 2026-07. Enmarca al agente como modelo fundacional + andamiaje (prompts, memoria, herramientas, lógica de control) y formaliza la automejora como un operador de actualización autoinducido sobre parámetros o andamiaje. La taxonomía existente más limpia para esta lista y el complemento natural de la misma.
- **Terminal Agents: A Survey of AI Agents in Command-Line Environments** — Bin et al., 2026-08. Revisión del entorno CLI de harness y sus benchmarks, el entorno donde ocurren la mayoría de las comparaciones de harness.
- **Large Language Model Agent: A Survey on Methodology, Applications and Challenges** — Luo et al., 2025-03. Revisión metodológica amplia; cita de referencia útil sobre arquitectura de agentes en general.
- **Large Language Models for Planning: A Comprehensive and Systematic Survey** — Cao et al., 2025-05. Revisión específica sobre planificación que cubre el componente editado con mayor frecuencia por los optimizadores de harness.
- **Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review** — Sarkar & Sarkar, 2025-06. Lee la comunicación agente–herramienta a través de patrones clásicos de diseño de software, que es el registro adecuado para la infraestructura de harness.

</details>

---
## Artículos de posición y blogs técnicos

### Textos fundacionales

1. My AI Adoption Journey. [[Blog]](https://mitchellh.com/writing/my-ai-adoption-journey) `Blog 2026-02`
1. Harness engineering: leveraging Codex in an agent-first world. [[Blog]](https://openai.com/index/harness-engineering/) `Blog 2026-02`
1. Harness Engineering — first thoughts. [[Blog]](https://martinfowler.com/articles/exploring-gen-ai/harness-engineering-memo.html) `Blog 2026-02`
1. Harness engineering for coding agent users. [[Blog]](https://martinfowler.com/articles/harness-engineering.html) `Blog 2026-04`
1. Agent Harness Engineering. [[Blog]](https://addyosmani.com/blog/agent-harness-engineering/) `Blog 2026-04`
1. Harness Engineering for Self-Improvement. [[Blog]](https://lilianweng.github.io/posts/2026-07-04-harness/) `Blog 2026-07`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **My AI Adoption Journey** — Mitchell Hashimoto, 2026-02. La acuñación del término. El paso 5, «Engineer the Harness», define la práctica así: cada vez que el agente comete un error, diseña una solución para que nunca vuelva a cometer ese error, como un prompt implícito o una herramienta programática. El texto fundacional de la evolución de harness como *práctica*, meses antes de la línea de investigación.
- **Harness engineering: leveraging Codex in an agent-first world** — Ryan Lopopolo, OpenAI, 2026-02. La publicación que desencadenó el discurso de 2026: un equipo que construye una gran base de código con cero código escrito manualmente, y las prácticas de harness que lo hicieron funcionar: repositorio como sistema de registro, un `AGENTS.md` de ~100 líneas como índice en lugar de manual, arquitectura aplicada mecánicamente mediante lints personalizados y pruebas estructurales, observabilidad legible por agentes y agentes en segundo plano para la deriva de la documentación.
- **Harness Engineering — first thoughts** — Birgitta Böckeler, 2026-02. Una lectura temprana de terceros sobre la publicación de OpenAI, publicada días después. Señala que la palabra «harness» aparece solo una vez en ese texto, clasifica la práctica en ingeniería de contexto, restricciones arquitectónicas y agentes de limpieza, y la critica por omitir la verificación funcional.
- **Harness engineering for coding agent users** — Birgitta Böckeler, Thoughtworks, 2026-04. Enmarca el harness como un gobernador cibernético de una base de código: *guías* (prealimentación) frente a *sensores* (retroalimentación), cada uno *computacional* o *inferencial*, divididos entre mantenibilidad, aptitud arquitectónica y comportamiento. Introduce «harnessability» como criterio de selección tecnológica y «plantillas de harness» como sucesoras de las plantillas de servicio.
- **Agent Harness Engineering** — Addy Osmani, 2026-04. La exposición mejor sintetizada de esta postura: «Agent = Model + Harness. If you're not the model, you're the harness.» Introduce el **trinquete** (cada línea en un buen `AGENTS.md` debería remontarse a algo específico que salió mal) y argumenta que los harnesses se *reubican* en lugar de encogerse conforme mejoran los modelos. Cita cifras de benchmarks de segunda mano, por lo que conviene tratar sus números como referencias y no como evidencia directa.
- **Harness Engineering for Self-Improvement** — Lilian Weng, 2026-07. Conecta la ingeniería de harness con la tradición de la automejora recursiva (Good 1965, Yudkowsky 2008) y sostiene que el harness es la capa donde la automejora es actualmente tratable. Organiza el espacio en patrones de diseño (automatización de flujos de trabajo, sistema de archivos como memoria persistente, subagentes y trabajos en segundo plano), la cuestión de la capa de harness frente a la inteligencia central, y cuatro rutas de optimización (ingeniería de contexto, diseño de flujos de trabajo, harness automejorante y búsqueda evolutiva), cerrando con la optimización conjunta con los pesos del modelo. Su apéndice de benchmarks es en sí mismo un índice útil.

</details>

### Evolución del harness en la práctica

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
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **Improving Deep Agents with harness engineering** — Vivek Trivedy, LangChain, 2026-02. El resultado publicado más sólido solo con harness: con el modelo fijo en `gpt-5.2-codex` y cambiando únicamente prompts, herramientas y middleware, Terminal Bench 2.0 pasó de 52,8 % → 63,6 % → 66,5 %. Las intervenciones nombradas incluyen una lista de verificación previa a la finalización que fuerza la verificación antes de salir, middleware de detección de bucles, inyección de contexto y un «sándwich de razonamiento» que concentra el esfuerzo en la planificación y la verificación. También describe una habilidad analizadora de trazas que extrae patrones de trazas de ejecución y propone ediciones de harness: automejora de harness en producción.
- **Harness design for long-running application development** — Prithvi Rajasekaran, Anthropic, 2026-03. Un harness planificador/generador/evaluador con contratos de sprint y evaluación a nivel de usuario impulsada por navegador. Informa sobre un creador de juegos retro donde solo la versión con harness produjo un resultado jugable, y una ejecución desglosada de 124,70 $ en un DAW de navegador. Su argumento central es sobre el que se construye esta lista: los componentes del harness codifican suposiciones sobre limitaciones del modelo que caducan, de modo que el espacio de harnesses interesantes se reubica en lugar de encogerse conforme mejoran los modelos.
- **The Anatomy of an Agent Harness** — Vivek Trivedy, LangChain, 2026-03. El artículo taxonómico: deriva cada componente del harness de una limitación específica del modelo: sistema de archivos, bash como herramienta de propósito general, sandboxes, mitigaciones de context rot, el bucle Ralph, subagentes. Fuente de la formulación «if you're not the model, you're the harness» y de la observación de que los modelos se post-entrenan acoplados a harnesses concretos.
- **We removed 80% of our agent's tools** — Andrew Qu, Vercel, 2025-12. Sustituyó herramientas a medida de texto-a-SQL por bash más acceso al sistema de archivos sobre una capa semántica, dejando dos herramientas. El punto de datos canónico de «la simplificación del harness supera a la elaboración del harness». Las cifras ampliamente citadas varían entre reseñas secundarias; trátense como direccionales.
- **Context Engineering for AI Agents: Lessons from Building Manus** — Yichao Ji, Manus, 2025-07. Relato de primera mano de un harness de producción reconstruido repetidamente, un proceso que el autor llama «Stochastic Graduate Descent». Argumenta que la tasa de aciertos de KV-cache es la métrica de producción más importante, y aboga por enmascarar herramientas en lugar de eliminarlas, usar el sistema de archivos como contexto y mantener las acciones fallidas en el contexto.
- **Ralph Wiggum as a "software engineer"** — Geoffrey Huntley, 2025-07. Origen del «bucle Ralph»: ejecutar al agente en una ventana de contexto nueva en cada iteración y volcar todo el estado a archivos y git. Plantea que el determinismo proviene de compiladores, pruebas y linters actuando como contrapresión. La primitiva más citada en trabajos posteriores de harness.
- **Vibe engineering** — Simon Willison, 2025-10. Precede a la etiqueta «harness» y plantea el mismo argumento desde el lado práctico: las prácticas que los LLMs recompensan (pruebas primero, planificación, documentación, control de versiones, CI, cultura de revisión) son exactamente lo que un harness institucionaliza.
- **How StrongDM's AI team build serious software without even looking at the code** — Simon Willison, 2026-02. Documenta un harness donde el código nunca es leído ni revisado por humanos: la validación pasa de «pruebas en verde» a escenarios probabilísticos, con un gemelo digital de API clonada como sustrato de pruebas. Notable por una métrica de harness denominada en dólares y por el propio escepticismo de Willison sobre la economía del enfoque.
- **Multi-Agents: What's Actually Working** — Cognition, 2026-04. El contrapeso a la línea multiagente: sostiene que la ingeniería de contexto, y no el número de agentes, impulsa la fiabilidad, bajo dos principios: compartir trazas completas y tratar las acciones como portadoras de decisiones implícitas. Reporta un agente revisor de contexto limpio que supera al programador original en la revisión, atribuido al context rot.

</details>

### Ingeniería de contexto y herramientas

1. Building Effective AI Agents. [[Blog]](https://www.anthropic.com/engineering/building-effective-agents) `Blog 2024-12`
1. Effective context engineering for AI agents. [[Blog]](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) `Blog 2025-09`
1. Writing effective tools for AI agents—using AI agents. [[Blog]](https://www.anthropic.com/engineering/writing-tools-for-agents) `Blog 2025-09`
1. Code execution with MCP: building more efficient AI agents. [[Blog]](https://www.anthropic.com/engineering/code-execution-with-mcp) `Blog 2025-11`
1. How we built our multi-agent research system. [[Blog]](https://www.anthropic.com/engineering/multi-agent-research-system) `Blog 2025-06`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **Building Effective AI Agents** — Erik Schluntz & Barry Zhang, Anthropic, 2024-12. La advertencia fundacional: los despliegues más exitosos utilizaron patrones simples y componibles en lugar de frameworks, y la complejidad solo debe añadirse cuando ayuda de forma demostrable.
- **Effective context engineering for AI agents** — Anthropic, 2025-09. La fuente terminológica de «context rot» y «attention budget», y las tres técnicas de largo horizonte (compactación, toma de notas estructurada y arquitecturas de subagentes) que trabajos posteriores de harness tratan como componentes.
- **Writing effective tools for AI agents—using AI agents** — Anthropic, 2025-09. Trata la interfaz de herramientas como la superficie de mayor apalancamiento del harness y cierra el bucle usando agentes para optimizar sus propias descripciones de herramientas frente a conjuntos reservados, un bucle temprano de evolución de harness.
- **Code execution with MCP: building more efficient AI agents** — Anthropic, 2025-11. Presenta los servidores MCP como archivos en disco que el agente invoca desde código en lugar de definiciones de herramientas que consumen contexto. Reporta una caída del uso de tokens de aproximadamente 150.000 a 2.000 en un flujo de trabajo con grandes resultados intermedios.
- **How we built our multi-agent research system** — Anthropic, 2025-06. Orquestador-trabajador con contextos de subagente aislados; reporta que el uso de tokens por sí solo explica la mayor parte de la varianza de rendimiento, y un agente de pruebas de herramientas que reescribió descripciones MCP y redujo el tiempo de finalización de una tarea posterior, otro resultado temprano de optimización de harness.

</details>

### Artículos de posición

1. Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime. [[Paper]](https://www.preprints.org/manuscript/202603.1756/v1) `Preprint 2026-03`
1. Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them. [[Paper]](https://zenodo.org/records/21537407) `Preprint 2026-07`


<details>
<summary>Notas de lectura — autores, mecanismos y evidencia</summary>

- **Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime** — He et al., 2026-03. *(El editor bloquea la verificación automática; metadatos según la página de inicio del preprint.)* El tratamiento no arXiv más formalizado: define el harness como una terna de control, agencia y runtime, y sostiene que debe reportarse como un objeto de primera clase en lugar de residuo de implementación oculto. Propone **HarnessCard**, un artefacto de reporte para separar los efectos del harness de los del modelo, el análogo no arXiv al problema de medición en [El harness como variable](#the-harness-as-a-variable).
- **Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them** — Aram Faghfouri, 2026-07. Propone restricciones forzadas en sistemas automejorantes (los jueces LLM deben provenir de una familia de modelos diferente, compuertas de aceptación reservadas, reporte obligatorio de riesgos) y reporta una **brecha de Goodhart** en la que un optimizador que se autojuzga certifica una ganancia reservada que un oráculo independiente mide como cero. Directamente relevante para las preocupaciones de evaluación en [Evidencia y crítica](#evidence--critique).

</details>

---
## Listas Awesome relacionadas

- [awesome-harness-engineering](https://github.com/ai-boost/awesome-harness-engineering) — Orientada a profesionales: ensayos fundacionales, primitivas de diseño, implementaciones de referencia, seguridad y plantillas para construir harnesses. La estructura de esta lista sigue la suya. ![Stars](https://img.shields.io/github/stars/ai-boost/awesome-harness-engineering?style=flat-square&label=★&color=yellow)
- [awesome-agent-harness](https://github.com/RUCAIBox/awesome-agent-harness) — Compañera de la revisión de RUCAIBox que mapea el diseño de harnesses a través de flujos de trabajo, memoria, bibliotecas de habilidades y orquestación, con más de 500 referencias. ![Stars](https://img.shields.io/github/stars/RUCAIBox/awesome-agent-harness?style=flat-square&label=★&color=yellow)
- [Awesome Code as Agent Harness Papers](https://github.com/YennNing/Awesome-Code-as-Agent-Harness-Papers) — Colección complementaria de la revisión *Code as Agent Harness*, organizada por interfaz, mecanismos y escalado. ![Stars](https://img.shields.io/github/stars/YennNing/Awesome-Code-as-Agent-Harness-Papers?style=flat-square&label=★&color=yellow)
- [awesome-rsi](https://github.com/lobehub/awesome-rsi) — Mapa de automejora recursiva con una sección dedicada a la evolución de harnesses y andamiajes, junto con modelos, sistemas corpóreos y seguridad. ![Stars](https://img.shields.io/github/stars/lobehub/awesome-rsi?style=flat-square&label=★&color=yellow)
- [awesome-agent-evolution](https://github.com/Shiyao-Huang/awesome-agent-evolution) — Mapa de evidencia para la autoevolución de agentes enmarcada como un bucle de cambio sobre prompts, memoria, flujos de trabajo, código o pesos. ![Stars](https://img.shields.io/github/stars/Shiyao-Huang/awesome-agent-evolution?style=flat-square&label=★&color=yellow)
- [Awesome-Self-Improving-Agents](https://github.com/FrontisAI/Awesome-Self-Improving-Agents) — Agentes en la era de la experiencia, con una sección de meta-agentes y orquestación de evolución. ![Stars](https://img.shields.io/github/stars/FrontisAI/Awesome-Self-Improving-Agents?style=flat-square&label=★&color=yellow)
- [Awesome-Agent-Engineering](https://github.com/ggjy/Awesome-Agent-Engineering) — Colección complementaria a la revisión sobre diseño de sistemas agénticos y harnesses. ![Stars](https://img.shields.io/github/stars/ggjy/Awesome-Agent-Engineering?style=flat-square&label=★&color=yellow)

---

## Contribuir

Consulta [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Licencia

[CC0](LICENSE)
