# blood-phone

<p align="center">
  <a href="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/blood-phone"><img src="https://badgen.net/npm/v/blood-phone" alt="versão npm"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="Licença: MIT"></a>
  <a href="https://blood-lang.org"><img src="https://badgen.net/badge/written%20in/Blood/B91C1C" alt="Escrito em Blood"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Seguir no X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Entrar no Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visitar lusor.ai"></a>
</p>

<p align="center">
  <a href="#quick-start">Início rápido</a> ·
  <a href="#compared-with-appium-410">Comparação com o Appium</a> ·
  <a href="#cli-commands">Comandos</a> ·
  <a href="#mcp-server">MCP (1 clique)</a> ·
  <a href="#benchmarks">Benchmarks</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/blood-phone) | 
[English](https://zdoc.app/en/lusor-ai/blood-phone) | 
[Español](https://zdoc.app/es/lusor-ai/blood-phone) | 
[Français](https://zdoc.app/fr/lusor-ai/blood-phone) | 
[日本語](https://zdoc.app/ja/lusor-ai/blood-phone) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/blood-phone) | 
[Русский](https://zdoc.app/ru/lusor-ai/blood-phone) | 
[中文](https://zdoc.app/zh/lusor-ai/blood-phone)

![blood-phone: controle iPhones e celulares Android pelo terminal](.github/assets/blood-phone-hero.jpg)

A primeira ferramenta de controle de celulares feita em Blood. Um único binário puro em Blood de 1,53 MiB para controlar dispositivos Android e iPhone pelo terminal ou via MCP, sem precisar de Xcode no iOS 27+.

O `blood-phone` tem zero pacotes Blood de terceiros, zero `std.Unsafe`, zero C FFI e zero TLS ou criptografia em Blood. Ele compila com Blood `0.0.22` em um único executável nativo com inicialização a frio mediana de 1,17 ms, referências geracionais de snapshot `{ ref, seq }`, saída de tela em Markdown e um servidor MCP stdio JSON-RPC 2.0 integrado.

- **Tamanho do binário.** 1,53 MiB stripped (`1,605,008` bytes, Linux x86_64)
- **Inicialização a frio.** Mediana de 1,17 ms (`--version`, 25 execuções)
- **Dependências.** 0 pacotes Blood externos, 0 `std.Unsafe`, 0 C FFI, 0 Blood TLS
- **Protocolos.** `adb` local para Android com argv fixo, auxiliar complementar `phone` sem Xcode para iOS 27+ (USB, Wi-Fi, Tailscale), WebDriverAgent HTTP em loopback para iPhone (`--wda-url`) e MCP stdio JSON-RPC 2.0 (11 ferramentas)

### Comparação com o Appium 4.1.0

| Métrica | Appium 4.1.0 (`xcuitest` + `uiautomator2`) | `blood-phone` 0.2.0 | Diferença |
| --- | ---: | ---: | ---: |
| Espaço de instalação | 142 MiB (15.419 arquivos) | 1,53 MiB (1 binário) | 93x menor |
| Inicialização a frio `--version` (mediana de 25) | 621 ms | 1,17 ms | Mais de 500x mais rápido |
| Pacotes externos | 205 pacotes | 0 pacotes | Zero dependências |

Medido em Linux x86_64 (AMD EPYC 7F72, Node 22.23.4) com `npm i --omit=dev --ignore-scripts appium appium-xcuitest-driver appium-uiautomator2-driver`. O Appium é um servidor WebDriver completo que oferece suporte a diversos drivers; o `blood-phone` usa `adb` para Android, o auxiliar complementar `phone` para iOS 27+ sem Xcode e WebDriverAgent em loopback para versões anteriores ao iOS 27 ou simuladores. Os números de inicialização medem o arranque a frio do processo `--version`, não a latência de toque.

> Blood `0.0.22` é uma linguagem e compilador em estágio pré-alfa. Para CDP de navegador, Live View local, gravação, mapas de aplicativos ou celulares na nuvem opcionais, use o binário em Rust [phone-cli](https://github.com/lusor-ai/phone-cli) ou [lusor.ai](https://lusor.ai).

## Início rápido

Instale o binário pré-compilado com `curl` (também baixa o auxiliar complementar `phone` verificado por SHA-256 em `~/.blood-phone/bin/phone` quando `phone` ainda não está no `PATH`; defina `BLOOD_PHONE_NO_IOS_HELPER=1` para pular):

```sh
curl -fsSL https://raw.githubusercontent.com/lusor-ai/blood-phone/main/install.sh | sh
```

Ou execute via `npx` (baixa e verifica por SHA-256 o binário da plataforma e o auxiliar complementar do iOS 27+ na primeira execução em dispositivo):

```sh
npx -y blood-phone devices
npx -y blood-phone doctor
npx -y blood-phone read -i
```

Ou instale o pacote independente do Pi ([`pi-blood-phone`](https://www.npmjs.com/package/pi-blood-phone)) para ter 11 ferramentas `blood_phone_*` e `/blood-phone` dentro do Pi:

```sh
pi install npm:pi-blood-phone
```

Verifique seu ambiente e leia a tela do seu celular:

```bash
blood-phone doctor
blood-phone devices
blood-phone snapshot -i
blood-phone read -i
```

## Compilar a partir do código-fonte

Requer a toolchain do Blood `0.0.22` (`blood` no `PATH`).

```bash
blood --all-errors check
blood lint
blood test
blood build --release -o ./blood-phone
```

## Comandos da CLI

![Saída de terminal do blood-phone para controle de Android e iPhone](.github/assets/blood-phone-demo.png)

Cada comando imprime texto compacto por padrão, ou Markdown em `read`. Passe `--format compact`, `--format markdown` (alias `md`) ou `--format json` (ou `--json`) em qualquer posição da lista de argumentos.

```bash
# Inspect attached phones and local drivers
blood-phone --version
blood-phone devices --json
blood-phone doctor

# Read the screen with generational seq and e0..eN refs
blood-phone snapshot -i
blood-phone snapshot --format md
blood-phone read -i

# Tap by snapshot ref, coordinates, or 0-based live selector
blood-phone tap e4 --seq 1
blood-phone tap 540 659
blood-phone tap --text "Network & internet" --index 0

# Type text into the focused field or a targeted element
blood-phone type "wifi"
blood-phone type "wifi" --ref e2 --seq 2 --clear --submit

# Swipe, scroll, press keys, open apps or URLs, and capture PNG screenshots
blood-phone swipe up --ms 250
blood-phone swipe 540 1600 540 600 --ms 300
blood-phone scroll down --amount 0.4
blood-phone press back
blood-phone press home
blood-phone open com.android.settings
blood-phone open https://example.com
blood-phone screenshot ./screen.png
blood-phone screenshot --base64 --json

# Start the built-in pure-Blood stdio MCP server
blood-phone mcp

# Deterministic offline XML formatting
blood-phone format --file bench/fixtures/medium_feed.xml --format default
blood-phone format --file bench/fixtures/medium_feed.xml --format compact
blood-phone format --file bench/fixtures/medium_feed.xml --format markdown --seq 1
```

### Saída em Markdown

`blood-phone read` e `blood-phone snapshot --format markdown` imprimem Markdown limpo que preserva as referências `eN` entre turnos:

```markdown
# com.android.settings

> seq: 1 | screen: 1080x2400

- [e0] text "Settings"
- **[e1]** button "Network & internet"
```

Controles interativos usam rótulos de referência em negrito (`**[e1]**`). Nós não interativos usam rótulos simples (`[e0]`).

### Flags globais

| Flag | Descrição |
| --- | --- |
| `-d`, `--device <id-or-name>` | Seleciona um número de série Android, um UDID ou nome de dispositivo iOS 27+, ou uma URL WDA em loopback quando há vários dispositivos conectados. |
| `--wda-url <url>` | Aponta para uma URL `http://` em loopback do WebDriverAgent de iPhone (`127.0.0.1`, `localhost` ou `[::1]`). |
| `--session`, `--id <name>` | Identificador de sessão para persistência de snapshots entre turnos (definido automaticamente por dispositivo). |
| `--format <fmt>` | Formato de saída: `compact`, `markdown` (alias `md`) ou `json`. |
| `--json` | Emite JSON estrito em stdout para cada comando e erro. |
| `-V`, `--version` | Exibe a versão. |
| `-h`, `--help` | Exibe a ajuda raiz ou por comando. |

### Referência de comandos

| Comando | Resumo |
| --- | --- |
| `devices` | Lista dispositivos locais Android (`adb`), iOS 27+ sem Xcode (auxiliar nativo) e iPhone em loopback (WDA). |
| `doctor` | Verifica o runtime do Blood, Android `adb`, o auxiliar iOS 27+ sem Xcode e a disponibilidade do WDA em loopback para iPhone. |
| `snapshot` (`tree`) | Lê a árvore de UI com `seq` monotônico e referências `e0..eN`. Passe `-i` apenas para elementos interativos. |
| `read` | Lê a árvore de UI em Markdown com `seq` e referências `e0..eN`. Passe `-i` apenas para elementos interativos. |
| `tap` | Toca usando referência de snapshot (`e0 --seq 1`), coordenadas (`x y`) ou seletor ao vivo baseado em 0 (`--text`, `--desc`, `--res`, `--index`). |
| `type` | Digita texto ASCII ou Unicode no campo focado ou em um elemento alvo (`--ref`, `--seq`, `--clear`, `--submit`). |
| `swipe` | Desliza em uma direção cardinal (`up`, `down`, `left`, `right`) ou por coordenadas (`x1 y1 x2 y2`) com `--ms`. |
| `scroll` | Rola o conteúdo em uma direção com `--amount` em `[0.05, 0.95]`. |
| `press` | Pressiona `home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down` ou `power`. |
| `open` | Abre um alias de aplicativo, pacote Android ou bundle ID do iOS, ou uma URL validada. |
| `screenshot` | Salva uma captura de tela PNG em disco ou emite base64 RFC 4648 (`--base64`). |
| `mcp` | Executa o servidor MCP stdio JSON-RPC 2.0 delimitado por quebras de linha. |
| `format` | Faz o parse e formata offline um arquivo XML `uiautomator dump` do Android. |

## Servidor MCP

`blood-phone mcp` executa um servidor MCP stdio JSON-RPC 2.0 puro em Blood (`protocolVersion` `2025-03-26`). Ele lê requisições delimitadas por quebra de linha com `std.io.StdinLineReader`, escreve uma linha de resposta por requisição com `std.io.StdoutWriter` e faz flush após cada mensagem sem gravar logs de depuração em stdout.

Instale com um comando no Claude Code ou Codex:

```sh
claude mcp add blood-phone -- npx -y blood-phone mcp
codex mcp add blood-phone -- npx -y blood-phone mcp
```

Ou instale com um clique no [Cursor](https://cursor.com/en/install-mcp?name=blood-phone&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImJsb29kLXBob25lIiwibWNwIl19) ou [VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=blood-phone&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22blood-phone%22%2C%22mcp%22%5D%7D). No Claude Code, você também pode executar `/plugin install blood-phone --marketplace lusor-ai/blood-phone`.

Ou adicione manualmente a qualquer host MCP stdio:

```json
{
  "mcpServers": {
    "blood-phone": {
      "command": "npx",
      "args": ["-y", "blood-phone", "mcp"]
    }
  }
}
```

Se você instalou o binário nativo via `install.sh`, defina `"command": "blood-phone"` e `"args": ["mcp"]` para eliminar completamente a sobrecarga de inicialização do Node.

### Ferramentas MCP expostas

| Ferramenta | Parâmetros | Descrição |
| --- | --- | --- |
| `phone_devices` | `wdaUrl?` | Lista dispositivos Android locais e iPhone em loopback. |
| `phone_doctor` | `wdaUrl?` | Verifica a disponibilidade dos drivers locais. |
| `phone_snapshot` | `interactive?`, `format?` (`compact`, `markdown`, `json`), `device?`, `wdaUrl?`, `session?` | Captura um snapshot geracional da UI. |
| `phone_read` | `interactive?`, `device?`, `wdaUrl?`, `session?` | Captura a tela em Markdown limpo. |
| `phone_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `device?`, `wdaUrl?`, `session?` | Toca por referência, coordenadas ou seletor ao vivo baseado em 0. |
| `phone_type` | `text`, `ref?`, `seq?`, `targetText?`, `desc?`, `res?`, `index?`, `clear?`, `submit?`, `device?`, `wdaUrl?`, `session?` | Digita no campo focado ou em um elemento alvo. |
| `phone_swipe` | `direction?`, `x1?`, `y1?`, `x2?`, `y2?`, `ms?`, `device?`, `wdaUrl?`, `session?` | Desliza por direção ou coordenadas. |
| `phone_scroll` | `direction`, `amount?`, `device?`, `wdaUrl?`, `session?` | Rola a tela atual. |
| `phone_press` | `key`, `device?`, `wdaUrl?`, `session?` | Pressiona uma tecla física ou de teclado. |
| `phone_open` | `target`, `device?`, `wdaUrl?`, `session?` | Abre um alias de aplicativo, pacote ou bundle ID, ou URL. |
| `phone_screenshot` | `device?`, `wdaUrl?`, `session?` | Captura uma imagem PNG e a retorna como um bloco MCP `image` inline (não grava arquivos no host). |

Em caso de `stale_ref`, `tools/call` retorna `isError: true` com o texto legível da tela atualizada em `content` e o objeto completo do novo snapshot (`expectedSeq`, `currentSeq`, `screen`) em `structuredContent`, permitindo que o chamador escolha a nova referência e tente novamente em um único turno.

## Arquitetura e limites de segurança

- **Android (`src/adb.blood`).** Usa chamadas `adb` com argv fixo por meio de `std.sys.Process`. Funciona com celulares Android via Wi-Fi (`adb connect` e depuração sem fio), USB `adb` e emuladores Android. Valida esquemas RFC 3986 e aplica aspas simples POSIX aos argumentos de URL passados para `adb shell am start`.
- **iPhone iOS 27+ sem Xcode (`src/ios_native.blood`).** Usa chamadas `std.sys.Process` com argv fixo, timeout de 30 s e zero interpolação de shell para o binário complementar `phone` do [phone-cli](https://github.com/lusor-ai/phone-cli). A descoberta verifica `BLOOD_PHONE_IOS_HELPER` (falha explicitamente se apontar para um caminho inexistente ou não executável), `BLOOD_PHONE_HELPER_DIR/phone`, `~/.blood-phone/bin/phone`, `phone` no `PATH` e `phone-cli` no `PATH`. Funciona por USB, Wi-Fi e Tailscale sem Xcode e sem WebDriverAgent, mantendo o armazenamento próprio de referências `~/.blood-phone/sessions/`, o tratamento de `stale_ref`, a saída Markdown e o servidor MCP stdio de 11 ferramentas do `blood-phone`. Defina `BLOOD_PHONE_NO_IOS_HELPER=1` para desativar o download automático do auxiliar em `install.sh` e `npx blood-phone`.
- **iPhone anterior ao iOS 27 e simuladores (`src/wda.blood`).** Fala HTTP/1.1 simples sobre TCP em loopback (`http://127.0.0.1:8100`, `http://localhost:8100` ou `http://[::1]:8100`) usando `std.sys.Net` e `std.sys.Poll`. Funciona com WebDriverAgent por meio de um túnel local isolado (`--wda-url`), `iproxy` USB ou simuladores iOS. Rejeita `https://`, credenciais embutidas, query strings e hosts que não sejam de loopback.
- **Efeitos tipados (`src/interact.blood`, `src/mcp.blood`).** Modela E/S de dispositivo como um efeito Blood `service DeviceTransport` e o despacho MCP como `service McpExecutor`, permitindo que todos os testes de interação, continuidade de `stale_ref` e despacho JSON-RPC sejam executados em camadas simuladas tipadas sem E/S no host.
- **Estado de sessão confinado (`src/session.blood`).** Persiste snapshots entre turnos de forma atômica em `~/.blood-phone/sessions/` (ou `BLOOD_PHONE_SESSION_DIR` / `PHONE_CLI_SESSION_DIR`) com verificações de permissão de diretório `0700`, permissões de arquivo `0600`, travas consultivas exclusivas não bloqueantes, rejeição de links simbólicos via `lstat` e verificações fail-closed para incompatibilidade de dispositivo.
- **Invariantes de segurança do Blood.** Zero `std.Unsafe`, zero C FFI, zero pacotes de terceiros e zero código Blood de TLS ou criptografia.

## Benchmarks

Medido em Linux x86_64 (AMD EPYC 7F72, Blood `0.0.22`, `rustc 1.94.1`, `bun 1.4.4`, `node v22.23.4`). A metodologia completa, as verificações de paridade SHA-256 e as ressalvas estão em [BENCHMARKS.md](BENCHMARKS.md).

| Métrica | TypeScript (Bun / Node) | Rust (`phone` / `lusor-format`) | Blood (`blood-phone`) |
| --- | ---: | ---: | ---: |
| Tamanho do binário release stripped | 102,34 MiB (runtime Bun) | 6,60 MiB `phone` / 0,53 MiB bench | 1,45 MiB |
| Inicialização a frio `--version` (mediana / p95 de 25 execuções) | 13,24 / 15,02 ms (Bun), 45,48 / 53,42 ms (wrapper Node) | 1,76 / 2,68 ms (`phone`), 1,32 / 2,09 ms (bench) | 1,17 / 1,68 ms |
| Formatação CLI única (`medium_feed.xml`, mediana / p95) | 30,61 / 35,55 ms | 1,48 / 2,20 ms | 1,92 / 2,58 ms |
| Em processo `large_catalog.xml` default (mediana / p95) | 5.957,5 / 8.583,8 us | 763,5 / 947,9 us | 1.547,9 / 2.091,1 us |
| Em processo `large_catalog.xml` compact (mediana / p95) | 3.494,2 / 4.820,5 us | 496,2 / 561,0 us | 990,3 / 1.350,7 us |
| Paridade byte a byte em 3 fixtures XML e 269 casos de referência | Linha de base | Correspondência exata | Correspondência exata |

## Bom saber

- **Blood `0.0.22` é pré-alfa.** O compilador e a biblioteca padrão ainda são jovens; portanto, trate o `blood-phone` como uma CLI local rápida e implementação de referência, e não como um runtime de produção endurecido.
- **Binários pré-compilados são fornecidos para macOS Apple Silicon (`arm64`) e Linux (`x86_64`).** Outras arquiteturas exigem compilação a partir do código-fonte com a toolchain do Blood `0.0.22`.
- **Sem TLS nem modo nuvem dentro do binário Blood.** O Android funciona via `adb` local (Wi-Fi, USB ou emulador), o iPhone com iOS 27+ funciona sem Xcode via auxiliar complementar `phone` (USB, Wi-Fi ou Tailscale), e versões anteriores ao iOS 27 ou simuladores usam WebDriverAgent em loopback (`--wda-url`). Para CDP de navegador, Live View, gravação, mapas de aplicativos ou celulares `--cloud`, use [phone-cli](https://github.com/lusor-ai/phone-cli).

## Precisa de CDP de navegador, Live View ou celulares na nuvem gerenciados?

O `blood-phone` cobre controle local determinístico para Android (`adb`), iOS 27+ sem Xcode (via auxiliar complementar `phone`) e iPhone em loopback (WebDriverAgent) com zero Blood TLS e zero pacotes Blood de terceiros.

- **CDP de navegador, Live View, gravação e mapas de aplicativos.** Use [phone-cli](https://github.com/lusor-ai/phone-cli) (`npx phone-cli`). Seu binário Rust adiciona CDP para Safari e Chrome, Live View local no navegador, pipelines de gravação e monitoramento, mapas de aplicativos e configuração Xcode com `phone wda`.
- **Celulares na nuvem autônomos ou em paralelo.** Use [Lusor](https://lusor.ai) para iPhones e Androids gerenciados na nuvem com Live View, replays, proxies e `--cloud` no `phone-cli`.

## Licença

MIT. Veja [LICENSE](LICENSE) e [NOTICE](NOTICE).

**Por que existe.** Construímos o [Lusor](https://lusor.ai) para permitir que agentes de IA controlem iPhones e celulares Android reais. Queríamos ver o quão pequeno e rápido um CLI de celular e servidor MCP sem dependências poderia ser quando construído em Blood.
