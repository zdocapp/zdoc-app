<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/agent_scope_demo) | 
[English](https://zdoc.app/en/kute/agent_scope_demo) | 
[Español](https://zdoc.app/es/kute/agent_scope_demo) | 
[Français](https://zdoc.app/fr/kute/agent_scope_demo) | 
[日本語](https://zdoc.app/ja/kute/agent_scope_demo) | 
[한국어](https://zdoc.app/ko/kute/agent_scope_demo) | 
[Português](https://zdoc.app/pt/kute/agent_scope_demo) | 
[Русский](https://zdoc.app/ru/kute/agent_scope_demo)

# agent_scope_demo

Scaffold base de agentes construído com **AgentScope Java 2.0.5** e **Spring Boot 3.1.12**, cobrindo os componentes principais e os recursos de Harness.
A montagem do agente baseia-se principalmente na Builder API da documentação oficial do AgentScope 2.0.5, enquanto o Spring cuida do vínculo de configuração e do gerenciamento do ciclo de vida dos Beans.
Inclui página de chat e painel administrativo sem etapa de build (acompanhando automaticamente o tema claro / escuro do sistema), com suporte a conversas em streaming, processo de raciocínio, chamadas de ferramentas, confirmação HITL, envio de anexos e 6 níveis de permissão; o backend oferece Run API assíncrona + SSE, fila Kafka, troca a quente da configuração de modelo e escalonamento em múltiplos nós.

O projeto divide-se em duas camadas por responsabilidade, **sem misturar recursos do scaffold com a inicialização de demonstração**:

- `org.example.scaffold.*`: Camada de scaffold. Concentra a montagem do agente (vínculo de configuração, modelos, ferramentas, middleware, permissões, armazenamento de estado, `HarnessAgent`), persistência em banco de dados, recorte de AgentState e hooks de preparação do workspace; as ferramentas e middlewares incluídos são implementações de exemplo do próprio scaffold, prontas para substituição conforme a regra de negócio, e não pertencem à inicialização de demonstração.
- `org.example.demo.*`: Inicialização e execução de demonstração. Contém apenas os dados/fluxos de inicialização para colocar o exemplo no ar e os drivers de demonstração: cópia do template de workspace de exemplo (`DemoWorkspaceInitializer`), template de permissões padrão (`DemoPermissionConfiguration` / `DemoPermissionPolicy`), executor de demonstração (`AgentDemoRunner`) e demonstração de canal (`ChannelDemo`). Em produção, esses workspaces e políticas de permissão devem ser preparados antecipadamente (ou entregues via deploy / central de configuração), podendo este pacote ser removido diretamente.

## Sumário

- [Prévia da interface](#界面预览)
- [Documentação](#文档)
- [Execução](#运行)
  - [0. Dependências externas e inicialização do banco de dados (obrigatório antes da primeira inicialização)](#0-外部依赖与数据库初始化首次启动前必须执行)
  - [1. Configuração do modelo](#1-配置模型)
  - [2. Inicialização](#2-启动)
  - [3. Run API assíncrona e SSE](#3-异步-run-api-与-sse)
  - [4. Página de chat](#4-聊天页面)
  - [5. Painel administrativo](#5-管理后台)
  - [6. Recursos de extensão e configuração para produção](#6-扩展能力与生产化配置)
- [Estrutura de diretórios](#目录结构)
- [Mapeamento de componentes e código](#组件与代码映射)
- [Gerenciamento no Spring](#spring-管理方式)
- [Persistência em banco de dados (SQLite padrão, suporte a múltiplos bancos)](#数据库持久化默认-sqlite支持多数据库)
- [Observações](#说明)

## Prévia da interface

A página de chat e o painel administrativo compartilham a mesma linguagem visual, acompanham automaticamente o tema claro / escuro do sistema e são empacotados com a aplicação sem etapa de build.

| Página de chat (desktop claro) | Página de chat (desktop escuro) |
| - | - |
| ![Página de chat (desktop claro)](docs/images/chat-light-desktop.jpg) | ![Página de chat (desktop escuro)](docs/images/chat-dark-desktop.jpg) |

| Login do painel administrativo (claro) | Configuração de modelo no admin (escuro) |
| - | - |
| ![Login do painel administrativo (claro)](docs/images/admin-login-light.jpg) | ![Configuração de modelo no admin (escuro)](docs/images/admin-model-dark.jpg) |

Página de chat móvel:

<img src="docs/images/chat-light-mobile.jpg" alt="Página de chat (móvel)" width="320" />

## Documentação

| Documento | Conteúdo |
| - | - |
| [docs/脚手架说明文档.md](docs/脚手架说明文档.md) | Documentação completa de arquitetura por camadas e módulos: papel de cada componente, cadeia de chamadas e problemas resolvidos, com explicação de código-fonte e diagramas de arquitetura/sequência/máquina de estados, incluindo modelo de dados, checklist de estabilidade e segurança, pontos de extensão e recomendações para produção |
| [docs/本地测试与二次开发指南.md](docs/本地测试与二次开发指南.md) | Preparação do ambiente local, inicialização do banco de dados, quatro formas de inicialização, verificação de APIs e páginas, testes automatizados e guia de troubleshooting; passos de desenvolvimento secundário (novas ferramentas/middlewares/subagentes/provedores de modelo/endpoints/tabelas, autenticação personalizada, substituição de fila e log de eventos, customização de permissões e workspace) e checklist pré-commit |

## Execução

Requisito: **JDK 17+** (requisito mínimo do AgentScope Java 2.0.5).

> Atenção: **o próprio Maven também precisa rodar em JDK 17+** (não apenas o target de compilação). Se `JAVA_HOME` no terminal apontar para JDK 8,
> o carregamento de `spring-boot-maven-plugin:3.1.12` (class file version 61) falhará imediatamente:
> `UnsupportedClassVersionError: ... this version of the Java Runtime only recognizes class file versions up to 52.0`.
> Em ambientes com múltiplos JDKs, use `scripts/dev-up.sh` (o script fixa automaticamente o JDK 17),
> ou informe manualmente: `JAVA_HOME=$(/usr/libexec/java_home -v 17) mvn -q -pl starter spring-boot:run`.

### 0. Dependências externas e inicialização do banco de dados (obrigatório antes da primeira inicialização)

A ordem de inicialização local é fixa: **inicializar / confirmar o banco SQLite → iniciar o Kafka e aguardar o healthcheck passar → iniciar a aplicação**.
Na inicialização, a aplicação **não cria tabelas automaticamente**; ela apenas verifica se existem e falha rapidamente instruindo a execução do script de inicialização caso falte alguma.
O Kafka é a implementação padrão da fila de comandos e do log de eventos (`demo.run.queue=kafka`, `demo.run.event-log=kafka`); sem o Kafka iniciado, a aplicação ainda sobe, mas criar um run retornará `503 RUNTIME_UNAVAILABLE`.

#### 0.1 Inicialização e backup do banco de dados

As instruções de criação de tabelas ficam mantidas separadamente em `starter/src/main/resources/db/`; escolha o arquivo conforme o banco de dados (scripts idempotentes):

```bash
# 默认 SQLite（目录不存在时先创建）
mkdir -p .agentscope
sqlite3 .agentscope/agentscope.db < starter/src/main/resources/db/schema-sqlite.sql

# 其他数据库示例（当前仓库提供 MySQL / MariaDB 脚本）：
# mysql -h 127.0.0.1 -u root -p agent_demo < starter/src/main/resources/db/schema-mysql.sql
```

| Script | Banco de dados suportado |
| - | - |
| `db/schema-sqlite.sql` | SQLite (padrão) |
| `db/schema-mysql.sql` | MySQL / MariaDB |

O script de inicialização cria 9 tabelas: estado de sessão `agentscope_sessions`, permissões `agentscope_permission_state`, configuração de modelo `agentscope_model_config`, execuções `agent_run`, mensagens `conversation_message`, tabelas do painel administrativo `agentscope_admin_config` (sobrescritas em tempo de execução), `agentscope_custom_tool` (ferramentas HTTP personalizadas) e `agentscope_custom_skill` (habilidades personalizadas), além dos metadados de anexos do chat `agentscope_attachment` (os bytes não são gravados no banco).

> Atualização de bancos antigos: execute o script novamente uma vez para adicionar as 3 tabelas do painel administrativo (todas usam `CREATE TABLE IF NOT EXISTS` e podem ser reexecutadas com segurança).
> A coluna de nível de permissão `agentscope_permission_state.chat_level` é uma **coluna nova** que o script não adiciona a tabelas já existentes; em bancos antigos, execute manualmente uma vez:
> `ALTER TABLE agentscope_permission_state ADD COLUMN chat_level VARCHAR(16);` (sem essa coluna a aplicação continua subindo e as regras de permissão funcionam normalmente, apenas o nível selecionado não será lembrado).

O arquivo SQLite padrão é `.agentscope/agentscope.db` (ignorado pelo Git, não commitado). Para backup, prefira o comando de backup online do SQLite em vez de copiar diretamente um arquivo em escrita:

```bash
mkdir -p .agentscope/backups
sqlite3 .agentscope/agentscope.db ".backup '.agentscope/backups/agentscope-$(date +%Y%m%d-%H%M%S).db'"

# 恢复：停止应用与 Kafka 消费后，用备份文件替换数据库并重启
# cp .agentscope/backups/agentscope-YYYYMMDD-HHMMSS.db .agentscope/agentscope.db
```

> Ao compartilhar banco entre múltiplas instâncias, o arquivo local SQLite serve apenas para validação em máquina única; para múltiplos hosts, migre para MySQL / PostgreSQL conforme «Persistência em banco de dados → Trocar para outro banco de dados».

#### 0.2 Iniciar o Kafka com Docker Compose (apenas desenvolvimento local)

A raiz do repositório fornece `docker-compose.yml` para subir somente um nó único de Kafka via Docker Compose (modo KRaft, sem ZooKeeper), com healthcheck e persistência em volume nomeado; o banco continua sendo o SQLite local e não é iniciado pelo Compose.

```bash
# 首次准备本地环境文件（.env 已忽略，不提交）
cp .env.example .env

# 方式一：脚本按顺序执行 docker compose up -d --wait 等待 Kafka 健康，再以 docker profile 启动应用
./scripts/dev-up.sh

# 方式二：手动分步执行
docker compose up -d --wait
mvn -q -pl starter spring-boot:run -Dspring-boot.run.profiles=docker

# 停止 Kafka（保留数据卷）；需要清理本地 Kafka 数据时追加 -v
docker compose down
```

- `.env` guarda apenas padrões locais não sensíveis (portas, nome do contêiner, configuração de Topics etc.); credenciais Kafka SASL/SSL devem ser injetadas exclusivamente via variáveis de ambiente, `.env` não commitado ou gerenciador de segredos, nunca gravadas no repositório.
- `application-docker.yml` sobrescreve apenas `spring.kafka.bootstrap-servers` (padrão `localhost:9092`) e `demo.run.role=all`, sem alterar a fonte de dados SQLite.
- O Compose destina-se apenas ao desenvolvimento e validação local; um único broker com fator de replicação 1 não serve para produção. Veja «Cuidados de deploy do Kafka em produção» abaixo.

### 1. Configuração do modelo

A configuração de modelo adota uma estratégia em camadas **banco de dados em primeiro lugar + fallback na configuração do Spring**:

- Quando existe uma configuração padrão habilitada na tabela `agentscope_model_config` (`id=1, enabled=1`), ela tem prioridade;
  campos vazios em `provider` / `model_name` / `base_url` / `api_key_encrypted` / `stream` herdam campo a campo de `demo.model.*`.
- Se não houver registro ou se estiver desabilitado, o fallback completo volta para `demo.model.*`.
- Na inicialização, `ModelConfigService` carrega a configuração e inicializa o modelo; tabela ausente, configuração inválida ou falha ao descriptografar causam falha rápida.
- Quando nenhuma das fontes possui API Key válida, a aplicação ainda inicia e o Runner exibe uma descrição offline dos componentes.

#### 1.1 Fallback de configuração Spring (`demo.model.*`)

Propriedades Spring com prefixo `demo.model`; mesmo sem configurar API Key, a aplicação inicia e imprime o mapa offline de componentes:

```bash
# 本地敏感配置（api-key / base-url / 模型名等）放在 starter/src/main/resources/application-local.yml，
# 该文件已加入 .gitignore，不会提交到 Git；可参考同目录 application.yml 中的 demo.model 结构。
export DASHSCOPE_API_KEY=sk-xxxx
# 也可使用 Spring 宽松绑定的环境变量（优先级高于 application.yml）：
# export DEMO_MODEL_API_KEY=sk-xxxx
# 或在 application-local.yml 中配置（默认激活 local profile）：
#   demo:
#     model:
#       provider: dashscope            # 可选：dashscope（阿里云百炼）/ openai（OpenAI 及兼容网关）
#       api-key: sk-xxxx
#       model-name: qwen-plus
#       base-url: https://dashscope.aliyuncs.com/compatible-mode/v1
#       stream: true
# 也可用命令行参数覆盖：--demo.model.api-key=sk-xxxx

# 使用 OpenAI 或 OpenAI 兼容网关（DeepSeek / 企业内网网关 / vLLM 等）：
#   demo:
#     model:
#       provider: openai
#       api-key: sk-xxxx
#       base-url: https://api.openai.com/v1   # 兼容网关地址，provider=openai 时必填
#       model-name: gpt-4.1-mini
#       stream: true
```

#### 1.2 Configuração no banco e criptografia de API Key

A tabela `agentscope_model_config` armazena apenas uma configuração padrão. A API Key é gravada criptografada em AES-256-GCM com prefixo `ENC1:` em `api_key_encrypted`, nunca em texto plano. A frase secreta mestra e o salt são injetados por variáveis de ambiente (não faça commit):

```bash
# password 至少 16 个字符；salt 为至少 16 位的偶数长度十六进制字符串
export AGENTSCOPE_MODEL_CRYPTO_PASSWORD='your-master-password-16+'
export AGENTSCOPE_MODEL_CRYPTO_SALT='0123456789abcdef0123456789abcdef'
```

- Gravação / atualização: injete `ModelConfigService` e chame `saveConfig(ModelConfigInput)`; a API Key informada é criptografada antes de persistir.
  Sem nova chave, o texto cifrado existente é mantido; com `clearApiKey=true`, o texto cifrado é limpo e passa a herdar `demo.model.api-key`.
- Atualização em tempo de execução: após editar o banco externamente, chame `ModelConfigService#refresh()`; o modelo atual só é substituído atomicamente após validação da nova configuração e construção bem-sucedida do modelo; em caso de falha, o modelo antigo permanece ativo e o erro é registrado em log.
- Retorno ao fallback: `ModelConfigService#clearConfig()` remove a configuração do banco e volta a usar `demo.model.*`.
- Não há teste obrigatório de conectividade remota com o modelo na inicialização, evitando que instabilidades do provedor bloqueiem o boot da aplicação.

#### 1.3 API HTTP de gerenciamento

Após iniciar, o serviço escuta por padrão na porta `8081` (sobrescrevível por `SERVER_PORT` ou `server.port`), expondo os endpoints de gestão do modelo:

| Método | Caminho | Descrição |
| - | - | - |
| `GET` | `/api/model/config` | Consulta a configuração efetiva atual (API Key retorna apenas resumo mascarado) |
| `PUT` | `/api/model/config` | Salva / atualiza a configuração padrão no banco e aplica troca a quente imediatamente |
| `DELETE` | `/api/model/config` | Remove a configuração do banco e volta para `demo.model.*` |
| `POST` | `/api/model/config/refresh` | Relê o banco de dados e atualiza o modelo atomicamente |

```bash
# 查询当前配置
curl http://localhost:8081/api/model/config

# 更新配置：apiKey 明文仅出现在请求中，服务端加密为 ENC1: 密文后入库
curl -X PUT http://localhost:8081/api/model/config \
  -H 'Content-Type: application/json' \
  -d '{"provider":"openai","modelName":"gpt-4.1-mini","baseUrl":"https://api.openai.com/v1",
       "apiKey":"sk-xxxxxx","stream":true,"enabled":true,"updatedBy":"admin"}'

# 外部直接改库后刷新
curl -X POST http://localhost:8081/api/model/config/refresh

# 清除数据库配置并回退 demo.model.*
curl -X DELETE http://localhost:8081/api/model/config
```

- Deixar a API Key vazia sem enviar `clearApiKey` preserva o texto cifrado atual; enviar `"clearApiKey": true` apaga o texto cifrado e herda `demo.model.api-key`.
- Parâmetros inválidos retornam `400`, erros de estado no servidor (chave de criptografia não configurada, falha de persistência) retornam `500`, sempre no formato uniforme:
  `{"code":"...","message":"...","traceId":"..."}`.
- Por padrão (com autenticação desativada), esta API não é protegida e serve apenas para administração interna / testes locais; em produção, ative a autenticação e proteja-a no gateway ou na camada de segurança.

```java
// 示例：管理端 / CLI 注入 ModelConfigService 后保存配置并热刷新
modelConfigService.saveConfig(new ModelConfigInput(
        "openai", "gpt-4.1-mini", "https://api.openai.com/v1",
        "sk-xxxxxx", false, true, true, "admin"));

// 外部直接改库后手动刷新
modelConfigService.refresh();
```

#### 1.4 `/refresh` em múltiplos nós e adaptação com MQ

A implementação atual atualiza apenas o nó que recebeu a requisição HTTP. O banco compartilhado mantém a fonte de verdade, mas não notifica proativamente outros nós;
`Model` existe somente no cache local de cada nó e não deve ser serializado para tráfego em Redis ou MQ.

Em produção, recomenda-se o padrão **«gravação no banco + mensagem de alteração de configuração + refresh local em cada nó»**:

1. Após concluir a escrita no banco, o nó atualizador publica um evento leve, como `agentscope-model-config-changed`;
   o evento deve conter apenas `eventId`, `configId` e `occurredAt`, nunca API Key, texto cifrado ou objeto `Model`.
2. Cada nó da aplicação consome o evento e chama seu próprio `ModelConfigService#refresh()`, relendo a configuração mais recente do banco,
   e `ModelProvider` reutiliza ou recria o `Model` local conforme a configuração.
3. Mensagens duplicadas são idempotentes: o consumidor sempre relê o último estado do banco em vez de sobrescrever com o payload da mensagem; se o consumo falhar, o modelo anterior é mantido
   e a camada adaptadora de MQ trata retentativas, alertas e fila de mensagens mortas.
4. O nó atualizador pode concluir sua troca a quente imediatamente e em seguida emitir o evento aos demais; falhas de envio exigem log e compensação,
   podendo somar um refresh periódico de baixa frequência como rede de segurança para evitar nós presos em configurações antigas.

Na integração, faça a camada de aplicação depender apenas de um «publicador de mudança de configuração» e um «tratador de evento de mudança», isolando o MQ concreto em um adaptador;
assim implementações locais e MQs de produção (RocketMQ / Kafka / RabbitMQ etc.) são intercambiáveis sem alterar a lógica de criação e cache de modelos.

Para testes locais, escolha conforme o objetivo:

- **Validar apenas o fluxo publicação / consumo (única JVM)**: use diretamente `ApplicationEventPublisher` + `@EventListener` do Spring,
  sem middleware adicional; não é um MQ entre processos e não valida notificações multi-nó.
- **Validar dois nós de aplicação (entre processos)**: uma forma prática é usar Redis Pub/Sub local, por exemplo
  `docker run --rm --name agentscope-redis -p 6379:6379 redis:7-alpine`, iniciando duas instâncias com
  `SERVER_PORT` distintos. O Redis Pub/Sub não persiste mensagens e serve bem para testar notificações de refresh de cache; ao subir, cada nó já lê
  a configuração mais recente do banco. Se precisar garantir entrega sem perdas, adote um MQ persistente com retentativas e mantenha o refresh periódico de fallback.

### 2. Inicialização

```bash
# 服务模式（默认）：只提供 HTTP API、聊天页面与 Worker 执行链路，启动后不执行任何演示
mvn -q -pl starter spring-boot:run

# 引导式自动演示（需显式开启 demo.runner.enabled）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments=--demo.runner.enabled=true

# 交互对话模式（支持 /state /plan /perm /clear /exit）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --chat"

# Docker 沙箱模式（需要本机 Docker 可用）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --demo.agent.sandbox-enabled=true"
```

Em ambientes com múltiplos JDKs, prefira `scripts/dev-up.sh`: o script seleciona explicitamente o JDK 17 (`/usr/libexec/java_home -v 17`),
executa `docker compose up -d --wait` para subir o Kafka e validar sua saúde e, por fim, inicia a aplicação com o profile `local`.

```bash
scripts/dev-up.sh
```

O executor de demonstração em linha de comando `AgentDemoRunner` (junto do `HarnessAgent` residente de demonstração) é controlado por `demo.runner.enabled` e vem **desativado por padrão** (`DEMO_RUNNER_ENABLED=false`): desativado, nenhum dos dois Beans é registrado e a aplicação não chama o modelo automaticamente no boot;
ative-o com `--demo.runner.enabled=true` ou a variável de ambiente `DEMO_RUNNER_ENABLED=true`.

Qualquer propriedade em `demo.agent.*` pode ser sobrescrita via variável de ambiente ou argumento de linha de comando; consulte as definições em
`starter/src/main/resources/application.yml` e `AgentProperties`. O profile `local` é ativado por padrão, alterável via
`--spring.profiles.active=xxx` ou `SPRING_PROFILES_ACTIVE`; configurações sensíveis locais ficam em
`starter/src/main/resources/application-local.yml` (ignorado pelo Git, não commitado).

Com o serviço no ar, abra <http://localhost:8081/chat> (a raiz `/` redireciona automaticamente) para usar a página de chat embutida;
veja os detalhes em «4. Página de chat» abaixo.

### 3. Run API assíncrona e SSE

O WebFlux fornece a Run API para tarefas longas: `POST` cria um run e retorna imediatamente `runId + streamUrl`; o Worker consome da fila de comandos Kafka e
conduz `AgentRuntime` usando lease/CAS no banco; SSE reproduz e acompanha em tempo real (`tail`) o log de eventos Kafka por `{partition}:{offset}`,
enquanto as mensagens finais e o estado do run são persistidos no SQLite. O padrão é `demo.run.role=all` (API + Worker), podendo ser dividido em `api` e `worker` em deploy multi-instância.

#### 3.1 Endpoints REST

| Método | Caminho | Descrição | Status de sucesso |
| - | - | - | - |
| `POST` | `/api/chat/runs` | Cria um run (repetição da chave de idempotência retorna o run existente) | Novo `202`; hit idempotente `200` |
| `GET` | `/api/chat/runs/{runId}` | Consulta status do run, código/mensagem segura de erro, consumo e referência à mensagem de saída | `200` |
| `GET` | `/api/chat/runs/{runId}/stream` | Assinatura SSE / retomada após desconexão | `200 text/event-stream` |
| `POST` | `/api/chat/runs/{runId}/cancel` | Cancelamento explícito do run (idempotente) | Na fila cancelado direto / já terminal `200`; em execução aceito `202` |
| `GET` | `/api/chat/sessions/{sessionId}/messages` | Paginação por cursor do histórico (`before={createdAt}:{messageId}`, `limit=1..100`, padrão 20) | `200` |
| `GET` | `/api/chat/sessions` | Lista paginada de sessões (`limit=1..100` padrão 50, `offset` não negativo padrão 0), ordenada por atividade recente decrescente | `200` |
| `POST` | `/api/chat/sessions` | Aloca novo identificador de sessão (persistido no banco ao criar o primeiro run) | `201` |
| `DELETE` | `/api/chat/sessions/{sessionId}` | Remove a sessão e suas mensagens; `404` se inexistente ou de outro usuário, `409` se ainda houver run ativo | `204` |
| `POST` | `/api/chat/attachments` | Faz upload de anexo (multipart, campo `file`; `?sessionId=` opcional) e retorna referência do anexo | `201` |
| `GET` | `/api/chat/attachments/{attachmentId}` | Lê os bytes do anexo (imagens inline para miniaturas e histórico) | `200` |
| `DELETE` | `/api/chat/attachments/{attachmentId}` | Remove anexo ainda não enviado | `204` |
| `GET` | `/api/chat/sessions/{sessionId}/pending-confirmations` | Consulta chamadas de ferramentas aguardando confirmação humana (permissão ASK) na sessão | `200` |
| `GET` | `/api/chat/sessions/{sessionId}/permission-level` | Consulta o nível de permissão atual da sessão e todas as opções disponíveis | `200` |
| `PUT` | `/api/chat/sessions/{sessionId}/permission-level` | Alterna o nível de permissão da sessão (`ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full`, persistido por sessão, válido no próximo run) | `200` |
| `GET` | `/api/me` | Identificador do usuário atual, papel e status de autenticação | `200` |
| `GET` | `/chat` | Entrada da página de chat (`/` redireciona para `/chat`) | `200 text/html` |

Exemplos de requisição e resposta para criação de run:

```bash
curl -X POST http://localhost:8081/api/chat/runs \
  -H 'Content-Type: application/json' \
  -H 'X-API-Key: <api-key>' \
  -d '{"sessionId":"s-1","input":"请帮我总结这份文档","idempotencyKey":"idem-001"}'
```

```json
{
  "runId": "9ecce715-2415-48dc-aab3-daad5fab22a6",
  "sessionId": "s-1",
  "status": "QUEUED",
  "streamUrl": "/api/chat/runs/9ecce715-2415-48dc-aab3-daad5fab22a6/stream",
  "createdAt": 1700000000000
}
```

Convenções e códigos de erro:

- A chave de idempotência é única por `(userId, idempotencyKey)`; mesma chave com mesmo `sessionId/input` retorna o run original (`200`), enquanto requisição divergente retorna `409 IDEMPOTENCY_CONFLICT`.
- Apenas um run ativo (`QUEUED/RUNNING`) é permitido por sessão; conflito retorna `409 RUN_ALREADY_ACTIVE` com o run ativo em `details.activeRunId`;
  exceder o limite de runs ativos por usuário retorna `429 ACTIVE_RUN_LIMIT_EXCEEDED`, e exceder a taxa de criação retorna `429 RATE_LIMITED`.
- Entrada vazia, acima do limite (`demo.run.max-input-chars`) ou com parâmetros inválidos retorna `400 INVALID_ARGUMENT`; recurso inexistente ou de outro usuário retorna uniformemente `404 RUN_NOT_FOUND` sem vazar existência.
- Semântica de cancelamento: `QUEUED` vai direto via CAS para `CANCELLED` gravando evento terminal; `RUNNING` marca `cancel_requested=1`, o Worker detecta em ≤1s, cancela a execução, salva a saída parcial não vazia produzida e persiste `CANCELLED`; cancelamentos repetidos em estado terminal são idempotentes.
- O comando Kafka é enviado de forma síncrona após o commit da transação no banco; falha no envio converge o run para `FAILED / ENQUEUE_FAILED` e retorna `503 RUNTIME_UNAVAILABLE`, sem deixar `QUEUED` pendente.
- Resposta de erro uniforme em JSON: `{"code":"...","message":"...","traceId":"...","details":{...}}` (`details` opcional); endpoints de consulta não retornam entrada do usuário, saída do modelo nem texto cifrado.

Resposta paginada de histórico de mensagens: `{"items":[{"messageId":"...","runId":"...","role":"USER|ASSISTANT","content":"conteúdo descriptografado","contentType":"text","metadataJson":null,"createdAt":1700000000000}],"nextBefore":"1700000000000:msg-id"}`, em ordem decrescente de criação; `nextBefore=null` indica que não há mensagens anteriores.

#### 3.2 Contrato de eventos SSE

```text
id:0:1
event:content
data:{"type":"CONTENT","runId":"...","delta":"模型输出增量"}

id:0:2
event:run_completed
data:{"type":"RUN_COMPLETED","runId":"...","status":"COMPLETED","outputMessageId":"..."}

: heartbeat
```

- `id` usa diretamente `{partition}:{offset}` do registro do evento (partição definida pelo hash de `runId`, sem `seq` extra); `event` usa o nome de fio do tipo de evento: `run_started`, `thinking`, `content`, `tool_start`, `tool_end`, `run_completed`, `run_failed`, `run_cancelled`; `data` é o JSON de `RunEvent`.
- Deltas consecutivos de `content`/`thinking` são agregados pelo publicador conforme `demo.run.event-coalesce-window` e `demo.run.event-coalesce-max-chars` antes de gravar no log de eventos; demais tipos são gravados imediatamente.
- A retomada lê primeiro o cabeçalho `Last-Event-ID`, aceitando `?lastEventId=` como fallback (`EventSource` nativo não permite cabeçalhos customizados); cursor malformado, com partição inconsistente ou além do limite retorna `400 INVALID_EVENT_CURSOR`; cursor anterior ao menor offset disponível na partição (fora da janela de retenção) retorna `410 EVENT_CURSOR_EXPIRED`, mesmo com o run já terminal, devendo o cliente consultar `GET /api/chat/runs/{runId}` ou o histórico em vez de perder eventos silenciosamente.
- Sem cursor e run ativo: lê e acompanha (`tail`) filtrando por `runId` desde o menor offset disponível da partição; sem cursor e run já terminal: emite diretamente um evento terminal sintético no nível atual sem reproduzir deltas históricos.
- O heartbeat é uma linha de comentário SSE `: heartbeat` (sem `id`, não gravada no log e sem atualizar `Last-Event-ID` no cliente), no intervalo `demo.run.sse-heartbeat` (padrão 15s, `0` desativa).
- Quando ocioso, verifica o status no banco a cada `demo.run.sse-idle-db-check` (padrão 5s); se o banco já estiver em estado terminal mas o stream não recebeu evento terminal (cobrindo falha entre o commit no banco e a escrita do evento), emite um evento terminal sintético e encerra o stream.
- Erros antes do início do stream (`400/401/404/410/503`) retornam HTTP JSON normal; falhas de leitura após iniciado o stream viram evento `run_failed` e encerram o stream sem expor stack trace interno. A desconexão do cliente apenas cancela a assinatura e **não altera o estado do run**; para parar a geração é preciso chamar o endpoint de cancelamento.

```bash
# 断线续流示例：请求头 Last-Event-ID 优先于 lastEventId 查询参数
curl -N http://localhost:8081/api/chat/runs/<runId>/stream \
  -H 'Accept: text/event-stream' \
  -H 'Last-Event-ID: 0:12' \
  -H 'X-API-Key: <api-key>'
```

#### 3.3 Diferenças de autenticação entre EventSource e fetch streaming

Com a autenticação habilitada (`demo.auth.enabled=true`), `/api/chat/**` é protegido e aceita `Authorization: Bearer <key>` ou `X-API-Key: <key>`. O `EventSource` nativo **não aceita cabeçalhos customizados**, existindo portanto duas abordagens:

1. **Recomendado: `fetch` + `ReadableStream` (ou `@microsoft/fetch-event-source`)**, permitindo enviar cabeçalhos de autenticação e `Last-Event-ID` sem expor a chave na URL:

```javascript
let lastEventId = null;
async function openStream(runId) {
  const headers = { Accept: 'text/event-stream', 'X-API-Key': '<api-key>' };
  if (lastEventId) headers['Last-Event-ID'] = lastEventId;
  const resp = await fetch(`/api/chat/runs/${runId}/stream`, { headers });
  if (!resp.ok) {
    // 流开始前错误为普通 HTTP JSON（401/404/410 等），按 resp.json() 处理
    throw new Error(`HTTP ${resp.status}`);
  }
  const reader = resp.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += value;
    let index;
    while ((index = buffer.indexOf('\n\n')) >= 0) {
      const frame = buffer.slice(0, index);
      buffer = buffer.slice(index + 2);
      let event = 'message';
      let data = [];
      for (const line of frame.split('\n')) {
        if (line.startsWith('id:')) lastEventId = line.slice(3).trim();
        else if (line.startsWith('event:')) event = line.slice(6).trim();
        else if (line.startsWith('data:')) data.push(line.slice(5).trim());
        // 以 ':' 开头的心跳注释行直接忽略
      }
      if (data.length) handleEvent(event, JSON.parse(data.join('\n')));
    }
  }
}
openStream(runId).catch(() => setTimeout(() => openStream(runId), 1000));
```

2. **`EventSource` nativo** é indicado apenas quando a autenticação ocorre via gateway ou cookie de sessão; a retomada usa `?lastEventId=0:12` na URL.
   **Não** coloque API Keys de longa duração na query string (ficariam em logs de proxy/acesso e no histórico do navegador) nem dependa de cabeçalhos `Authorization` customizados no `EventSource`.

#### 3.4 Cuidados com proxy reverso e gateway

O SSE exige conexões longas e entrega quadro a quadro; no deploy, desative bufferização e compressão de resposta e garanta read timeout maior que o intervalo de heartbeat:

- As respostas já incluem `Cache-Control: no-cache` e `X-Accel-Buffering: no`; no Nginx ainda é recomendável configurar explicitamente: `proxy_http_version 1.1; proxy_buffering off; proxy_cache off; gzip off; proxy_read_timeout 3600s;` (`proxy_read_timeout` deve superar `demo.run.sse-heartbeat` e também o intervalo da checagem ociosa de banco, se ativa).
- Em gateways cloud / CDN / load balancers, desative bufferização, compressão e cache para `text/event-stream`; não aplique `Content-Encoding: gzip` ao SSE.
- Antes de o proxy ou gateway encerrar uma conexão por timeout, o cliente pode retomar automaticamente com `Last-Event-ID`; após concluir o stream o cliente ainda pode guardar `lastEventId`, mas eventos de runs terminais podem expirar (`410`), caso em que deve consultar status ou histórico.
- Se o proxy limitar a duração máxima de uma conexão, garanta que supere `demo.run.run-timeout` ou combine com heartbeat e reconexão com retomada.

#### 3.5 Tabela geral de configurações

Além de `spring.kafka.*`, todas as configurações de run assíncrono são declaradas em `RunProperties` (prefixo `demo.run`) e `RetentionProperties` (prefixo `demo.retention`), com valores padrão em `application.yml`:

| Propriedade | Padrão | Descrição |
| - | - | - |
| `demo.run.role` | `all` | Papel de execução: `all` / `api` / `worker` |
| `demo.run.queue` | `kafka` | Implementação da fila de comandos: `kafka` / `memory` (`memory` apenas local/testes) |
| `demo.run.event-log` | `kafka` | Implementação do log de eventos: `kafka` / `memory` (`memory` apenas local/testes) |
| `demo.run.default-user-id` | `local-user` | Usuário padrão quando a autenticação está desativada |
| `demo.run.max-active-per-user` | `2` | Limite de runs ativos por usuário |
| `demo.run.create-rate-limit-per-minute` | `30` | Limite de criação de runs por minuto por usuário |
| `demo.run.max-input-chars` | `8000` | Limite de caracteres por entrada |
| `demo.run.max-attempts` | `3` | Máximo de tentativas por run (incluindo a primeira) |
| `demo.run.run-timeout` | `30m` | Tempo máximo de execução por run; ao estourar vai para `FAILED / RUN_TIMEOUT` |
| `demo.run.lease-duration` | `60s` | Duração do lease do Worker |
| `demo.run.lease-renew-interval` | `15s` | Intervalo de renovação do lease |
| `demo.run.reaper-interval` | `15s` | Ciclo de varredura de reconciliação do Reaper |
| `demo.run.queued-stale-threshold` | `30s` | Limiar para reenviar comandos parados em `QUEUED` |
| `demo.run.shutdown-grace` | `20s` | Janela de espera no desligamento gracioso do Worker; ao expirar devolve o lease para `QUEUED` sem estado terminal |
| `demo.run.sse-heartbeat` | `15s` | Intervalo de heartbeat SSE; `0` desativa |
| `demo.run.sse-idle-db-check` | `5s` | Intervalo da checagem de estado terminal no banco em inatividade SSE; `0` desativa |
| `demo.run.event-coalesce-window` | `80ms` | Janela de agregação para `content`/`thinking` |
| `demo.run.event-coalesce-max-chars` | `512` | Limiar de caracteres para agregação de deltas; grava ao atingir |
| `demo.run.memory-queue-capacity` | `1000` | Capacidade da fila em memória (`queue=memory`) |
| `demo.run.memory-event-max-events` | `10000` | Máximo de eventos no log em memória (`event-log=memory`) |
| `demo.run.memory-event-retention` | `2h` | Janela de retenção do log de eventos em memória (`event-log=memory`) |
| `demo.run.kafka.commands-topic` | `agent.runs.commands` | Topic de comandos de tarefas |
| `demo.run.kafka.events-topic` | `agent.runs.events` | Topic do log de eventos |
| `demo.run.kafka.dlt-topic` | `agent.runs.commands.dlt` | Topic DLT para comandos inválidos |
| `demo.run.kafka.consumer-group-id` | `agent-run-worker` | Grupo consumidor de comandos |
| `demo.run.kafka.topic-partitions` | `6` | Número de partições para novos Topics |
| `demo.run.kafka.topic-replicas` | `1` | Fator de replicação para novos Topics (1 local; produção deve ser ≥3) |
| `demo.run.kafka.commands-retention` | `7d` | Retenção do Topic de comandos |
| `demo.run.kafka.events-retention` | `2h` | Retenção do Topic de eventos; deve cobrir a janela de reconexão |
| `demo.run.kafka.dlt-retention` | `14d` | Retenção do Topic DLT |
| `demo.run.kafka.produce-timeout` | `10s` | Timeout de espera por metadados/confirmação na produção |
| `demo.run.kafka.consumer-concurrency` | `2` | Concorrência de consumo por Worker |
| `demo.run.kafka.max-poll-records` | `1` | Número de comandos por `poll` |
| `demo.run.kafka.auto-create-topics` | `true` | Se a aplicação cria Topics automaticamente (em produção recomenda-se `false`, com pré-criação pela operação) |
| `demo.run.kafka.topic-cleanup-policy-compact-delete` | `false` | Se usa política de limpeza `compact,delete` |
| `demo.retention.enabled` | `false` | Chave da limpeza por retenção de dados de sessão |
| `demo.retention.cron` | `0 30 3 * * *` | Expressão cron do agendamento de limpeza |
| `demo.retention.message-days` | `90` | Dias de retenção de mensagens |
| `demo.retention.run-days` | `30` | Dias de retenção de runs em estado terminal |
| `demo.retention.batch-size` | `500` | Registros removidos por lote |

`spring.kafka.producer.*` vem com `acks=all`, `retries=5`, `enable.idempotence=true` e `compression.type=lz4`;
`spring.kafka.consumer.enable-auto-commit=false` e `auto-offset-reset=earliest`, com consumidor dedicado fazendo commit manual de offsets na fila Kafka.
Com `demo.retention.enabled=true`, a rotina de limpeza remove apenas mensagens e runs terminais anteriores ao prazo de retenção, nunca removendo `QUEUED` ou `RUNNING`; `db/schema-mysql.sql` é mantido sincronizado.

#### 3.6 Cuidados de deploy do Kafka em produção

- O Docker Compose local usa apenas um nó KRaft único (replicação 1) para desenvolvimento/validação; em produção exige-se cluster Kafka com ≥ 3 brokers, replicação de Topics ≥ 3, `min.insync.replicas=2`, `unclean.leader.election.enable=false`, mantendo `acks=all` e produtor idempotente ativados.
- Em produção, desative a criação automática de Topics no broker (`auto.create.topics.enable=false`) e defina `demo.run.kafka.auto-create-topics=false`, deixando a equipe de operações pré-criar os Topics de comandos, eventos e DLT com partições, réplicas, retenção e política de limpeza adequadas.
- Semântica dos Topics: Topic de comandos com key=`sessionId` (entrega persistente de tarefas; comandos duplicados são deduplicados de forma idempotente via CAS no banco, e comandos inválidos ou não desserializáveis vão para DLT); Topic de eventos com key=`runId` (reprodução e retomada por `{partition}:{offset}`); a retenção de eventos deve cobrir a duração típica de um run e a janela de reconexão do cliente; após expiração, SSE retorna `410` e o resultado é consultado no banco.
- Monitore lag de consumo, falhas de produção, retentativas, contagem de DLT e conexões SSE ativas; autenticação Kafka SASL/SSL, ACLs e segredos devem ser injetados apenas por variáveis de ambiente ou gerenciador de segredos, nunca commitados nem gravados em `.env.example`.
- Multi-instância: o papel `api` cuida de HTTP/SSE e enfileiramento, enquanto `worker` consome comandos, executa com lease e roda o Reaper; ambos compartilham Kafka e banco de dados (troque para MySQL/PostgreSQL em múltiplos hosts, pois SQLite local serve apenas para máquina única). O lease é garantido por CAS no banco + fencing via `attempt`, e o Reaper recupera leases expirados com base no banco e reenvia comandos retidos em `QUEUED`.

### 4. Página de chat

Inclui uma página de chat sem etapa de build, com código-fonte em `starter/src/main/resources/static/` (`chat.html` / `chat.css` / `chat.js`),
empacotada junto com a aplicação, **sem precisar de Node nem de deploy separado do frontend**. `ChatPageController` mapeia `/chat` para `static/chat.html`
e a raiz `/` redireciona para `/chat`.

| Página de chat (desktop claro) | Página de chat (desktop escuro) |
| - | - |
| ![Página de chat (desktop claro)](docs/images/chat-light-desktop.jpg) | ![Página de chat (desktop escuro)](docs/images/chat-dark-desktop.jpg) |

Veja a captura móvel em «Prévia da interface» no topo.

Recursos da página:

- **Visual e animações**: brilho aurora + grade fina + textura de ruído de fundo, barra lateral e área de entrada em glassmorphism, ícones lineares uniformes e símbolo da marca; segue as Chrome Modern Web Guidance (contraste, `prefers-reduced-motion`, `:has()`, aninhamento CSS, `@starting-style`, `<dialog>` nativo, visibilidade de foco e link para pular navegação), sem dependências externas e utilizável offline.
- Lista de sessões à esquerda: carregamento paginado de sessões (título obtido da primeira mensagem do usuário), busca e filtragem, nova conversa e exclusão de sessão (avisa para cancelar antes caso haja run ativo).
- Fluxo de mensagens à direita: balões do usuário, respostas do assistente (renderização Markdown), painel recolhível do processo de raciocínio, lista de etapas de chamadas de ferramentas (em execução/sucesso/falha e tempo decorrido) e cópia da resposta (exibe brevemente «Copiado»).
- **Área de boas-vindas**: sessões vazias exibem o símbolo da marca, texto orientativo e prompts rápidos (clique preenche a caixa de entrada).
- **Processo de raciocínio (recolhido por padrão)**: ao expandir, mostra todo o conteúdo injetado em um ciclo ReAct — injeção de prompts (prompt de sistema / hints em tempo de execução),
  histórico de mensagens e lista de ferramentas disponíveis injetados a cada chamada ao modelo, além de parâmetros e deltas de resultado das ferramentas.
- **Interrupção e retomada**: é possível continuar enviando mensagens durante o streaming; o envio normal entra na fila e dispara automaticamente ao término do run atual,
  enquanto «Interromper e enviar» cancela primeiro o run em andamento e envia a nova mensagem assim que o estado terminal é atingido.
- **Barra inferior de tokens**: mostra em tempo real o consumo detalhado de tokens (entrada / saída / acerto de cache / gravação em cache / raciocínio / prompt de ferramentas / total) e a contagem de chamadas ao modelo,
  enquanto o backend registra os logs `[token] 模型调用用量` e `[token] run 汇总`.
- **Anexos**: suporta **colar imagens/arquivos**, **arrastar e soltar no chat** e clicar em «Anexo» para escolher arquivos; após o upload aparecem acima do campo de entrada como miniaturas (imagens) ou cartões de arquivo removíveis um a um; após o envio, as imagens aparecem direto no balão do usuário e permanecem no histórico. Imagens vão para o modelo como `ImageBlock` multimodal, arquivos de texto são truncados e inseridos inline, e os demais tipos informam apenas nome, tipo e tamanho.
- **Confirmação de ferramentas (HITL)**: ferramentas com decisão de permissão ASK (no template de demonstração, o shell `execute` e `delete_note`) não executam diretamente;
  o agente pausa e envia o evento `confirm_required`, exibindo um cartão de confirmação (nome da ferramenta + parâmetros + Permitir / Recusar).
  A decisão é enviada via `confirmations` em `POST /api/chat/runs` para retomar a execução. Recarregar ou trocar de sessão restaura o cartão via
  `GET /api/chat/sessions/{sessionId}/pending-confirmations`; enviar mensagem comum enquanto há pendência retorna um aviso claro
  `CONFIRMATION_REQUIRED` sem quebrar. O estado pausado é persistido em `agentscope_sessions` e sobrevive a reinicializações.
- **Níveis de permissão**: o seletor «Permissões» na barra de entrada oferece 6 níveis (**Perguntar por padrão / Edição automática / Sem perguntar / Exploração somente leitura / Autônomo / Acesso total**), persistidos por sessão e efetivos no próximo run.
  «Edição automática» permite editar arquivos dentro do diretório de trabalho; «Exploração somente leitura» libera leitura e recusa escrita/comandos; «Autônomo» recusa diretamente operações que exijam confirmação;
  «Sem perguntar» mantém regras de proibição e checagens internas de segurança das ferramentas; «Acesso total» libera até regras de proibição (as checagens internas de segurança das ferramentas continuam intransponíveis). Trocar o nível não resolve implicitamente chamadas já aguardando confirmação.
- Fluxo de streaming: após criar um run em `POST /api/chat/runs`, assina `GET /api/chat/runs/{runId}/stream` com `fetch` + `ReadableStream`
  consumindo os eventos `run_started` / `thinking` / `content` / `prompt` / `context` / `tool_start` / `tool_args` / `tool_result` /
  `tool_end` / `usage` / `confirm_required` / `external_execution_required` / `run_completed` / `run_failed` / `run_cancelled`,
  com suporte a «Parar geração» (`POST /api/chat/runs/{runId}/cancel`) e retomada após desconexão (cabeçalho `Last-Event-ID` + fallback `?lastEventId=`).
- Reprodução do histórico: ao alternar de sessão, carrega mensagens anteriores via paginação por cursor em `GET /api/chat/sessions/{sessionId}/messages`.
- **Tema e responsividade**: usa `color-scheme: light dark` e CSS `light-dark()` para acompanhar automaticamente o tema claro / escuro do sistema, sem botão manual; em telas estreitas recolhe a barra lateral automaticamente, com fechamento por clique no overlay, tecla `Esc` e gerenciamento de foco.
- **Versionamento e cache de estáticos**: a página referencia `chat.css` e `chat.js` com parâmetro de versão `?v=`; o servidor envia `Cache-Control: no-cache` para todos os recursos estáticos (`spring.web.resources.cache.cachecontrol.no-cache=true`), fazendo o navegador revalidar a cada carregamento para evitar HTML atualizado com CSS/JS antigos em cache.

Nota de autenticação: a página e seus estáticos já estão incluídos em `demo.auth.public-paths` (o navegador não consegue enviar API Key ao carregar a página),
enquanto as chamadas `/api/**` feitas pela página anexam `X-API-Key` quando necessário; com a autenticação desativada, `demo.run.default-user-id` atua como usuário local padrão.
Com a autenticação ativada (`demo.auth.enabled=true`), um retorno `401` abre o diálogo «Credenciais necessárias»;
a API Key informada (correspondente a `demo.auth.api-key`) fica salva apenas no `localStorage` local do navegador e a requisição é refeita automaticamente.

#### Estratégia de upload e armazenamento de anexos

Anexos são enviados primeiro e referenciados depois no run; os bytes **não entram no banco**:

```bash
# 上传（multipart，字段名 file）
curl -X POST http://localhost:8081/api/chat/attachments -F "file=@./screenshot.png;type=image/png"
# → 201 {"id":"...","name":"screenshot.png","mediaType":"image/png","size":12345,"url":"/api/chat/attachments/..."}

# 创建 run 时携带（可只发附件，input 留空）
curl -X POST http://localhost:8081/api/chat/runs -H 'Content-Type: application/json' \
  -d '{"sessionId":"<sid>","input":"请描述这张图片","attachmentIds":["<id>"]}'
```

Configuração (`demo.attachment.*`):

| Propriedade | Padrão | Descrição |
| - | - | - |
| `enabled` | `true` | Ativa ou desativa o upload de anexos |
| `storage` | `local` | Nome da estratégia de armazenamento; falha na inicialização se nenhuma estratégia corresponder |
| `local-dir` | `.agentscope/uploads` | Diretório raiz da estratégia local, salvo em `{yyyy-MM-dd}/{attachmentId}{ext}` |
| `max-file-size` | `10MB` | Limite por arquivo; exceder retorna 400 |
| `max-files-per-message` | `6` | Limite de anexos por mensagem; exceder retorna 400 |
| `inline-text-max-chars` | `20000` | Tamanho de truncamento para incluir anexos de texto inline na entrada do modelo |
| `oss.endpoint` / `oss.bucket` / `oss.prefix` | vazio / vazio / `attachments` | Endpoint OSS, bucket e prefixo de objeto quando `storage=oss` |
| `oss.access-key-id` / `oss.access-key-secret` / `oss.security-token` | vazio | Credenciais OSS, injetadas apenas via variáveis de ambiente ou `application-local.yml` |

Mapeamento para entrada do modelo: imagens → `ImageBlock(Base64)`; textos (`text/*`, JSON/XML/YAML/CSV…) → truncados inline;
demais tipos (PDF, Office, arquivos compactados…) → apenas descrição de nome, tipo e tamanho.

**Estender a estratégia de armazenamento**: implemente `org.example.scaffold.attachment.AttachmentStorage`, registre como Bean Spring
e aponte `demo.attachment.storage` para esse nome de estratégia (object storage, NAS, disco criptografado etc.),
sem alterar fluxos de upload, prévia, resolução no run ou exclusão.

> Com autenticação ativada (`demo.auth.enabled=true`), o frontend busca imagens do histórico via `fetch` com `X-API-Key` e gera
> uma URL `blob:` para exibição (`<img src>` não consegue enviar cabeçalhos customizados); miniaturas da área de entrada usam `objectURL` local e não são afetadas.
> O armazenamento de anexos pode ser trocado para Alibaba Cloud OSS (`demo.attachment.storage=oss`), mantendo os metadados na tabela do banco local.

### 5. Painel administrativo

Disponível em <http://localhost:8081/admin> (também acessível no canto superior direito da página de chat), com código-fonte em `starter/src/main/resources/static/admin.*`,
igualmente sem build e empacotado com a aplicação. **É obrigatório configurar uma senha**, caso contrário todos os `/api/admin/**` retornam `403`:

```bash
export DEMO_ADMIN_PASSWORD='your-password'      # 或在 application-local.yml 配置 demo.admin.password
```

Após o login é emitido um token em memória (válido por 8 horas; requer novo login após reinicialização), enviado nas chamadas seguintes pelo cabeçalho `X-Admin-Token`.

| Login do painel administrativo (claro) | Configuração de modelo no admin (escuro) |
| - | - |
| ![Login do painel administrativo (claro)](docs/images/admin-login-light.jpg) | ![Configuração de modelo no admin (escuro)](docs/images/admin-model-dark.jpg) |

A interface compartilha a mesma linguagem visual e design tokens da página de chat (fundo aurora + grade fina + ruído, glassmorphism, ícones lineares, símbolo da marca unificado), acompanhando também automaticamente o tema claro / escuro do sistema via `color-scheme: light dark` e `light-dark()`, sem alternador manual; em telas estreitas a navegação rola horizontalmente e centraliza o módulo ativo. A página referencia `admin.css` e `admin.js` com `?v=`, usando também `Cache-Control: no-cache`.

| Módulo | Recursos |
| - | - |
| Configuração de modelo | Consultar / alternar provider, modelo, base-url e API Key (exibida apenas mascarada), com troca a quente imediata |
| Prompt do sistema | Sobrescrever o prompt do sistema no banco; «Restaurar padrão» remove a sobrescrita e volta para `demo.agent.system-prompt` |
| Gestão de sessões | Listagem de sessões entre usuários e exclusão (limpando também mensagens e registros de run) |
| Histórico de conversas | Visualizar mensagens de qualquer sessão (exibe texto substituto se a descriptografia falhar) |
| Permissões de usuário | Consultar e atualizar modos e regras de permissão |
| Estratégia de compactação | Ligar/desligar compactação de contexto e ajustar gatilho e retenção de mensagens |
| Montagem de habilidades | Ativar/desativar habilidades integradas por nome; CRUD de **habilidades personalizadas** (nome + descrição + corpo Markdown) |
| Configurações de ferramentas | Ativar/desativar ferramentas integradas por nome; CRUD de **ferramentas HTTP personalizadas** (método / template de URL / cabeçalhos / schema de entrada / timeout) |
| Logs de auditoria | Leitura das últimas N linhas de `logs/agent.log` com filtro por palavra-chave |
| Monitoramento de métricas | Métricas da JVM + estatísticas de runs + medidores Micrometer |

**Quando entra em vigor**: todas as sobrescritas e ferramentas/habilidades personalizadas são lidas do banco a cada criação de Agent,
portanto **passam a valer no próximo run após salvar**, sem reinicializar e sem afetar runs em andamento.

**Limite de segurança de ferramentas personalizadas**: restrito a «renderização de template de URL + uma chamada HTTP», sem execução de código dinâmico;
URLs aceitam apenas http/https, o nome não pode colidir com ferramentas integradas, o schema de entrada deve usar `type=object`,
respostas acima de 10000 caracteres são truncadas e status não-2xx / timeouts / erros de rede retornam ao modelo como resultado de erro sem interromper o run.

Principais endpoints:

| Método | Caminho | Descrição |
| - | - | - |
| `POST` | `/api/admin/login` | Troca senha por token (público) |
| `GET` | `/api/admin/session` | Informa se há senha configurada / se está autenticado (público) |
| `POST` | `/api/admin/logout` | Revoga o token |
| `GET/PUT/DELETE` | `/api/admin/model/config` | Consulta / atualização / remoção da configuração de modelo |
| `POST` | `/api/admin/model/config/refresh` | Atualiza este nó após alteração externa no banco |
| `GET/PUT` | `/api/admin/agent/config` | Prompt do sistema, estratégia de compactação e ativação de ferramentas/habilidades integradas |
| `GET/POST` | `/api/admin/custom-tools`, `/api/admin/custom-skills` | Listagem e criação de ferramentas / habilidades personalizadas |
| `PUT/DELETE` | `/api/admin/custom-tools/{name}`, `/api/admin/custom-skills/{name}` | Atualização e exclusão |
| `GET/DELETE` | `/api/admin/sessions`, `/api/admin/sessions/{id}`, `/api/admin/sessions/{id}/messages` | Sessões e histórico |
| `GET/PUT` | `/api/admin/permissions` | Permissões |
| `GET` | `/api/admin/audit/logs?lines=&keyword=` | Logs de auditoria |
| `GET` | `/api/admin/metrics` | Métricas |

### 6. Recursos de extensão e configuração para produção

Mantendo inalterado o comportamento padrão, o scaffold incorpora as extensões oficiais do AgentScope Java 2.0.5 e recursos prontos para produção; todos vêm desativados ou com padrões compatíveis e podem ser habilitados sob demanda em `application.yml` ou variáveis de ambiente.

#### 6.1 Extensões oficiais

| Recurso | Prefixo de configuração | Descrição |
| - | - | - |
| Ferramentas MCP | `demo.agent.mcp.*` | Suporta `stdio` / `sse` / `streamable-http` com ciclo de vida gerenciado pelo Harness; inclui allow/deny/strict-allow, filtragem de ferramentas e listeners de registro |
| Base de conhecimento RAG | `demo.agent.rag.*` | `provider=simple` (vetor em memória + embeddings DashScope/OpenAI) ou `bailian`; `mode=tool` expõe ferramenta de busca e `mode=auto` recupera e injeta contexto automaticamente antes de cada chamada; importação opcional de diretório na inicialização |
| Memória de longo prazo Mem0 | `demo.agent.long-term-memory.*` | Integração em camada de aplicação com `Mem0Client`, com cache limitado por userId; `mode=record/retrieve/both`, recupera antes de chamar e registra a conversa ao finalizar |
| Sandbox e sistema de arquivos | `demo.agent.filesystem.*` | Suporta `local` / `docker` / `kubernetes` / `e2b` / `daytona` / `agentrun` / `remote`; `isolation-scope` unificado (padrão `USER` para particionamento multi-tenant); compatível com o legado `demo.agent.sandbox-enabled` |
| Marketplace de habilidades | `demo.agent.skills.market.*` | Suporta repositórios oficiais de habilidades em Git / MySQL / PostgreSQL; repositórios em banco não criam tabelas automaticamente, exigindo executar antes `db/schema-skill-mysql.sql` ou `db/schema-skill-postgresql.sql` |
| Autoaprendizado e organização de habilidades | `demo.agent.skills.learning.*` | Ferramentas de gestão de habilidades, gates de promoção (`reject-all` / `local`) e filtragem por ambiente/rollout gradual/whitelist; organização em segundo plano conduzida por agente de manutenção de ciclo de vida longo |
| Canais externos | `demo.channel.*` | Suporta Feishu / DingTalk / GitHub / GitLab / WeCom; callbacks em `/api/channels/**` ficam liberados por padrão (validação de assinatura pelo próprio canal) e `GatewayBootstrap` sobe o gateway quando habilitado |

#### 6.2 Recursos principais do SDK

| Recurso | Entrada / Configuração | Descrição |
| - | - | - |
| Saída estruturada | `POST /api/chat/structured` | Corpo `{sessionId, input, schema}`, retorna sincronamente `{runId, replyId, data}` conforme JSON Schema; não entra na fila assíncrona nem na tabela de histórico |
| Fallback de modelo | `demo.model.fallback.*` | Após falharem as retentativas do modelo principal, alterna automaticamente pelo `fallbackModel` oficial; o modelo reserva é validado na inicialização com falha rápida |
| Mensagens multimodais | Upload de anexos + `attachmentIds` | Imagens → `ImageBlock(Base64)`, áudio/vídeo → `DataBlock(Base64)`, texto truncado inline |
| Grupos de ferramentas | `demo.agent.tool-groups.*` | Ativa ferramentas por grupo, suportando `META` / `SKILL`; registra automaticamente a meta-ferramenta `reset_equipped_tools` ao habilitar |
| Ferramentas por requisição | `requestTools` em `POST /api/chat/runs` | Envia schemas de ferramentas numa requisição específica, injetados via `RequestToolProvider` e `RuntimeContext` apenas naquele run |
| Ferramentas de execução externa | `demo.agent.external-tools.enabled=true` | A ferramenta de exemplo `external_sync` pausa e emite `external_execution_required`; a requisição seguinte retoma devolvendo o resultado via `externalExecutions` |
| Middleware integrado | `demo.agent.middleware.final-answer-filter-enabled` | Habilita por configuração o middleware oficial de filtragem de resposta final |
| 6 níveis de permissão | `GET/PUT /api/chat/sessions/{sessionId}/permission-level` | `ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full` |
| Sessões e armazenamento distribuído Redis | `agentscope.redis.*` / `agentscope.distributed.*` / `agentscope.state.store=redis` | Compartilha `JedisPooled`; suporta armazenamento de estado de sessão em Redis e `RedisDistributedStore`; `demo.run.rate-limit-backend=redis` habilita rate limit com janela deslizante multi-nó |
| Isolamento multi-tenant | `demo.agent.filesystem.isolation-scope=USER` | Separa workspaces por usuário; o modo `remote` depende de armazenamento distribuído e `kubernetes` exige `warm-pool-name` |

#### 6.3 Recursos de engenharia

- **Rate limit com Redis**: `docker-compose.yml` traz serviço Redis com healthcheck; `scripts/dev-up.sh` aguarda Kafka e Redis ficarem prontos; `demo.run.rate-limit-backend=redis` usa janela deslizante em Lua ZSET compartilhando cotas entre nós (requer relógios sincronizados).
- **Broadcast multi-nó de configuração de modelo**: com `demo.model.broadcast.enabled=true`, difunde eventos leves `SAVE/CLEAR/REFRESH` (sem segredos) em um Topic Kafka dedicado; cada nó consome com consumer group único, relê o banco e atualiza seu modelo local.
- **Observabilidade**: `demo.observability.otel.enabled=true` habilita exportação OTLP HTTP (`service-name` / `timeout` configuráveis); `demo.observability.metrics.prometheus-enabled=true` registra `PrometheusMeterRegistry` e expõe `/actuator/prometheus` via Actuator.
- **Armazenamento de anexos em OSS**: `demo.attachment.storage=oss` usa o SDK do Alibaba Cloud OSS para salvar, ler e excluir com chave de objeto `{prefix}/{yyyy-MM-dd}/{attachmentId}{ext}`; credenciais vêm apenas de variáveis de ambiente ou arquivo local ignorado.
- **Novos endpoints**: `POST /api/chat/structured`, `GET /api/chat/sessions/{sessionId}/pending-external-executions`; `POST /api/chat/runs` adiciona os campos opcionais `requestTools` e `externalExecutions`.

## Estrutura de diretórios

```text
starter/src/main/java/org/example
├── App.java                                      # @SpringBootApplication 启动类
├── scaffold/                                     # 脚手架层：Agent 装配 + 通用能力（工具等为示例实现）
│   ├── common/crypto/
│   │   └── SensitiveTextCipher.java              # 通用敏感文本 AES-256-GCM 加解密（ENC1: 密文，不依赖业务模型）
│   ├── config/
│   │   └── AgentConfiguration.java               # Tool / Middleware / HarnessAgent 装配
│   ├── controller/
│   │   └── model/
│   │       ├── dto/ModelConfigResponse.java      # HTTP 响应 DTO（脱敏 API Key）
│   │       └── ModelConfigController.java        # 模型配置管理 HTTP 接口（查询 / 更新 / 删除 / 刷新）
│   ├── model/
│   │   ├── config/
│   │   │   ├── ModelConfiguration.java           # 模型存储 / 加密 / Provider / ReloadableModel / 配置服务装配
│   │   │   └── ModelConfig.java                  # 已解析生效的模型配置（来源 DATABASE / PROPERTIES）
│   │   ├── service/
│   │   │   ├── ModelConfigInput.java             # 配置服务入参（管理端 / CLI 共用）
│   │   │   └── ModelConfigService.java           # 启动加载 / 字段继承 / 校验 / 保存 / 热刷新
│   │   ├── persistence/
│   │   │   ├── StoredModelConfig.java            # 模型配置表行对象
│   │   │   ├── ModelConfigSql.java               # 模型配置表 SQL 集中定义（? 占位符）
│   │   │   ├── ModelConfigStore.java             # 模型配置持久化接口（单条默认配置）
│   │   │   └── JdbcModelConfigStore.java         # 模型配置表 JDBC 实现（JdbcTemplate + 事务，启动校验表存在）
│   │   ├── provider/
│   │   │   ├── ModelStrategy.java                # 厂商标识、特有校验与客户端构建策略
│   │   │   ├── DashScopeModelStrategy.java       # 百炼客户端构建策略
│   │   │   ├── OpenAiModelStrategy.java          # OpenAI 兼容客户端构建策略与 base-url 校验
│   │   │   └── ModelProvider.java                # 策略注册表 + 节点内 Model 缓存（不序列化到分布式缓存）
│   │   └── runtime/ReloadableModel.java          # 可原子替换底层 Model 的委托，供 HarnessAgent 长期持有
│   ├── properties/
│   │   ├── AgentProperties.java                  # @ConfigurationProperties("demo.agent")
│   │   ├── AgentStateProperties.java             # @ConfigurationProperties("agentscope.state")
│   │   ├── ModelProperties.java                  # @ConfigurationProperties("demo.model") 兜底模型配置
│   │   └── ModelCryptoProperties.java            # @ConfigurationProperties("agentscope.model.crypto")
│   ├── component/
│   │   ├── tools/WorkspaceTools.java             # 示例工具（注解式）：时间 / 计算器 / 保存笔记
│   │   ├── tools/DeleteNoteTool.java             # 示例工具（ToolBase）：删除笔记 + 内置权限检查
│   │   ├── AuditLogMiddleware.java               # 审计日志中间件（5 个钩子）
│   │   ├── StopOnAllDeniedMiddleware.java        # 全部工具被拒绝时停止循环
│   │   └── EventPrinter.java                     # AgentEvent 流式事件渲染 + HITL 事件收集
│   ├── persistence/
│   │   ├── config/PersistenceConfiguration.java  # DataSource / AgentStateStore / PermissionStateStore 装配
│   │   ├── PermissionSql.java                    # 权限表 SQL 集中定义（全部使用 ? 占位符）
│   │   ├── PermissionStateStore.java             # 权限状态持久化接口（按 userId + sessionId）
│   │   ├── JdbcPermissionStateStore.java         # 权限表 JDBC 实现（启动校验表存在，不建表）
│   │   └── PermissionAwareAgentStateStore.java   # AgentStateStore 装饰器：新会话注入默认权限、权限变更落库
│   ├── state/
│   │   └── TrimmingAgentStateStore.java          # AgentStateStore 装饰器：落库前裁剪上下文
│   └── workspace/WorkspaceInitializer.java       # 工作区准备钩子（Agent 构建前调用，生产可提前准备）
└── demo/                                         # 演示初始化与演示运行内容（生产环境可删除）
    ├── init/
    │   ├── DemoPermissionPolicy.java             # 示例默认权限规则模板
    │   ├── DemoPermissionConfiguration.java      # 注册默认 PermissionContextState Bean
    │   └── DemoWorkspaceInitializer.java         # 启动时从 workspace-template 复制示例工作区文件（幂等）
    ├── channel/ChannelDemo.java                  # ChatUiChannel / SendOptions 演示
    └── runner/AgentDemoRunner.java               # ApplicationRunner：概览 / 引导演示 / 交互对话 / HITL 确认
```

Estrutura adicional referente a Run assíncrono / SSE / Kafka / observabilidade (na camada `scaffold`):

```text
scaffold/
├── admin/                        # AdminTokenService、AdminConfigService、AdminQueryService、AdminRegistryService、AdminAuthWebFilter
├── attachment/                   # AttachmentStorage、本地 / OSS 存储策略与附件服务
├── auth/                         # AuthConfiguration、AuthWebFilter、ApiKeyIdentityProvider、RequestIdentity
├── chat/
│   ├── config/RunConfiguration.java          # Run 业务服务、Worker、Reaper、发布器、SSE 服务装配（按 role 条件）
│   ├── event/                                # RunEvent/RunEventType/EventCoordinate、事件日志接口、聚合发布器
│   ├── memory/                               # InMemoryRunQueue、InMemoryRunEventLog（仅本地/测试）
│   ├── queue/                                # RunQueue、RunCommand、处理器与不可用异常
│   ├── run/                                  # ChatRunService、RunStatus、RunStateMachine
│   ├── session/                              # ChatSessionService、SessionConfiguration、SessionRetentionService、RetentionConfiguration
│   ├── sse/RunSseService.java                # SSE 游标校验、重放 + tail、心跳、终态兜底
│   └── worker/                               # RunWorker、RunLeaseManager、RunReaper、WorkerLifecycle
├── kafka/                        # KafkaConfiguration、KafkaRunQueue、KafkaRunEventLog、Topic/分区/初始化
├── controller/
│   ├── admin/                                # 管理后台接口（登录 / 模型 / 系统提示词 / 会话 / 权限 / 自定义工具与技能 / 审计 / 指标）
│   ├── advice/GlobalExceptionHandler.java    # 统一错误体 {code, message, traceId}
│   ├── chat/ChatRunController.java           # Run API / SSE / 取消 / 历史消息
│   ├── chat/ChatSessionController.java       # 会话列表 / 新建 / 删除
│   ├── chat/ChatPageController.java          # 聊天页面入口（/chat → static/chat.html，/ 重定向）
│   ├── chat/dto/                             # HTTP 请求/响应 DTO
│   └── identity/IdentityController.java      # 当前用户信息（/api/me）
├── observability/                # TraceFilter、RunMetrics、Micrometer/OTel 装配
├── persistence/
│   ├── config/                   # 数据源与启动校验（缺表快速失败）
│   ├── message/                  # ConversationMessage、JdbcConversationMessageStore、MessageSql
│   ├── run/                      # AgentRunRecord、JdbcAgentRunStore、AgentRunSql
│   └── session/                  # ChatSessionRecord、JdbcChatSessionStore、ChatSessionSql
├── runtime/                      # 契约 AgentRuntime/AgentRuntimeEvent、AgentEventMapper、DefaultAgentRuntime、AgentFactory
└── properties/                   # Agent/Run/Retention/Auth/Observability/Resilience/Compaction 等配置绑定
```

Diretório de recursos:

- `starter/src/main/resources/application.yml`: toda a configuração externalizada (incluindo padrões de `demo.run.*` / `demo.retention.*`)
- `starter/src/main/resources/application-docker.yml`: exemplo de profile docker (sobrescreve apenas endereço Kafka e papel de execução)
- `starter/src/main/resources/db/`: scripts de inicialização de banco de dados (`schema-*.sql`)
- `starter/src/main/resources/workspace-template/`: template de workspace (AGENTS.md, MEMORY.md, knowledge/, skills/, subagents/, tools.json)
- `starter/src/main/resources/skills/`: exemplo de repositório de habilidades no classpath
- `starter/src/main/resources/static/`: página de chat embutida (`chat.html` / `chat.css` / `chat.js`) e painel administrativo (`admin.html` / `admin.css` / `admin.js`), empacotados sem build no jar
- `docs/images/`: capturas de tela da interface para o README (página de chat e painel administrativo)
- Raiz do repositório `docker-compose.yml` (somente Kafka KRaft), `.env.example`, `scripts/dev-up.sh`: orquestração de dependências locais e script de inicialização

## Mapeamento de componentes e código

| Recurso | Localização no código | Descrição |
| - | - | - |
| Agente | `AgentConfiguration#harnessAgent` | Montado com `HarnessAgent.builder()`, `destroyMethod = "close"` |
| Mensagens e eventos | `EventPrinter`, `AgentDemoRunner#printMessageDemo`, `streamWithHitl` | `Msg` / `ContentBlock` e eventos em streaming `AgentEvent` |
| Middleware | `AuditLogMiddleware`, `StopOnAllDeniedMiddleware` | 5 hooks: onAgent / onReasoning / onActing / onModelCall / onSystemPrompt |
| Model | `ModelConfiguration` (`ModelConfigService` + `ModelProvider` + `ReloadableModel`) | Prioridade para tabela `agentscope_model_config`, fallback `demo.model.*`; criptografia AES-GCM de chave; carga no boot + refresh a quente; modo descritivo offline sem chave |
| Permission System | `DemoPermissionPolicy` (init demo), `DeleteNoteTool#checkPermissions`, `JdbcPermissionStateStore` | Regras (ALLOW/ASK/DENY) + modo + checagem interna da ferramenta + confirmação HITL; template padrão pertence à demo e o contexto de permissão é persistido por sessão |
| Tool | `WorkspaceTools` (anotações), `DeleteNoteTool` (ToolBase) | Registradas no `Toolkit`; a forma anotada injeta `RuntimeContext` automaticamente |
| Contexto e AgentState | `RuntimeContext`, `JdbcAgentStateStore` + `TrimmingAgentStateStore` + `PermissionAwareAgentStateStore` | Isolado por `(userId, sessionId)`, AgentState recortado e persistido em `agentscope_sessions` |
| Arquitetura Harness | `AgentConfiguration#harnessAgent` | Harness adiciona workspace, memória, compactação e sistema de arquivos sobre o loop ReAct |
| Compactação de contexto | `CompactionConfig` + `ToolResultEvictionConfig` | Resumo quando a contagem de mensagens excede o limiar; resultados muito grandes vão para disco com prévia |
| Workspace | Hook `WorkspaceInitializer` + `DemoWorkspaceInitializer` + `workspace-template/` | O scaffold define apenas o ponto «preparar antes de construir o Agent»; arquivos de exemplo são copiados pela inicialização demo |
| Memória Memory | `MemoryConfig` | Diário `memory/YYYY-MM-DD.md` + memória de longo prazo `MEMORY.md` |
| Sistema de arquivos Filesystem | `LocalFilesystemSpec` (padrão) | Semântica Overlay + restrição de caminho `ROOTED` + timeout de shell e limite de saída configuráveis |
| Sandbox | `DockerFilesystemSpec` (`sandbox-enabled=true`) | Execução isolada de arquivos e shell em contêiner, `IsolationScope.USER` |
| Subagente Subagent | `workspace-template/subagents/researcher.md`, `SubagentDeclaration` | Declarado no workspace + `reviewer` declarado em código + `general-purpose` integrado |
| Habilidade Skill | `workspace-template/skills/weekly-report`, `resources/skills/code-explainer` | Descoberta automática no workspace + `ClasspathSkillRepository` |
| Modo de planejamento Plan Mode | `enablePlanMode()` / `enterPlanMode()` / `exitPlanMode()` | `plan_enter` / `plan_write` / `plan_exit` e `todo_write` |
| Channel | `ChannelDemo` | `agent.channel(ChatUiChannel.create())`, `SendOptions` |

## Gerenciamento no Spring

Todos os componentes são gerenciados como Beans para facilitar substituições ou novos módulos de extensão:

- Modelo: montado centralmente por `ModelConfiguration`:
  - `ModelConfigService` lê na inicialização a tabela `agentscope_model_config` (prioritária se houver registro ativo, com campos vazios herdando de `demo.model.*`) ou faz fallback completo para `demo.model.*`, cuidando de validação, descriptografia da API Key e inicialização do modelo;
  - `ModelProvider` escolhe a implementação do provedor via registro `ModelStrategy` e faz cache do cliente do modelo: `provider=dashscope` usa `DashScopeChatModel`, `provider=openai` usa `OpenAIChatModel` (`base-url` obrigatório); estratégias concretas são registradas automaticamente via `@Component` e `ModelConfiguration` injeta apenas a lista de estratégias, permitindo adicionar provedores sem alterar `ModelConfiguration` ou `ModelProvider`;
  - `ReloadableModel` implementa `Model` e é injetado como único Bean `Model` no `HarnessAgent`; `ModelConfigService#refresh()` troca atomicamente o modelo subjacente e mantém o antigo em caso de falha;
  - `SensitiveTextCipher` (utilitário comum em `scaffold.common.crypto`) criptografa a API Key no banco com AES-256-GCM (prefixo `ENC1:`), expondo apenas resumo mascarado em logs e `toString`;
  - `ModelConfigController` (`scaffold.controller.model`) expõe `/api/model/config` para consulta, atualização, exclusão e refresh, retornando sempre chave mascarada.
- Deploy multi-nó: `Model` fica em cache apenas dentro do processo de cada nó, com o banco de dados como fonte de verdade compartilhada; atualmente salvar e `/refresh` atualizam apenas o nó que recebeu a requisição; veja «1.4 `/refresh` em múltiplos nós e adaptação com MQ» para notificação entre nós e testes locais.
- Ferramentas: `WorkspaceTools` e `DeleteNoteTool` são Beans injetados em `harnessAgent` e registrados no mesmo `Toolkit`.
- Middleware: `AuditLogMiddleware` e `StopOnAllDeniedMiddleware` são Beans adicionáveis/removíveis sob demanda.
- Permissões: o template padrão `PermissionContextState` é fornecido por um Bean opcional; a camada demo o monta via `DemoPermissionConfiguration` + `DemoPermissionPolicy` conforme `demo.agent.permission-mode`; a camada scaffold não embute regras de demonstração e, sem esse Bean, utiliza um template neutro «regras vazias + modo DEFAULT».
- Estado e permissões: a cadeia de Beans `AgentStateStore` é `PermissionAwareAgentStateStore -> TrimmingAgentStateStore -> JdbcAgentStateStore`, compartilhando o mesmo `DataSource` com `JdbcPermissionStateStore`, em SQLite por padrão.
- Workspace: `AgentConfiguration` prepara o workspace antes de construir `HarnessAgent` por meio do hook opcional `WorkspaceInitializer`; a camada demo `DemoWorkspaceInitializer` copia o template de exemplo logo no boot (sem sobrescrever arquivos existentes) para que o workspace completo fique visível mesmo offline; sem o hook, o scaffold apenas cria o diretório (em produção costuma estar pronto previamente).
- Chaves de recursos Harness: `compaction-enabled`, `memory-enabled`, `plan-mode-enabled`, `skills-enabled`, `subagents-enabled`, `sandbox-enabled`.

## Persistência em banco de dados (SQLite padrão, suporte a múltiplos bancos)

### Inicialização e esquema de tabelas

**Instruções DDL não são montadas em código Java**; ficam unificadas em `starter/src/main/resources/db/schema-*.sql` e devem ser executadas pelo responsável pelo deploy antes do primeiro boot (veja «0.1 Inicialização e backup do banco de dados»). A aplicação apenas verifica a existência das tabelas e falha rapidamente se faltar alguma.

| Tabela | Responsável | Conteúdo |
| - | - | - |
| `agentscope_sessions` | Oficial `JdbcAgentStateStore` (`agentscope-extensions-jdbc`) | JSON de estado como AgentState, armazenado por `(session_id, state_key, item_index)`, com coluna `version` para concorrência otimista CAS |
| `agentscope_permission_state` | `JdbcPermissionStateStore` | Salva por chave primária `(user_id, session_id)` o modo `mode` e o JSON completo `PermissionContextState` (regras + diretório de trabalho); `updated_at` em timestamp epoch milissegundos |
| `agentscope_model_config` | `JdbcModelConfigStore` | Configuração padrão única de modelo (`id=1` fixo); campos vazios herdam `demo.model.*`, `api_key_encrypted` guarda somente texto cifrado AES-256-GCM prefixado com `ENC1:`, `updated_at` em epoch milissegundos |
| `agent_run` | `JdbcAgentRunStore` | Status de runs longos (`QUEUED/RUNNING/COMPLETED/FAILED/CANCELLED`), lease `lease_owner/lease_until`, fencing `attempt`, `cancel_requested`, chave de idempotência e resumo de consumo; restrições únicas `(user_id, idempotency_key)` e `(session_id, active_key)` garantem idempotência e um único run ativo por sessão |
| `conversation_message` | `JdbcConversationMessageStore` | Mensagens de entrada e do assistente; `content_encrypted` armazena somente texto cifrado `ENC1:`; índice `(session_id, created_at)` para paginação por cursor, limpeza por retenção e API de histórico |
| `agentscope_admin_config` | `JdbcAdminConfigStore` | Sobrescritas de execução vindas do painel administrativo (prompt do sistema, chave/limiares de compactação, ferramentas/habilidades desativadas), pares chave-valor em string lidos a cada criação de Agent |
| `agentscope_custom_tool` | `JdbcCustomRegistryStore` | Ferramentas HTTP personalizadas criadas no admin: descrição, JSON Schema de entrada, método HTTP, template de URL, cabeçalhos estáticos, timeout e flag de ativação |
| `agentscope_custom_skill` | `JdbcCustomRegistryStore` | Habilidades personalizadas criadas no admin: descrição + corpo Markdown + flag de ativação; sobrescreve a habilidade integrada em caso de mesmo nome |
| `agentscope_attachment` | `JdbcAttachmentStore` | Metadados de anexos do chat: nome original, MIME, tamanho, estratégia de armazenamento e chave de localização; os bytes ficam sob responsabilidade da estratégia `AttachmentStorage` (atualmente diretório local fixo) |

O esquema de `agentscope_sessions` deve coincidir com o dialeto da versão utilizada de `agentscope-extensions-jdbc` (detalhado no cabeçalho do arquivo SQL) e ser conferido ao atualizar a extensão. O arquivo SQLite padrão fica em `.agentscope/agentscope.db`; veja «0.1 Inicialização e backup do banco de dados» para backup e restauração.

### Configuração

A fonte de dados é configurada em `application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:sqlite:.agentscope/agentscope.db
    driver-class-name: org.sqlite.JDBC
```

- Cria automaticamente na inicialização o diretório do arquivo SQLite (apenas o diretório, sem criar tabelas).
- O pool de conexões SQLite é fixado em uma única conexão (`maximumPoolSize=1`), evitando `SQLITE_BUSY` em escritas concorrentes.

### Convenções de gerenciamento SQL

- **DDL**: existe apenas em `resources/db/schema-*.sql`; o código Java não contém instruções `CREATE / ALTER / DROP`.
- **DML**: centralizado nas constantes `PermissionSql` / `ModelConfigSql` / `AgentRunSql` / `MessageSql` (SQL completo, sem concatenação de strings nos métodos), sempre com placeholders `?` vinculados via `PreparedStatement`.
- **Armazenamento oficial**: o DML de `agentscope_sessions` é gerenciado pela implementação de dialeto de `agentscope-extensions-jdbc` (também com parâmetros preparados) e não é duplicado neste projeto.
- **Escritas multi-banco**: as tabelas de permissões e configuração de modelo seguem o padrão portável dentro de transação («`UPDATE` primeiro; se não atingir linhas, `INSERT`»), sem depender de sintaxes upsert proprietárias.

### Persistência e recorte de AgentState

O Harness já realiza compactação de contexto em tempo de execução (`triggerMessages=30`, `keepMessages=10`); a camada de persistência adiciona uma proteção extra
para evitar crescimento ilimitado do JSON de estado caso a compactação esteja desligada, falhe ou o contexto cresça de forma anômala:

```yaml
agentscope:
  state:
    context-keep-messages: 40   # 落库保留的上下文消息条数（含 compaction 摘要）；0 表示关闭裁剪
```

- **Quando recortar**: atua apenas quando `context` excede `context-keep-messages`; aplicado em `save` e `saveIfVersion`, nunca na leitura; abaixo do limite, persiste intacto; `0` desativa o recorte.
- **Regras de recorte** (`TrimmingAgentStateStore`): apenas seleciona mensagens sem alterar o conteúdo — preserva a mensagem de resumo de compactação mais recente + as N últimas mensagens; busca manter a última mensagem user dentro do orçamento; o sufixo recortado nunca começa por uma mensagem TOOL, evitando resultados de ferramentas órfãos. Blocos thinking e corpo dos resumos permanecem intactos.
- **Campos preservados**: permissionContext, toolContext, tasksContext, planModeContext, summary, replyId, curIter, shutdownInterrupted etc. são preservados integralmente. Este projeto habilita modo de planejamento, lista de tarefas e subagentes; o recorte substitui apenas `context` e não pode limpar esses campos sob pena de quebrar a recuperação em tempo de execução.
- **Suporte a versões**: `TrimmingAgentStateStore` delega integralmente `supportsVersioning` / `getVersioned` / `saveIfVersion`, mantendo a concorrência otimista CAS mesmo com o wrapper.

### Fluxo de leitura e escrita

1. **Nova sessão**: se `getVersioned` não encontrar `agent_state`, consulta primeiro a tabela de permissões; se também não existir, usa o Bean `PermissionContextState` da camada demo (montado por `DemoPermissionConfiguration` / `DemoPermissionPolicy` conforme `demo.agent.permission-mode`) como permissão padrão e retorna AgentState inicial com version=0.
2. **Persistência de mudanças de permissão**: após trocar o modo via `/perm` ou adicionar regra ALLOW via confirmação HITL, o framework salva `agent_state` e `PermissionAwareAgentStateStore` sincroniza `permissionContext` na tabela de permissões após a gravação bem-sucedida (incluindo CAS); em caso de conflito em `saveIfVersion`, não sincroniza.
3. **Sessão existente**: ao carregar `agent_state`, preenche o contexto de permissões a partir da tabela de permissões como fonte autoritativa, evitando que reinicializações sobrescrevam permissões com o template estático; registros históricos que possuam apenas `agent_state` completam a tabela de permissões, e aqueles com contexto vazio recebem o template padrão.
4. **Exclusão de sessão**: `delete(userId, sessionId)` remove simultaneamente `agent_state` e o registro da tabela de permissões.
5. **Não definir `builder.permissionContext`**: no AgentScope 2.0.5, fornecer permissões iniciais no builder do `ReActAgent` sobrescreve as permissões do banco ao carregar a sessão pela primeira vez; as permissões iniciais são injetadas apenas pelo decorador em novas sessões, garantindo que mudanças em tempo de execução como `BYPASS` sobrevivam a reinicializações.

### Trocar para outro banco de dados

1. Substitua `spring.datasource.*` pela URL, driver, usuário e senha do banco de destino e adicione a dependência do driver JDBC correspondente em `starter/pom.xml`;
2. Execute o script de inicialização apropriado para criar as tabelas: o repositório fornece `db/schema-mysql.sql`; para PostgreSQL, H2 ou outros bancos, adapte os tipos de coluna desse script ao dialeto alvo (o esquema de `agentscope_sessions` deve coincidir com o dialeto oficial da extensão).

- AgentState: o `AbstractJdbcDialect` oficial detecta automaticamente SQLite / MySQL / PostgreSQL / H2 via SPI e usa o dialeto correspondente para ler e gravar `agentscope_sessions`.
- Tabela de permissões: o SQL de `JdbcPermissionStateStore` é portável entre bancos; os tipos de coluna são definidos em cada `schema-*.sql` conforme o banco (`LONGTEXT` no MySQL, `CLOB` no H2, `TEXT` no SQLite/PostgreSQL).
- Tabela de configuração de modelo: `JdbcModelConfigStore` também usa SQL portável; `stream` / `enabled` usam semântica booleana `INTEGER` / `TINYINT` no SQLite/MySQL e podem ser ajustados para `BOOLEAN` em outros bancos.

### Testes

```bash
mvn -pl starter test
```

Os bancos de teste executam primeiro `db/schema-sqlite.sql` para simular a etapa de criação de tabelas no deploy (a aplicação não cria tabelas automaticamente):

- `SqlitePersistenceTest`: detecção automática do dialeto oficial, CRUD de AgentState + versionamento CAS, CRUD da tabela de permissões, recuperação após reinicialização e isolamento de permissões padrão.
- `TrimmingAgentStateStoreTest`: recorte acima do limite, gravação intacta abaixo do limite, preservação de resumos e da última mensagem user, limpeza de sufixo TOOL, desativação do recorte, delegação de versões e repasse de CAS.
- `HarnessAgentPersistenceIntegrationTest`: `HarnessAgent` real alternando modo de permissão, alterando AgentState e reconstruído a partir do SQLite.
- `PersistenceConfigurationTest`: montagem Spring (fonte SQLite, criação de tabelas via script, leitura/escrita e CAS do Store Bean, recorte guiado por `agentscope.state.*`, falha rápida com orientação quando faltar tabela).
- `SensitiveTextCipherTest`: ida e volta AES-GCM, IV aleatório, chave incorreta / adulteração de texto cifrado, chave não configurada, rejeição de texto plano e parâmetros inválidos.
- `JdbcModelConfigStoreTest`: CRUD da tabela de configuração de modelo, campos anuláveis e falha rápida por tabela ausente.
- `ModelConfigServiceTest`: prioridade do banco e herança por campo, fallback para `demo.model.*` quando desativado ou ausente, modo offline, refresh a quente bem-sucedido e retenção do modelo anterior em falha, criptografia / preservação / limpeza de chave e rejeição de configurações inválidas.
- `ModelConfigurationTest`: carga da configuração do banco no boot Spring, boot offline e falha rápida por tabela ausente.
- `ModelProviderTest`: seleção de estratégia, registro de estratégia customizada, validações específicas do provedor, reuso de cache no nó para mesma configuração e isolamento entre provedores.
- `ModelConfigControllerTest`: endpoints HTTP de consulta, atualização, refresh e exclusão, respostas mascaradas, `400` para parâmetros inválidos e resposta em modo offline.
- Testes de recursos de extensão: `McpToolsConfigFactoryTest`, `RagComponentsTest`, `LongTermMemoryTest`, `SkillComponentsTest`, `ChannelGatewayLifecycleTest`, `ToolAdvancedTest`, `AgentFactoryToolGroupTest`, `StructuredOutputServiceTest`, `ChatStructuredControllerTest`, `RunInputMetadataCodecExtendedTest`, `ChatRunServiceExtendedTest`, `PermissionLevelSixModesTest`, `RateLimiterTest`, `SandboxFilesystemSpecFactoryTest`, `ModelFallbackAndBroadcastTest`, `OssAttachmentStorageTest`.
- Testes de run assíncrono / SSE (usam fila e log de eventos em memória por padrão, sem depender de Kafka externo nem rede):
  - `RunStateMachineTest`, `JdbcAgentRunStoreTest`, `JdbcConversationMessageStoreTest`: máquina de estados do run, CAS/lease/restrições únicas de idempotência, criptografia/descriptografia de mensagens e paginação por cursor;
  - `ChatRunServiceTest`: criação, replay idempotente, conflito idempotente, 409 de run ativo na sessão, 429 de limite ativo e rate limit, convergência em falha de enfileiramento, cancelamento idempotente, paginação de histórico e checagem de propriedade;
  - `RunWorkerTest`, `RunWorkerCancelTest`, `RunLeaseManagerTest`, `RunReaperTest`: mapeamento de eventos, ordenação terminal, timeout, cancelamento, salvamento de saída parcial, renovação/fencing de lease e recuperação de leases expirados / reenvio de comandos parados pelo Reaper;
  - `RunEventPublisherTest`: janela e limiar de caracteres de agregação de deltas, ordem dos eventos, fechamento terminal e retentativa/pulo em falha de escrita;
  - `RunSseServiceTest`: replay por offset + tail, prioridade de `Last-Event-ID`, cursor 400/410, heartbeat sem id, desconexão sem cancelar o run, síntese de evento terminal e fallback em banco, conversão de erro em stream para `run_failed`;
  - `ChatRunControllerTest`: cobertura WebTestClient de criação 202/200, consulta, cancelamento 202/200, paginação de histórico, auth 401/propriedade 404, cabeçalhos SSE e erros JSON pré-stream;
  - `WorkerLifecycleTest`: início/parada idempotentes, espera de grace period, liberação de lease de volta para `QUEUED` sem estado terminal ao estourar o grace period e ciclo de Reaper/fila;
  - `SessionRetentionServiceTest`, `RunPropertiesTest`: exclusão em lotes da limpeza de retenção preservando runs ativos, valores padrão, vínculo kebab-case e validação de valores inválidos.

O teste de integração com cluster Kafka real (`RunSseKafkaIT`) é ignorado por padrão; após iniciar o Kafka local via Compose, pode ser habilitado explicitamente:

```bash
docker compose up -d --wait
KAFKA_IT_ENABLED=true KAFKA_BOOTSTRAP_SERVERS=localhost:9092 \
  mvn -pl starter test -Dtest=RunSseKafkaIT
```

## Observações

- Quando `agentscope_model_config` não tiver configuração ativa e a propriedade Spring `demo.model.api-key` estiver vazia (lê `DASHSCOPE_API_KEY` por padrão),
  `ModelConfigService` marca o modelo como inativo e `ReloadableModel` continua injetado como Bean `Model` no `HarnessAgent`; a aplicação ainda sobe, inicializa o workspace e imprime o mapa offline de componentes para facilitar a leitura do código.
  Nesse estado, invocar o modelo lança uma exceção com instruções de configuração; ao completar a configuração e chamar `ModelConfigService#refresh()`, ocorre a troca atômica para um modelo operacional.
- O workspace, o estado e a memória são gerados por padrão em `.agentscope/` sob o diretório de execução (já incluído em `.gitignore`).
- O template de workspace de demonstração (`resources/workspace-template/`) e seu inicializador (`DemoWorkspaceInitializer`) fazem parte do conteúdo de demonstração; em produção, prepare os arquivos de workspace com antecedência ou remova o pacote `org.example.demo`.
- O uso da API segue estritamente o AgentScope Java 2.0.5 (documentação oficial: <https://java.agentscope.io/v2.0.5/zh/docs/quickstart>).
