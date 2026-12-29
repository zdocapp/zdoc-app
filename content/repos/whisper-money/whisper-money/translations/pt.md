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

## Agora em Rust

Desde a v1.0.0, o backend roda em [Laravel Rust](https://laravel.com/rust/docs/0.x), uma substituição 1:1 do aplicativo Laravel (PHP) com que começou. Medido em produção no mesmo servidor, banco de dados e conta, as páginas principais respondem 31 % mais rápido e terminam de carregar 32 % mais cedo: [os números, página por página](rust/README.md#performance-php-vs-rust).

Já faz auto-hospedagem de uma versão 0.x? Veja [Atualizando a partir da 0.x](#upgrading-from-0x) antes de baixar a nova imagem.

## Recursos

- 🔐 **Privacidade em primeiro lugar** — Seus dados são seus e nunca os vendemos. Faça auto-hospedagem, direcione a IA para um [modelo local](#ai-provider) e [desative a telemetria](#telemetry) para mantê-la inteiramente na sua própria infraestrutura
- 🏦 **Gerenciamento de contas bancárias** — Acompanhe várias contas em um só lugar, manualmente, a partir de uma importação ou sincronizadas diretamente do seu banco via [open banking](#bank-connections-open-banking)
- 📊 **Categorização de transações** — Categorização automática e manual
- 🤖 **Regras de automação** — Configure regras para categorizar transações automaticamente
- 📈 **Insights financeiros** — Entenda seus padrões de gasto

## Stack tecnológica

- **Backend:** [Laravel Rust](https://laravel.com/rust/docs/0.x) (Axum e Tokio), em [`rust/`](rust/README.md)
- **Frontend:** React 19, Inertia.js v3, TypeScript
- **Estilização:** Tailwind CSS v4
- **Banco de dados:** MySQL 8, que também guarda a fila, o cache e, por padrão, as sessões
- **Redis:** opcional, para as sessões
- **Testes:** `cargo test` e Vitest

## Sistema de design

A interface segue um pequeno sistema de design construído sobre shadcn/ui e tokens do Tailwind:

- [`docs/design-system.md`](docs/design-system.md): as regras (tokens, componentes, valores, gráficos, padrões de página) e o catálogo de lacunas conhecidas.
- [whisper.money/design-system](https://whisper.money/design-system): prévias ao vivo dos componentes reais, com alternâncias de tema claro/escuro, modo de privacidade e tema de gráfico.

## Executando localmente

Para experimentar o aplicativo, [execute a imagem Docker](#running-with-docker-production-image). Para trabalhar nele, você precisa de [Rust](https://rustup.rs) (o rustup instala a toolchain fixada), [Bun](https://bun.sh), Node.js com npm (um script de instalação o chama), Docker para o banco de dados e o cliente `mysql`, que carrega o esquema.

1. **Clone o repositório e inicie o MySQL:**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
docker run -d --name whisper-money-mysql -p 127.0.0.1:3306:3306 \
  -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=whisper_money mysql:8.0
```

2. **Inicie o backend:**

```bash
cd rust
cp .env.example .env          # then set DB_PASSWORD=secret
cargo run -- key:generate
cargo run -- migrate
cargo run                     # http://localhost:8000
```

3. **Inicie o Vite**, em outro terminal na raiz do repositório, para o frontend com recarga a quente:

```bash
bun install
export WAYFINDER_COMMAND="env APP_BASE_PATH=. LOG_CHANNEL=stderr rust/target/debug/whisper-money wayfinder:generate"
bun run dev
```

O aplicativo está em **<http://localhost:8000>**. Os e-mails, como o que verifica uma nova conta, são gravados na saída do backend. [`rust/README.md`](rust/README.md) traz o restante: testes, workers e agendador, e o esquema do banco de dados.

## Executando com Docker (imagem de produção)

`ghcr.io/whisper-money/whisper-money` tem tudo em um único contêiner: o servidor web, os workers de fila e o agendador. `latest` é a compilação mais recente; para permanecer em uma versão, use a tag dela (`1.0.0`, `1.0` ou `1`).

1. **Obtenha o repositório**, pelo seu arquivo Compose, e copie o arquivo de ambiente de produção:

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
cp .env.production.example .env
```

2. **Gere a chave de criptografia** e defina-a como `APP_KEY` no `.env`. Guarde-a: credenciais bancárias e segredos de dois fatores não podem ser lidos sem ela.

```bash
docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show
```

3. **Defina `DB_PASSWORD`** no `.env`, e `APP_URL` para o endereço em que você abrirá o aplicativo. Qualquer outro, mesmo `127.0.0.1` em vez de `localhost`, exibe um `400 Bad request`.

4. **Inicie os serviços:**

```bash
docker compose -f docker-compose.production.yml up -d
```

O aplicativo estará disponível em `http://localhost:8080`. Até você configurar um provedor de e-mail, os e-mails vão para o log do contêiner. Isso inclui o link que verifica uma nova conta:

```bash
docker compose -f docker-compose.production.yml logs app | grep verify-email
```

Para usar uma porta diferente, defina-a no `.env` como `APP_PORT` (`APP_PORT=3000`) e em `APP_URL`, e execute `up -d` novamente.

Para manter as sessões no Redis em vez do MySQL, defina `SESSION_DRIVER=redis` e `REDIS_HOST=redis` no `.env`, e inicie também o serviço opcional:

```bash
docker compose -f docker-compose.production.yml --profile redis up -d
```

## Implantando no Coolify

O Whisper Money pode ser facilmente implantado no [Coolify](https://coolify.io) usando nosso modelo Docker Compose.

### Implantação rápida

1. No Coolify, crie um novo recurso e selecione **Docker Compose**
2. Escolha **Empty Compose File** como fonte
3. Cole o conteúdo do nosso modelo:
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. Execute `docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show` em qualquer máquina com Docker, salve o que ele imprimir como `APP_KEY` nas **Environment Variables** do Coolify e implante!
5. Abra o aplicativo e registre-se. Até você definir `MAIL_MAILER` e suas credenciais, nenhum e-mail é enviado: o link que verifica sua conta está nos logs do contêiner `whisper-money` (procure por `verify-email`)

O modelo inclui:

- Contêiner do aplicativo Whisper Money
- Banco de dados MySQL 8.0 com verificações de saúde
- Volumes persistentes para dados e armazenamento
- Credenciais de banco de dados geradas automaticamente

## Configuração

### Variáveis de ambiente obrigatórias

O modelo do Coolify e o `.env.production.example` já definem as marcadas com ✓.

| Variável           | Valor | |
| ------------------ | ----- | - |
| `APP_KEY`          | O que `whisper-money key:generate --show` imprime, executado como nos passos acima. Deixada vazia, cada inicialização cria uma nova, e o que a última criptografou é perdido | |
| `APP_URL`          | O endereço em que o aplicativo é servido. Outros hosts recebem um `400`, exceto seus subdomínios | ✓ |
| `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | O banco de dados MySQL | ✓ |
| `CACHE_STORE`      | `database`: o contêiner não inicia com outro | ✓ |
| `QUEUE_CONNECTION` | `database`: o contêiner não inicia com outro | ✓ |
| `MAIL_MAILER`      | `resend` (com `RESEND_API_KEY`), `smtp` (com `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME` e `MAIL_PASSWORD`), `ses` (com `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` e `AWS_DEFAULT_REGION`), ou `log`, que apenas os grava no log do contêiner | ✓ |

### Variáveis de ambiente opcionais

| Variável                | Padrão  | Descrição                                                                                                                              |
| ----------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`  | Ativar e-mails automáticos (boas-vindas, integração, feedback)                                                                        |
| `REGISTRATION_ENABLED`  | `true`  | Defina como `false` para fechar registros públicos (as rotas `/register` retornam 403 e todos os CTAs de registro são ocultados) mantendo `/login` aberto |
| `SUBSCRIPTIONS_ENABLED` | `false` | Ativar assinaturas Stripe                                                                                                             |
| `STRIPE_KEY`            | -       | Chave pública do Stripe                                                                                                                |
| `STRIPE_SECRET`         | -       | Chave secreta do Stripe                                                                                                                |
| `STRIPE_WEBHOOK_SECRET` | -       | Segredo de assinatura de webhook do Stripe                                                                                            |
| `AI_PROVIDER`           | `gemini`| Provedor de IA para todos os recursos de IA (`gemini`, `ollama` ou `openai-compatible`)                                                |
| `ENABLEBANKING_APP_ID`  | -       | Ativa as [conexões bancárias](#bank-connections-open-banking); em branco as mantém desativadas                                       |
| `TELEMETRY_ENABLED`     | `true`  | Defina como `false` para não enviar eventos de uso ao Whisper Money ([Telemetria](#telemetry))                                          |
| `EMAIL_VERIFICATION_ENABLED` | `true` | Defina como `false` para permitir novos usuários sem verificar o e-mail                                                              |
| `SESSION_DRIVER`        | `database` | Onde ficam as sessões: `database`, `redis`, `file` ou `cookie`                                                                      |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_USERNAME`, `REDIS_PASSWORD`, `REDIS_DB` | `127.0.0.1`, `6379`, -, -, `0` | O Redis de `SESSION_DRIVER=redis`; a imagem não executa nenhum. `REDIS_URL` substitui todos eles |
| `LOG_CHANNEL`           | `stderr` | `stderr` (`docker logs`) ou `daily` (arquivos em `storage/logs`)                                                                      |
| `TRUSTED_PROXIES`       | todos   | IPs ou CIDRs separados por vírgula dos proxies cujos cabeçalhos `X-Forwarded-*` são confiáveis. Defina em um servidor público          |
| `RUN_MIGRATIONS`        | `true`  | Defina como `false` para apenas verificar o esquema na inicialização, sem migrar                                                       |
| `RUN_WORKERS`           | `true`  | Defina como `false` para não executar workers de fila neste contêiner                                                                  |
| `RUN_SCHEDULER`         | `true`  | Defina como `false` para não executar o agendador neste contêiner. Apenas um contêiner pode executá-lo                                 |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | Chaves de assinatura OAuth. Em branco: o contêiner usa o par em `storage/keys/oauth-*.key` ou, caso contrário, gera um em `storage/oauth-*.key`, e o reutiliza em cada implantação. Para rotacioná-lo, exclua ambos e reinicie |

[`docker/rust/README.md`](docker/rust/README.md) explica a imagem com mais profundidade.

### Telemetria

A telemetria vem ativada por padrão. A imagem publicada envia eventos de uso (visualizações de página, cliques sem o texto clicado e o que é feito no aplicativo), marcados com seu domínio, ao PostHog do Whisper Money, e os vincula ao e-mail e ao nome de quem está conectado. Para desativá-la, defina isto e execute `up -d` novamente (no Coolify, reimplante). O PostHog então nunca é iniciado. Um navegador que já usou o aplicativo pode abrir uma página armazenada mais uma vez com ela ativada, até sua próxima requisição ao servidor:

```dotenv
TELEMETRY_ENABLED=false
```

### Atualizando a partir da 0.x

Estes passos são para a imagem Docker e o Coolify. Uma instalação feita com `setup.sh` executa o código PHP do repositório, que a 1.0.1 removeu junto com o script, e ainda não tem caminho de atualização: não execute `whispermoney upgrade` nela, pois isso baixaria a remoção e pararia no meio. Fixe-a na última versão 0.x, o que também impede que ela peça atualização (se você já baixou, o mesmo comando traz o código de volta; o volume do banco de dados não é afetado):

```bash
git checkout v0.2.16
```

O banco de dados, o volume de armazenamento e `APP_KEY` são mantidos: preserve todos os três. Novo nesta imagem: [telemetria](#telemetry), ativada a menos que você a desative. A imagem 0.x executava PHP com um Redis interno, e a nova se recusa a iniciar com algumas de suas configurações:

1. Salve sua `APP_KEY`. Se você nunca definiu uma, a 0.x imprimiu a em uso em seu log na inicialização: copie-a antes de recriar o contêiner e depois defina-a.
2. Faça backup do banco de dados.
3. Inicie a última imagem 0.x, `ghcr.io/whisper-money/whisper-money:v0.2.16-production`, uma vez, mesmo que você já execute a 0.2.16: com o Compose, defina `WHISPER_IMAGE` para ela no `.env` e execute `up -d`; no Coolify, altere a linha `image:` e reimplante. Ela aplica as últimas migrações PHP, que a nova imagem não consegue: ela se recusa a iniciar sem elas.
4. Deixe-a em execução até que esta contagem pare de diminuir. A nova imagem não consegue executar o que a 0.x enfileirou: ela o move para `failed_jobs`.

```bash
docker compose -f docker-compose.production.yml exec mysql \
  sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" "$MYSQL_DATABASE" -e "SELECT COUNT(*) FROM jobs"'
```

5. Altere estas variáveis no seu `.env`. No Coolify, cole o modelo novamente ou edite estas linhas no seu arquivo compose:

| Variável                   | 0.x             | Agora                                        |
| -------------------------- | --------------- | -------------------------------------------- |
| `LOG_CHANNEL`              | `stack`         | `stderr`, ou remova-a                        |
| `LOG_LEVEL`                | `error`         | `info`, se `MAIL_MAILER=log`, ou os e-mails não aparecem |
| `CACHE_STORE`              | `redis`         | `database`                                   |
| `SESSION_DRIVER`           | `redis`         | `database`, ou `redis` com um Redis seu     |
| `REDIS_HOST`, `REDIS_PORT` | `127.0.0.1`     | Remova-as, a menos que você execute um Redis |
| `APP_URL`                  | Qualquer valor funcionava | O endereço em que você abre o aplicativo. Qualquer outro host recebe um `400` |
| `APP_KEY`                  | Podia estar vazia | A que você salvou                            |
| `AI_PROVIDER`              | Qualquer provedor `laravel/ai` | `gemini`, `ollama` ou `openai-compatible` ([Provedor de IA](#ai-provider)) |

6. Defina a imagem de volta para `ghcr.io/whisper-money/whisper-money:latest` (com o Compose, remova `WHISPER_IMAGE`), baixe-a e inicie-a. Usuários que não marcaram "lembrar de mim" fazem login novamente uma vez.

Para permanecer no PHP, fixe a última imagem 0.x: `ghcr.io/whisper-money/whisper-money:v0.2.16-production`.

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
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -      | Caminho para a chave privada RSA, relativo a `/app` no contêiner (por exemplo, `storage/keys/enablebanking.pem`) |
| `ENABLEBANKING_REDIRECT_URL`     | -      | `${APP_URL}/open-banking/callback`                                                                    |

Coloque a chave no volume de armazenamento, onde o usuário do aplicativo possa lê-la:

```bash
docker compose -f docker-compose.production.yml exec app mkdir -p storage/keys
docker compose -f docker-compose.production.yml cp enablebanking.pem app:/app/storage/keys/
docker compose -f docker-compose.production.yml exec app chown www-data storage/keys/enablebanking.pem
```

As três são obrigatórias em conjunto. Se faltar qualquer uma, o open banking permanece
desativado e nada mais é afetado.

## Provedor de IA

Os recursos de IA do Whisper Money (categorização de transações, sugestões de
regras de automação e resumos) usam por padrão o Google **Gemini**. O provedor é configurável
independentemente do modelo:

- `gemini`, o padrão;
- `ollama`, um servidor **[Ollama](https://ollama.com)** auto-hospedado, que mantém o processamento de IA totalmente
  local e privado: os dados nunca saem da sua infraestrutura;
- `openai-compatible`, para [qualquer endpoint que fale a API OpenAI](#any-openai-compatible-endpoint).

Qualquer outro nome falha quando o recurso de IA é executado.

| Variável                     | Padrão               | Descrição                                                                 |
| ---------------------------- | -------------------- | ------------------------------------------------------------------------- |
| `AI_PROVIDER`                | `gemini`             | Provedor para todos os recursos de IA. Defina uma vez para alternar tudo. |
| `AI_SUGGESTIONS_PROVIDER`    | `AI_PROVIDER`        | Substitui o provedor apenas para sugestões de regras.                    |
| `AI_CATEGORIZATION_PROVIDER` | `AI_PROVIDER`        | Substitui o provedor apenas para categorização de transações.             |
| `AI_REPORTS_PROVIDER`        | `AI_PROVIDER`        | Substitui o provedor apenas para os resumos de relatórios estatísticos.   |
| `AI_MONTHLY_SUMMARY_PROVIDER`| `AI_PROVIDER`        | Substitui o provedor apenas para o resumo mensal.                         |
| `AI_SUGGESTIONS_MODEL`       | `gemini-flash-latest`| Modelo usado para sugestões de regras.                                    |
| `AI_CATEGORIZATION_MODEL`    | `gemini-flash-latest`| Modelo usado para categorização de transações.                            |
| `AI_REPORTS_MODEL`           | `gemini-flash-latest`| Modelo usado para os resumos de relatórios estatísticos.                  |
| `AI_MONTHLY_SUMMARY_MODEL`   | `gemini-flash-latest`| Modelo usado para o resumo mensal.                                        |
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
AI_REPORTS_MODEL=gemma3:12b
AI_MONTHLY_SUMMARY_MODEL=gemma3:12b
```

Certifique-se de que o modelo foi puxado primeiro no servidor Ollama (`ollama pull gemma3:12b`).
Defina cada variável `*_MODEL` para um modelo que esse servidor tenha.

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
AI_MONTHLY_SUMMARY_MODEL=orcarouter/auto
```

`orcarouter/auto` permite que o OrcaRouter escolha o modelo; nomear um diretamente
(`provider/model-name`) também funciona. Qualquer outro endpoint compatível com OpenAI
segue o mesmo formato — apenas a URL e os nomes dos modelos mudam.

## Licença

Este trabalho está licenciado sob uma
[Licença Creative Commons Atribuição-NãoComercial 4.0 Internacional][cc-by-nc].

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
