<a id="readme-top"></a>

<!-- [![Contributors][contributors-shield]][contributors-url] -->
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
<!-- [![LinkedIn][linkedin-shield]][linkedin-url] -->


<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/HariHaranDFX/open-notebook">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">Open Notebook</h3>

  <p align="center">
    Uma alternativa de código aberto focada em privacidade ao Notebook LM do Google!
    <br /><strong>Junte-se ao nosso <a href="https://discord.gg/37XJPXfz2w">servidor do Discord</a> para obter ajuda, compartilhar ideias de fluxo de trabalho e sugerir recursos!</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>Conheça nosso site »</strong></a>
    <br />
    <br />
    <a href="docs/0-START-HERE/index.md">📚 Introdução</a>
    ·
    <a href="docs/3-USER-GUIDE/index.md">📖 Guia do Usuário</a>
    ·
    <a href="docs/2-CORE-CONCEPTS/index.md">✨ Recursos</a>
    ·
    <a href="docs/1-INSTALLATION/index.md">🚀 Implantação</a>
  </p>
</div>

<p align="center">
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="Open Notebook | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/HariHaranDFX/open-notebook">Deutsch</a> | 
  <a href="https://zdoc.app/es/HariHaranDFX/open-notebook">Español</a> | 
  <a href="https://zdoc.app/fr/HariHaranDFX/open-notebook">français</a> | 
  <a href="https://zdoc.app/ja/HariHaranDFX/open-notebook">日本語</a> | 
  <a href="https://zdoc.app/ko/HariHaranDFX/open-notebook">한국어</a> | 
  <a href="https://zdoc.app/pt/HariHaranDFX/open-notebook">Português</a> | 
  <a href="https://zdoc.app/ru/HariHaranDFX/open-notebook">Русский</a> | 
  <a href="https://zdoc.app/zh/HariHaranDFX/open-notebook">中文</a>
</div>

## Uma alternativa privada, multi-modelo, 100% local e completa ao Notebook LM

![New Notebook](docs/assets/asset_list.png)

Num mundo dominado pela Inteligência Artificial, ter a capacidade de pensar 🧠 e adquirir novos conhecimentos 💡 é uma habilidade que não deve ser um privilégio para poucos, nem restrita a um único provedor.

**O open-notebook capacita você a:**
- 🔒 **Controle seus dados** - Mantenha sua pesquisa privada e segura
- 🤖 **Escolha seus modelos de IA** - Suporte para mais de 18 provedores, incluindo OpenAI, Anthropic, Ollama, LM Studio e muito mais
- 📚 **Organize conteúdo multimodal** - PDFs, vídeos, áudio, páginas da web e muito mais
- 🎙️ **Gere podcasts profissionais** - Geração avançada de podcasts com vários locutores
- 🔍 **Pesquise de forma inteligente** - Pesquisa de texto completo e vetorial em todo o seu conteúdo
- 💬 **Converse com contexto** - Conversas de IA alimentadas pela sua pesquisa
- 🌐 **Interface multilíngue** - Suporte a inglês, português, chinês (simplificado e tradicional), japonês, russo e bengali

Saiba mais sobre nosso projeto em [https://www.open-notebook.ai](https://www.open-notebook.ai)

---

## 🆚 Open Notebook vs Google Notebook LM

| Recurso | Open Notebook | Google Notebook LM | Vantagem |
|---------|---------------|--------------------|----------|
| **Privacidade e Controle** | Auto-hospedado, seus dados | Apenas nuvem do Google | Soberania completa de dados |
| **Escolha de Provedor de IA** | Mais de 18 provedores (OpenAI, Anthropic, Ollama, LM Studio, etc.) | Apenas modelos do Google | Flexibilidade e otimização de custos |
| **Locutores de Podcast** | 1 a 4 locutores com perfis personalizados | Apenas 2 locutores | Flexibilidade extrema |
| **Transformações de Conteúdo** | Personalizadas e nativas | Opções limitadas | Poder de processamento ilimitado |
| **Acesso à API** | API REST completa | Sem API | Automação completa |
| **Implantação** | Docker, nuvem ou local | Hospedado exclusivamente pelo Google | Implante em qualquer lugar |
| **Citações** | Referências básicas (serão melhoradas) | Abrangentes com fontes | Integridade de pesquisa |
| **Personalização** | Código aberto, totalmente personalizável | Sistema fechado | Extensibilidade ilimitada |
| **Custo** | Pague apenas pelo uso de IA | Nível gratuito + Assinatura mensal | Transparente e controlável |

**Por que escolher o Open Notebook?**
- 🔒 **Privacidade em Primeiro Lugar**: Sua pesquisa sensível permanece totalmente privada
- 💰 **Controle de Custos**: Escolha provedores de IA mais baratos ou execute localmente com o Ollama
- 🎙️ **Melhores Podcasts**: Controle total do roteiro e flexibilidade de vários locutores versus o formato limitado de aprofundamento com 2 locutores
- 🔧 **Personalização Ilimitada**: Modifique, estenda e integre conforme necessário
- 🌐 **Sem Vínculo com Fornecedor (Vendor Lock-in)**: Troque de provedor, implante em qualquer lugar, seja dono dos seus dados

### Construído Com

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 Início Rápido (2 Minutos)

### Pré-requisitos
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado
- É só isso! (As chaves de API são configuradas posteriormente na interface)

### Etapa 1: Obter o arquivo docker-compose.yml

**Opção A:** Baixar diretamente
```bash
curl -o docker-compose.yml https://raw.githubusercontent.com/HariHaranDFX/open-notebook/main/docker-compose.yml
```

**Opção B:** Criar o arquivo manualmente
Copie isto para um novo arquivo chamado `docker-compose.yml`:

```yaml
services:
  surrealdb:
    image: surrealdb/surrealdb:v2
    # Credentials default to root:root for a zero-config local setup. Before
    # exposing this instance to a network, set SURREAL_USER / SURREAL_PASSWORD
    # in a .env file (see .env.example) — they are applied here and to the
    # open_notebook service below, so the two always stay in sync.
    # List (exec) form so each interpolated value stays a single argument —
    # a password containing spaces would otherwise be split into several.
    command: ["start", "--log", "info", "--user", "${SURREAL_USER:-root}", "--pass", "${SURREAL_PASSWORD:-root}", "rocksdb:/mydata/mydatabase.db"]
    user: root  # Required for bind mounts on Linux
    ports:
      # Bound to localhost only: the open_notebook service reaches this over
      # the internal compose network regardless, so the host port is purely
      # for local debugging (e.g. Surrealist, `surreal sql`). Exposing this
      # on 0.0.0.0 would let anyone who can reach the host connect with the
      # default root:root credentials.
      - "127.0.0.1:8000:8000"
    volumes:
      - ./surreal_data:/mydata
    environment:
      - SURREAL_EXPERIMENTAL_GRAPHQL=true
    restart: always
    pull_policy: always

  open_notebook:
    image: haribabudfx/open-notebook-commercial:latest
    ports:
      - "8502:8502"  # Web UI
      - "5055:5055"  # REST API
    environment:
      # REQUIRED: Change this to your own secret string
      # This encrypts your API keys in the database
      - OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string

      # Database connection. SURREAL_USER / SURREAL_PASSWORD default to root:root
      # for local use; override them in a .env file before exposing the instance
      # (the same values configure the surrealdb service above).
      - SURREAL_URL=ws://surrealdb:8000/rpc
      - SURREAL_USER=${SURREAL_USER:-root}
      - SURREAL_PASSWORD=${SURREAL_PASSWORD:-root}
      - SURREAL_NAMESPACE=open_notebook
      - SURREAL_DATABASE=open_notebook
    volumes:
      - ./notebook_data:/app/data
    depends_on:
      - surrealdb
    restart: always
    pull_policy: always
```

### Etapa 2: Definir sua Chave de Criptografia
Edite o arquivo `docker-compose.yml` e altere esta linha:
```yaml
- OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
```
para qualquer valor secreto (por exemplo, `my-super-secret-key-123`)

### Etapa 3: Iniciar os Serviços
```bash
docker compose up -d
```

Aguarde de 15 a 20 segundos e abra: **http://localhost:8502**

### Etapa 4: Configurar o Provedor de IA
1. Vá em **Models** e escolha seu provedor (OpenAI, Anthropic, Google, etc.)
2. Clique em **+ Add Configuration**
3. Cole sua chave de API e outras informações conforme necessário e clique em **Add Configuration**
4. Clique em **Test** para testar a conexão
5. Clique em **Sync Models** e marque os modelos a serem incluídos
6. Em **Default Model Assignments**, clique em **Auto-Assign Defaults** ou especifique manualmente quais modelos usar para cada finalidade

Pronto! Você está pronto para criar seu primeiro caderno (notebook).

> **Precisa de uma chave de API?** Obtenha uma em:
> [OpenAI](https://platform.openai.com/api-keys) · [Anthropic](https://console.anthropic.com/) · [Google](https://aistudio.google.com/) · [Groq](https://console.groq.com/) (nível gratuito)

> **Quer IA local gratuita?** Consulte [examples/docker-compose-ollama.yml](examples/) para configuração do Ollama

---

### 📚 Mais Opções de Implantação

- **[Com Ollama (IA Local Gratuita)](examples/docker-compose-ollama.yml)** - Execute modelos localmente sem custos de API
- **[A partir do Código-Fonte (Desenvolvedores)](docs/1-INSTALLATION/from-source.md)** - Para desenvolvimento e contribuições
- **[Guia de Instalação Completo](docs/1-INSTALLATION/index.md)** - Todos os cenários de implantação

---

### 📖 Precisa de Ajuda?

- **🤖 Assistente de Instalação por IA**: [CustomGPT para ajudar na instalação](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 Solução de Problemas**: [Guia de solução de problemas de 5 minutos](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 Suporte da Comunidade**: [Servidor do Discord](https://discord.gg/37XJPXfz2w)
- **🐛 Relatar Problemas**: [Issues do GitHub](https://github.com/HariHaranDFX/open-notebook/issues)

---

## Histórico de Estrelas (Star History)

[![Star History Chart](https://api.star-history.com/svg?repos=HariHaranDFX/open-notebook&type=date&legend=top-left)](https://www.star-history.com/#HariHaranDFX/open-notebook&type=date&legend=top-left)


## Matriz de Suporte a Provedores

Graças à biblioteca [Esperanto](https://github.com/lfnovo/esperanto), oferecemos suporte a esses provedores nativamente!

| Provedor     | Suporte a LLM | Suporte a Embedding | Fala para Texto | Texto para Fala |
|--------------|-------------|------------------|----------------|----------------|
| OpenAI       | ✅          | ✅               | ✅             | ✅             |
| Anthropic    | ✅          | ❌               | ❌             | ❌             |
| Groq         | ✅          | ❌               | ✅             | ❌             |
| Google (GenAI) | ✅          | ✅               | ✅             | ✅             |
| Vertex AI    | ✅          | ✅               | ❌             | ✅             |
| Ollama       | ✅          | ✅               | ❌             | ❌             |
| oMLX         | ✅          | ✅               | ❌             | ❌             |
| Perplexity   | ✅          | ❌               | ❌             | ❌             |
| ElevenLabs   | ❌          | ❌               | ✅             | ✅             |
| Deepgram     | ❌          | ❌               | ✅             | ✅             |
| Azure OpenAI | ✅          | ✅               | ✅             | ✅             |
| Mistral      | ✅          | ✅               | ✅             | ✅             |
| DeepSeek     | ✅          | ❌               | ❌             | ❌             |
| Cohere       | ✅          | ✅               | ❌             | ❌             |
| Voyage       | ❌          | ✅               | ❌             | ❌             |
| xAI          | ✅          | ❌               | ❌             | ✅             |
| OpenRouter   | ✅          | ✅               | ✅             | ✅             |
| DashScope (Qwen) | ✅          | ❌               | ❌             | ❌             |
| MiniMax      | ✅          | ❌               | ❌             | ❌             |
| Novita       | ✅          | ❌               | ❌             | ❌             |
| PayPerQ (PPQ) | ✅          | ✅               | ✅             | ✅             |
| OpenAI Compatible* | ✅          | ✅               | ✅             | ✅             |

*Suporta o LM Studio e qualquer endpoint compatível com OpenAI. Prefira o provedor nativo **oMLX** para [oMLX](https://omlx.ai/) (Apple Silicon); consulte [docs/5-CONFIGURATION/omlx.md](docs/5-CONFIGURATION/omlx.md).

## ✨ Principais Recursos

### Recursos Principais
- **🔒 Privacidade em Primeiro Lugar**: Seus dados permanecem sob seu controle - sem dependências de nuvem
- **🎯 Organização de Vários Cadernos**: Gerencie vários projetos de pesquisa perfeitamente
- **📚 Suporte Universal a Conteúdo**: PDFs, vídeos, áudio, páginas da web, documentos do Office e muito mais
- **🤖 Suporte a IA Multi-Modelo**: Mais de 18 provedores, incluindo OpenAI, Anthropic, Ollama, Google, LM Studio e muito mais
- **🎙️ Geração de Podcast Profissional**: Podcasts avançados com vários locutores e Perfis de Episódio
- **🔍 Pesquisa Inteligente**: Pesquisa de texto completo e vetorial em todo o seu conteúdo
- **💬 Conversas com Contexto**: Conversas de IA alimentadas pelos seus materiais de pesquisa
- **📝 Notas Assistidas por IA**: Gere insights ou escreva notas manualmente

### Recursos Avançados
- **⚡ Suporte a Modelos de Raciocínio**: Suporte completo para modelos de raciocínio como DeepSeek-R1 e Qwen3
- **🔧 Transformações de Conteúdo**: Ações personalizáveis poderosas para resumir e extrair insights
- **🌐 API REST Abrangente**: Acesso programático completo para integrações personalizadas [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 Proteção Opcional por Senha**: Proteja implantações públicas com autenticação
- **📊 Controle de Contexto Detalhado**: Escolha exatamente o que compartilhar com os modelos de IA
- **📎 Citações**: Obtenha respostas com as devidas citações de fontes


## Recurso de Podcast

[![Check out our podcast sample](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 Documentação

### Primeiros Passos
- **[📖 Introdução](docs/0-START-HERE/index.md)** - Conheça o que o Open Notebook oferece
- **[⚡ Início Rápido com OpenAI](docs/0-START-HERE/quick-start-openai.md)** - Configure e comece em 5 minutos
- **[🔧 Instalação](docs/1-INSTALLATION/index.md)** - Guia de configuração abrangente
- **[🎯 Executar Totalmente Local](docs/0-START-HERE/quick-start-local.md)** - Ollama/LM Studio, totalmente privado

### Guia do Usuário
- **[📱 Visão Geral da Interface](docs/3-USER-GUIDE/interface-overview.md)** - Compreendendo o layout
- **[📚 Cadernos, Fontes e Notas](docs/2-CORE-CONCEPTS/notebooks-sources-notes.md)** - Organizando sua pesquisa
- **[📄 Adicionando Fontes](docs/3-USER-GUIDE/adding-sources.md)** - Gerenciando tipos de conteúdo
- **[📝 Trabalhando com Notas](docs/3-USER-GUIDE/working-with-notes.md)** - Criando e gerenciando notas
- **[💬 Conversando Eficazmente](docs/3-USER-GUIDE/chat-effectively.md)** - Conversas com IA
- **[🔍 Pesquisa](docs/3-USER-GUIDE/search.md)** - Encontrando informações

### Tópicos Avançados
- **[🎙️ Geração de Podcast](docs/2-CORE-CONCEPTS/podcasts-explained.md)** - Crie podcasts profissionais
- **[🔧 Transformações de Conteúdo](docs/3-USER-GUIDE/transformations.md)** - Personalize o processamento de conteúdo
- **[🤖 Modelos de IA](docs/4-AI-PROVIDERS/index.md)** - Configuração de modelos de IA
- **[🔌 Integração com MCP](docs/5-CONFIGURATION/mcp-integration.md)** - Conecte-se ao Claude Desktop, VS Code e outros clientes MCP
- **[🔧 Referência da API REST](docs/7-DEVELOPMENT/api-reference.md)** - Documentação completa da API
- **[🔐 Segurança](docs/5-CONFIGURATION/security.md)** - Proteção por senha e privacidade
- **[🚀 Implantação](docs/1-INSTALLATION/index.md)** - Guias completos de implantação para todos os cenários
- **[🧭 Visão e Princípios](VISION.md)** - O que é o Open Notebook e para onde ele está indo
- **[🛠️ Documentação do Desenvolvedor](docs/7-DEVELOPMENT/index.md)** - Arquitetura, configuração, contribuição, registros de decisão

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 🗺️ Roadmap

### Próximos Recursos
- **Atualizações de Front-End em Tempo Real**: Atualizações de interface em tempo real para uma experiência mais fluida
- **Processamento Assíncrono**: Interface mais rápida através do processamento assíncrono de conteúdo
- **Fontes Entre Cadernos**: Reutilize materiais de pesquisa em vários projetos
- **Integração com Favoritos**: Conecte-se com seus aplicativos de favoritos favoritos

### Recentemente Concluído ✅
- **Front-end em Next.js**: Front-end moderno baseado em React com desempenho aprimorado
- **API REST Abrangente**: Acesso programático completo a todas as funcionalidades
- **Suporte a Multi-Modelo**: Mais de 18 provedores de IA, incluindo OpenAI, Anthropic, Ollama, LM Studio
- **Gerador Avançado de Podcast**: Podcasts profissionais com vários locutores e Perfis de Episódio
- **Transformações de Conteúdo**: Ações personalizáveis poderosas para processamento de conteúdo
- **Citações Aprimoradas**: Layout melhorado e controle mais refinado para citações de fontes
- **Várias Sessões de Chat**: Gerencie diferentes conversas dentro dos cadernos

Consulte as [issues abertas](https://github.com/HariHaranDFX/open-notebook/issues) para ver uma lista completa de recursos propostos e problemas conhecidos.

<p align="right">(<a href="#readme-top">back to top</a>)</p>


## 📖 Precisa de Ajuda?
- **🤖 Assistente de Instalação por IA**: Temos um [CustomGPT criado para ajudar você a instalar o Open Notebook](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant) - ele guiará você em cada etapa!
- **Novo no Open Notebook?** Comece com nosso [Guia de Primeiros Passos](docs/0-START-HERE/index.md)
- **Precisa de ajuda com a instalação?** Consulte nosso [Guia de Instalação](docs/1-INSTALLATION/index.md)
- **Quer ver em ação?** Experimente nosso [Tutorial de Início Rápido](docs/0-START-HERE/index.md)

## 🤝 Comunidade e Contribuição

### Participe da Comunidade
- 💬 **[Servidor do Discord](https://discord.gg/37XJPXfz2w)** - Obtenha ajuda, compartilhe ideias e conecte-se com outros usuários
- 🐛 **[Issues do GitHub](https://github.com/HariHaranDFX/open-notebook/issues)** - Relate bugs e solicite recursos
- ⭐ **Dê uma estrela neste repositório** - Mostre seu apoio e ajude outras pessoas a descobrirem o Open Notebook

### Contribuindo
Aceitamos contribuições! Procuramos especialmente ajuda com:
- **Desenvolvimento Front-end**: Ajude a melhorar nossa interface moderna em Next.js/React
- **Testes e Correções de Bugs**: Tornar o Open Notebook mais robusto
- **Desenvolvimento de Recursos**: Construir juntos a ferramenta de pesquisa mais legal
- **Documentação**: Melhorar guias e tutoriais

**Pilha Tecnológica Atual**: Python, FastAPI, Next.js, React, SurrealDB
**Roadmap Futuro**: Atualizações em tempo real, processamento assíncrono aprimorado

Consulte nosso [Guia de Contribuição](CONTRIBUTING.md) para obter informações detalhadas sobre como começar, incluindo nossas diretrizes para [contribuições assistidas por IA](docs/7-DEVELOPMENT/contributing.md#ai-assisted-and-agent-generated-prs). Para entender o que estamos construindo (e o que recusaremos), leia [VISION.md](VISION.md).

<p align="right">(<a href="#readme-top">back to top</a>)</p>


## 📄 Licença

O Open Notebook é licenciado sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE) para obter detalhes.


**Suporte da Comunidade**:
- 💬 [Servidor do Discord](https://discord.gg/37XJPXfz2w) - Obtenha ajuda, compartilhe ideias e conecte-se com usuários
- 🐛 [Issues do GitHub](https://github.com/HariHaranDFX/open-notebook/issues) - Relate bugs e solicite recursos
- 🌐 [Site](https://www.open-notebook.ai) - Saiba mais sobre o projeto

<p align="right">(<a href="#readme-top">back to top</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/HariHaranDFX/open-notebook.svg?style=for-the-badge
[contributors-url]: https://github.com/HariHaranDFX/open-notebook/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/HariHaranDFX/open-notebook.svg?style=for-the-badge
[forks-url]: https://github.com/HariHaranDFX/open-notebook/network/members
[stars-shield]: https://img.shields.io/github/stars/HariHaranDFX/open-notebook.svg?style=for-the-badge
[stars-url]: https://github.com/HariHaranDFX/open-notebook/stargazers
[issues-shield]: https://img.shields.io/github/issues/HariHaranDFX/open-notebook.svg?style=for-the-badge
[issues-url]: https://github.com/HariHaranDFX/open-notebook/issues
[license-shield]: https://img.shields.io/github/license/HariHaranDFX/open-notebook.svg?style=for-the-badge
[license-url]: https://github.com/HariHaranDFX/open-notebook/blob/main/LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[product-screenshot]: images/screenshot.png
[Next.js]: https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white
[Next-url]: https://nextjs.org/
[React]: https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black
[React-url]: https://reactjs.org/
[Python]: https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white
[Python-url]: https://www.python.org/
[LangChain]: https://img.shields.io/badge/LangChain-3A3A3A?style=for-the-badge&logo=chainlink&logoColor=white
[LangChain-url]: https://www.langchain.com/
[SurrealDB]: https://img.shields.io/badge/SurrealDB-FF5E00?style=for-the-badge&logo=databricks&logoColor=white
[SurrealDB-url]: https://surrealdb.com/
