<p align="center">
  <img src="https://whisper.money/images/og_whisper_money.png?20260215075346" alt="Whisper Money" width="100%">
</p>
<p align="center">
<a href="https://zdoc.app/de/whisper-money/whisper-money">Deutsch</a> |
<a href="https://zdoc.app/es/whisper-money/whisper-money">Español</a> |
<a href="https://zdoc.app/fr/whisper-money/whisper-money">français</a> |
<a href="https://zdoc.app/ja/whisper-money/whisper-money">日本語</a> |
<a href="https://zdoc.app/ko/whisper-money/whisper-money">한국어</a> |
<a href="https://zdoc.app/pt/whisper-money/whisper-money">Português</a> |
<a href="https://zdoc.app/ru/whisper-money/whisper-money">Русский</a> |
<a href="https://zdoc.app/zh/whisper-money/whisper-money">中文</a>
</p>

# Whisper Money

<img src="https://github.com/whisper-money/whisper-money/actions/workflows/ci.yml/badge.svg" /> [![CC BY-NC 4.0][cc-by-nc-shield]][cc-by-nc]

**A forma mais segura de entender suas finanças.**

Whisper Money é um aplicativo de finanças pessoais com privacidade em primeiro lugar que ajuda você a rastrear, categorizar e entender seus gastos. Não vendemos seus dados e não criamos perfis para anúncios. Todo o código-fonte é público, para que você possa verificar exatamente para onde seus dados vão.

> 💬 **Junte-se à nossa comunidade:** Seja você um usuário em busca de ajuda ou um desenvolvedor querendo contribuir, adoraríamos ter você em nosso [servidor do Discord](https://discord.gg/m8hUhx6D9D)! Compartilhe feedback, faça perguntas, discuta novos recursos ou apenas passe um tempo com outros entusiastas da privacidade.

## Recursos

- 🔐 **Privacidade em primeiro lugar** — Seus dados são seus e nunca os vendemos. Faça auto-hospedagem e direcione a IA para um [modelo local](#ai-provider) para mantê-la inteiramente na sua própria infraestrutura
- 🏦 **Gerenciamento de contas bancárias** — Acompanhe várias contas em um só lugar, manualmente, a partir de uma importação ou sincronizadas diretamente do seu banco via [open banking](#bank-connections-open-banking)
- 📊 **Categorização de transações** — Categorização automática e manual
- 🤖 **Regras de automação** — Configure regras para categorizar transações automaticamente
- 📈 **Insights financeiros** — Entenda seus padrões de gasto

## Stack tecnológica

- **Backend:** Laravel 13, PHP 8.5
- **Frontend:** React 19, Inertia.js v3, TypeScript
- **Estilização:** Tailwind CSS v4
- **Banco de dados:** MySQL
- **Cache/Fila:** Redis
- **Testes:** Pest v4

## Sistema de design

A interface segue um pequeno sistema de design construído sobre shadcn/ui e tokens do Tailwind:

- [`docs/design-system.md`](docs/design-system.md): as regras (tokens, componentes, valores, gráficos, padrões de página) e o catálogo de lacunas conhecidas.
- [whisper.money/design-system](https://whisper.money/design-system): prévias ao vivo dos componentes reais, com alternâncias de tema claro/escuro, modo de privacidade e tema de gráfico.

## Executando localmente

### Início rápido (recomendado)

A maneira mais fácil de começar é usar nosso script de configuração automatizado:

```bash
bash <(curl -fsSL https://whisper.money/setup.sh)
```

Após a instalação, basta visitar **<https://whisper.money.localhost>** no seu navegador.

### Configuração manual

Se você preferir configurar manualmente:

1. **Clone o repositório:**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
```

1. **Execute o script de configuração:**

```bash
whispermoney install
```

### Comandos disponíveis

> **Importante:** Você deve executar `whispermoney install` antes de usar qualquer outro comando. Se pular a etapa de instalação, comandos como `start` não funcionarão.

Uma vez instalado, você pode usar o comando `whispermoney` para tarefas comuns:

```bash
# Start all services
whispermoney start

# Stop all services
whispermoney stop

# Upgrade to latest version
whispermoney upgrade

# Interactive menu
whispermoney
```

### Servidor de desenvolvimento

Para desenvolvimento ativo com recarga a quente:

```bash
composer run dev
```

Isso iniciará simultaneamente:

- Servidor de desenvolvimento PHP (via proxy HTTPS [Portless](https://portless.sh))
- Trabalhador de fila
- Visualizador de logs (Pail)
- Servidor de desenvolvimento Vite

O aplicativo estará disponível em **<https://dev.whisper.money.localhost>**. Em worktrees do git, o nome da branch é automaticamente prefixado (por exemplo, `https://fix-ui.dev.whisper.money.localhost`).

## Executando com Docker (imagem de produção)

Para testar localmente a imagem Docker de produção:

1. **Copie o arquivo de ambiente de produção:**

```bash
cp .env.production.example .env
```

1. **Inicie os serviços:**

```bash
docker compose -f docker-compose.production.yml up -d
```

O aplicativo estará disponível em `http://localhost:8080`.

Para usar uma porta diferente, defina `APP_PORT`:

```bash
APP_PORT=3000 docker compose -f docker-compose.production.yml up -d
```

## Implantando no Coolify

O Whisper Money pode ser facilmente implantado no [Coolify](https://coolify.io) usando nosso modelo Docker Compose.

### Implantação rápida

1. No Coolify, crie um novo recurso e selecione **Docker Compose**
2. Escolha **Empty Compose File** como fonte
3. Cole o conteúdo do nosso modelo:
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. Implante!

O modelo inclui:

- Contêiner do aplicativo Whisper Money
- Banco de dados MySQL 8.0 com verificações de saúde
- Volumes persistentes para dados e armazenamento
- Credenciais de banco de dados geradas automaticamente

### Variáveis de ambiente obrigatórias

| Variável         | Descrição                                                   |
| ---------------- | ----------------------------------------------------------- |
| `RESEND_API_KEY` | Chave API do serviço de e-mail (para redefinições de senha, notificações) |

> **Nota**: `APP_KEY` e `APP_URL` são configurados automaticamente. O contêiner gera um `APP_KEY` na primeira inicialização se não for fornecido.

### Variáveis de ambiente opcionais

| Variável                | Padrão  | Descrição                                                                                                                              |
| ----------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`  | Ativar e-mails automáticos (boas-vindas, integração, feedback)                                                                        |
| `REGISTRATION_ENABLED`  | `true`  | Defina como `false` para fechar registros públicos (as rotas `/register` retornam 403 e todos os CTAs de registro são ocultados) mantendo `/login` aberto |
| `SUBSCRIPTIONS_ENABLED` | `false` | Ativar assinaturas Stripe                                                                                                             |
| `STRIPE_KEY`            | -       | Chave pública do Stripe                                                                                                                |
| `STRIPE_SECRET`         | -       | Chave secreta do Stripe                                                                                                                |
| `STRIPE_WEBHOOK_SECRET` | -       | Segredo de assinatura de webhook do Stripe                                                                                            |
| `AI_PROVIDER`           | `gemini`| Provedor de IA para todos os recursos de IA (`gemini`, `ollama`, `openai`, ...)                                                        |
| `ENABLEBANKING_APP_ID`  | -       | Ativa as [conexões bancárias](#bank-connections-open-banking); em branco as mantém desativadas                                       |
| `RUN_SCHEDULER`         | `true`  | Defina como `false` para manter o agendador parado neste contêiner (os workers de fila continuam em execução). Apenas `true` ou `false` |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | Chaves de assinatura OAuth. Em branco: o contêiner mantém um par gerado em `storage/keys/oauth-*.key` e o reutiliza em cada implantação. Para rotacioná-lo, exclua `storage/keys/oauth-*.key` e `storage/oauth-*.key` e reinicie |

## Conexões bancárias (Open Banking)

Conectar um banco — o fluxo que extrai um ano de movimentações e as mantém
atualizadas por conta própria — passa pelo [EnableBanking](https://enablebanking.com), um
agregador de open banking licenciado. É **opcional** e um serviço terceirizado pago,
portanto uma instalação auto-hospedada é enviada com ele desativado.

Sem ele, o aplicativo funciona perfeitamente: as contas são criadas manualmente
ou preenchidas a partir de uma importação CSV, e as corretoras e exchanges (Indexa Capital, Coinbase,
Binance, Bitpanda, Wise, Interactive Brokers) se conectam com sua própria chave API
e nunca tocam no EnableBanking. A conexão bancária simplesmente não é oferecida
em nenhum lugar da interface.

Para ativá-lo, você precisa de duas coisas do EnableBanking: um **ID de aplicativo** e
um **par de chaves RSA** cuja metade pública esteja registrada naquele aplicativo
— cada chamada de API é um JWT assinado com a metade privada (`RS256`, o
ID do aplicativo como `kid`). A URL de redirecionamento do aplicativo deve ser
`<APP_URL>/open-banking/callback`, para onde o banco envia o usuário de volta.

| Variável                         | Padrão | Descrição                                                                                             |
| -------------------------------- | ------ | ----------------------------------------------------------------------------------------------------- |
| `ENABLEBANKING_APP_ID`           | -      | O ID do aplicativo                                                                                    |
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -      | Caminho para a chave privada RSA, relativo à raiz do projeto (por exemplo, `storage/keys/enablebanking.pem`) |
| `ENABLEBANKING_REDIRECT_URL`     | -      | `${APP_URL}/open-banking/callback`                                                                    |

As três são obrigatórias em conjunto. Se faltar qualquer uma, o open banking permanece
desativado e nada mais é afetado.

## Provedor de IA

Os recursos de IA do Whisper Money (categorização de transações e sugestões de
regras de automação) são executados em [`laravel/ai`](https://github.com/laravel/ai) e usam por padrão o Google
**Gemini**. O provedor é configurável independentemente do modelo, então você pode
direcionar o aplicativo para **qualquer provedor de texto suportado pelo `laravel/ai`**
— `gemini`, `openai`, `anthropic`, `azure`, `groq`, `xai`, `deepseek`, `mistral`, um
servidor **[Ollama](https://ollama.com)** auto-hospedado, ou `openai-compatible` para
qualquer endpoint que fale a API OpenAI. O Ollama é o caso principal porque mantém
o processamento de IA totalmente local e privado — os dados nunca saem da sua
infraestrutura — mas a chave é genérica.

Cada provedor precisa de suas próprias credenciais configuradas para o `laravel/ai` (por
exemplo, `GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` ou `OLLAMA_URL`). Um
provedor desconhecido ou não textual falha rapidamente quando o recurso de IA é executado.

| Variável                     | Padrão               | Descrição                                                                 |
| ---------------------------- | -------------------- | ------------------------------------------------------------------------- |
| `AI_PROVIDER`                | `gemini`             | Provedor para todos os recursos de IA. Defina uma vez para alternar tudo. |
| `AI_SUGGESTIONS_PROVIDER`    | `AI_PROVIDER`        | Substitui o provedor apenas para sugestões de regras.                    |
| `AI_CATEGORIZATION_PROVIDER` | `AI_PROVIDER`        | Substitui o provedor apenas para categorização de transações.             |
| `AI_REPORTS_PROVIDER`        | `AI_PROVIDER`        | Substitui o provedor apenas para os resumos de relatórios estatísticos.   |
| `AI_SUGGESTIONS_MODEL`       | `gemini-flash-latest`| Modelo usado para sugestões de regras.                                    |
| `AI_CATEGORIZATION_MODEL`    | `gemini-flash-latest`| Modelo usado para categorização de transações.                            |
| `AI_REPORTS_MODEL`           | `gemini-flash-latest`| Modelo usado para os resumos de relatórios estatísticos.                  |
| `AI_REPORTS_TIMEOUT`         | `30`                 | Segundos antes de um relatório ser publicado sem seu resumo de IA.       |
| `GEMINI_API_KEY`             | -                    | Obrigatório quando o provedor é `gemini`.                                  |
| `OLLAMA_URL`                 | `http://localhost:11434` | URL do servidor Ollama (usada quando o provedor é `ollama`).          |
| `OLLAMA_API_KEY`             | -                    | Opcional; necessário apenas atrás de um proxy com autenticação.           |
| `OPENAI_COMPATIBLE_URL`      | -                    | URL base de um endpoint compatível com OpenAI (obrigatória quando o provedor é `openai-compatible`). |
| `OPENAI_COMPATIBLE_API_KEY`  | -                    | Opcional; enviada como token bearer quando definida.                      |

### Exemplo: IA totalmente local com Ollama

```dotenv
AI_PROVIDER=ollama
OLLAMA_URL=http://ollama.example.local:11434
AI_SUGGESTIONS_MODEL=gemma3:12b
AI_CATEGORIZATION_MODEL=gemma3:12b
```

Certifique-se de que o modelo foi puxado primeiro no servidor Ollama (`ollama pull gemma3:12b`).
Qualquer outro provedor segue o mesmo padrão: defina `AI_PROVIDER`, as credenciais desse
provedor e as variáveis `*_MODEL` para um de seus modelos. O Gemini permanece o padrão,
portanto as implantações existentes não são afetadas.

### Qualquer endpoint compatível com OpenAI

Muitos serviços e servidores locais falam a API Chat Completions da OpenAI
sem serem a OpenAI: serviços de roteador/gateway como
[OrcaRouter](https://www.orcarouter.ai/), runtimes locais como LM Studio ou
vLLM, inferência hospedada como Together ou Fireworks, uma instância LiteLLM ou
seu próprio proxy corporativo. Defina `AI_PROVIDER=openai-compatible` e direcione o
aplicativo para um deles.

- `OPENAI_COMPATIBLE_URL` é **obrigatória** — é a URL base à qual o aplicativo anexa
  `chat/completions`, então forneça a raiz versionada (por exemplo, `.../v1`). Deixar
  vazia faz o recurso de IA falhar na execução.
- `OPENAI_COMPATIBLE_API_KEY` é **opcional** — quando definida, é enviada como
  `Authorization: Bearer <key>`. Deixe vazia para um servidor local que não se autentica.
- As variáveis `*_MODEL` devem nomear um modelo **que esse endpoint serve**. Não há
  padrão, e os padrões do Gemini não têm significado para ele.
- Há um **único** slot `openai-compatible`, então apenas um endpoint desse tipo pode ser
  configurado por vez. Para alcançar dois, coloque um roteador na frente.

Exemplo com OrcaRouter:

```dotenv
AI_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_URL=https://api.orcarouter.ai/v1
OPENAI_COMPATIBLE_API_KEY=sk-orca-...
AI_SUGGESTIONS_MODEL=orcarouter/auto
AI_CATEGORIZATION_MODEL=orcarouter/auto
AI_REPORTS_MODEL=orcarouter/auto
```

`orcarouter/auto` permite que o OrcaRouter escolha o modelo; nomear um diretamente
(`provider/model-name`) também funciona. Qualquer outro endpoint compatível com OpenAI
segue o mesmo formato — apenas a URL e os nomes dos modelos mudam.

## Licença

Este trabalho está licenciado sob uma
[Licença Creative Commons Atribuição-NãoComercial 4.0 Internacional][cc-by-nc].

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
