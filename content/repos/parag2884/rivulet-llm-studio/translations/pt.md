<div align="center">

# Rivulet LLM Studio

**Uma galeria dockerizada de agentes LLM, acompanhada de um painel que abre qualquer projeto com um clique.**

Funciona com Azure OpenAI, Claude, Gemini, GPT e modelos locais.

**[Início rápido](#-run-one-now)** · **[Explorar todos os templates](#-browse-all-templates)**

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard: um agente que faz a autópsia dos seus projetos paralelos abandonados"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team: sinistros de seguro por voz resolvidos em tempo real"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent: registros públicos submetidos a verificação cruzada"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills: skills que se reescrevem com base em avaliações"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent"><img src="docs/gallery/ai-home-renovation.png" alt="AI Home Renovation Agent: foto na entrada, redesign fotorrealista na saída"></a>
      <sub><b>AI Home Renovation Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent: lê o Hacker News enquanto você dorme"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 Execute um agora

Painel do Studio (todos os projetos, Docker):

```bash
git clone https://github.com/parag2884/rivulet-llm-studio.git
cd rivulet-llm-studio
docker compose up --build
```

Abra http://localhost:8080. Selecione um projeto e clique em **Open app**. O Rivulet Claims está sempre ativo em http://localhost:4177.

Ou execute um único agente Streamlit sem Docker:

```bash
cd starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

## 📂 Explorar todos os templates

### 🧩 Agent Skills

*Dê novas habilidades ao seu agente de programação. Um comando para instalar, linguagem natural para usar. Cada skill entrega código real e passa por um gate de CI de segurança e avaliação. Funciona com Claude Code, Codex, Cursor e outros agentes de programação. [Explorar todas as skills →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Encontra todos os projetos paralelos que você abandonou, explica por que cada um parou e ajuda a concluir aquele que vale a pena retomar
*   [👁️ First Reader](agent_skills/first-reader/) - Simula leitores reais lendo seu rascunho e informa onde perdem o interesse, onde param de ler e do que se lembram depois, sem reescrever uma única palavra
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Verifica se um diff cresceu além da intenção declarada e recomenda o que manter, dividir ou justificar
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Reconstrói por que um arquivo ou trecho de código existe a partir do commit inicial, edições posteriores, alterações conjuntas e pistas de intenção
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Verifica manifestos de dependências em busca de versões fixadas da biblioteca padrão, backports obsoletos, entradas sem versão fixa, restrições duplicadas e versões retiradas
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Meta Loop com Claude Fable 5.1 como consultor, GPT-6 Astra como orquestrador e Gemini 3.8 Flash como executor
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Otimiza automaticamente skills de agentes usando Gemini e ADK

### 🌱 Agentes de IA iniciais

*Agentes de arquivo único que rodam apenas com uma chave de API — um ótimo ponto de partida.*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - Transforme qualquer URL de blog em um episódio de podcast narrado
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - Uma equipe de agentes que ajuda você a superar o pós-término
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Faça perguntas sobre qualquer arquivo CSV ou Excel em linguagem natural
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - Análise diagnóstica de radiografias e exames de imagem com Gemini
*   [😂 AI Meme Generator Agent (Navegador)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - Cria memes controlando um navegador real, não uma API de imagens
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - Prompt na entrada, faixa MP3 na saída
*   [🛫 AI Travel Agent (Local e Nuvem)](starter_ai_agents/ai_travel_agent/) - Roteiros de viagem personalizados dia a dia
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Um agente com carteira que paga por chamada pelos dados de que precisa — sem chaves de API
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - Análise de vídeo e busca na web em um único agente
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Vários LLMs respondem e um agrega a melhor resposta
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Análise de ações em tempo real com tecnologia Grok
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Pesquisa multiagente de tópicos com o OpenAI Agents SDK
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - Descreva o que extrair e o agente faz o scraping

### 🚀 Agentes de IA avançados

*Agentes prontos para produção com ferramentas, memória e raciocínio em múltiplas etapas.*

*   [🏚️ 🍌 AI Home Renovation Agent com Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - Fotos do seu ambiente na entrada, plano de reforma e renderizações fotorrealistas na saída
*   [🧠 DevPulse AI - Multi-Agent Signal Intelligence](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Agrega e pontua sinais técnicos em um resumo diário de inteligência
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - Pesquisa abrangente na web com OpenAI Agents SDK e Firecrawl
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - Análise multiagente de investimento em startups com Gemini 3
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - Pesquisa multifásica com conversas com estado e infográficos gerados automaticamente
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - Análise de mercado e recomendações estratégicas com pesquisa web ao vivo
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Revisões de arquitetura usando raciocínio do DeepSeek R1 combinado com Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Análise personalizada de orçamento, dívidas e poupança
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Rascunhos de roteiro e ideias de elenco a partir de um conceito de filme em uma linha
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Relatórios comparativos de ações baseados em dados do Yahoo Finance
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Transforma teleconferências de resultados do YouTube em um espaço de análise sincronizado com a reprodução
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Planos sob medida de alimentação e treino a partir dos seus objetivos
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - Inteligência de go-to-market sobre lançamentos de concorrentes
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Cruza registros públicos para sinalizar instalações com inconsistências
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Pesquisa, redige e edita artigos sobre qualquer assunto
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Uma equipe coordenada de agentes para planos de apoio ao bem-estar mental
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Contexto, insights do setor e resumos estratégicos antes de entrar na reunião
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Agentes que reescrevem seus próprios fluxos de trabalho com EvoAgentX
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - Gera battle cards competitivos de vendas em tempo real
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - Faz curadoria das suas fontes confiáveis em resumos e podcasts gerados
*   [🌐 Openwork - Open Browser Automation Agent](https://github.com/accomplish-ai/coworker) <sub>↗ externo</sub> - Agente open-source que opera um navegador real
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - Cada agente verificado, cada ação registrada em uma trilha de auditoria encadeada por hash

### 🛰️ Agentes sempre ativos

*Agentes em segundo plano executados por agendamento ou eventos, monitorando contextos em mudança, decidindo o que exige atenção e entregando proativamente atualizações, artefatos ou ações.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Um batedor agendado que envia um resumo diário ranqueado para o Slack ou e-mail
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Monitora lançamentos de dependências e informa sobre mudanças incompatíveis, recursos obsoletos, segurança e versões principais

### 🤝 Equipes multiagente

*Vários agentes colaborando para realizar tarefas complexas e multidisciplinares.*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Análises estruturadas de concorrentes elaboradas diretamente a partir de seus sites
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - Uma equipe de analistas financeiros em 20 linhas de Python
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Conceitos completos de jogos criados por um enxame de especialistas em design
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - Trabalho em equipe de agentes com roteamento e fallback, construído com AG2
*   [👨‍⚖️ AI Legal Agent Team (Nuvem e Local)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Pesquisa, análise de contratos e estratégia com uma bancada jurídica completa
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - Da triagem de currículos ao agendamento de entrevistas, de ponta a ponta
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - Busca de imóveis, análise de mercado e recomendações
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - Uma agência digital que define o escopo e planeja seu projeto de software
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - Um corpo docente de agentes que monta sua trilha completa de aprendizado
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Tire uma foto de um problema de programação e receba uma solução em sandbox
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - Críticas de design de um painel de especialistas com Gemini
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Feedback de landing page mais uma versão aprimorada gerada automaticamente
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Um roteiro completo de viagem elaborado por uma equipe

### 🗣️ Agentes de IA por voz

*Agentes de entrada e saída de voz que utilizam APIs de voz em tempo real.*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Tours em áudio autoguiados conforme sua localização, interesses e ritmo
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Respostas por voz fundamentadas na sua própria documentação
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Registro de sinistros por voz que gera um arquivo Rivulet, analisa danos pela webcam e esboça o incidente
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - Faça perguntas aos seus PDFs e ouça as respostas
*   [🎙️ OpenSource Voice Dictation Agent (clone do Wispr Flow)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ externo</sub> - Ditado open-source que digita onde você fala

### 🖼️ UI generativa e frontends agênticos

*Agentes que renderizam componentes interativos de interface, não apenas texto: formulários, cartões, gráficos e planos editáveis.*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Um quadro kanban orientado por chat onde você e o agente trabalham juntos
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Planos de orçamento, poupança e dívidas renderizados como cartões interativos
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Descreva um painel no chat e os gráficos são montados em uma tela ao vivo
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Descreva um aplicativo MCP e receba uma instância ao vivo em sandbox
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - Aplicativos MCP que renderizam UI interativa real, incluindo busca de voos
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Converse para gerar componentes shadcn prontos para produção
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Pesquisa em que cada chamada de ferramenta aparece como um cartão ao vivo no workspace

### 🎮 Agentes autônomos de jogos

*Agentes que jogam de ponta a ponta: raciocínio, estratégia e ação.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1 escreve código PyGame e agentes de navegador executam ao vivo
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Agente Brancas contra Agente Pretas com lances validados
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Dois LLMs diferentes duelam jogada por jogada

### ♾️ Agentes de IA com MCP

*Agentes que se conectam a ferramentas e dados externos via Model Context Protocol.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Controle um navegador real com linguagem natural via MCP
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - Explore e analise qualquer repositório em linguagem natural
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - Converse com suas páginas do Notion pelo terminal
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - Roteiros criados com dados ao vivo do Airbnb e Google Maps
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Agentes especialistas, cada um conectado ao seu próprio servidor MCP
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Conecte o function calling da OpenAI diretamente a um servidor MCP remoto

### 📀 RAG (Geração Aumentada por Recuperação)

*Pipelines de recuperação, desde cadeias simples até arquiteturas agênticas e multifonte.*

*   [🔥 Agentic RAG com Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - RAG agêntico totalmente local com EmbeddingGemma e Llama 3.2
*   [🧐 Agentic RAG com Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - Acompanhe o raciocínio passo a passo do agente durante a recuperação
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - Busca agêntica em conteúdo de blogs, construída com LangGraph
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o responde a partir dos seus PDFs e recorre à busca na web quando necessário
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - RAG gerenciado: do repositório de dados ao chat fundamentado em minutos
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Recuperação que se autoavalia e tenta novamente antes de responder
*   [📎 Typed Agentic RAG com Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Respostas validadas com citações exatas ou recusa quando as evidências são fracas
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - Raciocínio local do DeepSeek sobre seus próprios documentos
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Reescrita de consultas e fallback na web com Gemini Flash Thinking
*   [👀 Hybrid Search RAG (Nuvem)](rag_tutorials/hybrid_search_rag/) - Busca por palavras-chave e vetorial alimentando o Claude
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - Converse com qualquer página web, totalmente offline
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Busca híbrida com tudo rodando na sua própria máquina
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Texto, PDFs, imagens, áudio e vídeo respondidos com citações
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - Llama 3.2 e Qdrant, sem precisar de chaves de API
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - Um serviço RAG de produção em menos de 50 linhas
*   [✨ RAG Agent com Cohere](rag_tutorials/rag_agent_cohere/) - Recuperação com Command R7B e fallback para busca na web
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - O pipeline mínimo de recuperação, aplicado à pesquisa farmacêutica
*   [📠 RAG com Database Routing](rag_tutorials/rag_database_routing/) - Encaminha automaticamente cada pergunta para o banco de dados certo
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Faça perguntas sobre imagens e páginas de PDF com Embed-4
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - Descubra de forma sistemática por que seu pipeline RAG está errando
*   [🕸️ Knowledge Graph RAG com citações](rag_tutorials/knowledge_graph_rag_citations/) - Respostas em múltiplos saltos com atribuição de fontes verificável

### 💾 Aplicações LLM com memória

*Agentes e chatbots que lembram conversas e o estado do usuário entre sessões.*

*   [💾 AI ArXiv Agent com memória](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - Busca de artigos que lembra seus interesses de pesquisa
*   [🛩️ AI Travel Agent com memória](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - Um assistente de viagens que lembra suas preferências
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - Chat com persistência de sessão usando Llama 3
*   [📝 LLM App com memória personalizada](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - Um chatbot que mantém o contexto entre conversas
*   [🗄️ Local ChatGPT Clone com memória](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - Totalmente local, com memória pessoal por usuário
*   [🧠 Aplicação Multi-LLM com memória compartilhada](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - Modelos diferentes, uma memória de conversa compartilhada

### 💬 Converse com X

*Transforme qualquer fonte de dados em uma interface de chat.*

*   [💬 Chat com GitHub (GPT e Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - Qualquer repositório respondido em 30 linhas de RAG
*   [📨 Chat com Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - Faça perguntas à sua caixa de entrada
*   [📄 Chat com PDF (GPT e Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - O clássico, em 30 linhas de Python
*   [📚 Chat com artigos científicos (ArXiv) (GPT e Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - Explore o arXiv de forma conversacional com GPT-4o
*   [📝 Chat com Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - Converse com o arquivo de qualquer newsletter
*   [📽️ Chat com vídeos do YouTube](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - Faça perguntas a vídeos por meio de suas transcrições

### 🎯 Ferramentas de otimização de LLM

*Reduza o uso de tokens, o tamanho do contexto e os custos de API sem perder qualidade.*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - Reduza custos de API de LLM em 30–60% usando o formato TOON
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - Reduza custos de API de LLM em 50–90%

### 🔧 Fine-tuning de LLM

*Receitas de fine-tuning de ponta a ponta para modelos open-source.*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - LoRA de 4 bits com Unsloth, compacto e legível
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Fine-tuning em 30 linhas, grátis no Colab

### 🧑‍🏫 Cursos intensivos de frameworks de agentes de IA

*Tutoriais aprofundados sobre os principais frameworks de agentes.*

*   [Curso intensivo de Google ADK](ai_agent_framework_crash_course/google_adk_crash_course/) - Agente inicial, saídas estruturadas, ferramentas (integradas, funções, terceiros, MCP), memória, callbacks, plugins e padrões multiagente. Agnóstico a modelos.
*   [Curso intensivo de OpenAI Agents SDK](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Agente inicial, function calling, saídas estruturadas, ferramentas, memória, avaliação, handoffs, orquestração em enxame e lógica de roteamento.

---

<div align="center">

⭐ **[Dê uma estrela ao repositório](https://github.com/parag2884/rivulet-llm-studio/stargazers)** para ser notificado quando novos templates forem lançados.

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

<sub>Apache-2.0 · Consulte <a href="LICENSE">LICENSE</a> · Faça fork, publique, venda.</sub>

</div>
