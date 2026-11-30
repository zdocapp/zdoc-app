<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=de) | 
[English](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=en) | 
[Español](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=es) | 
[français](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=fr) | 
[日本語](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ja) | 
[한국어](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ko) | 
[Português](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=pt) | 
[Русский](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ru) | 
[中文](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=zh)

# AI Code Review Helper

Um assistente automatizado de revisão de código baseado em LLM. Ele monitora alterações de PR/MR por meio de webhooks do GitHub/GitLab, aciona a IA para analisar o código, comenta automaticamente as sugestões de revisão no PR/MR e oferece suporte a diversos canais de notificação.

[Clique para assistir ao vídeo de demonstração no Bilibili](https://www.bilibili.com/video/BV1TF7ozaEPv)
> Devido às limitações do GitHub, não é possível incorporar um reprodutor de vídeo diretamente.

## Principais Funcionalidades

- **Suporte Multiplataforma**: Integra webhooks do GitHub e GitLab para monitorar eventos de Pull Request / Merge Request.
- **Modos de Revisão Inteligentes**:
    - **Revisão Detalhada (`/github_webhook`, `/gitlab_webhook`)**: A IA analisa cada arquivo alterado para identificar problemas específicos. Os comentários de revisão são postados no PR/MR um a um em formato estruturado (por exemplo, apontando para linhas de código específicas, categoria do problema, gravidade, análise e sugestões). O modelo de IA gera os resultados da análise em formato JSON, que o sistema converte em múltiplos comentários independentes.
    - **Revisão Geral (`/github_webhook_general`, `/gitlab_webhook_general`)**: A IA realiza uma análise global de cada arquivo alterado e gera um comentário de resumo em formato Markdown para cada arquivo.
- **Fluxo Automatizado**:
    - Publica automaticamente os comentários de revisão da IA (vários no modo detalhado, um por arquivo no modo geral) no PR/MR.
    - Publica automaticamente um comentário de resumo no PR/MR após todos os arquivos serem revisados.
    - Mesmo que a IA não encontre nenhum problema digno de relato, serão publicados avisos amigáveis correspondentes e um comentário de resumo.
    - Processa tarefas de revisão de forma assíncrona para responder rapidamente ao webhook.
    - Evita revisões duplicadas do mesmo commit por meio do Redis.
- **Configuração Flexível**:
    - Define configurações básicas por meio de variáveis de ambiente.
    - Fornece um painel de administração web (`/admin`) e uma API (`/config/*`) para gerenciar:
        - Webhook Secret e Access Token de repositórios/projetos do GitHub/GitLab.
        - Parâmetros do LLM (API Key, Base URL, Model).
        - URLs de Webhook de notificação (WeCom, Webhook personalizado).
        - Consulta ao histórico de revisões da IA.
    - Usa Redis para armazenamento persistente de configurações e resultados de revisão.
- **Notificações e Registros**:
    - Envia resumos de revisão (incluindo link do PR/MR, informações de branch e resumo dos resultados) para WeCom e Webhooks personalizados.
    - Armazena os resultados da revisão no Redis (expiração padrão de 7 dias), permite consulta pelo painel administrativo e limpa automaticamente os registros de PR/MR fechados ou mesclados.
- **Implantação**: Suporta implantação com Docker ou execução direta da aplicação Python.

## 🚀 Início Rápido

### 🐳 Implantação Rápida
```bash
# 使用官方镜像
docker run -d -p 8088:8088 \
  -e ADMIN_API_KEY="your-key" \
  -e OPENAI_API_BASE_URL="https://api.openai.com/v1" \
  -e OPENAI_API_KEY="your-key" \
  -e OPENAI_MODEL="gpt-4o" \
  -e REDIS_HOST="your-redis-host" \
  -e REDIS_PASSWORD="your-redis-pwd"
  --name ai-code-review-helper \
  dingyufei/ai-code-review-helper:latest
```

> 📌 Variáveis de ambiente obrigatórias:
> - `ADMIN_API_KEY` - Senha do painel administrativo. Padrão: `change_this_unified_secret_key`
> - `OPENAI_API_KEY` - Chave do serviço de IA  
> - `REDIS_HOST` - Endereço do Redis

## Configuração

### 1. Variáveis de Ambiente (Principais)
-   `ADMIN_API_KEY`: **Obrigatória**. Chave secreta que protege a interface administrativa; o padrão é `change_this_unified_secret_key` — certifique-se de alterá-la.
-   `OPENAI_API_KEY`: **Obrigatória**. Chave da API OpenAI.
-   `OPENAI_MODEL`: (Padrão: `gpt-4o`) Modelo OpenAI utilizado.
-   `OPENAI_API_BASE_URL`: (Opcional) URL base da API OpenAI, no formato `http(s)://xxxx/v1`. Padrão: https://api.openai.com/v1
-   `WECOM_BOT_WEBHOOK_URL`: (Opcional) URL de webhook do bot do WeCom.
-   `REDIS_HOST`: **Obrigatória**. Endereço do servidor Redis. Se não estiver configurado ou não puder conectar, o serviço não iniciará.
-   `REDIS_PORT`: (Padrão: `6379`) Porta do servidor Redis.
-   `REDIS_PASSWORD`: (Opcional) Senha do Redis.
-   `REDIS_DB`: (Padrão: `0`) Número do banco de dados Redis.
-   `REDIS_SSL_ENABLED`: (Padrão: `true`) Se deve habilitar SSL para a conexão Redis. Defina como `false` para desabilitar SSL.
-   (Para mais variáveis como `SERVER_HOST`, `SERVER_PORT`, `GITHUB_API_URL`, `GITLAB_INSTANCE_URL`, etc., consulte os logs de inicialização ou o código-fonte.)

### 2. Painel Administrativo e API
- **Painel Administrativo (`/admin`)**: Fornece uma interface web para:
    - Configurar Webhook Secret e Access Token de repositórios do GitHub e projetos do GitLab.
    - Gerenciar parâmetros globais do LLM (OpenAI API Key, Base URL, Model).
    - Definir URLs globais de Webhook de notificação (bot do WeCom, Webhook personalizado).
    - Visualizar e gerenciar o histórico de registros de revisão da IA.
    - Todas as operações administrativas devem ser autenticadas pela chave definida na variável de ambiente `ADMIN_API_KEY`.
- **API de Configuração**: Fornece uma API RESTful (`/config/*`) para gerenciar programaticamente as configurações acima, exigindo igualmente o cabeçalho `X-Admin-API-Key` para autenticação.

**Persistência da Configuração**:
- **Redis (Obrigatório)**: Armazena configurações de repositórios/projetos, Commit SHAs processados e resultados de revisão da IA (expiração padrão de 7 dias; após fechar/mesclar o PR/MR, os registros associados também são limpos). O serviço depende fortemente do Redis para funcionar.
- **Variáveis de Ambiente**: Usadas principalmente para carregar configurações globais (como LLM Key/URL, informações de conexão do Redis, Admin API Key). Alterações feitas nessas configurações globais pelo painel administrativo entram em vigor imediatamente em tempo de execução, mas se o serviço reiniciar, elas serão recarregadas a partir das variáveis de ambiente. Portanto, recomenda-se gerenciar configurações globais que precisem de persistência por meio de variáveis de ambiente.

## Como Usar

1.  **Iniciar o Serviço**: Use Docker ou execute diretamente a aplicação Python, garantindo que as variáveis de ambiente necessárias (`ADMIN_API_KEY`, `OPENAI_API_KEY`, `REDIS_HOST`, etc.) estejam configuradas.
2.  **Configurar Repositório/Projeto**: Adicione a configuração do repositório GitHub ou projeto GitLab de destino pelo painel administrativo (`/admin`) ou pela API, incluindo o Webhook Secret e um Access Token com permissões de leitura e gravação de comentários em PR/MR.
3.  **Configurar Webhook**: Adicione um webhook nas configurações do repositório/projeto no GitHub/GitLab:
    - **Payload URL**: Aponta para o endereço do seu serviço e o endpoint de webhook correspondente (veja abaixo).
    - **Content type**: `application/json`.
    - **Secret**: Preencha com o Webhook Secret configurado no painel administrativo na etapa anterior.
    - **Events**: No GitHub selecione "Pull requests"; no GitLab marque "Merge request events".
4.  **Acionar Revisão**: Crie ou atualize um PR/MR e o serviço realizará a revisão de código automaticamente.

### Escolha do Modo de Revisão
- **Revisão Detalhada** (Endpoints: `/github_webhook`, `/gitlab_webhook`):
    - A IA tenta analisar detalhadamente as alterações de cada arquivo, com o objetivo de gerar comentários de revisão estruturados direcionados a linhas específicas de código (caso a IA consiga localizá-las).
    - Cada problema é publicado como um comentário independente na linha correspondente do PR/MR (se possível) ou como parte de um comentário geral.
    - Nesse modo, o modelo de IA é instruído a emitir os resultados da análise em formato JSON, que o sistema então analisa e converte em comentários no PR/MR.
    - Adequado para modelos com forte capacidade de seguir instruções e que produzam JSON estável (como a série GPT-4). Se os comentários não forem satisfatórios ou estiverem ausentes, verifique nos logs da aplicação se a saída bruta do LLM corresponde ao formato JSON esperado.
- **Revisão Geral** (Endpoints: `/github_webhook_general`, `/gitlab_webhook_general`):
    - A IA analisa o conteúdo completo de cada arquivo alterado e gera um único comentário de revisão em formato Markdown para esse arquivo.
    - Esse modo é adequado quando se deseja uma avaliação macroscópica das alterações de arquivo ou quando a saída do modelo no modo de revisão detalhada estiver instável.

### Modo de Desenvolvimento
```bash
# 1. 克隆仓库
git clone https://github.com/dingyufei615/ai-code-review-helper.git
cd ai-code-review-helper

# 2. 创建并激活虚拟环境
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. 安装依赖
pip install -r requirements.txt

# 4. 配置环境变量 (参考 .env.example 或 配置 部分)

# 5. 启动服务
python -m api.ai_code_review_helper

# 6. 运行测试 (可选)
python -m unittest discover tests
```

## Observações
- **Segurança**: Use sempre um `ADMIN_API_KEY` forte e guarde com segurança todos os Tokens e Secrets.
- **Custo**: Fique atento aos custos de chamadas à API do serviço LLM utilizado.
- **Logs**: O serviço exibe logs detalhados de execução no console para facilitar a solução de problemas.
- **Dependência do Redis**: O serviço depende fortemente do Redis para armazenar configurações e resultados.

## Contribuição
90% deste código foi criado em colaboração entre [Aider](https://github.com/Aider-AI/aider) + Gemini.
Pull Requests ou Issues são bem-vindos.
