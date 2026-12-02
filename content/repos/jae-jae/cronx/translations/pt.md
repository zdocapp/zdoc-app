[中文](https://zdoc.app/zh/jae-jae/cronx) |
[Deutsch](https://zdoc.app/de/jae-jae/cronx) |
[English](https://zdoc.app/en/jae-jae/cronx) |
[Español](https://zdoc.app/es/jae-jae/cronx) |
[français](https://zdoc.app/fr/jae-jae/cronx) |
[日本語](https://zdoc.app/ja/jae-jae/cronx) |
[한국어](https://zdoc.app/ko/jae-jae/cronx) |
[Português](https://zdoc.app/pt/jae-jae/cronx) |
[Русский](https://zdoc.app/ru/jae-jae/cronx)

# Cronx

Um agendador de tarefas leve e multiplataforma com recursos avançados.

> 🌟 **Recomendado**: [OllaMan](https://ollaman.com/) - Poderoso gerenciador de modelos de IA Ollama.

## Introdução

Cronx é um agendador de tarefas leve e multiplataforma projetado para simplificar o gerenciamento de tarefas agendadas. Desenvolvido em Go, ele oferece uma solução moderna e eficiente para automação de tarefas com recursos de nível corporativo.

### Principais recursos

- **🚀 Suporte multiplataforma**: Funciona perfeitamente em Linux, macOS, Windows e ambientes Docker
- **📝 Configuração simples**: Arquivos de configuração baseados em YAML para definição e gerenciamento fáceis de tarefas
- **⏰ Agendamento flexível**: Suporte para expressões cron padrão, agendamentos predefinidos (`@daily`, `@hourly`) e agendamento baseado em intervalo (`@every 30s`)
- **🔄 Controle inteligente de concorrência**: Três políticas de concorrência — permitir múltiplas instâncias, pular se já estiver em execução ou enfileirar execuções
- **⚡ Mecanismo de retentativa**: Retentativa automática com número de tentativas e atrasos configuráveis para tarefas com falha
- **⏱️ Gerenciamento de timeout**: Defina o tempo máximo de execução das tarefas para evitar processos fora de controle
- **📊 Monitoramento em tempo real**: Servidor HTTP API integrado para monitoramento de status ao vivo e verificações de integridade
- **📁 Gerenciamento de saída**: Redirecione a saída das tarefas para arquivos de log específicos para melhor organização
- **🌍 Suporte a fuso horário**: Configure tarefas para serem executadas em fusos horários específicos
- **🔧 Variáveis de ambiente**: Suporte a variáveis de ambiente globais e específicas por tarefa
- **🏃 Execução única**: Execute tarefas imediatamente para fins de teste sem agendamento
- **📋 Validação de tarefas**: Validação de configuração integrada para detectar erros antes da implantação
- **🐳 Pronto para Docker**: Imagens Docker oficiais com suporte a Docker Compose para implantação fácil
- **🔍 Gerenciamento de versão**: Detecção automática de versão a partir de tags Git com suporte a builds de desenvolvimento

## Instalação

Você pode instalar o Cronx usando um dos seguintes métodos:

### Usando `go install`

Certifique-se de ter o Go instalado e execute o seguinte comando:

```shell
go install github.com/jae-jae/cronx@latest
```

### Baixando do GitHub Releases

Como alternativa, você pode baixar o binário pré-compilado na [página de releases](https://github.com/jae-jae/cronx/releases) no GitHub. Escolha a versão apropriada para o seu sistema operacional, baixe o binário e adicione-o ao `PATH` do seu sistema.

### Usando Docker

Você pode executar o Cronx usando Docker com a imagem oficial do GitHub Container Registry:

```shell
# Pull the latest image
docker pull ghcr.io/jae-jae/cronx:latest

# Run with a configuration file
docker run -p 8665:8665 -v $(pwd)/cronx.yaml:/app/cronx.yaml ghcr.io/jae-jae/cronx:latest
```

### Usando Docker Compose

Para facilitar a implantação, você pode usar o Docker Compose. Crie um arquivo `docker-compose.yml`:

```yaml
version: "3.8"

services:
  cronx:
    image: ghcr.io/jae-jae/cronx:latest
    container_name: cronx
    ports:
      - "8665:8665"  # HTTP API port for status monitoring
    volumes:
      - ./cronx.yaml:/app/cronx.yaml:ro
      - ./logs:/app/logs
    restart: unless-stopped
    environment:
      - TZ=Asia/Shanghai # Set your timezone
```

Em seguida, execute:

```shell
docker-compose up -d
```

Após iniciar o contêiner, você pode acessar a API HTTP para monitorar o status:

```shell
# Check container status
curl http://localhost:8665/health

# Monitor task status
curl http://localhost:8665/status
```

## Uso

Executar uma tarefa cron:

```shell
cronx
```

Especificar o caminho do arquivo de configuração:

```shell
cronx -c cronx.yaml
```

Executar tarefas uma única vez, normalmente para fins de teste:

```shell
cronx run task1 task2
# or
cronx -c cronx.yaml run task1 task2
```

Listar todas as tarefas configuradas com seus agendamentos:

```shell
cronx list
```

Verificar o status das tarefas em execução e na fila (requer que o daemon `cronx` esteja em execução):

```shell
cronx status
```

Validar seu arquivo de configuração:

```shell
cronx validate
```

Exibir informações de versão:

```shell
cronx version
```

### Execução em segundo plano com PM2

Para ambientes de produção, você pode usar o PM2 para executar o Cronx como um serviço em segundo plano:

```shell
# Install PM2 globally
npm install -g pm2

# Start Cronx as a background service
pm2 start cronx -c cronx.yaml

# Monitor the service
pm2 logs cronx
pm2 status

# Stop the service
pm2 stop cronx

# Restart the service
pm2 restart cronx

# Save PM2 configuration to start on system boot
pm2 save
pm2 startup
```

## Configuração

O arquivo de configuração `cronx.yaml` é usado para definir tarefas e seus agendamentos. Por padrão, o Cronx procura esse arquivo no diretório atual.

### Configuração básica

Abaixo está um exemplo de configuração básica:

```yaml
# scheduled task list
tasks:
  task1:
    schedule: "@every 1s"
    commands:
      - echo "hello world1!"
```

### Configuração completa

Aqui está um exemplo de configuração mais completa:

```yaml
# Global Settings
settings:
  timezone: "UTC"
  log_path: "/var/log/cronx.log" # Optional: cronx log file path

# Set global environment variables
env:
  KEY1: value1
  KEY2: value2

# Scheduled task list
tasks:
  simple-task:
    schedule: "@every 1s"
    commands:
      - echo "Simple task executed at $(date)"

  task-with-retry:
    schedule: "@every 30s"
    dir: /tmp
    commands:
      - echo "Task with retry and timeout"
      - curl -f "http://example.com/api" # This might fail
    timeout: "10s" # Task timeout
    output: "/var/log/api-task.log" # Task output file
    concurrency: "skip" # Skip if already running
    on_failure:
      retries: 3 # Retry 3 times on failure
      retry_delay: "5s" # Wait 5s between retries
    env:
      API_KEY: "your-api-key"

  backup-task:
    schedule: "0 2 * * *" # Daily at 2 AM
    commands:
      - /usr/local/bin/backup.sh
      - echo "Backup completed"
    timeout: "1h" # 1 hour timeout
    output: "/var/log/backup.log"
    concurrency: "queue" # Queue if already running

  quick-task:
    schedule: "@every 10s"
    commands:
      - echo "Quick task"
      - ls -la

  long-running-task:
    schedule: "@every 1m"
    commands:
      - sleep 90 # This will take longer than schedule interval
    concurrency: "skip" # Skip if previous run is still active
```

### Instruções de configuração

A tabela a seguir descreve os campos usados no arquivo de configuração `cronx.yaml`:

| Campo                                 | Padrão                       | Descrição                                     |
| ------------------------------------- | ---------------------------- | --------------------------------------------- |
| settings                              |                              | Configurações globais                         |
| settings.timezone                     | (fuso horário atual do servidor) | Definir o fuso horário do cron job        |
| settings.log_path                     |                              | Caminho opcional do arquivo de log do cronx   |
| settings.api_port                     | 8665                         | Porta do servidor HTTP API para monitoramento |
| env                                   |                              | Variáveis de ambiente globais                 |
| tasks                                 |                              | Lista de tarefas agendadas                    |
| tasks.[taskID]                        |                              | ID único da tarefa                            |
| tasks.[taskID].schedule               |                              | Expressão cron                                |
| tasks.[taskID].dir                    | (diretório de trabalho atual) | Diretório para execução de comandos          |
| tasks.[taskID].commands               |                              | Lista de comandos                             |
| tasks.[taskID].env                    |                              | Variáveis de ambiente para o comando atual    |
| tasks.[taskID].output                 |                              | Redirecionar saída da tarefa para um arquivo  |
| tasks.[taskID].timeout                |                              | Duração de timeout da tarefa (ex.: `"1h"`, `"30m"`) |
| tasks.[taskID].concurrency            | `"allow"`                    | Política de concorrência: `"allow"`, `"skip"`, `"queue"` |
| tasks.[taskID].on_failure             |                              | Configuração de tratamento de falhas          |
| tasks.[taskID].on_failure.retries     | 0                            | Número de tentativas de retentativa em falha  |
| tasks.[taskID].on_failure.retry_delay | `"1s"`                       | Atraso entre tentativas de retentativa        |

### Políticas de concorrência

- **allow**: Permitir que múltiplas instâncias da mesma tarefa sejam executadas simultaneamente (padrão)
- **skip**: Pular a execução se a tarefa já estiver em execução
- **queue**: Enfileirar a nova execução até que a atual termine

### Controle avançado de tarefas

- **Suporte a timeout**: Definir o tempo máximo de execução para tarefas
- **Mecanismo de retentativa**: Tentar novamente automaticamente tarefas com falha em intervalos configuráveis
- **Redirecionamento de saída**: Redirecionar a saída das tarefas para arquivos de log específicos
- **Gerenciamento de concorrência**: Controlar como execuções simultâneas são tratadas

## Monitoramento de status

O cronx oferece monitoramento de status em tempo real por meio de um servidor HTTP API que inicia automaticamente junto com o daemon.

### Configuração

Adicione a porta da API ao seu arquivo de configuração:

```yaml
settings:
  api_port: 8665  # Default port, optional
```

### Uso

1. **Iniciar o daemon `cronx`** (isso também inicia o servidor API):
   ```shell
   cronx -c cronx.yaml
   ```

2. **Verificar o status em outro terminal**:
   ```shell
   cronx status -c cronx.yaml
   ```

### Endpoints da API

A API HTTP fornece os seguintes endpoints:

- `GET /status` - Obter informações detalhadas de status das tarefas
- `GET /health` - Endpoint de verificação de integridade

Exemplo de uso da API:
```shell
# Get status as JSON
curl http://localhost:8665/status

# Health check
curl http://localhost:8665/health
```

### Informações de status

O comando `status` exibe:
- **Tarefas em execução**: Tarefas atualmente em execução com IDs de instância, horários de início e durações
- **Tarefas na fila**: Tarefas aguardando na fila com tempos de espera (ao usar `concurrency: "queue"`)
- **Atualizações em tempo real**: Dados ao vivo do daemon `cronx` em execução

## Expressões Cron

Para documentação detalhada, consulte a [documentação do robfig/cron](https://pkg.go.dev/github.com/robfig/cron).

Uma expressão cron consiste em seis campos separados por espaço:

```shell
* * * * * *
| | | | | |
| | | | | +-- Seconds (0 - 59)
| | | | +---- Minutes (0 - 59)
| | | +------ Hours (0 - 23)
| | +-------- Day of the month (1 - 31)
| +---------- Month (1 - 12) (or JAN-DEC)
+------------ Day of the week (0 - 6) (or SUN-SAT)
```

### Agendamentos predefinidos

Você pode usar agendamentos predefinidos em vez de uma expressão cron:

| Entrada                | Descrição                                  | Equivalente a   |
| ---------------------- | ------------------------------------------ | --------------- |
| @yearly (ou @annually) | Executa uma vez por ano, meia-noite, 1º de janeiro | 0 0 0 1 1 \*    |
| @monthly               | Executa uma vez por mês, meia-noite, dia 1 | 0 0 0 1 \* \*   |
| @weekly                | Executa uma vez por semana, meia-noite sáb/dom | 0 0 0 \* \* 0   |
| @daily (ou @midnight)  | Executa uma vez por dia, meia-noite        | 0 0 0 \* \* \*  |
| @hourly                | Executa uma vez por hora, início da hora   | 0 0 \* \* \* \* |

### Intervalos

Você também pode agendar tarefas para serem executadas em intervalos fixos:

```shell
@every <duration>
```

onde "duration" é uma string aceita por `time.ParseDuration` (http://golang.org/pkg/time/#ParseDuration).

Por exemplo, `@every 1h30m10s` agenda uma tarefa para ser executada a cada 1 hora, 30 minutos e 10 segundos.

Nota: O intervalo não contabiliza o tempo de execução da tarefa. Se uma tarefa levar 3 minutos para executar e estiver agendada para cada 5 minutos, haverá 2 minutos de tempo ocioso entre as execuções.

## Compilando a partir do código-fonte

### Pré-requisitos

- Go 1.24 ou posterior
- Make (opcional)

### Comandos de build

```shell
# Build for current platform
make build

# Build for all platforms
make build-all

# Run tests
make test

# Run tests with coverage
make test-coverage

# Validate configuration
make validate

# Install to system
make install
```

## Projetos relacionados

- [robfig/cron](https://github.com/robfig/cron)
