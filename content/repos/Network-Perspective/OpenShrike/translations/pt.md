![OpenShrike logo](docs/openshrike-logo.png)

<div align="center">
  <a href="https://network-perspective.github.io/OpenShrike/"><img src="https://img.shields.io/badge/Website-5865F2?style=for-the-badge&logoColor=white" alt="Website"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike"><img src="https://img.shields.io/badge/VSCode-Add-5865F2?style=for-the-badge&logoColor=white" alt="VsCode"></a>
  <a href="https://www.npmjs.com/package/@networkperspective/openshrike"><img src="https://img.shields.io/badge/NPM-Install-5865F2?style=for-the-badge&logoColor=white" alt="NPM"></a>
  <a href="https://discord.gg/4MKThAVsy2"><img src="https://img.shields.io/badge/Discord-Join-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord"></a><br/>
  <a href="https://github.com/Network-Perspective/OpenShrike/releases/latest"><img src="https://img.shields.io/github/v/release/Network-Perspective/OpenShrike?style=for-the-badge&color=20B2AA" alt="Latest release"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/actions/workflows/release-bundles.yml"><img src="https://img.shields.io/github/actions/workflow/status/Network-Perspective/OpenShrike/release-bundles.yml?style=for-the-badge&label=build" alt="Build status"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/blob/main/LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-20B2AA?style=for-the-badge" alt="MIT License"></a>
  <br/>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=zh">中文</a>
</div>

## Transforme boas práticas de engenharia em revisões de código automatizadas e previsíveis

A geração de código é rápida. A revisão de código é o novo gargalo. LLMs produzem pull requests em minutos; revisá-los com rigor ainda leva horas. As equipes ou se afogam em revisões ou mudam para o modo YOLO — e as ferramentas existentes não preenchem essa lacuna. Linters pegam sintaxe. Testes unitários verificam comportamento. O objetivo do OpenShrike é verificar sistematicamente se uma alteração segue as decisões de arquitetura, práticas de segurança e padrões de engenharia definidos pela sua equipe.

O OpenShrike é uma ferramenta de revisão de código auto-hospedada e focada em segurança que preenche essa lacuna. Seus padrões ficam no repositório como verificações e políticas em Markdown versionadas em [best_practices/](best_practices/). `shrike init` grava as políticas selecionadas em arquivos Markdown locais no repositório em `.openshrike/checks/`, para que as verificações realmente executadas possam ser revisadas no code review e editadas ou estendidas pelos mantenedores. Em seguida, o OpenShrike executa essas verificações locais do projeto com o [OpenCode](https://github.com/sst/opencode) e gera achados com evidências, justificativa e remediação — localmente ou em CI, usando o provedor de LLM de sua escolha.

> **Como funciona:** O OpenShrike é a camada de políticas, não o runtime do modelo. Ele orquestra o [OpenCode](https://github.com/sst/opencode) para executar suas verificações locais do repositório contra um diff e então normaliza os resultados em um relatório estruturado. Você fornece o modelo (consulte [Segurança e privacidade](#segurança-e-privacidade)).

### Extensão do VS Code — [instalar pelo marketplace](https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike)
![scan screenshot](docs/vscode.png)

### Aplicativo de terminal — instruções de instalação abaixo
![scan screenshot](docs/scan-screenshot.png)

## Por que OpenShrike

- **Verificações previsíveis.** Você sabe exatamente o que é verificado em cada PR, e não o que um prompt livre de `/review` decidiu olhar naquela vez.
- **Requisitos como Markdown.** Os padrões vivem no repositório, versionados e revisáveis — sem DSL proprietária, sem painel externo.
- **Além de linters e testes.** Imponha fronteiras arquiteturais, disciplina de testes, validação de fronteiras, higiene de segredos, timeouts e cancelamento, observabilidade e segurança de API.
- **Correção automática com agentes.** `shrike fix` inicia um agente para reparar verificações que falharam antes que um PR chegue a um revisor humano.
- **BYOK.** Traga sua própria chave e modelo — OpenAI, Anthropic, Bedrock, Azure, Ollama, LMStudio e qualquer outro suportado pelo OpenCode.
- **Auto-hospedado.** Executa localmente ou em CI com os runtimes `native` e `docker`. Com um modelo local, nada sai da sua máquina; com um provedor hospedado, apenas o diff e as definições de verificação que você escolher enviar vão para esse provedor sob sua própria chave. Consulte [Segurança e privacidade](#segurança-e-privacidade).

## Instalação

Pré-requisito: [Node.js 22+](https://nodejs.org/en/download).

Instale a CLI pelo npm:

```bash
npm install -g @networkperspective/openshrike
```

Instale a extensão do VS Code:

```bash
code --install-extension networkperspective.openshrike
```

Ou instale o pacote da versão mais recente no GitHub:

```bash
curl -fsSL https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install | bash
```

No Windows PowerShell:

```powershell
irm https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install.ps1 | iex
```

> Enviar um script de instalação via pipe para o seu shell executa código remoto. Se isso não for aceitável no seu ambiente, prefira a instalação via npm acima ou [compile a partir do código-fonte](#compilar-a-partir-do-código-fonte) após revisar a árvore de arquivos.

## Fluxo de trabalho simples

Supondo que `shrike` esteja no seu `PATH`. Se estiver executando diretamente a partir deste repositório, use `./shrike`.

```bash
shrike init
shrike scan
```

- `shrike init` é interativo. Ele detecta o projeto, ajuda a configurar o acesso ao provedor de IA, permite escolher padrões, grava `.openshrike/project.json`, `.openshrike/opencode.json` e inicializa `.openshrike/checks/`.
- `shrike scan` usa esses padrões salvos automaticamente e lê as verificações em Markdown de `.openshrike/checks/`. Por padrão, analisa alterações não commitadas no repositório atual. Se não houver alterações não commitadas, um `shrike scan` simples pergunta se deve executar uma varredura completa do repositório.
- Execute `shrike init` novamente quando quiser inicializar verificações de políticas diferentes ou alterar o modelo, o modo de runtime ou o paralelismo padrão salvos.

## O que é verificado

As políticas do OpenShrike são conjuntos de verificações para aspectos como:

- fronteiras de arquitetura e dependências,
- testes determinísticos e que cobrem comportamento,
- validação de fronteiras e higiene de segredos,
- orçamentos de tempo, retentativas e cancelamento,
- implantabilidade, sinais de saúde e observabilidade,
- segurança de API e modelagem de dados.

A biblioteca incluída está documentada em [best_practices/README.md](best_practices/README.md). O objetivo não é duplicar linters, mas aplicar as práticas que realmente mantêm os sistemas seguros, sustentáveis, observáveis e confiáveis.

## Política de exemplo: baseline shared foundation

Políticas são apenas pacotes de verificações. A [baseline shared foundation](best_practices/policies/baseline-shared-foundation.md) é a base multi-linguagem que `shrike init` inicializa por padrão — 19 verificações de alto sinal e independentes de linguagem que oferecem a um novo repositório cobertura significativa sem adotar toda a biblioteca de uma só vez:

**Segurança**
- [`sec-006`](best_practices/checks/shared/sec/sec-006-boundary-auth-and-principal-scoping.md) — Operações protegidas aplicam autenticação, autorização e escopo de principal na fronteira.
- [`bp-sec-001`](best_practices/checks/shared/sec/bp-sec-001-boundary-input-validation.md) — Entradas externas são validadas nas fronteiras de confiança.
- [`bp-sec-004`](best_practices/checks/shared/sec/bp-sec-004-sensitive-data-not-emitted-to-logs-or-traces.md) — Dados sensíveis não são emitidos em logs ou traces.
- [`sec-008`](best_practices/checks/shared/sec/sec-008-public-responses-do-not-leak-secrets-or-internals.md) — Erros voltados ao cliente, URLs e respostas públicas não vazam segredos ou detalhes internos.

**Confiabilidade**
- [`bp-rel-001`](best_practices/checks/shared/rel/bp-rel-001-outbound-dependencies-have-explicit-time-budgets.md) — Dependências de saída têm orçamentos de tempo explícitos.
- [`bp-rel-002`](best_practices/checks/shared/rel/bp-rel-002-retries-are-bounded-deliberate-and-safe.md) — Retentativas são limitadas, deliberadas e seguras para a operação.
- [`rel-006`](best_practices/checks/shared/rel/rel-006-retried-or-redelivered-work-is-idempotent-or-deduplicated.md) — Trabalhos retentados ou reentregues são idempotentes ou deduplicados.
- [`rel-017`](best_practices/checks/shared/rel/rel-017-side-effects-run-after-durable-commit.md) — Efeitos colaterais e jobs downstream só são executados após commit durável.
- [`rel-008`](best_practices/checks/shared/rel/rel-008-overload-work-and-resource-consumption-are-bounded.md) — Trabalhos que causam sobrecarga e consumo de recursos são limitados.

**Arquitetura**
- [`bp-arch-001`](best_practices/checks/shared/arch-core/bp-arch-001-modules-depend-through-explicit-reviewable-seams.md) — Módulos dependem por meio de costuras explícitas e revisáveis.
- [`bp-arch-002`](best_practices/checks/shared/arch-core/bp-arch-002-dependency-direction-follows-the-architecture-instead-of-bypassing-it.md) — A direção das dependências segue a arquitetura em vez de contorná-la.

**API**
- [`api-004`](best_practices/checks/shared/api/api-004-retried-mutating-operations-idempotent-end-to-end.md) — Operações mutáveis retentadas são idempotentes de ponta a ponta.
- [`api-009`](best_practices/checks/shared/api/api-009-published-api-contracts-backward-compatible.md) — Contratos de API publicados permanecem retrocompatíveis dentro de uma versão.
- [`bp-api-001`](best_practices/checks/shared/api/bp-api-001-machine-readable-error-contracts.md) — APIs externas retornam contratos de erro legíveis por máquina.

**Dados**
- [`data-011`](best_practices/checks/shared/data/data-011-durable-state-mutations-are-atomic-rollback-safe-and-concurrency-correct.md) — Mutações de estado durável são atômicas, seguras para rollback e corretas quanto à concorrência.

**Operações**
- [`ops-022`](best_practices/checks/shared/ops/ops-022-configuration-is-semantically-validated-before-apply.md) — A configuração é validada semanticamente antes da aplicação.
- [`bp-ops-001`](best_practices/checks/shared/ops/bp-ops-001-meaningful-health-signals.md) — Serviços expõem sinais de saúde significativos.
- [`ops-017`](best_practices/checks/shared/ops/ops-017-per-unit-production-telemetry-is-structured-and-complete.md) — A telemetria de produção por unidade é estruturada e completa.
- [`ops-018`](best_practices/checks/shared/ops/ops-018-cross-boundary-work-preserves-correlation-and-dependency-attribution.md) — Trabalhos que cruzam fronteiras preservam correlação e atribuição de dependências.

Esta é uma política entre muitas. Navegue pelo conjunto completo de verificações e políticas — incluindo baselines por linguagem — na **[biblioteca de boas práticas](https://openshrike.networkperspective.ai/library/)**.

### Como é um achado

Cada verificação executada emite um resultado estruturado. Uma verificação que falhou se parece aproximadamente com isto (ilustrativo):

```text
SEC-INPUT-VALIDATION  v3   status: fail   confidence: HIGH

evidence:     src/api/orders.ts:42 — request body passed to the handler
              without validation before reaching the persistence layer.
rationale:    External input crosses a trust boundary unvalidated, which is a
              direct injection and data-integrity risk.
remediation:  Validate and type the request body at the boundary (e.g. a schema
              parser) before it is used downstream.
```

As verificações resultam em `pass`, `fail` ou `unknown`. `unknown` é usado quando uma regra não se aplica ao diff ou a evidência é fraca demais para justificar um `fail` — o OpenShrike prefere `unknown` a falsos positivos.

## Referência de comandos

Cada comando possui uma flag `--help` com a lista completa de opções. Os exemplos abaixo cobrem os casos comuns.

### `shrike init`

Inicializa interativamente os padrões do Shrike no diretório local `.openshrike`.

```bash
shrike init           # first-time setup
shrike init --force   # re-seed and overwrite existing files
shrike init --help    # full reference
```

### `shrike scan`

Executa uma verificação ou pacote de políticas contra um repositório. Após `shrike init`, um `shrike scan` simples usa os padrões salvos de `.openshrike/project.json` e executa as verificações em Markdown em `.openshrike/checks/`.

```bash
shrike scan                          # use saved defaults on uncommitted changes
shrike scan --scope branch \
  --target main                      # scan the current branch vs. main
shrike scan --scope pr \
  --target develop...HEAD            # PR-style diff scan
shrike scan --scope full             # scan the whole repository
shrike scan --policy baseline-lang-csharp # run a specific policy
shrike scan --runtime docker         # run in an ephemeral container
shrike scan --help                   # full reference
```

### `shrike fix`

Corrige verificações que falharam uma por uma e as verifica novamente. Útil para resolver a cauda longa de violações mecânicas antes de uma revisão humana.

```bash
shrike fix                # fix using saved defaults
shrike fix --last-scan    # reuse .openshrike/last-scan.json instead of rescanning
shrike fix --scope branch \
  --target main           # fix changes on the current branch vs. main
shrike fix --help         # full reference
```

## Saída e códigos de saída

- `--output markdown` é o padrão e emite relatórios e mensagens de erro legíveis por humanos.
- `--output json` emite relatórios e envelopes de erro legíveis por máquina.

Varreduras headless (`shrike scan --no-ui`) também salvam uma revisão de PR em `.openshrike/review.md` e `.openshrike/review.json`. A saída Markdown inclui a revisão; o stdout JSON permanece o relatório de varredura original. Uma varredura nativa com verificações que falharam faz uma solicitação adicional ao modelo configurado usando o Markdown da varredura salva. Varreduras Docker, varreduras sem falhas e síntese com falha usam um resumo local em vez disso. `--last-scan` reproduz a saída salva sem chamar o modelo.
- Código de saída `0`: nenhuma verificação falhou.
- Código de saída `1`: erro de comando ou de runtime.
- Código de saída `2`: uma ou mais verificações falharam.

## Segurança e privacidade

O OpenShrike é auto-hospedado e armazena sua configuração e verificações no seu repositório em `.openshrike/`. Dois fatos merecem ser explicitados:

- **Seu provedor de modelos vê o que você envia a ele.** O OpenShrike é BYOK. Quando você configura um provedor hospedado (OpenAI, Anthropic, Bedrock, Azure, …), o diff em revisão e as definições de verificação relevantes são enviados à API desse provedor sob sua própria chave, sujeitos à política de dados desse provedor. Para uma revisão totalmente local em que nada sai da máquina, configure um modelo local como Ollama ou LMStudio.
- **O runtime `docker` isola a execução, não o tráfego de rede de saída.** Ele executa verificações em um conteneur efêmero; por si só, não impede que a chamada ao modelo alcance um provedor hospedado.

Para relatar um problema de segurança, consulte [SECURITY.md](SECURITY.md). <!-- TODO: add SECURITY.md with a contact/process -->

## Compilar a partir do código-fonte

Pré-requisito: [Node.js 22+](https://nodejs.org/en/download).

```bash
npm install
npm run build
scripts/install-local.sh --source ./shrike --link
```

Se `~/.local/bin` não estiver no seu `PATH`, adicione-o ao perfil do seu shell. `shrike init` espera um terminal interativo.

### Desenvolvimento

```bash
npm run dev -- scan --policy baseline-lang-csharp --path .
npm run build
npm run typecheck
npm test
```

O inicializador `./shrike` usa `tsx src/cli.ts` quando disponível e recorre a `dist/cli.js`.

Mantenha a lógica compartilhada de varredura, correção e configuração em `src/lib`. A CLI conecta `src/commands` à interface Ink em `src/ui`; workers headless ignoram a UI. A extensão do VS Code em `src/vscode` usa a biblioteca diretamente, não a CLI. Execute `npx vitest run tests/architecture.test.ts` para verificar imports e ciclos.

### Publicar um pacote

Crie um pacote local do framework:

```bash
scripts/publish.sh
```

Instale a partir do pacote do framework publicado:

```bash
scripts/install-local.sh --source .artifacts/publish/framework
```

## Contribuindo

Issues e pull requests são bem-vindos. Se você estiver adicionando ou alterando verificações, consulte as regras de autoria em [best_practices/README.md](best_practices/README.md).

## Licença

Distribuído sob a [Licença MIT](LICENSE).
