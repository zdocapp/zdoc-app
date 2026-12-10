<div align="center">

# Rivulet LLM Studio

**Una galería dockerizada de agentes LLM, además de un panel que abre cualquier proyecto con un solo clic.**

Funciona con Azure OpenAI, Claude, Gemini, GPT y modelos locales.

**[Inicio rápido](#-run-one-now)** · **[Explorar todas las plantillas](#-browse-all-templates)**

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard: un agente que analiza tus proyectos paralelos abandonados"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team: reclamaciones de seguros por voz resueltas en tiempo real"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent: registros públicos sometidos a verificación cruzada"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills: habilidades que se reescriben a sí mismas frente a evaluaciones"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent"><img src="docs/gallery/ai-home-renovation.png" alt="AI Home Renovation Agent: foto de entrada, rediseño fotorrealista de salida"></a>
      <sub><b>AI Home Renovation Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent: lee Hacker News mientras duermes"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 Ejecuta uno ahora

Panel de Studio (todos los proyectos, Docker):

```bash
git clone https://github.com/parag2884/rivulet-llm-studio.git
cd rivulet-llm-studio
docker compose up --build
```

Abre http://localhost:8080. Selecciona un proyecto y haz clic en **Open app**. Rivulet Claims está siempre activo en http://localhost:4177.

O ejecuta un solo agente de Streamlit sin Docker:

```bash
cd starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

## 📂 Explorar todas las plantillas

### 🧩 Agent Skills

*Otorga nuevas capacidades a tu agente de programación. Un comando para instalar, lenguaje natural para usar. Cada skill incluye código real y supera una puerta CI de seguridad y evaluación. Funciona con Claude Code, Codex, Cursor y otros agentes de programación. [Explorar todas las skills →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Encuentra cada proyecto paralelo que abandonaste, te explica por qué murió cada uno y te ayuda a terminar el que merece la pena retomar
*   [👁️ First Reader](agent_skills/first-reader/) - Simula lectores reales recorriendo tu borrador e informa dónde pierden el interés, dónde dejan de leer y qué recuerdan después, sin reescribir una sola palabra
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Comprueba si un diff creció más allá de su propósito declarado y recomienda qué mantener, dividir o justificar
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Reconstruye por qué existe un archivo o bloque de código a partir de su commit inicial, ediciones posteriores, cambios conjuntos y pistas de intención
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Analiza manifiestos de dependencias en busca de fijaciones de biblioteca estándar, backports obsoletos, entradas sin fijar, restricciones duplicadas y versiones retiradas
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Meta Loop con Claude Fable 5.1 como asesor, GPT-6 Astra como orquestador y Gemini 3.8 Flash como trabajador
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Optimiza automáticamente las skills de agentes usando Gemini y ADK

### 🌱 Agentes de IA iniciales

*Agentes de un solo archivo que funcionan solo con una clave API: un excelente punto de partida.*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - Convierte cualquier URL de blog en un episodio de pódcast narrado
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - Un equipo de agentes que te acompaña tras una ruptura
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Haz preguntas sobre cualquier archivo CSV o Excel en lenguaje natural
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - Análisis diagnóstico de radiografías y escáneres con Gemini
*   [😂 AI Meme Generator Agent (Navegador)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - Crea memes controlando un navegador real, no una API de imágenes
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - Prompt de entrada, pista MP3 de salida
*   [🛫 AI Travel Agent (Local y Nube)](starter_ai_agents/ai_travel_agent/) - Itinerarios de viaje personalizados día a día
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Un agente con monedero que paga por llamada los datos que necesita, sin claves API
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - Análisis de vídeo y búsqueda web en un solo agente
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Múltiples LLM responden y uno agrega la mejor respuesta
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Análisis bursátil en tiempo real impulsado por Grok
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Investigación temática multiagente con el OpenAI Agents SDK
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - Describe qué extraer y el agente realiza el scraping

### 🚀 Agentes de IA avanzados

*Agentes de estilo producción con herramientas, memoria y razonamiento en múltiples pasos.*

*   [🏚️ 🍌 AI Home Renovation Agent con Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - Fotos de tu espacio de entrada, plan de renovación y renders fotorrealistas de salida
*   [🧠 DevPulse AI - Multi-Agent Signal Intelligence](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Agrega y puntúa señales técnicas en un resumen diario de inteligencia
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - Investigación web exhaustiva con OpenAI Agents SDK y Firecrawl
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - Análisis multiagente de inversiones en startups con Gemini 3
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - Investigación multifase con conversaciones con estado e infografías generadas automáticamente
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - Análisis de mercado y recomendaciones estratégicas con investigación web en vivo
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Revisiones de arquitectura usando el razonamiento de DeepSeek R1 junto con Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Análisis personalizado de presupuesto, deudas y ahorros
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Borradores de guion e ideas de reparto a partir de un concepto cinematográfico de una línea
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Informes comparativos de acciones basados en datos de Yahoo Finance
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Convierte llamadas de resultados de YouTube en un espacio de análisis sincronizado con la reproducción
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Planes de dieta y entrenamiento adaptados a tus objetivos
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - Inteligencia de salida al mercado sobre lanzamientos de la competencia
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Cruza registros públicos para señalar instalaciones con inconsistencias
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Investiga, redacta y edita artículos sobre cualquier tema
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Un equipo coordinado de agentes para planes de apoyo al bienestar mental
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Contexto, información del sector y resúmenes estratégicos antes de entrar a la reunión
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Agentes que reescriben sus propios flujos de trabajo con EvoAgentX
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - Genera fichas competitivas de ventas en tiempo real
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - Selecciona tus fuentes de confianza en resúmenes y pódcasts generados
*   [🌐 Openwork - Open Browser Automation Agent](https://github.com/accomplish-ai/coworker) <sub>↗ externo</sub> - Agente de código abierto que opera un navegador real
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - Cada agente verificado, cada acción registrada en una pista de auditoría encadenada por hash

### 🛰️ Agentes siempre activos

*Agentes en segundo plano que se ejecutan según horarios o eventos, supervisan contextos cambiantes, deciden qué requiere atención y entregan proactivamente actualizaciones, artefactos o acciones.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Un explorador programado que envía un resumen diario clasificado a Slack o por correo electrónico
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Vigila los lanzamientos de dependencias y te informa sobre cambios incompatibles, funciones obsoletas, seguridad y versiones principales

### 🤝 Equipos multiagente

*Varios agentes colaborando para completar tareas complejas y multidisciplinares.*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Análisis estructurados de competidores elaborados a partir de sus propios sitios web
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - Un equipo de analistas financieros en 20 líneas de Python
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Conceptos completos de videojuegos creados por un enjambre de especialistas en diseño
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - Trabajo en equipo de agentes con enrutamiento y respaldo, construido sobre AG2
*   [👨‍⚖️ AI Legal Agent Team (Nube y Local)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Investigación, análisis de contratos y estrategia desde un equipo jurídico completo
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - Del cribado de currículums a la programación de entrevistas, de principio a fin
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - Búsqueda de propiedades, análisis de mercado y recomendaciones
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - Una agencia digital que define el alcance y planifica tu proyecto de software
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - Un claustro de agentes que diseña tu ruta completa de aprendizaje
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Haz una foto de un problema de programación y obtén una solución en un entorno aislado
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - Críticas de diseño de un panel de expertos impulsado por Gemini
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Comentarios sobre tu página de destino más una versión mejorada generada automáticamente
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Un itinerario completo de viaje elaborado por un equipo

### 🗣️ Agentes de IA de voz

*Agentes de entrada y salida de voz que utilizan API de voz en tiempo real.*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Audioguías autoguiadas según tu ubicación, intereses y ritmo
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Respuestas por voz basadas en tu propia documentación
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Recepción de reclamaciones por voz que redacta un expediente de Rivulet, observa los daños por cámara web y bosqueja el incidente
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - Haz preguntas sobre tus PDF y escucha las respuestas
*   [🎙️ OpenSource Voice Dictation Agent (clon de Wispr Flow)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ externo</sub> - Dictado de código abierto que escribe donde hablas

### 🖼️ UI generativa y frontends agénticos

*Agentes que renderizan componentes interactivos de interfaz, no solo texto: formularios, tarjetas, gráficos y planes editables.*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Un tablero kanban controlado por chat en el que tú y el agente trabajáis juntos
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Planes de presupuesto, ahorro y deudas presentados como tarjetas interactivas
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Describe un panel en el chat y los gráficos se ensamblan en un lienzo en vivo
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Describe una aplicación MCP y recibe una instancia en vivo en un entorno aislado
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - Aplicaciones MCP que renderizan interfaces interactivas reales, incluida búsqueda de vuelos
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Genera componentes shadcn listos para producción mediante chat
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Investigación donde cada llamada a herramienta se renderiza como una tarjeta de espacio de trabajo en vivo

### 🎮 Agentes autónomos de videojuegos

*Agentes que juegan de principio a fin: razonamiento, estrategia y acción.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1 escribe código PyGame y agentes de navegador lo ejecutan en vivo
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Agente Blancas contra Agente Negras con movimientos validados
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Dos LLM distintos se enfrentan jugada a jugada

### ♾️ Agentes de IA con MCP

*Agentes que se conectan a herramientas y datos externos mediante Model Context Protocol.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Controla un navegador real con lenguaje natural a través de MCP
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - Explora y analiza cualquier repositorio en lenguaje natural
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - Habla con tus páginas de Notion desde la terminal
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - Itinerarios creados con datos en vivo de Airbnb y Google Maps
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Agentes especialistas, cada uno conectado a su propio servidor MCP
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Conecta el function calling de OpenAI directamente con un servidor MCP remoto

### 📀 RAG (Generación Aumentada por Recuperación)

*Pipelines de recuperación, desde cadenas simples hasta arquitecturas agénticas y multifuente.*

*   [🔥 Agentic RAG con Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - RAG agéntico totalmente local con EmbeddingGemma y Llama 3.2
*   [🧐 Agentic RAG con Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - Observa el razonamiento paso a paso del agente mientras recupera información
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - Búsqueda agéntica sobre contenido de blogs, construida sobre LangGraph
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o responde desde tus PDF y recurre a la búsqueda web si es necesario
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - RAG gestionado: del almacén de datos al chat fundamentado en minutos
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Recuperación que se autoevalúa y reintenta antes de responder
*   [📎 Typed Agentic RAG con Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Respuestas validadas con citas exactas o rechazo cuando la evidencia es débil
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - Razonamiento local de DeepSeek sobre tus propios documentos
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Reescritura de consultas y respaldo web con Gemini Flash Thinking
*   [👀 Hybrid Search RAG (Nube)](rag_tutorials/hybrid_search_rag/) - Búsqueda por palabras clave y vectorial alimentando a Claude
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - Chatea con cualquier página web, totalmente sin conexión
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Búsqueda híbrida ejecutando todo en tu propia máquina
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Texto, PDF, imágenes, audio y vídeo respondidos con citas
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - Llama 3.2 y Qdrant, sin necesidad de claves API
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - Un servicio RAG de producción en menos de 50 líneas
*   [✨ RAG Agent con Cohere](rag_tutorials/rag_agent_cohere/) - Recuperación con Command R7B y respaldo de búsqueda web
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - El pipeline mínimo de recuperación, aplicado a la investigación farmacéutica
*   [📠 RAG con Database Routing](rag_tutorials/rag_database_routing/) - Dirige automáticamente cada pregunta a la base de datos adecuada
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Haz preguntas sobre imágenes y páginas PDF con Embed-4
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - Descubre de forma sistemática por qué falla tu pipeline RAG
*   [🕸️ Knowledge Graph RAG con citas](rag_tutorials/knowledge_graph_rag_citations/) - Respuestas multisalto con atribución de fuentes verificable

### 💾 Aplicaciones LLM con memoria

*Agentes y chatbots que recuerdan conversaciones y el estado del usuario entre sesiones.*

*   [💾 AI ArXiv Agent con memoria](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - Búsqueda de artículos que recuerda tus intereses de investigación
*   [🛩️ AI Travel Agent con memoria](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - Un asistente de viajes que recuerda tus preferencias
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - Chat con persistencia de sesión usando Llama 3
*   [📝 LLM App con memoria personalizada](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - Un chatbot que conserva el contexto entre conversaciones
*   [🗄️ Local ChatGPT Clone con memoria](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - Totalmente local, con memoria personal por usuario
*   [🧠 Aplicación Multi-LLM con memoria compartida](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - Diferentes modelos, una memoria de conversación compartida

### 💬 Chatea con X

*Convierte cualquier fuente de datos en una interfaz de chat.*

*   [💬 Chat con GitHub (GPT y Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - Cualquier repositorio respondido en 30 líneas de RAG
*   [📨 Chat con Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - Haz preguntas a tu bandeja de entrada
*   [📄 Chat con PDF (GPT y Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - El clásico, en 30 líneas de Python
*   [📚 Chat con artículos científicos (ArXiv) (GPT y Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - Explora arXiv de forma conversacional con GPT-4o
*   [📝 Chat con Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - Chatea con el archivo de cualquier boletín
*   [📽️ Chat con vídeos de YouTube](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - Haz preguntas a los vídeos a través de sus transcripciones

### 🎯 Herramientas de optimización de LLM

*Reduce el consumo de tokens, el tamaño del contexto y el coste de las API sin perder calidad.*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - Reduce los costes de API de LLM entre un 30 y un 60 % usando el formato TOON
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - Reduce los costes de API de LLM entre un 50 y un 90 %

### 🔧 Fine-tuning de LLM

*Recetas de fine-tuning de principio a fin para modelos de código abierto.*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - LoRA de 4 bits con Unsloth, compacto y legible
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Fine-tuning en 30 líneas, gratis en Colab

### 🧑‍🏫 Cursos intensivos sobre frameworks de agentes de IA

*Tutoriales en profundidad sobre los principales frameworks de agentes.*

*   [Curso intensivo de Google ADK](ai_agent_framework_crash_course/google_adk_crash_course/) - Agente inicial, salidas estructuradas, herramientas (integradas, de función, de terceros, MCP), memoria, callbacks, plugins y patrones multiagente. Agnóstico al modelo.
*   [Curso intensivo de OpenAI Agents SDK](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Agente inicial, function calling, salidas estructuradas, herramientas, memoria, evaluación, handoffs, orquestación en enjambre y lógica de enrutamiento.

---

<div align="center">

⭐ **[Dale una estrella al repositorio](https://github.com/parag2884/rivulet-llm-studio/stargazers)** para recibir avisos cuando se publiquen nuevas plantillas.

<sub>
<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=de">Deutsch</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=es">Español</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=fr">français</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=ja">日本語</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=ko">한국어</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=pt">Português</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=ru">Русский</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=zh">中文</a>
</sub>

<sub>Apache-2.0 · Consulta <a href="LICENSE">LICENSE</a> · Haz fork, publícalo, véndelo.</sub>

</div>
