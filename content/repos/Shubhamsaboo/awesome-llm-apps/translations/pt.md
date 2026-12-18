<div align="center">

# Awesome LLM Apps

**Mais de 100 agentes de IA, Agent Skills e aplicativos RAG de código aberto. Construídos à mão, testados de ponta a ponta, licença Apache-2.0.**

Clone, publique, venda — 100% gratuito e de código aberto

Funciona com Claude, Gemini, GPT, DeepSeek, Llama, Qwen e outros modelos de código aberto.

**[Tutoriais passo a passo no Unwind AI](https://www.theunwindai.com)** · **[Início rápido](#-run-one-now)** · **[Explorar todos os modelos](#-browse-all-templates)**


<a href="https://trendshift.io/repositories/9876" target="_blank">
  <img src="https://trendshift.io/api/badge/repositories/9876" width="220" alt="Destaque no Trendshift como o repositório nº 1 do dia">
</a>

<br>

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard: um agente que faz a autópsia dos seus projetos paralelos abandonados"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team: sinistros por voz resolvidos em tempo real"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent: registros públicos cruzados em detalhes"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills: skills que se reescrevem com base em avaliações"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/openbot-pr-review-team.png" alt="OpenBot Proactive AI Agent: testa cada novo pull request por conta própria"></a>
      <sub><b>OpenBot Proactive AI Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent: lê o Hacker News enquanto você dorme"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 Execute um agora

Dê uma nova skill ao seu agente de programação em 10 segundos:

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

Depois pergunte a ele: *"por que eu nunca termino meus projetos paralelos?"*

Ou clone e execute qualquer agente em 30 segundos:

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

> 📬 Novos modelos são publicados toda semana. [Receba na sua caixa de entrada pelo Unwind AI](https://www.theunwindai.com).

## 📂 Explorar todos os modelos

### 🧩 Agent Skills

*Dê novas habilidades ao seu agente de programação. Um comando para instalar, linguagem natural para usar. Cada skill entrega código real e passa por uma barreira de CI de segurança e avaliação. Funciona com Claude Code, Codex, Cursor e outros agentes de programação. [Explorar todas as skills →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Encontra todos os projetos paralelos que você abandonou, explica por que cada um morreu e ajuda a concluir o que vale a pena retomar
*   [👁️ First Reader](agent_skills/first-reader/) - Simula leitores reais percorrendo seu rascunho e relata onde perdem o interesse, onde param de ler e do que se lembram depois, sem reescrever uma única palavra
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Verifica se um diff cresceu além da intenção declarada e recomenda o que manter, dividir ou justificar
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Reconstrói por que um arquivo ou trecho de código existe a partir do commit inicial, edições posteriores, alterações conjuntas e pistas de intenção
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Analisa um manifesto de dependências em busca de fixações da biblioteca padrão, backports obsoletos, entradas sem versão fixa, restrições duplicadas e versões removidas
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Meta-loop com Claude Fable 5.1 como consultor, GPT-6 Astra como orquestrador e Gemini 3.8 Flash como executor
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - Transforma um áudio livre de ideias em um resumo objetivo, isolando as suposições do modelo e sinalizando suas mudanças de direção
*   [🧾 Notary](agent_skills/notary/) - Faz seu agente mostrar um recibo verificável para cada número que ele relata, para que um dado obsoleto ou inventado nunca chegue ao seu resumo
*   [📨 Shift Brief](agent_skills/shift-brief/) - Entrega uma subtarefa a um colega de laboratório como um pacote com o qual o agente dele pode começar sozinho, verificado quanto a arquivos ausentes e segredos vazados antes do envio
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Otimiza automaticamente Agent Skills usando Gemini e ADK
*   [🔤 Arabic Text Doctor](agent_skills/arabic-text-doctor/) - Verifica o texto árabe em busca de problemas ocultos de codificação, pontuação e dígitos (formas de apresentação de PDF, letras persas semelhantes, tatweel, controles bidi) e aplica apenas correções mecânicas seguras

### 🔌 Plugins para Agentes de Programação

*Plugins completos que reúnem servidores MCP, Agent Skills e CLIs para Antigravity, Claude Code, Codex e Cursor.*

*   [🎬 Open Capture](plugins/open-capture/) - Permita que seu agente de programação grave alterações de UI, edite-as em vídeos de demonstração nítidos ou comparações Antes/Depois com ocultação de privacidade e deixe tudo pronto para seu PR

### 🛠️ Aplicativos e ferramentas independentes

*Aplicativos web independentes, ferramentas criativas, extensões de navegador e playbooks de agentes para fluxos de trabalho do dia a dia.*

*   [✏️ ExcaliFlow - Diagramas desenhados à mão com fluxos animados ao vivo e MCP App](advanced_llm_apps/excaliflow/) - Esboce arquiteturas de sistemas e fluxos de agentes de IA em um estúdio independente ou como um MCP App interativo para clientes compatíveis com MCP Apps
*   [🪡 Needle - Uma nova forma de encontrar](advanced_llm_apps/needle/) - Pesquise páginas web por significado e destaque a frase-fonte mais forte usando uma extensão do Chrome com tecnologia TypeSafe Jev
*   [🌀 Ripple - Mude uma coisa, descubra o que mais precisa mudar](advanced_llm_apps/ripple/) - Encontre inconsistências relacionadas e sugestões de correção enquanto edita um Google Doc, usando TypeSafe Jev e Gemini
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - Entregue um único arquivo a um agente de programação e ele substitui a tela inicial cheia de anúncios da sua Smart TV pelas suas próprias fotos

### 🌱 Agentes de IA iniciais

*Agentes em arquivo único que funcionam apenas com uma chave de API — um ótimo ponto de partida.*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - Transforme qualquer URL de blog em um episódio de podcast narrado
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - Uma equipe de agentes que ajuda você a atravessar o período pós-término
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Faça perguntas em linguagem natural sobre qualquer arquivo CSV ou Excel
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - Análise diagnóstica de raios X e exames de imagem com Gemini
*   [😂 AI Meme Generator Agent (Browser)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - Cria memes controlando um navegador real, e não uma API de imagens
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - Prompt na entrada, faixa MP3 na saída
*   [🛫 AI Travel Agent (Local & Cloud)](starter_ai_agents/ai_travel_agent/) - Roteiros de viagem personalizados dia a dia
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Um agente com carteira que paga por chamada pelos dados de que precisa — sem chaves de API
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - Análise de vídeo combinada com busca na web em um único agente
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Vários LLMs respondem e um agrega a melhor resposta
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Análise de ações em tempo real com tecnologia Grok
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Pesquisa de temas multiagente com o OpenAI Agents SDK
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - Descreva o que extrair e o agente faz o scraping

### 🚀 Agentes de IA avançados

*Agentes em estilo de produção com ferramentas, memória e raciocínio em múltiplas etapas.*

*   [🏚️ 🍌 AI Home Renovation Agent with Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - Fotos do seu espaço na entrada, plano de reforma e renderizações fotorrealistas na saída
*   [🧠 DevPulse AI - Inteligência de sinais multiagente](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Agrega e pontua sinais técnicos em um resumo diário de inteligência
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - Pesquisa abrangente na web com OpenAI Agents SDK e Firecrawl
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - Análise multiagente de investimento em startups com Gemini 3
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - Pesquisa multifase com conversas com estado e infográficos gerados automaticamente
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - Análise de mercado e recomendações estratégicas com pesquisa web ao vivo
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Revisões de arquitetura usando raciocínio DeepSeek R1 com Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Análise personalizada de orçamento, dívidas e poupança
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Rascunhos de roteiro e ideias de elenco a partir de um conceito de filme em uma linha
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Relatórios comparativos de ações baseados em dados do Yahoo Finance
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Transforma teleconferências de resultados no YouTube em um espaço de análise sincronizado com a reprodução
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Planos personalizados de dieta e treino com base nos seus objetivos
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - Inteligência de go-to-market sobre lançamentos de concorrentes
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Cruza registros públicos para sinalizar estabelecimentos com inconsistências
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Pesquisa, escreve e edita artigos sobre qualquer assunto
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Uma equipe coordenada de agentes para planos de apoio ao bem-estar mental
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Contexto, insights do setor e briefings estratégicos antes de entrar na reunião
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Agentes que reescrevem seus próprios fluxos de trabalho com EvoAgentX
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - Gera battle cards competitivos de vendas em tempo real
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - Seleciona suas fontes confiáveis para gerar resumos e podcasts
*   [🌐 Openwork - Agente aberto de automação de navegador](https://github.com/accomplish-ai/coworker) <sub>↗ externo</sub> - Agente de código aberto que opera um navegador real
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - Cada agente verificado, cada ação registrada em uma trilha de auditoria encadeada por hash

### 🛰️ Agentes sempre ativos (Always-on)

*Agentes em segundo plano que rodam por agendamento ou eventos, monitoram mudanças de contexto, decidem o que precisa de atenção e entregam proativamente atualizações, artefatos ou ações.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Um agente agendado que envia um resumo diário ranqueado para o Slack ou por e-mail
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Monitora lançamentos de dependências e avisa sobre alterações incompatíveis, recursos obsoletos, segurança e novas versões principais

### 🤝 Equipes multiagente

*Vários agentes colaborando para realizar tarefas complexas e multidisciplinares.*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Análises estruturadas de concorrentes criadas a partir dos próprios sites deles
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - Uma equipe de analistas financeiros em 20 linhas de Python
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Conceitos completos de jogos criados por um enxame de especialistas em design
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - Trabalho em equipe de agentes com roteamento e fallback, construído com AG2
*   [👨‍⚖️ AI Legal Agent Team (Cloud & Local)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Pesquisa, análise de contratos e estratégia com uma equipe jurídica completa
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - Da triagem de currículos ao agendamento de entrevistas, de ponta a ponta
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - Busca de imóveis, análise de mercado e recomendações
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - Uma agência digital que define o escopo e planeja seu projeto de software
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - Um corpo docente de agentes que monta sua trilha completa de aprendizado
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Tire uma foto de um problema de programação e receba uma solução em sandbox
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - Críticas de design de um painel de especialistas com tecnologia Gemini
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Feedback de landing pages mais uma versão aprimorada gerada automaticamente
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Um roteiro completo de viagem elaborado por uma equipe
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - Três fornecedores revisam o mesmo diff às cegas e depois debatem anonimamente
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - Uma equipe Google ADK no Gemini que clona e testa os novos PRs do seu repositório toda semana, no OpenBot

### 🗣️ Agentes de IA por voz

*Agentes com entrada e saída de voz usando APIs de voz em tempo real.*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Tours em áudio autoguiados conforme sua localização, interesses e ritmo
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Respostas por voz baseadas na sua própria documentação
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Registro de sinistros por voz no Gemini 3.8 Live que escreve um caderno de campo, examina danos pela webcam e esboça o incidente
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - Faça perguntas aos seus PDFs e ouça as respostas
*   [🎙️ Agente de ditado por voz open source (clone do Wispr Flow)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ externo</sub> - Ditado open source que digita onde você fala

### 🖼️ UI generativa e frontends agênticos

*Agentes que renderizam componentes interativos de interface, não apenas texto: formulários, cartões, gráficos e planos editáveis.*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Um quadro kanban controlado por chat onde você e o agente trabalham juntos
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Planos de orçamento, poupança e dívidas exibidos como cartões interativos
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Descreva um dashboard no chat e os gráficos se montam em uma tela ao vivo
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Descreva um MCP app e receba uma instância ao vivo em sandbox
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - MCP apps que renderizam UI interativa real, incluindo busca de voos
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Converse no chat para gerar componentes shadcn prontos para produção
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Pesquisa em que cada chamada de ferramenta aparece como um cartão ao vivo

### 🎮 Agentes autônomos de jogos

*Agentes que jogam de ponta a ponta: raciocínio, estratégia e ação.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1 escreve código PyGame e agentes de navegador o executam ao vivo
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Agente Brancas contra Agente Pretas com jogadas validadas
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Dois LLMs diferentes duelam jogada a jogada

### ♾️ Agentes de IA com MCP

*Agentes que se conectam a ferramentas e dados externos via Model Context Protocol.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Controle um navegador real com linguagem natural via MCP
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - Explore e analise qualquer repositório em linguagem natural
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - Converse com suas páginas do Notion pelo terminal
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - Roteiros criados com dados ao vivo do Airbnb e Google Maps
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Agentes especialistas, cada um conectado ao seu próprio servidor MCP
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Conecte o function calling da OpenAI diretamente a um servidor MCP remoto
*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - Veja o que uma atualização quebra a partir da documentação de bibliotecas e repositórios GitHub via MCP
*   [✏️ ExcaliFlow MCP App](advanced_llm_apps/excaliflow/) - Diagramas de arquitetura animados desenhados à mão renderizados diretamente em qualquer cliente compatível com MCP Apps (Claude, ChatGPT, Antigravity, VS Code etc.)

### 📀 RAG (Retrieval Augmented Generation)

*Pipelines de recuperação, de cadeias simples a arquiteturas agênticas e multifonte.*

*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - RAG agêntico totalmente local com EmbeddingGemma e Llama 3.2
*   [🧐 Agentic RAG with Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - Acompanhe o raciocínio passo a passo do agente durante a recuperação
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - Busca agêntica em conteúdo de blogs, construída com LangGraph
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o responde com base nos seus PDFs e recorre à busca na web quando necessário
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - RAG gerenciado: do datastore ao chat fundamentado em minutos
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Recuperação que se autoavalia e tenta novamente antes de responder
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Respostas validadas com citações exatas, ou recusa quando as evidências são fracas
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - Raciocínio local do DeepSeek sobre seus próprios documentos
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Reescrita de consultas e fallback web com Gemini Flash Thinking
*   [👀 Hybrid Search RAG (Cloud)](rag_tutorials/hybrid_search_rag/) - Busca por palavras-chave mais busca vetorial alimentando o Claude
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - Converse com qualquer página web, totalmente offline
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Busca híbrida com tudo rodando na sua máquina
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Texto, PDFs, imagens, áudio e vídeo respondidos com citações
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - Llama 3.2 e Qdrant, sem necessidade de chaves de API
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - Um serviço RAG de produção em menos de 50 linhas
*   [✨ RAG Agent with Cohere](rag_tutorials/rag_agent_cohere/) - Recuperação Command R7B com fallback para busca na web
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - O pipeline mínimo de recuperação, aplicado à pesquisa farmacêutica
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - Roteia automaticamente cada pergunta para o banco de dados certo
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Faça perguntas sobre imagens e páginas de PDF com Embed-4
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - Detecte citações com ano errado e entradas sem respaldo recalculando as respostas do LLM a partir das células do PDF
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - Descubra sistematicamente por que seu pipeline RAG está errando
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - Respostas multi-hop com atribuição verificável de fontes

### 💾 Aplicativos LLM com memória

*Agentes e chatbots que lembram conversas e o estado do usuário entre sessões.*

*   [💾 AI ArXiv Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - Busca de artigos que lembra seus interesses de pesquisa
*   [🛩️ AI Travel Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - Um assistente de viagem que lembra suas preferências
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - Chat persistente entre sessões com Llama 3
*   [📝 LLM App with Personalized Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - Um chatbot que mantém contexto entre conversas
*   [🗄️ Local ChatGPT Clone with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - Totalmente local, com memória pessoal por usuário
*   [🧠 Multi-LLM Application with Shared Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - Modelos diferentes compartilhando uma única memória de conversa

### 💬 Converse com X

*Transforme qualquer fonte de dados em uma interface de chat.*

*   [💬 Chat with GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - Qualquer repositório respondido em 30 linhas de RAG
*   [📨 Chat with Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - Faça perguntas à sua caixa de entrada
*   [📄 Chat with PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - O clássico, em 30 linhas de Python
*   [📚 Chat with Research Papers (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - Explore o arXiv por conversa com GPT-4o
*   [📝 Chat with Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - Converse com o arquivo de qualquer newsletter
*   [📽️ Chat with YouTube Videos](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - Faça perguntas a vídeos usando suas transcrições

### 🎯 Ferramentas de otimização de LLM

*Reduza o consumo de tokens, o tamanho do contexto e os custos de API sem perder qualidade.*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - Reduza os custos de API de LLM em 30–60% usando o formato TOON
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - Reduza os custos de API de LLM em 50–90%

### 🔧 Fine-tuning de LLM

*Receitas de fine-tuning de ponta a ponta para modelos de código aberto.*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - LoRA de 4 bits com Unsloth, enxuto e legível
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Fine-tuning em 30 linhas, grátis no Colab

### 🧑‍🏫 Cursos intensivos de frameworks de agentes de IA

*Tutoriais aprofundados sobre os principais frameworks de agentes.*

*   [Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - Agente inicial, saídas estruturadas, ferramentas (integradas, funções, terceiros, MCP), memória, callbacks, plugins e padrões multiagente. Agnóstico a modelos.
*   [OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Agente inicial, function calling, saídas estruturadas, ferramentas, memória, avaliação, handoffs, orquestração em enxame e lógica de roteamento.

---

<div align="center">

⭐ **[Dê uma estrela no repositório](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)** para ser notificado quando novos modelos forem lançados.

<sub>
<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=de">Deutsch</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=es">Español</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=fr">français</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=ja">日本語</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=ko">한국어</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=pt">Português</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=ru">Русский</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=zh">中文</a>
</sub>

<sub>Apache-2.0 · Veja <a href="LICENSE">LICENSE</a> · Faça fork, publique, venda.</sub>

</div>
