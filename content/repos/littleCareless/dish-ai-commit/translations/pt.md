<div align="center">

<h1>Dish AI Commit Gen</h1>

Uma poderosa extensão para VSCode que utiliza tecnologia de IA para gerar mensagens de commit Git/SVN padronizadas. Suporta múltiplos provedores de IA com análise inteligente de código e recursos de indexação semântica.

[Reportar Bug][github-issues-link] · [Solicitar Funcionalidade][github-issues-link]

<!-- SHIELD GROUP -->

[![][github-contributors-shield]][github-contributors-link]
[![][github-forks-shield]][github-forks-link]
[![][github-stars-shield]][github-stars-link]
[![][github-issues-shield]][github-issues-link]
[![][vscode-marketplace-shield]][vscode-marketplace-link]
[![][total-installs-shield]][total-installs-link]
[![][avarage-rating-shield]][avarage-rating-link]
[![][github-license-shield]][github-license-link]

![Demo](images/demo.gif)

</div>

[English](README.md) | [简体中文](README.zh-CN.md)

<!-- Keep these links. Translations will automatically update with the README. -->

[Deutsch](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=de) |
[Español](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=es) |
[français](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=fr) |
[日本語](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ja) |
[한국어](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ko) |
[Português](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=pt) |
[Русский](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ru) |
[中文](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=zh)



> 💡 **Por que nos escolher?** Em comparação com outras ferramentas de commit com IA, oferecemos o suporte mais abrangente a provedores de IA, análise semântica de código pioneira e recursos de geração inteligente multidimensional, tornando-nos a melhor escolha para desenvolvedores.

## 🚀 Visão Geral dos Recursos Principais

- **Geração de Commits com IA**: Criação inteligente de mensagens de commit a partir de alterações no código com análise sensível ao contexto
- **Suporte Multi-VCS**: Funciona com sistemas de controle de versão Git e SVN
- **Mais de 20 Provedores de IA**: OpenAI, Ollama, GitHub Copilot, Zhipu AI, DashScope, Gemini, Anthropic Claude, Mistral AI e mais (incluindo opções gratuitas, implantação local com Ollama e soluções corporativas como Azure OpenAI, Vertex AI, Cloudflare Workers AI)
- **Análise Semântica de Código**: Tree-sitter + banco de dados vetorial Qdrant para fornecer contexto preciso na geração de mensagens de commit
- **Suporte Multilíngue**: 19 idiomas, incluindo inglês e chinês
- **Formato de Commit Padronizado**: Segue a especificação Conventional Commits com correspondência inteligente de emojis
- **Geração de Resumo de PR**: Geração automática de títulos e descrições de PR a partir do histórico de commits
- **Geração de Nomes de Branch**: Nomenclatura inteligente de branches baseada em requisitos ou alterações de código
- **Geração de Relatórios Semanais**: Resumos de trabalho e acompanhamento de progresso com tecnologia de IA
- **Revisão de Código**: Revisão de código assistida por IA com feedback detalhado
- **Interface de Chat Interativa**: Geração de commits em tempo real por meio de linguagem natural
- **UI de Configurações Dinâmica**: Interface de configuração gerada automaticamente com base em esquema
- **Suporte Multi-repositório**: Gerencie múltiplos repositórios em um único workspace

## 🎯 Vantagens Exclusivas sobre Concorrentes

### 1. **Suporte Mais Abrangente a Provedores de IA**
- Suporte para mais de 10 principais serviços de IA, incluindo opções gratuitas
- Alternância com um clique entre diferentes modelos de IA para atender às necessidades de diversos cenários

### 2. **Análise Semântica Inteligente**
- Indexação semântica de código pioneira baseada em tree-sitter
- Fornece compreensão mais precisa das alterações de código e análise contextual

### 3. **Geração Inteligente Multidimensional**
- Não apenas gera mensagens de commit, mas também oferece suporte a resumos de PR, nomes de branch e relatórios semanais
- Solução completa para as necessidades de documentação de desenvolvedores

### 4. **Recursos de Nível Corporativo**
- Suporte para sistemas de controle de versão SVN e Git
- Interface de configuração dinâmica adequada para colaboração em equipe
- Tratamento abrangente de erros e mecanismos de feedback ao usuário

## ✨ Novidades

- **Geração de Resumo de PR**: Gere automaticamente títulos e descrições de PR com base no histórico de commits do Git.
- **Indexação e Pesquisa Semântica de Código**: Utiliza `tree-sitter` e um banco de dados vetorial (Qdrant) para indexar a base de código semanticamente, fornecendo um contexto mais rico para gerar mensagens de commit e revisões de código.
- **Modo Function Calling**: Um recurso experimental que gera mensagens de commit estruturadas por meio das capacidades de function-calling da IA.
- **UI de Configurações Dinâmica**: A interface de configurações do plugin agora é gerada dinamicamente com base nas definições de configuração, oferecendo opções mais flexíveis e detalhadas.

## Recursos

### 🤖 Suporte Abrangente a Provedores de IA

Nossa extensão suporta mais de 20 provedores de IA, tornando-se o gerador de mensagens de commit com IA mais completo disponível:

| Categoria | Provedores | Recursos Principais | Ideal Para |
|----------|-----------|--------------|----------|
| **IA Premium** | OpenAI (GPT-3.5, GPT-4, GPT-4o, o1-preview, o1-mini) | Máxima qualidade, modelos mais recentes | Uso em produção, requisitos de alta qualidade |
| **Implantação Local** | Ollama, LM Studio | Mais de 100 modelos open-source, privacidade total | Ambientes sensíveis a dados, uso offline |
| **Integração VSCode** | GitHub Copilot | Serviço de IA integrado ao VSCode | Assinantes do Copilot |
| **Serviços de IA Chineses** | Zhipu AI (GLM-4), DashScope (Alibaba), Doubao (ByteDance), Deepseek, Baidu Qianfan | Excelente processamento de chinês, suporte corporativo | Usuários chineses, aplicações corporativas |
| **Serviços Internacionais** | Gemini AI, Anthropic Claude, Mistral AI, SiliconFlow, OpenRouter | Alcance global, diversas opções de modelos | Equipes internacionais, flexibilidade de modelos |
| **Soluções Corporativas** | Azure OpenAI, Vertex AI, Cloudflare Workers AI | Segurança e conformidade de nível corporativo | Grandes organizações, requisitos de conformidade |
| **Código Aberto** | Together AI, X.AI (Grok), Groq, Prem AI | Custo-benefício, impulsionado pela comunidade | Usuários atentos ao orçamento, projetos open-source |

#### 🆓 Modelos de IA Gratuitos

- **Zhipu AI (GLM-4-Flash)**: Cota gratuita mensal fixa ([Obter Chave de API](https://open.bigmodel.cn/usercenter/apikeys))
- **Gemini AI**: 1.500 solicitações gratuitas por dia ([Obter Chave de API](https://makersuite.google.com/app/apikey))
- **Ollama**: Implantação local totalmente gratuita com mais de 100 modelos
- **LM Studio**: Hospedagem e gerenciamento gratuitos de modelos locais

### 📝 Suporte a Sistemas de Controle de Versão

- **Git**: Suporte completo para repositórios Git com recursos avançados
- **SVN**: Integração completa com SVN com geração de mensagens de commit
- **Multi-repositório**: Gerencie múltiplos repositórios em um único workspace
- **Ambientes Mistos**: Trabalhe perfeitamente com projetos Git e SVN

### 📊 Geração de Relatórios Semanais

- **Resumos com IA**: Gere automaticamente relatórios semanais de trabalho abrangentes
- **Acompanhamento de Progresso**: Analise o histórico de commits e alterações de código para resumir o progresso
- **Modelos Personalizáveis**: Crie formatos e estruturas de relatórios personalizados
- **Suporte Multi-provedor**: Use qualquer provedor de IA suportado para geração de relatórios
- **Opções de Exportação**: Gere relatórios em vários formatos para compartilhamento

### 🌿 Geração de Nomes de Branch

- **Nomenclatura Inteligente de Branch**: Gere automaticamente nomes de branch padronizados com base em requisitos
- **Múltiplos Modos de Entrada**: Gere a partir de descrições de funcionalidades ou alterações de código
- **Convenções de Nomenclatura**: Suporte a diversos padrões e formatos de nomenclatura de branch
- **Integração com IA**: Integração perfeita com todos os provedores de IA suportados
- **Consistência de Equipe**: Garanta nomenclatura de branch consistente entre equipes de desenvolvimento

### 🧠 Análise Avançada de Código e Indexação Semântica

- **Integração com Tree-sitter**: Análise e parsing profundo de código para mais de 30 linguagens de programação
- **Banco de Dados Vetorial**: Indexação semântica de código com tecnologia Qdrant para compreensão inteligente de contexto
- **Extração de Blocos Semânticos**: Identifique e extraia funções, classes, interfaces e métodos
- **Coleta Inteligente de Contexto**: Análise automática de alterações de código e construção de contexto
- **Suporte Multi-embedding**: Serviços de embedding OpenAI, Ollama e compatíveis com OpenAI
- **Indexação Incremental**: Atualizações inteligentes apenas para arquivos alterados, melhorando o desempenho

### 🎨 Interface WebView Moderna

- **Interface de Chat Interativa**: Geração de mensagens de commit em tempo real por meio de conversa em linguagem natural
- **UI de Configurações Dinâmica**: Interface de configuração gerada automaticamente com base em definições de esquema
- **Suporte a Temas**: Alternância entre tema claro/escuro integrada ao VS Code
- **Design Responsivo**: UI moderna baseada em React com estilização Tailwind CSS
- **Pré-visualização em Tempo Real**: Recursos de pré-visualização e edição ao vivo de mensagens de commit
- **Integração com Paleta de Comandos**: Acesso rápido a todos os recursos através da paleta de comandos do VSCode

### ⚙️ Configuração de Nível Corporativo

- **Configuração Dinâmica**: Configurações orientadas por esquema com validação automática
- **Seleção de Modelo**: Alternância rápida de provedor e modelo de IA com atualizações em tempo real
- **Estatísticas de Tokens**: Rastreamento abrangente de uso e monitoramento de custos
- **Prompts Personalizados**: Prompts de sistema personalizados para diferentes cenários e casos de uso
- **Integração com Workspace**: Gerenciamento e herança de configurações específicas do projeto
- **Validação de Configuração**: Validação automática de configurações e chaves de API

### 🌍 Geração de Mensagens de Commit Multilíngue

Suporta os seguintes 19 idiomas:

- Chinês Simplificado (简体中文)
- Chinês Tradicional (繁體中文)
- Japonês (日本語)
- Coreano (한국어)
- Tcheco (Čeština)
- Alemão (Deutsch)
- Francês (Français)
- Italiano (Italiano)
- Holandês (Nederlands)
- Português (Português)
- Vietnamita (Tiếng Việt)
- Inglês (English)
- Espanhol (Español)
- Sueco (Svenska)
- Russo (Русский)
- Indonésio (Bahasa Indonesia)
- Polonês (Polski)
- Turco (Türkçe)
- Tailandês (ไทย)

### 🎨 Compatível com Conventional Commits

Gera mensagens de commit seguindo a especificação [Conventional Commits](https://www.conventionalcommits.org/):

- Formato da Mensagem de Commit:

  ```
  <type>[optional scope]: <description>

  [optional body]

  [optional footer(s)]
  ```

- Tipos de Commit Suportados:

  - `feat`: Nova funcionalidade
  - `fix`: Correção de bug
  - `docs`: Alterações na documentação
  - `style`: Ajustes de estilo de código
  - `refactor`: Refatoração de código
  - `perf`: Melhorias de desempenho
  - `test`: Alterações relacionadas a testes
  - `build`: Alterações relacionadas a build
  - `ci`: Alterações relacionadas a CI/CD
  - `chore`: Outras alterações
  - `revert`: Reverter commits

- Detecção Automática de Escopo:

  - Inferido automaticamente a partir dos caminhos dos arquivos modificados
  - Categorização inteligente para alterações em múltiplos arquivos
  - Regras de escopo personalizáveis via configuração

- Suporte a Breaking Changes:

  - Marque alterações incompatíveis com `!`
  - Descrição detalhada do impacto no corpo
  - Exemplo: `feat!: Restructure authentication system`

- Geração Inteligente de Descrição:
  - Análise automática de alterações de código
  - Extração dos principais pontos de modificação
  - Geração de descrição clara e concisa

### 😄 Adição Automática de Emojis

- Adiciona emojis automaticamente às mensagens de commit
- Pode ser ativado/desativado por meio da configuração:

```json
{
  "dish-ai-commit.features.commitFormat.enableEmoji": true // Enable emoji
}
```

- Os emojis correspondem automaticamente aos tipos de commit:
  - ✨ feat: Novas funcionalidades
  - 🐛 fix: Correções de bugs
  - 📝 docs: Documentação
  - 💄 style: Estilização
  - ♻️ refactor: Refatoração
  - ⚡️ perf: Desempenho
  - ✅ test: Testes
  - 🔧 chore: Outras alterações

### 📊 Recursos de Análise de Código

- Análise inteligente de diferenças de código
- Simplificação automática de alterações complexas de código
- Preservação das principais informações de contexto

### 🔄 Suporte a Merge Commit

Ao ativar a opção enableMergeCommit, você pode:

- Mesclar alterações de vários arquivos relacionados em uma única mensagem de commit
- Analisar automaticamente associações de arquivos
- Gerar registros de commit mais concisos

### 📋 Mensagens de Commit Apenas com Assunto

Ao desativar a opção enableBody, você pode:

- Gerar mensagens de commit apenas com a linha de assunto (sem conteúdo no corpo)
- Criar um histórico de commits mais conciso
- Focar nas informações essenciais

Ative/desative por meio da configuração:

```json
{
  "dish-ai-commit.features.commitFormat.enableBody": false // Disable commit message body
}
```

### 📝 Modelos de Relatório Semanal

A geração de relatórios semanais suporta modelos personalizados:

- Personalize prompts por meio da configuração systemPrompt
- Resuma por projeto/tarefa
- Personalize o formato do relatório e o conteúdo principal

### 🚀 Geração de Resumo de PR

- **Geração Automática de Resumo de PR**: Gere automaticamente títulos e descrições de PR com base no histórico de commits do Git.
- **Suporte a Múltiplos Provedores de IA**: Suporta vários provedores de IA para geração de resumos.
- **Personalizável**: Modelos de resumo personalizáveis.

### 🧠 Indexação e Pesquisa Semântica de Código

- **Indexação Semântica**: Utiliza `tree-sitter` e um banco de dados vetorial (Qdrant) para indexar a base de código semanticamente.
- **Aprimoramento de Contexto**: Fornece contexto mais rico para gerar mensagens de commit e revisões de código.
- **Suporte a Múltiplos Serviços de Embedding**: Suporta vários serviços de embedding como Ollama e Qdrant.

### 📞 Modo Function Calling

- **Commits Estruturados**: Um recurso experimental que gera mensagens de commit estruturadas por meio das capacidades de function-calling da IA.
- **Integração de Ferramentas**: Permite que o modelo de IA retorne dados estruturados de mensagem de commit por meio de ferramentas especificadas.

### ⚙️ UI de Configurações Dinâmica

- **Geração Dinâmica**: A interface de configurações do plugin agora é gerada dinamicamente com base nas definições de configuração.
- **Configuração Flexível**: Oferece opções de configuração mais flexíveis e detalhadas.

### 📢 Notificações do Sistema

- **Feedback Instantâneo**: Receba notificações em nível de sistema após a geração bem-sucedida de mensagens de commit ou relatórios semanais.
- **Multiplataforma**: Utiliza `node-notifier` para suportar notificações nativas no macOS, Windows e Linux.
- **Dependências**: Este recurso depende de bibliotecas nativas do sistema. Certifique-se de que seu sistema tenha os componentes necessários instalados para que as notificações funcionem corretamente (por exemplo, `SnoreToast` no Windows, `terminal-notifier` no macOS).

## Configuração

| Configuração | Tipo | Padrão | Descrição |
| ------------------------------------------------------ | ------- | ------------------------- | --------------------------------------------------- |
| dish-ai-commit.base.language                           | string  | Simplified Chinese        | Idioma da mensagem de commit |
| dish-ai-commit.base.systemPrompt                       | string  | ""                        | Prompt de sistema personalizado |
| dish-ai-commit.base.provider                           | string  | OpenAI                    | Provedor de IA |
| dish-ai-commit.base.model                              | string  | gpt-3.5-turbo             | Modelo de IA |
| dish-ai-commit.providers.openai.apiKey                 | string  | ""                        | Chave de API OpenAI |
| dish-ai-commit.providers.openai.baseUrl                | string  | https://api.openai.com/v1 | URL base da API OpenAI |
| dish-ai-commit.providers.zhipu.apiKey                  | string  | ""                        | Chave de API Zhipu AI |
| dish-ai-commit.providers.dashscope.apiKey              | string  | ""                        | Chave de API DashScope |
| dish-ai-commit.providers.doubao.apiKey                 | string  | ""                        | Chave de API Doubao |
| dish-ai-commit.providers.ollama.baseUrl                | string  | http://localhost:11434    | URL base da API Ollama |
| dish-ai-commit.providers.gemini.apiKey                 | string  | ""                        | Chave de API Gemini AI |
| dish-ai-commit.providers.deepseek.apiKey               | string  | ""                        | Chave de API Deepseek AI |
| dish-ai-commit.providers.siliconflow.apiKey            | string  | ""                        | Chave de API SiliconFlow |
| dish-ai-commit.providers.openrouter.apiKey             | string  | ""                        | Chave de API OpenRouter |
| dish-ai-commit.features.codeAnalysis.simplifyDiff      | boolean | false                     | Ativar simplificação de conteúdo diff |
| dish-ai-commit.features.commitFormat.enableMergeCommit | boolean | false                     | Permitir mesclar alterações de múltiplos arquivos em um commit |
| dish-ai-commit.features.commitFormat.enableEmoji       | boolean | true                      | Usar emoji nas mensagens de commit |
| dish-ai-commit.features.commitFormat.enableBody        | boolean | true                      | Incluir conteúdo do corpo nas mensagens de commit |
| dish-ai-commit.features.weeklyReport.systemPrompt      | string  | ""                        | Prompt de sistema personalizado para relatórios semanais |
| dish-ai-commit.features.prSummary.systemPrompt         | string  | ""                        | Prompt de sistema personalizado para resumos de PR |
| dish-ai-commit.features.codeIndex.enabled              | boolean | false                     | Ativar indexação semântica de código |
| dish-ai-commit.features.codeIndex.provider             | string  | "ollama"                  | Provedor de embedding para indexação de código |
| dish-ai-commit.features.codeIndex.model                | string  | "nomic-embed-text"        | Modelo de embedding para indexação de código |
| dish-ai-commit.features.codeIndex.qdrantUrl            | string  | "http://localhost:6333"   | URL do banco de dados vetorial Qdrant |

### Comandos

| ID do Comando | Categoria | Título | Descrição |
| ------------------------------------ | ---------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| dish-ai-commit.selectModel           | [Dish AI Commit] | Select the AI ​​model for commit generation | Selecionar o modelo de IA para geração de mensagens de commit |
| dish-ai-commit.generateWeeklyReport  | [Dish AI Commit] | Generate weekly report                      | Gerar relatório semanal de trabalho com IA |
| dish-ai-commit.generateBranchName    | [Dish AI Commit] | Generate branch name                        | Gerar nome de branch padronizado com base na descrição do requisito |
| dish-ai-commit.generateCommitMessage | [Dish AI Commit] | Generate commit message                     | Gerar uma mensagem de commit em conformidade com a especificação |
| dish-ai-commit.reviewCode            | [Dish AI Commit] | Code review                                 | Revisão de código assistida por IA |
| dish-ai-commit.generatePRSummary     | [Dish AI Commit] | Generate PR Summary                         | Gerar resumo de PR com base no histórico de commits do Git |

## Instruções de Configuração

1. Configuração OpenAI

```json
{
  "dish-ai-commit.base.provider": "openai",
  "dish-ai-commit.providers.openai.apiKey": "your-api-key",
  "dish-ai-commit.providers.openai.baseUrl": "https://api.openai.com/v1"
}
```

2. Configuração Ollama

```json
{
  "dish-ai-commit.base.provider": "ollama",
  "dish-ai-commit.providers.ollama.baseUrl": "http://localhost:11434"
}
```

3. Configuração VSCode

```json
{
  "dish-ai-commit.base.provider": "vscode"
}
```

4. Configuração Deepseek AI

```json
{
  "dish-ai-commit.base.provider": "deepseek",
  "dish-ai-commit.providers.deepseek.apiKey": "your-api-key"
}
```

5. Configuração SiliconFlow

```json
{
  "dish-ai-commit.base.provider": "siliconflow",
  "dish-ai-commit.providers.siliconflow.apiKey": "your-api-key"
}
```

6. Configuração OpenRouter

```json
{
  "dish-ai-commit.base.provider": "openrouter",
  "dish-ai-commit.providers.openrouter.apiKey": "your-api-key"
}
```

## 📋 Como usar

- Selecione o arquivo a ser enviado no gerenciador de código-fonte
- Clique no ícone "Dish AI Commit" na barra de título do gerenciador de código-fonte
- Ou execute o comando "Dish AI Commit" na paleta de comandos
- A IA gerará automaticamente uma mensagem de commit que atende às especificações

## 📥 Instalar

1. Pesquise por "Dish AI Commit" no marketplace de extensões do VS Code
2. Clique para instalar
3. Reinicie o VS Code
4. Configure os parâmetros do serviço de IA de acordo com as necessidades reais

## 📝 Registro de Alterações

Consulte [CHANGELOG.md](CHANGELOG.md) para obter um histórico detalhado de versões.

## 📋 Requisitos de Dependência

- VS Code 1.80.0+
- [Ferramenta de Linha de Comando SVN](http://subversion.apache.org/packages.html)
- SVN SCM (Opcional) - Instale [SVN SCM v2.18.1+](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai) se precisar inserir mensagens de commit na caixa de entrada SCM do VSCode
  - Baixe a versão mais recente da extensão SVN SCM na [página de lançamentos](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai)
- Git SCM (Opcional) - Instale [Git SCM](https://marketplace.visualstudio.com/items?itemName=vscode.git) se precisar inserir mensagens de commit na caixa de entrada SCM do VSCode
- Configuração de serviço de IA válida (Chave de API OpenAI ou serviço Ollama)

## 💡 Perguntas frequentes

- Certifique-se de que a ferramenta de linha de comando SVN esteja instalada corretamente e acessível
- Certifique-se de que a extensão SVN SCM esteja instalada e ativada corretamente
- Configure os parâmetros corretos do serviço de IA
- Certifique-se de que a rede possa acessar o serviço de IA selecionado

## 🛠️ Guia de Desenvolvimento

Você pode usar o Github Codespaces para desenvolvimento online:

[![github-codespace][github-codespace-shield]][github-codespace-link]

Alternativamente, você pode clonar o repositório e executar o seguinte comando para desenvolvimento local:

```bash
$ git clone https://github.com/littleCareless/dish-ai-commit
$ cd dish-ai-commit
$ npm install
```

Abra a pasta do projeto no VSCode. Pressione F5 para executar o projeto. Uma nova janela Extension Development Host será aberta e iniciará a extensão.

## 🤝 Diretrizes de Contribuição

Acolhemos todas as formas de contribuição, incluindo, mas não se limitando a:

- Enviar [Issues][github-issues-link] para reportar bugs
- Propor novas funcionalidades
- Enviar Pull Request para melhorar o código
- Melhorar a documentação

Certifique-se antes de enviar um PR:

1. O código foi testado

2. Atualize os documentos relevantes

3. Siga as especificações de código do projeto

[![][pr-welcome-shield]][pr-welcome-link]

### 💗 Agradecimentos aos nossos contribuidores

[![][github-contrib-shield]][github-contrib-link]

## 🙏 Agradecimentos

Este projeto é inspirado e referencia estes excelentes projetos de código aberto:

- [svn-scm](https://github.com/JohnstonCode/svn-scm) - Gerenciamento de controle de código-fonte SVN para VSCode
- [vscode](https://github.com/microsoft/vscode) - Editor Visual Studio Code
- [vscode-gitlens](https://github.com/gitkraken/vscode-gitlens) - Git superpoderoso para VSCode
- [ai-commit](https://github.com/Sitoi/ai-commit) - Geração de mensagens de commit Git assistida por IA
- [vscode-copilot-chat](https://github.com/microsoft/vscode-copilot-chat) - Recursos de chat com IA com tecnologia Copilot

## 📄 Licença

Este projeto está licenciado sob a licença [MIT](./LICENSE).

<!-- LINK GROUP -->

[github-codespace-link]: https://codespaces.new/littleCareless/dish-ai-commit
[github-codespace-shield]: https://github.com/littleCareless/dish-ai-commit/blob/main/images/codespaces.png?raw=true
[github-contributors-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contributors-shield]: https://img.shields.io/github/contributors/littleCareless/dish-ai-commit?color=c4f042&labelColor=black&style=flat-square
[github-forks-link]: https://github.com/littleCareless/dish-ai-commit/network/members
[github-forks-shield]: https://img.shields.io/github/forks/littleCareless/dish-ai-commit?color=8ae8ff&labelColor=black&style=flat-square
[github-issues-link]: https://github.com/littleCareless/dish-ai-commit/issues
[github-issues-shield]: https://img.shields.io/github/issues/littleCareless/dish-ai-commit?color=ff80eb&labelColor=black&style=flat-square
[github-license-link]: https://github.com/littleCareless/dish-ai-commit/blob/main/LICENSE
[github-license-shield]: https://img.shields.io/github/license/littleCareless/dish-ai-commit?color=white&labelColor=black&style=flat-square
[github-stars-link]: https://github.com/littleCareless/dish-ai-commit/network/stargazers
[github-stars-shield]: https://img.shields.io/github/stars/littleCareless/dish-ai-commit?color=ffcb47&labelColor=black&style=flat-square
[pr-welcome-link]: https://github.com/littleCareless/dish-ai-commit/pulls
[pr-welcome-shield]: https://img.shields.io/badge/🤯_pr_welcome-%E2%86%92-ffcb47?labelColor=black&style=for-the-badge
[github-contrib-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contrib-shield]: https://contrib.rocks/image?repo=littleCareless%2Fdish-ai-commit
[vscode-marketplace-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[vscode-marketplace-shield]: https://img.shields.io/vscode-marketplace/v/littleCareless.dish-ai-commit.svg?label=vscode%20marketplace&color=blue&labelColor=black&style=flat-square
[total-installs-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[total-installs-shield]: https://img.shields.io/vscode-marketplace/d/littleCareless.dish-ai-commit.svg?&color=greeen&labelColor=black&style=flat-square
[avarage-rating-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[avarage-rating-shield]: https://img.shields.io/vscode-marketplace/r/littleCareless.dish-ai-commit.svg?&color=green&labelColor=black&style=flat-square
