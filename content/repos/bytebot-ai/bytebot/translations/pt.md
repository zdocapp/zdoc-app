<div align="center">

<img src="docs/images/bytebot-logo.png" width="500" alt="Bytebot Logo">

# Bytebot: Agente de desktop de IA de código aberto

<a href="https://trendshift.io/repositories/14624" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14624" alt="bytebot-ai%2Fbytebot | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>

**Uma IA que tem seu próprio computador para concluir tarefas para você**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

[![Docker](https://img.shields.io/badge/docker-ready-blue.svg)](https://github.com/bytebot-ai/bytebot/tree/main/docker)
[![License](https://img.shields.io/badge/license-Apache%202.0-green.svg)](LICENSE)
[![Discord](https://img.shields.io/discord/1232768900274585720?color=7289da&label=discord)](https://discord.com/invite/d9ewZkWPTP)

[🌐 Site](https://bytebot.ai) • [📚 Documentação](https://docs.bytebot.ai) • [💬 Discord](https://discord.com/invite/d9ewZkWPTP) • [𝕏 Twitter](https://x.com/bytebot_ai)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/bytebot-ai/bytebot) | 
[Español](https://zdoc.app/es/bytebot-ai/bytebot) | 
[français](https://zdoc.app/fr/bytebot-ai/bytebot) | 
[日本語](https://zdoc.app/ja/bytebot-ai/bytebot) | 
[한국어](https://zdoc.app/ko/bytebot-ai/bytebot) | 
[Português](https://zdoc.app/pt/bytebot-ai/bytebot) | 
[Русский](https://zdoc.app/ru/bytebot-ai/bytebot) | 
[中文](https://zdoc.app/zh/bytebot-ai/bytebot)
</div>

---

https://github.com/user-attachments/assets/f271282a-27a3-43f3-9b99-b34007fdd169

https://github.com/user-attachments/assets/72a43cf2-bd87-44c5-a582-e7cbe176f37f

## O que é um agente de desktop?

Um agente de desktop é uma IA que possui seu próprio computador. Ao contrário de agentes que funcionam apenas no navegador ou ferramentas tradicionais de RPA, o Bytebot vem com uma área de trabalho virtual completa onde pode:

- Usar qualquer aplicativo (navegadores, clientes de e-mail, ferramentas de escritório, IDEs)
- Baixar e organizar arquivos com seu próprio sistema de arquivos
- Fazer login em sites e aplicativos usando gerenciadores de senhas
- Ler e processar documentos, PDFs e planilhas
- Concluir fluxos de trabalho complexos em várias etapas entre diferentes programas

Pense nele como um funcionário virtual com seu próprio computador que pode ver a tela, mover o mouse, digitar no teclado e concluir tarefas exatamente como um humano faria.

## Por que dar à IA seu próprio computador?

Quando a IA tem acesso a um ambiente de desktop completo, isso desbloqueia capacidades impossíveis com agentes apenas de navegador ou integrações via API:

### Autonomia total em tarefas

Dê ao Bytebot uma tarefa como "Baixe todas as faturas dos nossos portais de fornecedores e organize-as em uma pasta" e ele irá:

- Abrir o navegador
- Navegar até cada portal
- Lidar com a autenticação (incluindo 2FA via gerenciadores de senhas)
- Baixar os arquivos para o sistema de arquivos local
- Organizá-los em uma pasta

### Processar documentos

Envie arquivos diretamente para o desktop do Bytebot e ele poderá:

- Ler PDFs inteiros em seu contexto
- Extrair dados de documentos complexos
- Cruzar informações entre múltiplos arquivos
- Criar novos documentos com base na análise
- Lidar com formatos que APIs não conseguem acessar

### Usar aplicativos reais

O Bytebot não se limita a interfaces web. Ele pode:

- Usar aplicativos de desktop como editores de texto, VS Code ou clientes de e-mail
- Executar scripts e ferramentas de linha de comando
- Instalar novos softwares conforme necessário
- Configurar aplicativos para fluxos de trabalho específicos

## Início rápido

### Implantações em 2 minutos

**Opção 1: Railway (Mais fácil)**
[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

Basta clicar e adicionar a chave de API do seu provedor de IA.

**Opção 2: Docker Compose**

```bash
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Add your AI provider key (choose one)
echo "ANTHROPIC_API_KEY=sk-ant-..." > docker/.env
# Or: echo "OPENAI_API_KEY=sk-..." > docker/.env
# Or: echo "GEMINI_API_KEY=..." > docker/.env

docker-compose -f docker/docker-compose.yml up -d

# Open http://localhost:9992
```

[Guia completo de implantação →](https://docs.bytebot.ai/quickstart)

## Como funciona

O Bytebot consiste em quatro componentes integrados:

1. **Desktop virtual**: Um ambiente completo Ubuntu Linux com aplicativos pré-instalados
2. **Agente de IA**: Entende suas tarefas e controla o desktop para concluí-las
3. **Interface de tarefas**: Interface web onde você cria tarefas e acompanha o Bytebot trabalhando
4. **APIs**: Endpoints REST para criação programática de tarefas e controle do desktop

### Principais recursos

- **Tarefas em linguagem natural**: Apenas descreva o que precisa ser feito
- **Upload de arquivos**: Solte arquivos nas tarefas para o Bytebot processar
- **Visualização ao vivo do desktop**: Assista ao Bytebot trabalhando em tempo real
- **Modo de controle manual (Takeover)**: Assuma o controle quando precisar ajudar ou configurar algo
- **Suporte a gerenciadores de senhas**: Instale 1Password, Bitwarden etc. para autenticação automática
- **Ambiente persistente**: Instale programas e eles permanecem disponíveis para tarefas futuras

## Tarefas de exemplo

### Exemplos básicos

```
"Go to Wikipedia and create a summary of quantum computing"
"Research flights from NYC to London and create a comparison document"
"Take screenshots of the top 5 news websites"
```

### Processamento de documentos

```
"Read the uploaded contracts.pdf and extract all payment terms and deadlines"
"Process these 5 invoice PDFs and create a summary report"
"Download and analyze the latest financial report and answer: What were the key risks mentioned?"
```

### Fluxos de trabalho multiaplicativos

```
"Download last month's bank statements from our three banks and consolidate them"
"Check all our vendor portals for new invoices and create a summary report"
"Log into our CRM, export the customer list, and update records in the ERP system"
```

## Controle programático

### Criar tarefas via API

```python
import requests

# Simple task
response = requests.post('http://localhost:9991/tasks', json={
    'description': 'Download the latest sales report and create a summary'
})

# Task with file upload
files = {'files': open('contracts.pdf', 'rb')}
response = requests.post('http://localhost:9991/tasks',
    data={'description': 'Review these contracts for important dates'},
    files=files
)
```

### Controle direto do desktop

```bash
# Take a screenshot
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "screenshot"}'

# Click at specific coordinates
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "click_mouse", "coordinate": [500, 300]}'
```

[Documentação completa da API →](https://docs.bytebot.ai/api-reference/introduction)

## Configurando seu agente de desktop

### 1. Implante o Bytebot

Use um dos métodos de implantação acima para colocar o Bytebot em execução.

### 2. Configure o desktop

Use a aba Desktop na interface para:

- Instalar programas adicionais de que você precisa
- Configurar gerenciadores de senhas para autenticação
- Configurar aplicativos com suas preferências
- Fazer login nos sites que você deseja que o Bytebot acesse

### 3. Comece a atribuir tarefas

Crie tarefas em linguagem natural e veja o Bytebot concluí-las usando o desktop configurado.

## Casos de uso

### Automação de processos de negócio

- Processamento de faturas e extração de dados
- Sincronização de dados entre múltiplos sistemas
- Geração de relatórios a partir de múltiplas fontes
- Verificação de conformidade entre plataformas

### Desenvolvimento e testes

- Testes automatizados de interface do usuário
- Verificações de compatibilidade entre navegadores
- Geração de documentação com capturas de tela
- Verificação de implantação de código

### Pesquisa e análise

- Análise competitiva em sites
- Coleta de dados de múltiplas fontes
- Análise e resumo de documentos
- Compilação de pesquisas de mercado

## Arquitetura

O Bytebot é construído com:

- **Desktop**: Ubuntu 22.04 com XFCE, Firefox, VS Code e outras ferramentas
- **Agente**: Serviço NestJS que coordena a IA e as ações do desktop
- **Interface**: Aplicação Next.js para gerenciamento de tarefas
- **Suporte de IA**: Funciona com Anthropic Claude, OpenAI GPT e Google Gemini
- **Implantação**: Contêineres Docker para fácil auto-hospedagem

## Por que auto-hospedar?

- **Privacidade dos dados**: Tudo roda na sua própria infraestrutura
- **Controle total**: Personalize o ambiente de desktop conforme necessário
- **Sem limites**: Use suas próprias chaves de API de IA sem restrições de plataforma
- **Flexibilidade**: Instale qualquer software, acesse qualquer sistema

## Recursos avançados

### Múltiplos provedores de IA

Use qualquer provedor de IA por meio da nossa [integração com LiteLLM](https://docs.bytebot.ai/deployment/litellm):

- Azure OpenAI
- AWS Bedrock
- Modelos locais via Ollama
- Mais de 100 outros provedores

### Implantação corporativa

Implante no Kubernetes com Helm:

```bash
# Clone the repository
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Install with Helm
helm install bytebot ./helm \
  --set agent.env.ANTHROPIC_API_KEY=sk-ant-...
```

[Guia de implantação corporativa →](https://docs.bytebot.ai/deployment/helm)

## Comunidade e suporte

- **Discord**: [Entre na nossa comunidade](https://discord.com/invite/d9ewZkWPTP) para ajuda e discussões
- **Documentação**: Guias completos em [docs.bytebot.ai](https://docs.bytebot.ai)
- **GitHub Issues**: Relate bugs e solicite recursos

## Contribuindo

Contribuições são bem-vindas! Seja:

- 🐛 Correções de bugs
- ✨ Novos recursos
- 📚 Melhorias na documentação
- 🌐 Traduções

Por favor:

1. Verifique primeiro as [issues](https://github.com/bytebot-ai/bytebot/issues) existentes
2. Abra uma issue para discutir grandes mudanças
3. Envie PRs com descrições claras
4. Entre no nosso [Discord](https://discord.com/invite/d9ewZkWPTP) para discutir ideias

## Licença

O Bytebot é código aberto sob a licença Apache 2.0.

---

<div align="center">

**Dê à sua IA seu próprio computador. Veja o que ela pode fazer.**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

<sub>Construído por [Tantl Labs](https://tantl.com) e pela comunidade de código aberto</sub>

</div>
