<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/dsh-keelwatch) | 
[Español](https://zdoc.app/es/kute/dsh-keelwatch) | 
[Français](https://zdoc.app/fr/kute/dsh-keelwatch) | 
[日本語](https://zdoc.app/ja/kute/dsh-keelwatch) | 
[한국어](https://zdoc.app/ko/kute/dsh-keelwatch) | 
[Português](https://zdoc.app/pt/kute/dsh-keelwatch) | 
[Русский](https://zdoc.app/ru/kute/dsh-keelwatch) | 
[中文](https://zdoc.app/zh/kute/dsh-keelwatch)

# dsh-keelwatch

![painel](https://kute.github.io/dsh-keelwatch/images/dashboard.png)

> A imagem acima usa o modo de dados de exemplo do painel (`?demo=1`) para mostrar o layout; uma página em produção exibe suas próprias sessões.

O Keelwatch ajuda você a responder a uma pergunta prática antes de atualizar o DeepSeek Harness (DSH): **as ferramentas das quais suas sessões dependem continuarão funcionando?** A versão 2 combina monitoramento de plugins em tempo real com uma CLI local para inspeção, ensaios de atualização e recuperação.

| Problema | O que você vê | O que o keelwatch faz |
|:---|:---|:---|
| Um plugin para de funcionar silenciosamente | O DSH inicia normalmente, mas um recurso sumiu | Lê o resultado de carregamento de cada bundle e informa o pacote exato que falhou |
| Uma sessão perde uma ferramenta após a atualização | Uma chamada antes bem-sucedida desaparece ou muda de formato | Compara chamadas diretas anteriores com os nomes de ferramentas e esquemas de entrada no cabeçalho da solicitação mais recente |
| O DSH não consegue iniciar | A GUI e o relatório de chat ficam indisponíveis | Inspeciona manifestos e patches locais, compara com um checkpoint e pode restaurar a configuração gerenciada pelo Keelwatch |
| O upstream mudou e a próxima reinstalação quebrará | Funciona hoje, quebra após atualizar | Compara os intervalos de dependências declarados com o registro e classifica o desvio (major / minor / patch) |
| Uma ferramenta quebrada é repetida indefinidamente | Tokens são desperdiçados, turnos ficam lentos | Aplica opcionalmente um tempo de espera por sessão e ferramenta. Cancelamentos do usuário e bloqueios do freio são excluídos |
| O custo de tokens é um mistério | Contas altas, sem atribuição | Atribui tokens de superfície por origem (`user` / `model` / `tool` / `plugin:xxx`) e lista as mensagens individuais mais caras |

## Primeiro, o que é um bundle?

Um **perfil (profile)** do DSH (`~/.dsh/profiles/<name>/`) é uma composição de plugins. A unidade que você instala é um **bundle**: um pacote npm mais um patch de configuração (`cordis.patch.yml`) que insere várias *linhas (rows)* de plugins no seu perfil. Assim, «um plugin está quebrado» pode significar que o pacote falhou ao carregar ou que uma linha está mal configurada. A linha `bundles:` no relatório é a camada de pacotes; `row` é a camada de configuração.

## Instalação

```sh
# Choose one source. Use a separate profile for testing.
dsh plugin --profile keelwatch-verify add @kutebai/dsh-keelwatch

# Local tarball from npm pack or a release
dsh plugin --profile keelwatch-verify add ./kutebai-dsh-keelwatch-2.0.0.tgz

# Repository with prebuilt lib/
dsh plugin --profile keelwatch-verify add github:kute/dsh-keelwatch

# Local development (directory link; rebuild + restart after changes)
pnpm install --frozen-lockfile
pnpm build
dsh plugin --profile keelwatch-verify add "$PWD"
```

**No mercado de plugins do DSH**: não há índice central — adicione esta URL em Plugins → Discover → Add index source:

```
https://kute.github.io/dsh-keelwatch/index.json
```

Faixa de DSH suportada: `>=0.3.0-rc.2 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`. O pacote exige Node `>=22.19`. Os inicializadores do DSH usados em CI exigem `^24.22.3 || >=26.13.1`. Para DSH 0.2.x use o Keelwatch 0.4.3.

## CLI: verificar uma atualização

A partir de um checkout, substitua `keelwatch` por `node lib/cli.js` abaixo. Em um projeto npm com o pacote instalado, use `./node_modules/.bin/keelwatch`. O perfil padrão é `web`; passe `--profile` explicitamente para trabalhar com outro. A saída é em JSON. `--out file.json` cria um novo arquivo e recusa sobrescrever um existente.

```sh
keelwatch doctor --profile keelwatch-verify
keelwatch preflight --profile keelwatch-verify --target 0.4.0-rc.1 --candidate ./my-bundle
keelwatch sessions --profile keelwatch-verify
keelwatch incidents --profile keelwatch-verify
keelwatch impact --profile keelwatch-verify --bundle my-bundle
keelwatch simulate --profile keelwatch-verify --threshold 3
```

- `doctor` (alias `inspect`) e `preflight` inspecionam arquivos sem importar código candidato. Uma verificação de destino cobre faixas de engine, dependências, linhas de patch e dicas de compatibilidade selecionadas. `preflight` sai com **0** em verificações estáticas sem achados, **1** em caso de incompatibilidade bloqueante e **2** para riscos, evidência insuficiente ou entrada inválida. `doctor` também relata achados não bloqueantes em JSON com código de saída 0.
- Os demais comandos precisam de uma observação salva. `sessions --from-profile old --profile new` associa o mesmo pseudônimo de sessão entre perfis. `missing` e `changed` comparam com chamadas diretas bem-sucedidas anteriores; `unknown` significa que não há evidência atual disponível. A presença por si só não comprova execução. `impact` depende de presets observados e mapeamentos explícitos de `toolToBundle`.
- `simulate` reproduz resultados registrados contra a política padrão usando o limite de erros consecutivos informado (2–100). `successes` conta chamadas bem-sucedidas que teriam sido bloqueadas.

### Executar um ensaio local

```sh
keelwatch rehearse --allow-exec --bin "$OLD_DSH_BIN" --repeat 2 --out before.json
keelwatch rehearse --allow-exec --bin "$NEW_DSH_BIN" --baseline before.json --with ./my-bundle
keelwatch isolate --allow-exec --bin "$NEW_DSH_BIN" --with ./bundle-a --with ./bundle-b
```

Use caminhos absolutos para arquivos `lib/bin.js` confiáveis do DSH e bundles locais com dependências instaladas. Cada teste executa código em um perfil headless temporário com um modelo simulado em loopback. **Isso não fornece sandbox de sistema operacional.** O modelo solicita apenas o status de `keelwatch_report`. `--tool` verifica uma declaração e nunca repete uma chamada de ferramenta capturada. `--profile` compara os requisitos observados com o cabeçalho headless, que pode diferir de um preset Web. Uma comparação com a linha de base sinaliza ferramentas removidas ou alteradas. `isolate` precisa de uma base funcional e de uma combinação reproduzível que falhe; ele mantém as dependências declaradas juntas.

### Salvar uma linha de base e recuperar

```sh
keelwatch checkpoint --profile keelwatch-verify
keelwatch scenario --profile keelwatch-verify --tool read --out read.json
# After the change, exercise the tool in DSH and let observations flush.
keelwatch verify --profile keelwatch-verify --scenario read.json
keelwatch diff --profile keelwatch-verify
keelwatch recover --profile keelwatch-verify --dry-run
```

Crie o checkpoint **antes** de fazer alterações, após observar uma linha ativa e uma chamada direta bem-sucedida nesta execução. O perfil possui um único checkpoint. `verify` verifica a sessão mais recente ou `--session <pseudonym>` quanto a esquemas compatíveis e resultados diretos bem-sucedidos desde a inicialização. Sai com 1 se faltar evidência ou alguma verificação falhar.

Revise `configChanges` e `canRestoreRow`. Para aplicar a prévia, execute `keelwatch recover --profile keelwatch-verify --confirm <patch>` usando o identificador de `patch` **atual**. A recuperação faz backup do patch e altera apenas a `config` gerenciada pelo Keelwatch. Versões de pacotes, outras linhas e YAML escrito à mão permanecem intactos. Reinicie e verifique novamente.

## Configuração

Escolha como gerenciar a substituição do perfil:

1. **Web GUI** — Plugins → `@kutebai/dsh-keelwatch` → configuration. Ao salvar, os valores são validados e a `config` da linha é substituída por um mapeamento JSON em linha única após a criação de um backup.
2. **YAML** — edite `~/.dsh/profiles/<profile>/cordis.patch.yml` diretamente. A GUI trata um mapeamento em bloco escrito à mão como somente leitura.

```yaml
- id: keelwatch
  config:
    driftRadar:
      enabled: true
      checkIntervalHours: 24     # 0 = scan at startup only
      alertLevel: major          # major | minor | all
      whitelist: []
      registryUrl: ''            # empty = https://registry.npmjs.org
      requestTimeoutMs: 8000
    failureBrake:
      enabled: false             # enable with log to observe without blocking
      action: log                # log | brake
      maxConsecutiveErrors: 5
      thresholds: {}             # e.g. {read: 3}
      cooldownMinutes: 10
      windowSize: 0              # 0 = off; otherwise 5–200 results
      failurePercent: 80         # 10–100; applies to a full window
      maxBackoff: 1              # 1–32; failed probes double the cooldown up to this multiple
      tools: []
      exclude: []
      neverBrake: [ask_user_question]
    costAttribution:
      enabled: true
      captureRuntime: true       # session and incident timeline
      previews: false            # opt in to 100-character message excerpts
      retentionDays: 7
      topN: 10
      toolToBundle: {}
    dashboard:
      enabled: false        # opt-in: serves /keelwatch/dashboard
      refreshSeconds: 30    # 10-600
```

## Painel (opcional, desativado por padrão)

Ative na página de configuração do plugin ou no YAML:

```yaml
dashboard:
  enabled: true       # default false
  refreshSeconds: 30  # 10–600
```

Abra **打开仪表盘 ↗** na página de configuração ou acesse `/keelwatch/dashboard` na mesma origem do DSH. Use `?demo=1` para dados sintéticos ou `?lang=en` para inglês.

As oito abas cobrem capacidades, sessões, rastros, uso, incidentes, alterações, proteção e atualização/recuperação. Filtre por sessão ou ferramenta e exporte um resumo de incidentes com carimbos de data/hora, contagens, tipos de eventos, códigos e durações. Abaixo das abas aparecem a integridade dos bundles, desvios, estado do freio, tempos das ferramentas, origens de tokens, mensagens caras, uma tendência de sete dias e o histórico recente.

Mantenha o DSH vinculado ao loopback. As rotas de painel, status, configuração e histórico exigem o token da GUI quando o host o anuncia. Caso contrário, comparam o host em `Origin` com `Host` quando presente; solicitações sem `Origin` podem passar. Desativar o painel remove apenas as rotas de painel e status.

## Como a detecção funciona

| Verificação | Quando |
|:---|:---|
| Integridade dos bundles (alguma falha de carga?) | 5 s após a inicialização e depois conforme o agendamento do radar quando ativado |
| Desvio de dependências | Na inicialização e depois a cada `checkIntervalHours` |
| Freio de falhas | Tempo real: contabilizado após cada chamada, aplicado antes da próxima |
| Tokens / latência | Acumulados em tempo real, resumidos sob demanda |

`checkIntervalHours` (padrão 24, `0` = apenas na inicialização) define as verificações periódicas. Relatórios e requisições do painel compartilham um cache de varredura de curta duração e podem acionar uma nova varredura.

## Como você é avisado

1. **Logs** — descobertas graves também vão para `stderr` (ex.: `~/Library/Logs/dsh-web.err.log`), permanecendo disponíveis mesmo sem abrir uma sessão.
2. **Página do plugin** — uma lista de *recent detections* com horário, nível e uma linha bilíngue por entrada.
3. **Chat** — `keelwatch_report` para o relatório completo com uma conclusão.

Ele nunca injeta ruído de monitoramento na sua conversa: enviar automaticamente consome contexto; consultar sob demanda é mais limpo.

## Onde o histórico fica armazenado

| Local | Conteúdo |
|:---|:---|
| Página do plugin → recent detections | Últimas 20 entradas: horário, nível, ZH + EN |
| `$DSH_HOME/keelwatch/profiles/<profile>/history.jsonl` | Registros brutos (`kind`/`level`/`en`/`zh`/`detail`/`at`) |
| `GET /keelwatch/history?limit=50` | Os mesmos dados via HTTP |

`DSH_HOME` tem `~/.dsh` como padrão. Na 2.0 cada perfil tem seu próprio diretório. Arquivos antigos de histórico compartilhado e freio são ignorados. O histórico é compactado para 500 entradas e `retentionDays` (padrão 7). `runtime.json` mantém até 64 sessões e 512 eventos recentes. Os estados de runtime e freio (`brake.json`) são gravados a cada 30 segundos e no descarregamento normal. Um `checkpoint.json` explícito permanece até ser substituído ou excluído.

O gravador armazena pseudônimos de sessão e chamada, nomes, impressões digitais de esquema, uso e resultados. Ele omite prompts, argumentos de ferramentas e resultados. Defina `captureRuntime: false` para interromper a gravação de snapshots de runtime; desativar apenas a atribuição de custos pode manter a gravação ativa se o radar ou o painel estiver habilitado. Os arquivos existentes permanecem. `previews: true` pode expor trechos de mensagens nos relatórios ao vivo e no painel. Trate checkpoints, backups de configuração e exportações como privados.

## O relatório

```
keelwatch_report                                    # status (default)
keelwatch_report action=capabilities                 # registry and row states
keelwatch_report action=sessions                     # recent session changes
keelwatch_report action=incidents                    # recent grouped errors
keelwatch_report action=impact bundle=<pkg name>     # affected rows, presets and sessions
keelwatch_report action=disable bundle=<pkg name>   # turn off a broken bundle
```

Cada seção traz uma leitura `EN:` e uma `ZH:`, e o relatório termina com uma única `Conclusion` informando se você deve agir:

```
[1] Bundles 插件包            29 tracked, no load errors
[2] Dependency drift 依赖漂移 19 scanned, 2 findings (minor)
[3] Failure brake 失败刹车    disabled in configuration
[4] Tool time 工具耗时        per tool: calls, errors, total, p95
[5] Tokens 上下文成本          surface / total per session, by source kind
[6] Conclusion 结论           incomplete if coverage is insufficient
Runtime 运行诊断              profile, DSH version, pending rows, changes, incidents
```

Notas de leitura:

- `bundles` é a camada de pacotes (incluindo bundles empacotados mas desativados); `drift` analisa pacotes cujo `package.json` existe de fato no disco, por isso as contagens diferem.
- `no findings` com `alertLevel: major` significa apenas que nada cruzou uma fronteira de versão major — defina `all` para ver versões minor.
- `unattributed` indica que a origem não estava disponível, por exemplo porque uma mensagem é anterior à inicialização ou seu registro expirou.

## O que ele deliberadamente não faz

O host é responsável por timeouts, cancelamentos e lembretes de chamadas repetidas. O Keelwatch deixa intocados as chamadas em andamento e o código-fonte dos plugins.

## Precisão da atribuição

| Dimensão | Precisão |
|:---|:---|
| Total da sessão, pressão de contexto | Exata (`ctx.tokenMeter` do host) |
| Tokens por tipo de origem da mensagem | Exata para eventos observados após o carregamento do keelwatch |
| Latência e taxa de erro por ferramenta | Chamadas com execução e resultado final correspondentes; p95 usa as últimas 200 amostras por ferramenta |
| Atribuição a um pacote npm | Mapeamentos explícitos de ferramentas ou rótulos de origem fornecidos pelo plugin |

## Desenvolvimento

```sh
pnpm install --frozen-lockfile
pnpm build      # tsc -> lib/ ; browser half src/client/index.js -> lib/client.js
pnpm typecheck
pnpm test
pnpm market:check
pnpm verify:host "$OLD_DSH_BIN" "$NEW_DSH_BIN"
pnpm verify:web "$NEW_DSH_BIN"  # requires Google Chrome
pnpm measure                    # synthetic tools/result observer timings
```

Use pnpm 11 para desenvolvimento. `test/e2e-cordis.test.mjs` monta o plugin com Cordis real. Apenas `tools` é injetado estaticamente. Os temporizadores são resolvidos via `std:timer`, o serviço legado `timer` ou um temporizador Node vinculado ao ciclo de vida.

Verificação e reversão: [VERIFY.md](VERIFY.md), [scripts/rollback.sh](scripts/rollback.sh).

## Licença

[MITNC-1.1](LICENSE) (MIT + No Capture License) — código disponível, não é open source OSI.
