# phone-cli

<p align="center">
  <a href="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/phone-cli"><img src="https://badgen.net/npm/v/phone-cli" alt="npm version"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="License: MIT"></a>
  <a href="https://glama.ai/mcp/servers/lusor-ai/phone-cli"><img src="https://glama.ai/mcp/servers/lusor-ai/phone-cli/badges/score.svg" alt="phone-cli MCP server"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Join the Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visit lusor.ai"></a>
</p>

<p align="center">
  <a href="#quick-start">Início rápido</a> · <a href="#platform-support">Plataformas suportadas</a> · <a href="#1-prompt-agent-setup">Configuração em 1 prompt</a> · <a href="#mcp-server-setup">MCP (1 clique)</a> · <a href="#commands">Comandos</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/phone-cli) | 
[English](https://zdoc.app/en/lusor-ai/phone-cli) | 
[Español](https://zdoc.app/es/lusor-ai/phone-cli) | 
[Français](https://zdoc.app/fr/lusor-ai/phone-cli) | 
[日本語](https://zdoc.app/ja/lusor-ai/phone-cli) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/phone-cli) | 
[Русский](https://zdoc.app/ru/lusor-ai/phone-cli) | 
[中文](https://zdoc.app/zh/lusor-ai/phone-cli)

![phone-cli: controle iPhones e Androids reais. Sem Xcode. Sem chaves.](.github/assets/phone-cli-hero.jpg)

Deixe seu agente controlar qualquer celular.

O `phone-cli` oferece aos agentes de programação uma única ferramenta de linha de comando e um servidor MCP stdio para iPhones reais, celulares Android, emuladores e celulares em nuvem opcionais. O modo local roda diretamente na sua máquina sem conta Lusor, sem chave de API de modelo e sem telemetria.

## Início rápido

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

Você também pode executar sem instalar globalmente via `npx -y phone-cli devices`. A instalação global fornece tanto o binário `phone` quanto o alias `phone-cli`.

Na `v0.6.0`, binários pré-compilados no npm e no GitHub Releases estão disponíveis para macOS (`arm64`, `x64`) e Linux (`x64`). Windows e Linux (`arm64`) exigem compilação a partir do código-fonte com Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).

## Incluído na v0.6.0

O `phone-cli` `v0.6.0` no npm e em [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) traz todos os 20 comandos CLI planos, `--format <compact|markdown|json>` (alias `md`), todos os 4 arquivos de skill embutidos e todos os 16 nomes de ferramentas MCP:

- **Sobreposições no Live View, botão Stop e correção de `READ-ONLY` (`v0.6.0`).** `phone live` renderiza exclusivamente no navegador anéis animados de toque, rastros direcionais de deslize e um banner superior de ações tanto para interações no navegador quanto via CLI/MCP local (as capturas de tela do dispositivo permanecem limpas), adiciona um botão `Stop` de um clique (`POST /stop`) e corrige a visibilidade do selo `READ-ONLY`.
- **Detecção automática multiagente no `phone skill install` (`v0.6.0`).** Executar `phone skill install` sem `--agent` ou `--target`/`--dir` detecta os diretórios raiz de agentes locais instalados (`.claude`, `.codex`, `.cursor`, `.gemini`, `.openclaw`, `.hermes`, `.pi/agent` ou `.pi` e `.agents`) e instala juntos todos os 4 arquivos de skill incluídos (`SKILL.md`, `onboarding.md`, `install.md` e `setup-prompt.md`), além de suportar `--agent gemini` e `--dir`.
- **Android TV, Fire TV e Wear OS via `adb` (`v0.6.0`).** Detecção automática de `formFactor` e `deviceOs` durante `phone devices` e `phone doctor`, teclas de direcional/mídia de TV e coroa/botões do Wear OS em `phone press`, além de selos de estado `[focused]` nos snapshots.
- **Driver local de dispositivos Apple virtuais `vphone-cli` 3.x (`v0.6.0`).** Descobre automaticamente VMs `vphone-cli` 3.x em execução em `~/.vphone/machines/*/vphone.sock` em Macs Apple Silicon com Full SIP ativado e sem Xcode, ou conecta via `--vphone-sock <path>` ou loopback `--vphone-url http://127.0.0.1:<port>`.
- **Atualização para `idevice 0.1.69` e proteção com `File::try_lock()` do sistema operacional (`v0.6.0`).** Atualiza a pilha nativa CoreDevice do iOS 27+ para `idevice 0.1.69` e protege aliases de dispositivos, estado do WDA e logs de eventos do Live View com `File::try_lock()` do sistema operacional.
- **Configuração e inicialização automática de Xcode WDA no Mac.** `phone wda` (`setup`, `start`, `stop`, `status`) compila, assina, inicia e encaminha o WebDriverAgent automaticamente no macOS para iPhones anteriores ao iOS 27 (como iOS 26) e simuladores iOS/iPhone iniciados, usando um encaminhador `usbmuxd` em processo escrito em Rust puro sem depender de `iproxy`.
- **Nomes reais de dispositivos, aliases, seleção inteligente e Wi-Fi de iPhone via CLI.** `phone devices` exibe nomes reais de iPhones, versões do iOS e modelos Android; `phone devices rename <id-or-name> <alias>` (alias `name`, `--clear`, `unname`) salva aliases personalizados em `~/.phone-cli/devices.json` resolvíveis via `-d <name-or-alias>`; comandos sem dispositivo especificado selecionam automaticamente o único dispositivo pronto; `phone devices wifi` (e ativação automática de melhor esforço em iPhones USB pareados) ativa o acesso lockdown por Wi-Fi do iOS sem o Finder.
- **Snapshot e captura de tela combinados.** `phone snapshot --screenshot [path] [--base64]` e `phone read --screenshot [path] [--base64]` capturam a árvore de UI e a captura PNG em uma única chamada (sem custo adicional quando omitido), e as ferramentas MCP `phone_snapshot` / `phone_read` retornam um bloco `image` inline quando `screenshot: true`.
- **Controle principal, inspeção de navegador, mapas de apps, gravação e MCP.** Verbos planos (`devices`, `doctor`, `snapshot`/`tree`, `read [-i]`, `tap`, `type`, `swipe`, `scroll`, `press`, `open`, `screenshot`), `phone browser` (alias `phone cdp`, incluindo `phone browser call` e a ponte `--cdp-compat` do WebKit Inspector no iOS 27+), `phone map`, `phone walk`, `phone record`, `phone watch` e `phone mcp` (16 nomes de ferramentas: 15 listadas em `tools/list` mais o alias `phone_cdp`).

## Plataformas suportadas

O `phone-cli` combina árvore de acessibilidade e entrada HID nativas para iOS 27+, controle Android via `adb` por USB, Wi-Fi e emuladores, referências geracionais `{ ref, seq }`, skills integradas para agentes e MCP, além de uma flag opcional `--cloud` em uma única CLI.

| Alvo | Conexão e sistema operacional | Leitura de tela e entrada | Inspeção de navegador | Conta e custo |
| --- | --- | --- | --- | --- |
| iPhone real (iOS 27+) | USB, Wi-Fi ou Tailscale integrados diretamente no único binário `phone` (com ativação automática de Wi-Fi via CLI em iPhones USB pareados). Binários pré-compilados `v0.6.0` disponíveis para macOS (`arm64`, `x64`) e Linux (`x64`); compile a partir do código-fonte com Rust no Windows e Linux (`arm64`). Sem necessidade de Xcode, WebDriverAgent, assinatura Apple Developer ou binário `phone-ios` separado. | Lê diretamente a árvore de acessibilidade do iOS com entrada tátil e de teclado HID nativa, sem capturar janela de Espelhamento do iPhone no Mac nem depender de Vision OCR. | WebKit Inspector do Safari e WebView com ponte `--cdp-compat` opcional. | Gratuito localmente, sem conta, sem chave de API de modelo, sem telemetria. |
| iPhone real (anterior ao iOS 27) e Xcode Simulator | No macOS com Xcode, `phone wda start` (ou `phone wda start --simulator`) compila, inicia e encaminha automaticamente o WebDriverAgent em processo (`usbmuxd`, sem `iproxy`) para iPhones anteriores ao iOS 27 e simuladores iOS/iPhone iniciados. `--wda-url <url>` também conecta a qualquer executor externo do WebDriverAgent por túnel isolado, `iproxy` USB ou Simulator. | Lê a árvore de acessibilidade do iOS com referências `{ ref, seq }`, toque, digitação, deslize, rolagem e `snapshot --screenshot` combinado. | Use iOS 27+ nativo ou Android para inspeção de navegador/CDP. | Gratuito localmente, sem conta, sem chave de API de modelo, sem telemetria. |
| Dispositivo Apple virtual local `vphone-cli` 3.x | Em Macs Apple Silicon com Full SIP ativado e sem Xcode, `phone devices` descobre automaticamente VMs `vphone-cli` 3.x em execução em `~/.vphone/machines/*/vphone.sock` (e sockets do Launchpad), ou conecta via `--vphone-sock <path>` ou loopback `--vphone-url http://127.0.0.1:<port>` (`VPHONE_API_TOKEN`). | Lê a árvore de acessibilidade nativa do iOS (`ui.tree`) com referências geracionais `{ ref, seq }`, toque HID, digitação Unicode, teclas físicas, abertura de URL via FrontBoard e capturas PNG. | Use um iOS 27+ físico ou Android para inspeção de navegador/CDP. | Gratuito localmente, sem conta, sem chave de API de modelo, sem telemetria. |
| Android real e emuladores (celulares, tablets, Android TV, Fire TV, Wear OS) | `adb` USB, Depuração sem fio ou `adb connect` por Wi-Fi e emuladores Android. Detecção automática de `formFactor` e `deviceOs` (`android`, `android-tv`, `fire-tv`, `wear-os`) durante `phone devices` e `phone doctor` sem chamadas extras nos fluxos de toque ou ação. Binários pré-compilados `v0.6.0` disponíveis para macOS (`arm64`, `x64`) e Linux (`x64`); compile a partir do código-fonte com Rust no Windows e Linux (`arm64`). | Lê a árvore de acessibilidade de UI do Android com referências `{ ref, seq }`, selos de estado `[focused]` para navegação por direcional, teclas de controle remoto de TV e Wear OS, além de digitação ASCII e Unicode. | CDP do Chrome e WebView, incluindo `phone browser call`. | Gratuito localmente, sem conta, sem chave de API de modelo, sem telemetria. |
| Opcional `--cloud` | Os mesmos comandos planos de controle em iPhones e Androids hospedados na Lusor Cloud usando `LUSOR_API_KEY`. | Os mesmos comandos de controle, referências `{ ref, seq }` e ferramentas `phone mcp` para execuções autônomas, acessíveis no Linux ou em paralelo com apps reais da App Store e Play Store. | `phone --cloud --device <id> browser ws` (ou `cdp ws`) retorna a URL WebSocket CDP do Cloud Android (`tabs`, `eval`, `url` e `call` são apenas locais). | Conta e créditos opcionais da Lusor Cloud ao passar `--cloud`. |

A árvore de acessibilidade e a entrada HID nativas do iOS 27+ estão embutidas diretamente no binário único `phone`, sem Xcode, sem WebDriverAgent e sem binário `phone-ios` separado. `PHONE_IOS_DRIVER_BIN` continua como substituição opcional, `--wda-url <url>` dá suporte a executores iOS mais antigos e simuladores Xcode, e VMs locais `vphone-cli` 3.x são descobertas automaticamente via `vphone.sock` (ou direcionadas por `--vphone-sock` / loopback `--vphone-url`). O Carryseed é uma sandbox local separada em espaço de usuário iOS para Mac com telas apenas via OCR e sem apps criptografados da App Store; o `phone-cli` permanece como a CLI e MCP unificados para iPhones físicos, simuladores Xcode, VMs locais `vphone-cli` 3.x, Android e `--cloud` com árvores de acessibilidade nativas e referências geracionais.

## Configuração do agente em 1 prompt

Cole este prompt no Claude Code, Codex, Cursor, Gemini CLI, OpenClaw, Hermes ou Pi:

```text
Install phone-cli (`npm install -g phone-cli`, or run each command below with `npx -y phone-cli`), register the skill (`phone skill install`, or `phone skill install --agent <claude|codex|cursor|gemini|openclaw|hermes|pi> --scope user`, or `phone skill install --dir <client-skills-dir>`), run `phone doctor`, and walk me through connecting my iPhone or Android phone using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md.
```

Executar `phone skill install` sem `--agent` nem `--dir`/`--target` varre seu diretório pessoal (`--scope user`, padrão) ou o workspace atual (`--scope project`) em busca de diretórios raiz de agentes existentes (`.claude`, `.codex`, `.cursor`, `.gemini`, `.openclaw`, `.hermes`, `.pi/agent` ou `.pi` e `.agents`), instala o pacote completo de 4 arquivos de skill em cada diretório de agente detectado com um único comando e exibe todos os caminhos instalados. Se nenhum desses diretórios existir ainda, usa `.agents/skills/phone/SKILL.md` como fallback. Você também pode escolher um agente específico com `--agent <name>` ou uma pasta personalizada com `--dir <dir>` (alias `--target <dir>`).

```bash
phone skill show
phone skill install
phone skill install --agent claude --scope user
phone skill install --agent codex --scope user
phone skill install --agent cursor --scope project
phone skill install --agent gemini --scope user
phone skill install --agent openclaw --scope user
phone skill install --agent hermes --scope user
phone skill install --agent pi --scope user
phone skill install --dir ./custom-skills-dir
```

`phone skill install` embute e instala juntos todos os 4 arquivos incluídos (`SKILL.md`, `onboarding.md`, `install.md` e `setup-prompt.md`).

### Configuração do servidor MCP

`phone mcp` inicia um servidor MCP JSON-RPC 2.0 via stdio localmente, ou voltado a celulares da Lusor Cloud quando você passa `--cloud`. Ele expõe 16 nomes de ferramentas MCP (15 ferramentas listadas em `tools/list` mais o alias retrocompatível `phone_cdp`):

- **Controle principal e navegador (13 nomes de ferramentas).** `phone_devices`, `phone_doctor`, `phone_snapshot`, `phone_read`, `phone_tap`, `phone_type`, `phone_swipe`, `phone_scroll`, `phone_press`, `phone_open`, `phone_screenshot` e `phone_browser` (mantendo `phone_cdp` como alias).
- **Mapas de apps inline somente leitura (3 ferramentas).** `phone_map_show`, `phone_map_route` e `phone_map_validate`. Por segurança, essas três ferramentas MCP `phone_map_*` aceitam apenas objetos JSON `map` inline e rejeitam argumentos `path` de arquivos do host; use a CLI local `phone map` para ler arquivos em disco.

Instale com 1 clique ou 1 linha:

- **Cursor:** [Instalar no Cursor](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code:** [Instalar no VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi:** execute `pi install npm:pi-phone-cli` (extensão nativa do Pi sem dependências com 18 ferramentas planas `phone_*`, comando `/phone` e `SKILL.md` embutido)
- **Marketplace do Claude Code:** execute `/plugin install phone-cli --marketplace lusor-ai/phone-cli`

```bash
# Pi (native extension + skill)
pi install npm:pi-phone-cli

# Claude Code (1-line MCP install)
claude mcp add phone-cli -- npx -y phone-cli mcp

# Codex (1-line MCP install)
codex mcp add phone-cli -- npx -y phone-cli mcp
```

Ou adicione o servidor stdio diretamente na configuração de qualquer cliente MCP:

```json
{
  "mcpServers": {
    "phone": {
      "command": "npx",
      "args": ["-y", "phone-cli", "mcp"]
    }
  }
}
```

Passe `["-y", "phone-cli", "mcp", "--cloud"]` com `LUSOR_API_KEY` no ambiente do servidor para expor os celulares do seu workspace Lusor Cloud por meio das mesmas ferramentas `phone_*`.

## Primeira execução segura e ações

A maioria dos comandos imprime texto compacto e econômico em tokens por padrão (`phone read` usa Markdown por padrão). Adicione `--json` para saída JSON estrita ou `--format <compact|markdown|json>` (alias `md` para `markdown`) para escolher o formato.

Comece com verificações somente leitura para confirmar seu driver e inspecionar o que está na tela:

```bash
phone doctor
phone devices
phone snapshot
```

Antes de agir, leia as referências exibidas por `phone snapshot` e escolha o controle desejado. Referências de elementos como `e4` e `e2` abaixo são apenas exemplos ilustrativos de um snapshot; execute sempre um novo `phone snapshot` após uma ação antes de referenciar novos elementos:

```bash
# 1. Open an app or URL and capture a snapshot (seq + e0..eN refs)
phone open com.apple.Preferences
phone snapshot

# 2. Tap a ref from your snapshot output with a --seq guard
phone tap e4 --seq 1

# 3. Take a fresh snapshot before targeting elements on the new screen
phone snapshot
phone type "Wi-Fi" --ref e2 --clear --submit

# 4. Scroll, swipe, and return to the home screen (back and recent are Android keys)
phone scroll down --amount 0.6
phone swipe up
phone press home

# 5. Save a screenshot or inspect browser tabs
phone screenshot ./screen.png
phone browser tabs
```

### Referências geracionais e `StaleRefError`

`phone snapshot` (alias `phone tree`; passe `-i` apenas para elementos interativos) atribui um número `seq` monotônico e referências de elementos `e0..eN` à tela atual. O estado da sessão é salvo automaticamente por dispositivo em `~/.phone-cli/sessions/` (substituível por `--session` ou `--id`).

Passar `--seq <n>` em `phone tap` ou `phone type --ref` rejeita referências desatualizadas quando a sequência do snapshot avançou após ações ou esperas anteriores, retornando uma tela atualizada em vez de agir sobre uma referência obsoleta. Você também pode mirar elementos ao vivo usando seletores base 0 (`--text`, `--desc` ou `--res`, com `--index` opcional) ou coordenadas (`phone tap 540 1200`).

## Referência de comandos

### Flags globais

| Flag | Descrição |
| --- | --- |
| `--device <id-or-name>`, `-d <id-or-name>` | Direciona um celular específico por ID do dispositivo, alias personalizado (`phone devices rename`) ou nome de exibição. Quando omitida, seleciona automaticamente o único celular local pronto. |
| `--platform <ios\|android>` | Restringe a resolução de dispositivos a `ios` (também aceita `iphone`) ou `android`. |
| `--wda-url <url>` | Conecta a uma URL de executor WebDriverAgent isolado (túnel, `iproxy` USB ou iOS Simulator) em vez do iOS 27+ nativo. |
| `--vphone-sock <path>` | Conecta diretamente a um socket Unix local do `vphone-cli` 3.x (`vphone.sock`; também configurável via `VPHONE_SOCK`). |
| `--vphone-url <url>` | Conecta a um endpoint HTTP RPC exclusivo de loopback do `vphone-cli` 3.x (`http://127.0.0.1:<port>`, `VPHONE_API_TOKEN` opcional; também configurável via `VPHONE_API_URL`). URLs que não sejam de loopback são rejeitadas. |
| `--cloud` | Executa o comando em celulares da Lusor Cloud usando `LUSOR_API_KEY`. |
| `--session <name>`, `--id <name>` | Substitui a sessão padrão por dispositivo armazenada em `~/.phone-cli/sessions/`. |
| `--format <compact\|markdown\|json>` | Seleciona o formato de saída (`compact`, `markdown`, `md` ou `json`; `phone map show` também aceita `mermaid`). |
| `--json` | Emite saída JSON estrita em vez de texto compacto. |

### Comandos

Todos os 20 comandos CLI planos disponíveis na `v0.6.0`:

| Comando | Uso | Descrição |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name]]` | Lista dispositivos Apple locais conectados (iPhones, iPads, simuladores, convidados virtuais iOS/iPadOS/tvOS/watchOS/visionOS do `vphone-cli` 3.x), dispositivos Android (celulares, tablets, Android TV, Fire TV, Wear OS) ou dispositivos do workspace com `--cloud`, incluindo metadados `formFactor` e `deviceOs` em saída compacta, Markdown e JSON; salva aliases personalizados (`~/.phone-cli/devices.json`); ativa acesso lockdown por Wi-Fi do iPhone via CLI. |
| `doctor` | `phone doctor [ios\|android\|cloud]` | Verifica a integridade dos drivers, a disponibilidade de transporte, dicas práticas de `phone wda start` no macOS e credenciais para `ios`, `android` ou `cloud`. |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | Gerenciador automático de configuração e ciclo de vida do Xcode WebDriverAgent no macOS para iPhones anteriores ao iOS 27 (com encaminhamento `usbmuxd` em processo) e simuladores iOS/iPhone iniciados. Somente local, somente CLI. |
| `snapshot` | `phone snapshot [-i] [--screenshot [path]] [--base64]` (alias `phone tree`) | Lê a árvore de acessibilidade da UI ativa e marca `seq` junto com referências `e0..eN`. Passe `-i` apenas para elementos interativos e `--screenshot` para capturar um PNG na mesma chamada. |
| `read` | `phone read [-i] [--screenshot [path]] [--base64]` | Lê a tela ativa como Markdown limpo por padrão (substituível por `--format compact` ou `--json`), com captura opcional via `--screenshot`. |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | Toca uma referência de snapshot com proteção opcional `seq`, coordenadas exatas ou um seletor ao vivo de índice base 0. |
| `type` | `phone type <text> [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | Digita texto ASCII ou Unicode no campo focado ou em um elemento direcionado, com proteção opcional `seq`, `--index` de seletor base 0, limpeza e envio. |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | Realiza um deslize por coordenadas ou direcional, com duração opcional em milissegundos (`--ms`, `1` a `60000`, padrão `300`). |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | Rola em uma direção por uma fração da tela (recomendado `0.05` a `0.95`, aceito `(0.0, 1.0]`, padrão `0.6`). |
| `press` | `phone press <key>` | Envia uma tecla principal (`home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down`, `power`), tecla direcional ou de controle remoto de TV (`dpad_up`, `dpad_down`, `dpad_left`, `dpad_right`, `dpad_center`/`select`/`ok`, `menu`, `play_pause`, `media_play`, `media_pause`, `media_next`, `media_prev`, `rewind`, `fast_forward`, `channel_up`, `channel_down`, `mute`, `captions`, `guide`, `info`) ou tecla do Wear OS / relógio (`stem_primary`/`crown`/`watch_button`, `stem_1`, `stem_2`, `stem_3`, `sleep`, `wakeup`). |
| `open` | `phone open <app-or-url>` | Inicia um aplicativo por Bundle ID, nome do pacote, alias do app ou URL. |
| `screenshot` | `phone screenshot [path] [--base64]` | Salva uma captura de tela PNG no caminho informado ou em um caminho padrão, ou imprime os dados PNG codificados em base64 com `--base64`. |
| `browser` (`cdp`) | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | Inspeciona abas do navegador, imprime ou serve endpoints WebSocket, executa JavaScript, lê ou navega URLs, ou envia chamadas JSON-RPC brutas no Android Chrome/WebViews e na ponte WebKit Inspector do iOS 27+. `--protocol <webkit\|cdp>` e `--cdp-compat` aplicam-se apenas a `phone browser ws` (não é possível combinar `--protocol webkit` com `--cdp-compat`). No modo `--cloud`, apenas `ws` com `--device <id>` é suportado (URL WebSocket CDP do Cloud Android). |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | Renderiza (`--format compact\|markdown\|json\|mermaid`), roteia (`--to`, `--app`, `--from-title`, `--max-depth`), valida (`--strict`), remove PII e arestas de pontos brutos (`--out`, `--in-place`, `--drop-points`) ou grava (`--out`, `--steps`, `--interval-ms`, `--sanitize`, somente local) arquivos canônicos `app-map.json`. |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | Explora um app local via busca em largura (BFS) sem chaves de API de LLM, com lista de bloqueio de segurança e checkpoints atômicos (`0600`). Somente local. |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | Serve uma Live View local no navegador em `127.0.0.1` com sobreposições interativas de elementos, anéis animados de toque exclusivos do navegador, rastros direcionais de deslize e banner superior de ações para ações do navegador e da CLI/MCP local (capturas permanecem limpas), botão Stop de um clique, controles protegidos contra CSRF e comandos `phone` copiáveis. Somente local. |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | Grava passos de UI com carimbo de data/hora (`steps.json` `0600`) e quadros-chave PNG em um diretório privado `0700`, com `recording.mp4`, `audio.wav`, remoção de PII e `replay.sh` `0700` opcionais. Somente local (rejeita `--cloud`). Se um processo de gravação for encerrado à força no meio, use um novo diretório `--out` ou remova `.phone-record.lock` somente após confirmar que nenhum gravador está em execução. |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | Analisa offline um diretório do `phone record` ou um arquivo de vídeo avulso em Rust puro para detectar mudanças de cena e travamentos ou loops cíclicos de período 2 a 4, além de OCR local opcional com `tesseract`, transcrição de áudio local com Whisper (`PHONE_CLI_WHISPER_MODEL`) ou OCR de visão BYOK opcional (`--byok-url` com `https://` ou `http://` de loopback junto com `--byok-model` e `PHONE_CLI_API_KEY` ou `OPENAI_API_KEY`; zero chamadas de rede caso contrário). Somente local, somente CLI (rejeita `--cloud`). |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | Imprime ou instala todos os 4 arquivos de skill de agente do `phone-cli` (`SKILL.md`, `onboarding.md`, `install.md`, `setup-prompt.md`). Quando `--agent` e `--target`/`--dir` são omitidos, detecta automaticamente os diretórios de agentes locais instalados (recorrendo a `.agents/skills/phone/SKILL.md` se nenhum existir) e informa todos os caminhos instalados. |
| `mcp` | `phone mcp` | Inicia o servidor MCP stdio JSON-RPC 2.0 localmente ou com `--cloud` (16 nomes de ferramentas: 15 listadas em `tools/list` mais o alias `phone_cdp`). |

## Precisa de celulares autônomos ou em paralelo?

O modo local roda no seu próprio iPhone, dispositivo Android ou emulador sem conta e sem chave de modelo. Quando precisar de execuções autônomas, redefinições limpas ou celulares em paralelo, crie uma `LUSOR_API_KEY` em [app.lusor.ai](https://app.lusor.ai) e passe `--cloud` para executar os comandos de controle e o `phone mcp` em iPhones e Androids da Lusor Cloud. No modo `--cloud`, a inspeção de navegador suporta `phone --cloud --device <id> browser ws` (ou `cdp ws`) para Cloud Android, enquanto `tabs`, `eval`, `url` e `call` são somente locais; `map record`, `walk`, `live`, `record` e `watch` também são somente locais (use a Cloud Live View hospedada no painel da Lusor para Cloud Phones). O código-fonte está em [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli), a documentação do `phone-cli` em [docs.phone-cli.dev](https://docs.phone-cli.dev) e a documentação da Lusor Cloud em [docs.lusor.ai](https://docs.lusor.ai).

## Bom saber

- **Binários pré-compilados vs. compilação a partir do código-fonte.** Arquivos pré-compilados `v0.6.0` são distribuídos para macOS (`arm64`, `x64`) e Linux (`x64`). No Windows e Linux (`arm64`), compile a partir do código-fonte com Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).
- **iOS 27+ vs. iOS mais antigos e simuladores.** iPhones reais com iOS 27+ funcionam por USB, Wi-Fi ou Tailscale sem Xcode e sem WebDriverAgent. iPhones anteriores ao iOS 27 (como iOS 26) e simuladores iOS/iPhone iniciados usam `phone wda` no macOS com Xcode, ou `--wda-url <url>` em um executor externo do WebDriverAgent. O `phone devices` também descobre e classifica no macOS simuladores iniciados de iPad, Apple TV, Apple Watch e Vision Pro.
- **Privacidade local por padrão.** Comandos locais não exigem conta Lusor, não exigem chave de API de modelo e não enviam telemetria. Chamadas à nuvem ocorrem apenas quando você passa `--cloud` com `LUSOR_API_KEY`.

## Pacotes complementares

- `pi-phone-cli` ([npm](https://www.npmjs.com/package/pi-phone-cli)). Extensão e skill nativa do Pi sem dependências envolvendo o `phone-cli` (`pi install npm:pi-phone-cli`).
- [`blood-phone`](https://github.com/lusor-ai/blood-phone) ([npm](https://www.npmjs.com/package/blood-phone)). O primeiro controle de celular construído em Blood (binário único reduzido de 1,45 MiB, inicialização a frio de 1,17 ms, zero dependências externas).
- `device-cli` ([npm](https://www.npmjs.com/package/device-cli), [crates.io](https://crates.io/crates/device-cli)). Wrapper multidispositivo sobre o `phone-cli` para celulares, tablets, TVs, relógios, simuladores, emuladores e convidados locais `vphone-cli` 3.x.
- `tvos-cli` ([npm](https://www.npmjs.com/package/tvos-cli), [crates.io](https://crates.io/crates/tvos-cli)). Wrapper sobre o `phone-cli` com padrões de plataforma Apple para fluxos de tvOS e controle remoto de TV.
- `watchos-cli` ([npm](https://www.npmjs.com/package/watchos-cli), [crates.io](https://crates.io/crates/watchos-cli)). Wrapper sobre o `phone-cli` com padrões de plataforma Apple para fluxos de watchOS.
- `wear-cli` ([npm](https://www.npmjs.com/package/wear-cli), [crates.io](https://crates.io/crates/wear-cli)). Wrapper sobre o `phone-cli` com padrões de plataforma Android e exemplos de teclas do Wear OS.

## Como contribuir

`github.com/lusor-ai/phone-cli` é o repositório de pull requests para a CLI, drivers de plataforma, documentação e mapas de apps higienizados (`app_maps/<app>/app-map.json`). Relate problemas reproduzíveis com saída de comando higienizada em [github.com/lusor-ai/phone-cli/issues](https://github.com/lusor-ai/phone-cli/issues) e leia [CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir um pull request. Pull requests de mapas de apps seguem [app_maps/SCHEMA.md](app_maps/SCHEMA.md) e devem passar em `phone map validate <path> --strict`.

Até a conclusão da migração do catálogo de skills de aplicativos, as skills de apps móveis vão para [github.com/lusor-ai/lusor](https://github.com/lusor-ai/lusor) seguindo [CONTRIBUTING.md#app-skills](https://github.com/lusor-ai/lusor/blob/main/CONTRIBUTING.md#app-skills). Envie novas skills e desafios de contratação em `skills-unverified/<app>/SKILL.md` e envie atualizações verificadas em `skills/<app>/`.

## Créditos

O `phone-cli` baseia-se nestes projetos de código aberto e padrões:

- [`idevice`](https://github.com/jkcoxson/idevice) e [`jktcp`](https://github.com/jkcoxson/jktcp) de Jackson Coxson (licença MIT). Pilha de protocolos CoreDevice tunnel, RSD, DDI/Cryptex1, HID e WebInspector que viabiliza o controle de iOS 27+ sem Xcode.
- Android Platform Tools (`adb` e `uiautomator`) e Chrome DevTools Protocol (CDP). Controle de dispositivos Android, árvore de acessibilidade de UI e inspeção de navegador.
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Alternativa opcional `--wda-url` para versões mais antigas do iOS e simuladores iOS.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io). Servidor stdio JSON-RPC 2.0 exposto pelo `phone mcp`.

**Por que existe.** Agentes de programação já controlam bem terminais e navegadores, enquanto celulares reais ainda travam atrás de assinaturas do Xcode, loops frágeis de OCR e scripts descartáveis. O `phone-cli` coloca iPhones reais, dispositivos Android, simuladores e celulares em nuvem opcionais por trás de um único binário rápido, um único modelo de referências da árvore de acessibilidade e um único servidor MCP stdio.
