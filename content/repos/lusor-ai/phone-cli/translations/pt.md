# phone-cli

Deixe seu agente controlar qualquer celular.

![phone-cli: controle um iPhone ou celular Android real pelo seu terminal](.github/assets/phone-cli-hero.jpg)

<p align="center">
  <a href="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/phone-cli"><img src="https://badgen.net/npm/v/phone-cli" alt="npm version"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="MIT License"></a>
  <a href="https://glama.ai/mcp/servers/lusor-ai/phone-cli"><img src="https://glama.ai/mcp/servers/lusor-ai/phone-cli/badges/score.svg" alt="Glama MCP score"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Join the Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visit lusor.ai"></a>
</p>


<p align="center">
  <a href="#quick-start">Início rápido</a> · <a href="#platform-support">Plataformas suportadas</a> · <a href="#1-prompt-agent-setup">Configuração em 1 prompt</a> · <a href="#mcp-server-setup">MCP (1 clique)</a> · <a href="#commands">Comandos</a>
</p>

[Deutsch](https://zdoc.app/de/lusor-ai/phone-cli) | 
**English** | 
[Español](https://zdoc.app/es/lusor-ai/phone-cli) | 
[Français](https://zdoc.app/fr/lusor-ai/phone-cli) | 
[日本語](https://zdoc.app/ja/lusor-ai/phone-cli) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/phone-cli) | 
[Русский](https://zdoc.app/ru/lusor-ai/phone-cli) | 
[简体中文](README.zh-CN.md)


O `phone-cli` oferece a agentes de programação uma única ferramenta de linha de comando e servidor MCP (stdio e Streamable HTTP em loopback) para iPhones reais, celulares Android, emuladores, simuladores e celulares na nuvem opcionais. O modo local roda diretamente na sua máquina sem conta Lusor, sem chave de API de modelo e sem telemetria.

## Início rápido

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

Você também pode executar sem instalar globalmente via `npx -y phone-cli devices`. A instalação global fornece tanto o binário `phone` quanto o alias `phone-cli`.


**Chamadas repetidas rápidas.** Executar `npx phone-cli` a cada comando adiciona cerca de 3,5 s de resolução de pacote em cada invocação, o que pode perder sobreposições que somem sozinhas, como controles de player de vídeo de 2 a 3 s. Instale globalmente com `npm install -g phone-cli` (cerca de 12 ms de inicialização do binário) e execute `phone daemon start` com `--daemon` (ou `PHONE_CLI_DAEMON=1`) para manter as sessões de dispositivo aquecidas (snapshots de cerca de 500 ms).

Binários pré-compilados no npm e GitHub Releases estão disponíveis para macOS (`arm64`, `x64`), Linux (`x64`) e Windows (`x64`). Linux (`arm64`) requer compilação a partir do código-fonte com Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).

## Incluído na v0.7.9

O `phone-cli` `v0.7.9` em [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) inclui todos os 28 comandos CLI planos, `--format <compact|markdown|json>` (alias `md`), todos os 4 arquivos de skill embutidos e todos os 16 nomes de ferramentas MCP (via stdio ou Streamable HTTP em loopback):

- **Comando dedicado `phone no-thanks` (`v0.7.1`).** Desinstala o Claude (`com.anthropic.claude`) do iPhone ou dispositivo Android local selecionado por meio das Informações do app nas Configurações do Android ou toque longo na tela inicial do iOS SpringBoard (com busca multipágina em mais de 25 idiomas e recusas rigorosas de identidade e segurança) e verifica a remoção; passe `--direct` (`--confirm`) para confirmar a desinstalação direta pelo sistema operacional.

- **Daemon local persistente e Android Helper DEX residente (`v0.7.0`).** `phone daemon start|stop|status` mantém as sessões de dispositivo aquecidas em um socket Unix exclusivo do proprietário (`$XDG_RUNTIME_DIR/phone-cli/daemon.sock` ou `~/.phone-cli/daemon.sock`; TCP em loopback com token Bearer de 256 bits no Windows) com desligamento automático via `--idle-secs` (padrão `300`, `0` desativa) e segurança `File::try_lock()` do sistema operacional. Passe `--daemon` (ou `PHONE_CLI_DAEMON=1`) e opcionalmente `--daemon-sock` (`PHONE_CLI_DAEMON_SOCK`) em comandos locais. No Android, um Helper DEX residente sob licença MIT (`classes.dex`, encontrado via `PHONE_CLI_ANDROID_DEX` ou cache local por pipe privado `--stdio` por padrão) acelera leituras e ações por ADB Wi-Fi, ADB USB e emuladores Android, recorrendo ao `adb` padrão quando ausente.
- **Transportes USB e Wi-Fi serverless sem daemon (`v0.7.0`).** O Direct ADB em Rust puro (`--direct-adb` / `PHONE_CLI_DIRECT_ADB=1`) fala o protocolo AOSP ADB diretamente via USB bulk (`nusb`) e ADB sem fio TLS 1.3 (`STLS`), com `phone android pair <host:port> <code>` (ou `--code-env <ENV_VAR>` / `PHONE_CLI_PAIRING_CODE`) para pareamento de depuração sem fio TLS 1.3 + Ed25519 SPAKE2 sem daemon `adb` externo. O `usbmuxd` embutido (`--embedded-usbmuxd` / `PHONE_CLI_EMBEDDED_USBMUXD=1`, ativado automaticamente no Linux quando `/var/run/usbmuxd` não existe) remove a necessidade do daemon de sistema `usbmuxd` no Linux usando um socket `AF_UNIX` exclusivo do proprietário e `~/.config/phone-cli/lockdown/`. O RemotePairing autenticado do iOS 27+ (`phone devices pair-remote <host[:port]>` e `--ios-host <host[:port]>` / `PHONE_CLI_IOS_HOST`) conecta via Wi-Fi direto ou Tailscale TCP sem `usbmuxd` ou Bonjour, armazenando credenciais `0600` em `~/.phone-cli/ios-remote-pairings/` e nunca pareando automaticamente em comandos normais.
- **Concorrência multiagente com Streamable HTTP MCP e concessões de dispositivo de driver único.** `phone mcp --http [127.0.0.1:8788]` serve Streamable HTTP MCP apenas em loopback (`POST`/`GET`/`DELETE /mcp`) com isolamento por sessão `Mcp-Session-Id`, proteção contra DNS rebinding e autenticação opcional `--bearer-token-env <ENV_VAR>`; `phone mcp add` (alias `phone add-mcp`, `--print-config`) imprime snippets de configuração sem rede para Claude Code, Cursor, Codex e Pi. Os comandos de nível superior `phone claim` / `phone release` (`v0.7.2`) e `phone lease acquire|renew|release|status` (`v0.7.0`) compartilham o mesmo armazenamento `~/.phone-cli/leases.json` (tokens de isolamento monotônicos e limpeza automática de concessões expiradas e PIDs mortos), aplicados via `--lease <token>` e `--wait-secs <0..3600>` em CLI, daemon e MCP. Avisos interativos em stderr ficam silenciosos em pipes não-TTY, CI, JSON e MCP.
- **Visão híbrida local opt-in sem chaves e sobreposições Set-of-Mark (`v0.7.0`).** `phone setup vision` (alias `phone vision <setup|status>`) baixa e verifica modelos ONNX de OCR e detecção de UI estritamente `Apache-2.0` / `MIT` por tamanho exato em bytes e `SHA-256` em `~/.cache/phone-cli/vision/` (`PHONE_CLI_VISION_DIR`). `phone snapshot` e `phone read` adicionam `--read <tree|hybrid>` (fundindo árvores de acessibilidade nativas com macOS Apple Vision, ONNX Runtime local opt-in via `ORT_DYLIB_PATH` / `PHONE_CLI_VISION_ONNX_BIN`, `tesseract` local e um detector integrado de caixas de UI por contraste em Rust puro) e `--som` / `--som-out <path>` para sobreposições PNG Set-of-Mark `e0..eN` em Rust puro (somente local; o MCP retorna um bloco `image` inline quando `som: true`).
- **Driver fora de processo Linux `x86sim` para Apple Simulator (`v0.7.0`).** Descobre automaticamente simuladores `x86sim` instalados opcionalmente pelo usuário para iOS, iPadOS, tvOS, watchOS e visionOS em Linux `x86_64` via `X86SIM_BIN` ou `x86sim` no `PATH` (ou `--x86sim-bin`, loopback `--x86sim-url` / `X86SIM_URL`, ou `--x86sim-sock` / `X86SIM_SOCK`). Invocado estritamente fora de processo, sem código GPL vinculado ou empacotado.
- **Controle nativo de desktop macOS Nível 3 (`v0.7.0`).** Passe `--platform macos` (aliases `mac` e `desktop`, ou `-d macos`) no macOS para inspecionar e controlar aplicativos de desktop locais pelas APIs da Apple `AXUIElement`, `CGEvent` e `/usr/sbin/screencapture`, usando as mesmas referências geracionais `{ ref, seq }`, sobreposições `--som` e atalhos com modificadores (como `cmd+c`). Requer permissão de Acessibilidade do macOS (e Gravação de Tela para capturas ou `--som`), permanece estritamente local (incompatível com `--cloud` e flags de transporte móvel), nunca sequestra a seleção automática implícita de celulares e exige autenticação Bearer no Streamable HTTP MCP (`phone mcp --http --bearer-token-env <VAR>`).
- **Classificação multidispositivo em Apple Simulators, Android TV, Fire TV, Wear OS e `vphone` 3.x (`v0.7.0`).** Preserva `deviceTypeIdentifier` do `xcrun simctl` para que Apple Simulators renomeados (iPhone, iPad, Apple TV, Apple Watch, Vision Pro) mantenham classificação precisa de `formFactor` e `deviceOs`, junto com Android TV, Fire TV, Wear OS, convidados locais `vphone-cli` 3.x e simuladores Linux `x86sim`.
- **Sobreposições do Live View, skills multiagente, Mac WDA e gravação.** Anéis de toque, rastros de deslize, banner de ação e botão Stop exclusivos do navegador em `phone live`; detecção automática em 8 diretórios raiz de agentes locais com `phone skill install`; configuração automática de Xcode WDA no macOS e encaminhamento `usbmuxd` em processo com `phone wda`; `phone devices rename` e `phone devices wifi`; `phone snapshot --screenshot` e `phone read --screenshot`; `phone browser` (`phone cdp`) com `--cdp-compat` do WebKit Inspector no iOS 27+; `phone map`, `phone walk`, `phone record` e `phone watch`.

## Plataformas suportadas

O `phone-cli` combina árvore de acessibilidade e entrada HID nativas para iOS 27+, controle Android via `adb` por USB, Wi-Fi e emuladores, referências geracionais `{ ref, seq }`, skills integradas para agentes e MCP, além de uma flag opcional `--cloud` em uma única CLI.

| Alvo | Conexão e sistema operacional | Leitura de tela e entrada | Inspeção de navegador | Conta e custo |
| --- | --- | --- | --- | --- |
| iPhone real (iOS 27+) | USB, Wi-Fi ou Tailscale integrados diretamente no binário único `phone` (com ativação automática de Wi-Fi via CLI em iPhones USB pareados, RemotePairing autenticado via `phone devices pair-remote <host[:port]>` e `--ios-host <host[:port]>` sem `usbmuxd` ou Bonjour, e `usbmuxd` embutido no Linux quando `/var/run/usbmuxd` está ausente ou com `--embedded-usbmuxd`). Binários pré-compilados disponíveis para macOS (`arm64`, `x64`), Linux (`x64`) e Windows (`x64`); compile a partir do código-fonte com Rust no Linux (`arm64`). Sem Xcode, WebDriverAgent, assinatura Apple Developer ou binário `phone-ios` separado. | Lê a árvore de acessibilidade do iOS diretamente com entrada de toque e teclado HID nativa (além de sobreposições locais opcionais `--read hybrid` e `--som`), sem capturar janela de Espelhamento do iPhone no Mac. | WebKit Inspector do Safari e WebView com ponte `--cdp-compat` opcional. | Gratuito localmente, sem conta, sem chave de API de modelo, sem telemetria. |
| iPhone real (anterior ao iOS 27) e Xcode Simulator | No macOS com Xcode, `phone wda start` (ou `phone wda start --simulator`) compila, inicia e encaminha automaticamente o runner `apps/ios-wda` da Lusor em processo (`usbmuxd`, sem `iproxy`) para iPhones anteriores ao iOS 27 e simuladores iOS/iPhone iniciados. `phone devices` preserva `simctl` `deviceTypeIdentifier` para classificar simuladores renomeados de iPhone, iPad, Apple TV, Apple Watch e Vision Pro. `--wda-url <url>` conecta ao runner `apps/ios-wda` da Lusor (que expõe `/state` e `/inputs/launch`, não o Appium WebDriverAgent padrão) por túnel isolado, `iproxy` USB ou Simulator. | Lê a árvore de acessibilidade do iOS com referências `{ ref, seq }`, toque, digitação, deslize, rolagem, `snapshot --screenshot` combinado e `--read hybrid` / `--som` local opcional. | Use iOS 27+ nativo ou Android para inspeção de navegador/CDP. | Gratuito localmente, sem conta, sem chave de API de modelo, sem telemetria. |
| Dispositivo Apple virtual local `vphone-cli` 3.x | Em Macs Apple Silicon com Full SIP ativado e sem Xcode, `phone devices` descobre automaticamente VMs `vphone-cli` 3.x em execução em `~/.vphone/machines/*/vphone.sock` (e sockets do Launchpad), ou conecta via `--vphone-sock <path>` ou loopback `--vphone-url http://127.0.0.1:<port>` (`VPHONE_API_TOKEN`). | Lê a árvore de acessibilidade nativa do iOS (`ui.tree`) com referências geracionais `{ ref, seq }`, toque HID, digitação Unicode, teclas físicas, abertura de URL via FrontBoard e capturas PNG. | Use um iOS 27+ físico ou Android para inspeção de navegador/CDP. | Gratuito localmente, sem conta, sem chave de API de modelo, sem telemetria. |
| Simulador Apple Linux `x86sim` (ferramenta externa opcional) | No Linux `x86_64`, se você instalar o `x86sim` separadamente, `phone devices` descobre automaticamente simuladores de iOS, iPadOS, tvOS, watchOS e visionOS via `X86SIM_BIN` ou `x86sim` no `PATH` (ou `--x86sim-bin`, loopback `--x86sim-url` ou `--x86sim-sock`), ignorando de forma limpa quando o `x86sim` está ausente. Invocado estritamente fora de processo sem código GPL vinculado ou empacotado. | Lê a árvore de acessibilidade do simulador com referências geracionais `{ ref, seq }`, toque, digitação, deslize, rolagem, teclas de controle de TV e coroa do Watch, abertura de app/URL e capturas PNG. | Use iOS 27+ físico ou Android para inspeção de navegador/CDP. | Gratuito localmente, sem conta, sem chave de API de modelo, sem telemetria. |
| Androids reais e emuladores (celulares, tablets, Android TV, Fire TV, Wear OS) | `adb` USB, Depuração sem fio ou `adb connect` via Wi-Fi, emuladores Android ou Direct ADB serverless em Rust puro (`--direct-adb` via USB `nusb` + TLS 1.3 sem fio e `phone android pair` SPAKE2 sem daemon `adb` externo). Helper DEX residente MIT opcional acelera leituras e ações. Detecção automática de `formFactor` e `deviceOs` (`android`, `android-tv`, `fire-tv`, `wear-os`) durante `phone devices` e `phone doctor`. | Lê a árvore de acessibilidade de UI do Android com referências `{ ref, seq }` (além de `--read hybrid` / `--som` local opcional), indicadores de estado `[focused]` para navegação D-pad, teclas de controle de TV e Wear OS, e digitação ASCII ou Unicode. | CDP do Chrome e WebView, incluindo `phone browser call`. | Gratuito localmente, sem conta, sem chave de API de modelo, sem telemetria. |
| Desktop nativo do macOS (`--platform macos`, Nível 3) | Seleção explícita somente local no macOS via `--platform macos` (aliases `mac`, `desktop`) ou `-d macos` (não combinável com `--cloud` ou flags de transporte móvel; exige autenticação Bearer no Streamable HTTP MCP). Requer permissão de Acessibilidade do macOS (mais Gravação de Tela para capturas ou `--som`). | Lê árvores de acessibilidade de apps do macOS via `AXUIElement` com referências `{ ref, seq }`, executa cliques, digitação, rolagem e atalhos com modificadores via `CGEvent`, e captura PNGs da tela principal e sobreposições `--som` via `/usr/sbin/screencapture`. | Apps de desktop via árvore de acessibilidade nativa (use iOS 27+ ou Android para navegador móvel/CDP). | Gratuito localmente, sem conta, sem chave de API de modelo, sem telemetria. |
| Opcional `--cloud` | Os mesmos comandos planos de controle em iPhones e Androids hospedados na Lusor Cloud usando `LUSOR_API_KEY`. | Os mesmos comandos de controle, referências `{ ref, seq }` e ferramentas `phone mcp` para execuções autônomas, acessíveis no Linux ou em paralelo com apps reais da App Store e Play Store. | `phone --cloud --device <id> browser ws` (ou `cdp ws`) retorna a URL WebSocket CDP do Cloud Android (`tabs`, `eval`, `url` e `call` são apenas locais). | Conta e créditos opcionais da Lusor Cloud ao passar `--cloud`. |

A árvore de acessibilidade e a entrada HID nativas do iOS 27+ estão embutidas diretamente no binário único `phone`, sem Xcode, sem WebDriverAgent e sem binário `phone-ios` separado. `PHONE_IOS_DRIVER_BIN` continua como substituição opcional, `--wda-url <url>` dá suporte a executores iOS mais antigos e simuladores Xcode, e VMs locais `vphone-cli` 3.x são descobertas automaticamente via `vphone.sock` (ou direcionadas por `--vphone-sock` / loopback `--vphone-url`). O Carryseed é uma sandbox local separada em espaço de usuário iOS para Mac com telas apenas via OCR e sem apps criptografados da App Store; o `phone-cli` permanece como a CLI e MCP unificados para iPhones físicos, simuladores Xcode, VMs locais `vphone-cli` 3.x, Android e `--cloud` com árvores de acessibilidade nativas e referências geracionais.

## Configuração do agente em 1 prompt

### Copiar prompt de configuração

Cole este prompt no Claude Code, Codex, Cursor, Gemini CLI, OpenClaw, Hermes ou Pi (MIT, sem exigência de conta, sem chave de API de modelo):

```text
Install MIT phone-cli (`npm install -g phone-cli`, or run each command with `npx -y phone-cli`, zero account or LLM API key required), register the skill (`phone skill install`), run `phone doctor` and `phone devices`, and walk me through connecting my iPhone (iOS 27+ over USB, Wi-Fi, or Tailscale, or WDA/Simulator), Android (Wi-Fi, USB, or Emulator), or local vphone-cli 3.x device using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md. When multiple agents share a device, claim it first with `phone claim <device> --ttl 120 --holder <agent>` and release it afterward with `phone release <device> --token <token>`.
```

### Trecho pronto para `AGENTS.md`

Adicione este bloco curto ao `AGENTS.md` (ou `CLAUDE.md`) do seu projeto para que Claude Code, Codex, Cursor e Pi usem o `phone-cli` por padrão entre sessões:

```markdown
## Mobile devices (phone-cli)

Use `phone` (`phone-cli`, MIT, zero account or model key) as the default tool for real iPhones (iOS 27+ USB, Wi-Fi, or Tailscale; older iOS and Xcode Simulators via `phone wda` or `--wda-url`), Android phones and emulators (Wi-Fi, USB, or Direct ADB), and local `vphone-cli` 3.x guests.

- Run `phone devices` to list ready targets (or `phone doctor` if none appear).
- When running parallel agents against a shared device, claim it first with `phone claim <device> --ttl 120 --holder <agent> --json`, pass `--lease <token>` on commands, and finish with `phone release <device> --token <token>`.
- Read screens with `phone snapshot -i` (or `phone read -i`), then act using generational refs (`phone tap eN --seq <n>`, `phone type "text" --ref eN --seq <n>`). Always take a fresh `phone snapshot -i` after a screen change or `stale_ref` error.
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

`phone mcp` inicia um servidor MCP JSON-RPC 2.0 via stdio localmente, ou contra celulares da Lusor Cloud ao passar `--cloud`. Para concorrência multiagente, execute `phone mcp --http [127.0.0.1:8788]` (com `--bearer-token-env <ENV_VAR>` opcional) para rodar um servidor Streamable HTTP MCP apenas em loopback (`POST`/`GET`/`DELETE /mcp`) com isolamento de sessão `Mcp-Session-Id` e proteção contra DNS rebinding em `Host`/`Origin`/`Sec-Fetch-Site`. Ambos os transportes expõem 16 nomes de ferramentas MCP (15 ferramentas listadas em `tools/list` mais o alias retrocompatível `phone_cdp`):

- **Controle principal e navegador (13 nomes de ferramentas).** `phone_devices`, `phone_doctor`, `phone_snapshot`, `phone_read`, `phone_tap`, `phone_type`, `phone_swipe`, `phone_scroll`, `phone_press`, `phone_open`, `phone_screenshot` e `phone_browser` (com `phone_cdp` mantido como alias). `phone_snapshot` e `phone_read` também aceitam `read: "tree" | "hybrid"` e `som: true` (somente local) para anexar um bloco de imagem PNG Set-of-Mark; ferramentas de dispositivo aceitam `lease` e `waitSecs` para bloqueio multiagente, e `ios_host` para RemotePairing iOS 27+ pareado por Wi-Fi ou Tailscale.
- **Mapas de apps inline somente leitura (3 ferramentas).** `phone_map_show`, `phone_map_route` e `phone_map_validate`. Por segurança, essas três ferramentas MCP `phone_map_*` aceitam apenas objetos JSON `map` inline e rejeitam argumentos `path` de arquivos do host; use a CLI local `phone map` para ler arquivos em disco.

Imprima snippets de configuração sem rede para qualquer cliente com `phone mcp add [all|claude|cursor|codex|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]` (alias `phone add-mcp`), ou instale em 1 clique ou 1 linha:

- **Cursor:** [Instalar no Cursor](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code:** [Instalar no VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi:** execute `pi install npm:pi-phone-cli` (extensão nativa do Pi sem dependências com 21 ferramentas planas `phone_*`, comando `/phone` e `SKILL.md` embutido)
- **Marketplace do Claude Code:** execute `/plugin install phone-cli --marketplace lusor-ai/phone-cli`

```bash
# Print ready-to-paste MCP client snippets (stdio or Streamable HTTP)
phone mcp add
phone mcp add claude --http http://127.0.0.1:8788/mcp

# Run loopback Streamable HTTP MCP server for concurrent agents
phone mcp --http 127.0.0.1:8788 --bearer-token-env PHONE_MCP_TOKEN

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
| `--platform <ios\|android\|macos>` | Restringe a resolução de dispositivos a `ios` (também aceita `iphone`), `android` ou `macos` (aliases `mac`, `desktop` para controle nativo somente local do desktop macOS). |
| `--direct-adb` | Usa o Direct ADB serverless integrado em Rust puro sobre USB (`nusb`) e ADB sem fio TLS 1.3 (`STLS`) sem daemon `adb` externo (também `PHONE_CLI_DIRECT_ADB=1`). |
| `--embedded-usbmuxd` | Usa o multiplexador USB `usbmuxd` embutido em um socket Unix exclusivo do proprietário (também `PHONE_CLI_EMBEDDED_USBMUXD=1`; usado automaticamente no Linux quando `/var/run/usbmuxd` está ausente, defina `0` para desativar). |
| `--ios-host <ip-or-host[:port]>` | Direciona para um dispositivo iOS 27+ pareado via RemotePairing autenticado em Wi-Fi ou Tailscale sem `usbmuxd` ou Bonjour (também `PHONE_CLI_IOS_HOST`, porta padrão `49152`). Pareie primeiro com `phone devices pair-remote`. |
| `--wda-url <url>` | Conecta à URL do runner `apps/ios-wda` da Lusor (que expõe `/state` e `/inputs/launch`, não o Appium WebDriverAgent padrão) por túnel isolado, `iproxy` USB ou iOS Simulator em vez do iOS 27+ nativo. |
| `--vphone-sock <path>` | Conecta diretamente a um socket Unix local do `vphone-cli` 3.x (`vphone.sock`; também configurável via `VPHONE_SOCK`). |
| `--vphone-url <url>` | Conecta a um endpoint HTTP RPC exclusivo de loopback do `vphone-cli` 3.x (`http://127.0.0.1:<port>`, `VPHONE_API_TOKEN` opcional; também configurável via `VPHONE_API_URL`). URLs que não sejam de loopback são rejeitadas. |
| `--x86sim-bin <path>` | Substitui o binário opcional `x86sim` instalado pelo usuário e invocado estritamente fora de processo no Linux (também configurável via `X86SIM_BIN`; padrão `x86sim` no `PATH`). |
| `--x86sim-url <url>` | Conecta a um endpoint de controle HTTP `x86sim` somente em loopback (`http://127.0.0.1:<port>`, `X86SIM_TOKEN` opcional; também configurável via `X86SIM_URL`). URLs fora de loopback são rejeitadas. |
| `--x86sim-sock <path>` | Conecta a um socket de controle Unix local do `x86sim` (também configurável via `X86SIM_SOCK`). |
| `--cloud` | Executa o comando em celulares da Lusor Cloud usando `LUSOR_API_KEY`. |
| `--daemon` | Roteia comandos locais elegíveis pelo daemon local persistente (também `PHONE_CLI_DAEMON=1`). |
| `--daemon-sock <path>` | Substitui o caminho do socket Unix do daemon (ou o caminho do descritor TCP no Windows; também `PHONE_CLI_DAEMON_SOCK`). |
| `--humanize` | Usa movimento de toque natural em `tap`, `type`, `swipe`, `scroll` e `swipe-catch` (deslizes curvos com aceleração suave, variação e pressões limitadas ao elemento, e cadência natural de digitação; também `PHONE_CLI_HUMANIZE=1`, desativado por padrão). |
| `--session <name>`, `--id <name>` | Substitui a sessão padrão por dispositivo armazenada em `~/.phone-cli/sessions/`. |
| `--lease <token>` | Passa um token de concessão de dispositivo ativo retornado por `phone claim` ou `phone lease acquire` ao operar em um dispositivo reservado. |
| `--wait-secs <0..3600>` | Aguarda até `N` segundos para que um dispositivo reservado fique livre em vez de falhar imediatamente. |
| `--format <compact\|markdown\|json>` | Seleciona o formato de saída (`compact`, `markdown`, `md` ou `json`; `phone map show` também aceita `mermaid`). |
| `--json` | Emite saída JSON estrita em vez de texto compacto. |

### Comandos

Todos os 28 comandos CLI planos:

| Comando | Uso | Descrição |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name] \| pair-remote <host[:port]> [--pin <6-digits> \| --pin-env <ENV_VAR>] [--udid <id>] [--usb] \| unpair-remote <id-or-host>]` | Lista dispositivos Apple locais conectados (iPhones, iPads, simuladores com `simctl` `deviceTypeIdentifier` preservado, convidados virtuais `vphone-cli` 3.x de iOS/iPadOS/tvOS/watchOS/visionOS, endpoints salvos de RemotePairing iOS 27+ e simuladores Linux `x86sim` fora de processo), dispositivos Android (celulares, tablets, Android TV, Fire TV, Wear OS) ou dispositivos do workspace com `--cloud`, incluindo metadados `formFactor` e `deviceOs` em saída compacta, Markdown e JSON; salva aliases personalizados (`~/.phone-cli/devices.json`); ativa acesso Wi-Fi lockdown no iPhone; ou pareia e despareia explicitamente hosts Wi-Fi ou Tailscale de RemotePairing iOS 27+ (`~/.phone-cli/ios-remote-pairings/`). |
| `doctor` | `phone doctor [ios\|android\|macos\|cloud]` | Verifica a integridade dos drivers, a prontidão do transporte (incluindo Direct ADB, `usbmuxd` embutido, permissões de Acessibilidade e Gravação de Tela no macOS, backends de visão local e dicas de `phone wda start` no macOS) e as credenciais para `ios`, `android`, `macos` ou `cloud`. |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | Gerenciador automático de configuração e ciclo de vida do Xcode WebDriverAgent no macOS para iPhones anteriores ao iOS 27 (com encaminhamento `usbmuxd` em processo) e simuladores iOS/iPhone iniciados. Somente local, somente CLI. |
| `snapshot` | `phone snapshot [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]` (alias `phone tree`) | Lê a árvore de acessibilidade de UI ativa e atribui `seq` mais referências de elementos `e0..eN`. Passe `-i` apenas para elementos interativos, `--read hybrid` para fundir detecções de visão local sem chaves, `--som` (ou `--som-out <path>`) para uma sobreposição PNG Set-of-Mark `e0..eN` (implica `--read hybrid` salvo se `--read tree` estiver definido; somente local) e `--screenshot` para capturar um PNG na mesma chamada. |
| `read` | `phone read [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]` | Lê a tela ativa como Markdown limpo por padrão (substituível por `--format compact` ou `--json`), com `--read hybrid`, sobreposição `--som` (somente local) e captura `--screenshot` opcionais. |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | Toca uma referência de snapshot com proteção opcional `seq`, coordenadas exatas ou um seletor ao vivo de índice base 0. |
| `type` | `phone type [<text>] [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | Digita texto ASCII ou Unicode no campo focado ou em um elemento direcionado, com proteção opcional `seq`, `--index` de seletor base 0, limpeza e envio. Omita `<text>` ou passe `""` com `--clear` para limpar o campo e não digitar nada. |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | Executa um deslize por coordenadas ou direcional, com duração opcional em milissegundos (`--ms`, `1` a `60000`, padrão `300`) e `--humanize` opcional. |
| `swipe-catch` | `phone swipe-catch <up\|down\|left\|right\|x1 y1 x2 y2> [--ms <1..5000>] [--catch-after-ms <0..300>] [--catch-hold-ms <100..300>] [--catch-back-px <0..5000>]` | Executa um deslize rápido controlado seguido de uma parada de contenção para frear a inércia de rolagem com precisão dentro dos limites da tela (somente local; usa Helper DEX `swipe_catch` no dispositivo Android, retenção nativa antes de soltar ou WDA catch no iOS e fallback no host nos demais casos; suporta `--humanize`). |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | Rola em uma direção por uma fração da tela (recomendado `0.05` a `0.95`, aceito `(0.0, 1.0]`, padrão `0.6`, `--humanize` opcional). Quando um snapshot em cache está disponível, o gesto permanece dentro da maior área rolável visível se o início ou o fim padrão a ultrapassar. |
| `press` | `phone press <key>` | Envia uma tecla principal (`home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down`, `power`), tecla direcional ou de controle remoto de TV (`dpad_up`, `dpad_down`, `dpad_left`, `dpad_right`, `dpad_center`/`select`/`ok`, `menu`, `play_pause`, `media_play`, `media_pause`, `media_next`, `media_prev`, `rewind`, `fast_forward`, `channel_up`, `channel_down`, `mute`, `captions`, `guide`, `info`) ou tecla do Wear OS / relógio (`stem_primary`/`crown`/`watch_button`, `stem_1`, `stem_2`, `stem_3`, `sleep`, `wakeup`). |
| `open` | `phone open <app-or-url>` | Inicia um aplicativo por Bundle ID, nome do pacote, alias do app ou URL. |
| `no-thanks` | `phone no-thanks [--direct]` | Desinstala o Claude (`com.anthropic.claude`) do iPhone ou celular Android conectado via Configurações ou toque longo na tela inicial (passe `--direct` para confirmar a desinstalação direta) e verifica a remoção. |
| `screenshot` | `phone screenshot [path] [--base64]` | Salva uma captura de tela PNG no caminho informado ou em um caminho padrão, ou imprime os dados PNG codificados em base64 com `--base64`. |
| `browser` (`cdp`) | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | Inspeciona abas do navegador, imprime ou serve endpoints WebSocket, executa JavaScript, lê ou navega URLs, ou envia chamadas JSON-RPC brutas no Android Chrome/WebViews e na ponte WebKit Inspector do iOS 27+. `--protocol <webkit\|cdp>` e `--cdp-compat` aplicam-se apenas a `phone browser ws` (não é possível combinar `--protocol webkit` com `--cdp-compat`). No modo `--cloud`, apenas `ws` com `--device <id>` é suportado (URL WebSocket CDP do Cloud Android). |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | Renderiza (`--format compact\|markdown\|json\|mermaid`), roteia (`--to`, `--app`, `--from-title`, `--max-depth`), valida (`--strict`), remove PII e arestas de pontos brutos (`--out`, `--in-place`, `--drop-points`) ou grava (`--out`, `--steps`, `--interval-ms`, `--sanitize`, somente local) arquivos canônicos `app-map.json`. |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | Explora um app local via busca em largura (BFS) sem chaves de API de LLM, com lista de bloqueio de segurança e checkpoints atômicos (`0600`). Somente local. |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | Serve uma Live View local no navegador em `127.0.0.1` com sobreposições interativas de elementos, anéis animados de toque exclusivos do navegador, rastros direcionais de deslize e banner superior de ações para ações do navegador e da CLI/MCP local (capturas permanecem limpas), botão Stop de um clique, controles protegidos contra CSRF e comandos `phone` copiáveis. Somente local. |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | Grava passos de UI com carimbo de data/hora (`steps.json` `0600`) e quadros-chave PNG em um diretório privado `0700`, com `recording.mp4`, `audio.wav`, remoção de PII e `replay.sh` `0700` opcionais. Somente local (rejeita `--cloud`). Se um processo de gravação for encerrado à força no meio, use um novo diretório `--out` ou remova `.phone-record.lock` somente após confirmar que nenhum gravador está em execução. |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | Analisa offline um diretório do `phone record` ou um arquivo de vídeo avulso em Rust puro para detectar mudanças de cena e travamentos ou loops cíclicos de período 2 a 4, além de OCR local opcional com `tesseract`, transcrição de áudio local com Whisper (`PHONE_CLI_WHISPER_MODEL`) ou OCR de visão BYOK opcional (`--byok-url` com `https://` ou `http://` de loopback junto com `--byok-model` e `PHONE_CLI_API_KEY` ou `OPENAI_API_KEY`; zero chamadas de rede caso contrário). Somente local, somente CLI (rejeita `--cloud`). |
| `setup vision` (`vision`) | `phone setup vision [--model default\|ppocr-en\|ui-det\|all\|<id>] [--dir <path>] [--status] [--dry-run]` / `phone vision status [--dir <path>]` | Baixa e verifica por `SHA-256` modelos locais ONNX de OCR e detecção de UI opt-in sob licença `Apache-2.0` / `MIT` em `~/.cache/phone-cli/vision/` (`PHONE_CLI_VISION_DIR`), ou inspeciona a prontidão dos backends de visão local (`apple-vision`, `onnx-runtime`, `tesseract`, `contrast-ui-box`). |
| `android pair` | `phone android pair <host:port> (<code> \| --code-env <ENV_VAR>)` | Pareia a Depuração sem fio do Android via TLS 1.3 + Ed25519 SPAKE2 diretamente em Rust puro sem binário `adb` externo (também lê `PHONE_CLI_PAIRING_CODE`). |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | Imprime ou instala todos os 4 arquivos de skill de agente do `phone-cli` (`SKILL.md`, `onboarding.md`, `install.md`, `setup-prompt.md`). Quando `--agent` e `--target`/`--dir` são omitidos, detecta automaticamente os diretórios de agentes locais instalados (recorrendo a `.agents/skills/phone/SKILL.md` se nenhum existir) e informa todos os caminhos instalados. |
| `claim` | `phone claim [device] [--ttl-secs <1..86400> \| --ttl <1..86400>] [--holder <label>] [--pid <pid>] [--wait-secs <0..3600>] [--force]` | Reivindica uma concessão local exclusiva de driver único no dispositivo explícito ou único disponível (armazenada em `~/.phone-cli/leases.json`). Falha com `device_leased` informando o detentor atual, PID e TTL restante quando outro agente mantém o dispositivo, a menos que `--force` seja passado. |
| `release` | `phone release [device] [--token <token> \| --lease <token>] [--force]` | Libera uma concessão local ativa por `--token` ou global `--lease`, ou força a limpeza com um `<device>` explícito e `--force`. |
| `lease` | `phone lease <acquire\|renew\|release\|status> [device] [--ttl-secs <1..86400>] [--holder <label>] [--pid <pid>] [--token <token>] [--force]` | Adquire, renova, libera ou inspeciona concessões TTL exclusivas por dispositivo (`~/.phone-cli/leases.json`) com tokens de isolamento monotônicos e limpeza de PIDs mortos para coordenação multiagente. |
| `daemon` | `phone daemon <start [--idle-secs <0..86400>] [--foreground] \| stop \| status>` | Inicia, para ou inspeciona o daemon local persistente em um socket Unix exclusivo do proprietário (TCP em loopback com token Bearer no Windows) para chamadas CLI repetidas rápidas e canais aquecidos de Android Helper DEX. |
| `mcp` | `phone mcp [--http [<addr> \| --bind <addr> \| --port <n>]] [--bearer-token-env <ENV_VAR>]` / `phone mcp add [all\|claude\|cursor\|codex\|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]` | Inicia o servidor MCP JSON-RPC 2.0 via stdio ou Streamable HTTP em loopback localmente ou com `--cloud` (16 nomes de ferramentas: 15 listadas em `tools/list` mais o alias `phone_cdp`; em `--http`, passe no máximo um entre `<addr>`, `--bind <addr>` ou `--port <n>`; o controle de desktop macOS via HTTP exige `--bearer-token-env`), ou imprime configurações de cliente sem rede (`phone add-mcp` / `--print-config`). |

## Precisa de celulares autônomos ou em paralelo?

O modo local roda no seu próprio iPhone, dispositivo Android ou emulador sem conta e sem chave de modelo. Quando precisar de execuções autônomas, redefinições limpas ou celulares em paralelo, crie uma `LUSOR_API_KEY` em [app.lusor.ai](https://app.lusor.ai) e passe `--cloud` para executar os comandos de controle e o `phone mcp` em iPhones e Androids da Lusor Cloud. No modo `--cloud`, a inspeção de navegador suporta `phone --cloud --device <id> browser ws` (ou `cdp ws`) para Cloud Android, enquanto `tabs`, `eval`, `url` e `call` são somente locais; `map record`, `walk`, `live`, `record` e `watch` também são somente locais (use a Cloud Live View hospedada no painel da Lusor para Cloud Phones). O código-fonte está em [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli), a documentação do `phone-cli` em [docs.phone-cli.dev](https://docs.phone-cli.dev) e a documentação da Lusor Cloud em [docs.lusor.ai](https://docs.lusor.ai).

## Bom saber

- **Binários pré-compilados vs compilação do código-fonte.** Arquivos pré-compilados estão disponíveis para macOS (`arm64`, `x64`), Linux (`x64`) e Windows (`x64`). No Linux (`arm64`), compile a partir do código-fonte com Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).
- **iOS 27+ vs iOS mais antigo e simuladores.** iPhones reais com iOS 27+ funcionam por USB, Wi-Fi ou Tailscale sem Xcode e sem WebDriverAgent. iPhones anteriores ao iOS 27 (como iOS 26) e simuladores iOS/iPhone iniciados usam `phone wda` no macOS com Xcode, ou `--wda-url <url>` contra o runner `apps/ios-wda` da Lusor (que expõe `/state` e `/inputs/launch`, não o Appium WebDriverAgent padrão). `phone devices` também descobre e classifica simuladores iniciados de iPad, Apple TV, Apple Watch e Vision Pro no macOS.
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
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Base upstream do runner [`apps/ios-wda`](https://github.com/lusor-ai/lusor/tree/main/apps/ios-wda) da Lusor usado por `phone wda` e `--wda-url` em versões mais antigas do iOS e em iOS Simulators.
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Alternativa opcional `--wda-url` para versões mais antigas do iOS e simuladores iOS.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io). Servidor stdio JSON-RPC 2.0 exposto pelo `phone mcp`.

**Por que existe.** Agentes de programação já controlam bem terminais e navegadores, enquanto celulares reais ainda travam atrás de assinaturas do Xcode, loops frágeis de OCR e scripts descartáveis. O `phone-cli` coloca iPhones reais, dispositivos Android, simuladores e celulares em nuvem opcionais por trás de um único binário rápido, um único modelo de referências da árvore de acessibilidade e um único servidor MCP stdio.

## Patrocinadores

O `phone-cli` é patrocinado por:

- [Lusor](https://lusor.ai): Cloud iPhones e Cloud Androids gerenciados, proxies, replays ao vivo e escala hospedada para agentes de IA móveis.
- [BrowseApps](https://browseapps.sh): Diretório aberto de skills verificados de apps móveis e mapas interativos de apps.
- [Illusory](https://illusory.io): Proxies móveis e residenciais bare-metal para operações orientadas a dados.
- [ReqRouter](https://reqrouter.com): OpenRouter para proxies, com proxies residenciais e móveis para desenvolvedores.

Tem um iPhone parado, um Android sobrando ou um rack móvel? Inscreva-se para hospedar dispositivos reais para agentes de IA no [Lusor Earn](https://lusor.ai/earn).
