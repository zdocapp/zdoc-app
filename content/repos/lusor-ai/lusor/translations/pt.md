[![Lusor: Leve agentes para o celular. iPhones e Androids reais na nuvem. Código aberto.](.github/assets/lusor-readme-header.png)](https://youtu.be/lK5igqFrYGY)

<p align="center">
  <a href="https://trendshift.io/repositories/401314?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-401314" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/401314" alt="lusor-ai/lusor | Trendshift" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://youtu.be/lK5igqFrYGY"><strong>Assista ao vídeo do produto</strong></a>
</p>

<p align="center">
  <a href="https://docs.lusor.ai"><img src="https://badgen.net/badge/docs/docs.lusor.ai/111111" alt="Docs"></a>
  <a href="https://www.npmjs.com/package/@lusor/sdk"><img src="https://badgen.net/npm/v/@lusor/sdk?color=111111&label=%40lusor%2Fsdk" alt="@lusor/sdk on npm"></a>
  <a href="https://www.npmjs.com/package/lusor-ai"><img src="https://badgen.net/npm/v/lusor-ai?color=111111&label=lusor-ai" alt="lusor-ai on npm"></a>
  <a href="NOTICE"><img src="https://badgen.net/badge/license/MIT/111111" alt="MIT license"></a>
  <a href="https://github.com/lusor-ai/lusor"><img src="https://badgen.net/github/stars/lusor-ai/lusor?color=111111&label=stars" alt="GitHub stars"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://img.shields.io/badge/Follow%20on%20X-000000?style=for-the-badge&logo=x&logoColor=white" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://img.shields.io/badge/Join%20the%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Join the Discord"></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/lusor) | 
[English](https://zdoc.app/en/lusor-ai/lusor) | 
[Español](https://zdoc.app/es/lusor-ai/lusor) | 
[Français](https://zdoc.app/fr/lusor-ai/lusor) | 
[日本語](https://zdoc.app/ja/lusor-ai/lusor) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/lusor) | 
[Русский](https://zdoc.app/ru/lusor-ai/lusor) | 
[简体中文](README.zh-CN.md)

**Controle aplicativos reais de iPhone e Android pelo Claude, ChatGPT, Cursor, Codex, Grok, Hermes ou Pi, ou via código com `@lusor/sdk` e `npx lusor-ai`.** Simuladores testam os aplicativos que você constrói. O Lusor executa os aplicativos reais que as pessoas usam no dia a dia. Simuladores de iOS executam aplicativos compilados por você, sem instalações da App Store nem sessões autenticadas de consumidores; o Lusor faz scraping, crawling e interage com aplicativos reais de iOS e Android no seu próprio celular ou em um Lusor Phone na nuvem. Execute scripts determinísticos `phone.*` quando o fluxo for conhecido, recorra a um agente de IA quando as telas mudarem ou conecte o Playwright ao Chrome no Android via CDP.

| Comece com | Comando ou URL |
| --- | --- |
| CLI local | `npx lusor-ai` |
| MCP remoto | `https://mcp.lusor.ai/mcp` |
| Kits e App Skills | `npx skills add lusor-ai/lusor` |

- **CLI local para Android.** Execute `npx lusor-ai` via Wi-Fi (`adb connect` ou Depuração sem fio), `adb` via USB ou em um Android Emulator, sem Mac e sem conta Lusor.
- **CLI local para iPhone.** Executar `npx lusor-ai` localmente no iPhone requer um Mac com Xcode para rodar o runner Lusor WebDriverAgent por um túnel isolado (`--wda-url`), `iproxy` via USB ou em um iOS Simulator.
- **Pareamento de iPhone pessoal no iOS 27.** O app beta no TestFlight pareia um iPhone via Wi-Fi sem computador e exige uma conta Lusor. Do iOS 17 ao 26, faça o pareamento pelo Lusor for Mac.
- **Lusor Cloud Phones.** Celulares Android hospedados na nuvem ($40/mês por aparelho) dispensam hardware local e exigem conta e plano Lusor.
- **Lusor Earn (lista de espera do piloto).** Inscreva-se em [lusor.ai/earn](https://lusor.ai/earn) se quiser hospedar celulares reserva ou racks móveis no programa piloto. As ferramentas locais da CLI nunca cadastram um celular.
- **Gravações locais opcionais.** Execuções da CLI local só gravam vídeo quando você passa `--record`, salvando `recording.mp4` e `steps.json` na sua máquina.
- **Benchmark AndroidWorld.** A build de produção do Lusor de 9 de novembro de 2026 atingiu 116/116 no AndroidWorld no avaliador da Mobilerun e 114/116 no avaliador original do Google, com mediana de 48,2 s por tarefa e custo total de modelo de $2,95. Veja os [resultados do AndroidWorld](https://lusor.ai/benchmarks/androidworld). A CLI open-source e o runner local deste repositório não passaram por benchmark.

[Documentação](https://docs.lusor.ai) · [llms.txt](https://docs.lusor.ai/llms.txt) · [Earn](https://lusor.ai/earn) · [Como o Lusor se compara](#how-lusor-compares)

Dê uma estrela neste repositório para acompanhar os novos lançamentos.

## Configure com seu agente de IA (1 prompt)

Cole este prompt no Claude Code, Codex, Cursor, ChatGPT, Grok, Hermes, OpenCode ou Pi:

```text
Set up Lusor for my iPhone or Android. Read https://lusor.ai/agent-onboarding/SKILL.md, help me connect my phone locally or through Lusor MCP, then verify the connection by reading one screen in Settings. Ask before changing configuration or spending credits.
```

Guia completo: [onboarding.md](onboarding.md) · [lusor.ai/agent-onboarding/SKILL.md](https://lusor.ai/agent-onboarding/SKILL.md)

## Construído sobre o Pi

O Lusor roda sobre o runtime de agente de código [Pi](https://pi.dev) (`@earendil-works/pi-coding-agent`). Uma única camada estreita compartilhada (`InteractEngine`) conecta agentes de código, `@lusor/sdk` e `npx lusor-ai` a scripts determinísticos `phone.*`, referências geracionais de snapshot `{ ref, seq }` e drivers reais para Android e iPhone. Leia o artigo de arquitetura em [lusor.ai/blog/built-on-pi](https://lusor.ai/blog/built-on-pi).

```text
Coding agent / @lusor/sdk / npx lusor-ai
  -> Pi agent loop + InteractEngine narrow waist
  -> phone.* code + generational { ref, seq } snapshot refs
  -> Android driver (Wi-Fi, USB, Emulator) | iPhone driver (tunnel WDA, USB, Simulator)
  -> Or Lusor Cloud (hosted Android/iPhone, Vault, SMS/Mail, Lusor Internet)
```

## Início rápido no seu próprio celular (sem cadastro)

Execute o Lusor localmente em um celular real sem precisar de conta Lusor. O controle local funciona no Android via Wi-Fi (`adb connect` e Depuração sem fio), `adb` via USB e Android Emulators, e no iPhone via WebDriverAgent em túnel isolado (`--wda-url`, como um túnel CoreDevice criptografado ou encaminhamento loopback por SSH), `iproxy` via USB e iOS Simulators.

```bash
# 1. List connected Android phones and iPhone WDA runners
npx lusor-ai devices

# 2. Read an app screen as Markdown (no model key required)
npx lusor-ai scrape app://settings --formats markdown

# 3. Inspect a screen with generational { ref, seq } snapshot refs, then tap a ref
ID=$(npx lusor-ai interact app://settings --direct '[{"type":"state"}]' | jq -r .id)
npx lusor-ai interact --id "$ID" --direct '{"type":"tap","ref":"e2","seq":1}' --formats markdown
npx lusor-ai interact --id "$ID" --stop
```

Exemplo de saída de `npx lusor-ai devices`:

```json
[
  {
    "serial": "emulator-5554",
    "state": "device",
    "model": "sdk_gphone64_arm64",
    "product": "sdk_gphone64_arm64",
    "device": "emu64a"
  }
]
```

Exemplo de saída de `npx lusor-ai scrape app://settings --formats markdown`:

```json
{
  "status": "completed",
  "markdown": "# Settings\n- **Network & internet**: Mobile, Wi-Fi, hotspot\n- **Connected devices**: Bluetooth, pairing\n- **Apps**: Assistant, recent apps, default apps\n- **Battery**: 100%\n- **Display & touch**: Dark theme, font size, brightness",
  "metadata": {
    "url": "app://settings",
    "sourceURL": "app://settings",
    "title": "Settings",
    "app": "com.android.settings",
    "screensRead": 2,
    "reachedEnd": true,
    "durationMs": 4120
  },
  "error": null
}
```

### Adicione o Lusor ao seu agente de código

Instale todos os Lusor Kits e App Skills no seu agente de código com um único comando:

```bash
npx skills add lusor-ai/lusor
```

Conecte seus celulares a aplicativos de IA pelo servidor MCP do Lusor em `https://mcp.lusor.ai/mcp` (você entra com sua conta Lusor, de modo que o aplicativo de IA nunca vê uma chave), ou instale a extensão Pi sob licença MIT `@lusor/pi-phone-use` a partir de [`packages/pi`](packages/pi).

| Aplicativo | Adicionar Lusor |
| --- | --- |
| [Claude Code](https://docs.lusor.ai/connect/claude) | `claude mcp add --transport http lusor https://mcp.lusor.ai/mcp` |
| [Codex](https://docs.lusor.ai/connect/codex) | `codex mcp add lusor --url https://mcp.lusor.ai/mcp`, depois `codex mcp login lusor` |
| [Pi](https://docs.lusor.ai/connect/pi) | `pi mcp add lusor --url https://mcp.lusor.ai/mcp`, depois `pi mcp login lusor` (ou `@lusor/pi-phone-use`) |
| [Hermes](https://docs.lusor.ai/connect/hermes) | `hermes mcp add --url https://mcp.lusor.ai/mcp --auth oauth lusor` |
| [Cursor](https://docs.lusor.ai/connect/cursor) | [Adicionar Lusor ao Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=lusor&config=eyJ1cmwiOiJodHRwczovL21jcC5sdXNvci5haS9tY3AifQ==) |
| [Claude](https://docs.lusor.ai/connect/claude), [ChatGPT](https://docs.lusor.ai/connect/chatgpt), [Grok](https://docs.lusor.ai/connect/grok) | Adicione um conector personalizado com `https://mcp.lusor.ai/mcp` |

Para agentes de código que leem a documentação diretamente, aponte-os para [docs.lusor.ai/llms.txt](https://docs.lusor.ai/llms.txt) e [Documentação para agentes de IA](https://docs.lusor.ai/connect/for-agents).

---

## Lusor Kits e App Skills

Este repositório separa o conhecimento de automação móvel em duas camadas sob licença MIT:

- **App Skills ([`skills/`](skills)).** Manuais compactos de navegação por aplicativo que ensinam a um agente onde ficam os controles, quais etapas funcionam e quais armadilhas evitar em um determinado app.
- **Lusor Kits ([`kits/`](kits)).** Tarefas executáveis orientadas a resultado que combinam scripts determinísticos `phone.*`, fallback para o agente Pi quando as telas divergem, capacidades e pontos de pausa declarados, um JSON Schema (`output.schema.json`) e saída verificada em celular real (`sample-output.json`).

### Kits disponíveis

| Kit | Capacidades | Ponto de pausa | O que retorna |
| --- | --- | --- | --- |
| [`mobile-qa-checkout`](kits/mobile-qa-checkout) | `read`, `act` | Para na tela Checkout Overview antes de tocar em Finish, salvo solicitação explícita | Itens do pedido, subtotal, impostos, total do pedido, `finishVisible` e `finishTapped` |
| [`amazon-price-compare`](kits/amazon-price-compare) | `read` | Somente leitura; nunca adiciona ao carrinho nem faz pedidos, salvo solicitação explícita | Preço da Buy Box, preço de tabela, avaliação, número de avaliações e ofertas Novo/Usado ranqueadas |
| [`airbnb-stay-finder`](kits/airbnb-stay-finder) | `read` | Somente leitura; nunca reserva nem envia mensagens a anfitriões, salvo solicitação explícita | Hospedagens ranqueadas abaixo de um teto de diária, comparando total exibido e preço por noite |
| [`tiktok-video-research`](kits/tiktok-video-research) | `read` | Somente leitura; nunca curte, comenta nem segue, salvo solicitação explícita | Nome de exibição do criador, legenda, métricas de engajamento, indicador de conteúdo patrocinado e conclusões estruturadas |
| [`social-trend-to-mobile-action`](kits/social-trend-to-mobile-action) | `read`, `act` | Inspeção de perfil somente leitura; nunca se inscreve, segue, curte, comenta nem envia DMs, salvo solicitação explícita | Descoberta ranqueada de vídeos via `/v1/search`, seleção do principal criador e detalhes nativos do canal/perfil (`writeActionExecuted: false`) |
| [`authenticated-purchase`](kits/authenticated-purchase) | `read`, `act`, `transact` | Ponto de aprovação humana orientado por prompt (`awaiting_human`) antes de fechar o pedido, com verificação de `MAX_TOTAL_USD` no runner antes de enviar `approve`; segredos do Vault nunca chegam ao modelo | Resumo do recibo, preço do item, impostos, total, status de aprovação e referência da gravação |

### Execução graduada com `@lusor/sdk` 2.1.0

Comece rápido com código determinístico `phone.*` e referências geracionais de snapshot `{ ref, seq }`. Quando uma tela muda no meio de uma etapa, `StaleRefError` interrompe o toque obsoleto para que seu script releia `phone.snapshot()`. Se o layout mudar além do que o script trata, transfira a sessão ativa diretamente para o agente Pi no mesmo ID de tarefa.

```ts
import Lusor from "@lusor/sdk";

const lusor = new Lusor({ apiKey: process.env.LUSOR_API_KEY! });

const checkoutSchema = {
  type: "object",
  properties: {
    status: { type: "string" },
    itemTotalUsd: { type: "number" },
    taxUsd: { type: "number" },
    totalUsd: { type: "number" },
    finishVisible: { type: "boolean" },
    finishTapped: { type: "boolean" },
  },
  required: ["status", "itemTotalUsd", "taxUsd", "totalUsd", "finishVisible", "finishTapped"],
};

const code = `
  const labelOf = (el) => String(el.text || el.desc || "");
  async function tapRef(pattern) {
    const snap = await phone.snapshot();
    const target = snap.elements.find((el) => pattern.test(labelOf(el)));
    if (!target?.ref) throw new Error("Missing element: " + pattern);
    try {
      await phone.tap({ ref: target.ref, seq: snap.seq });
    } catch (err) {
      if (!String(err?.message ?? "").startsWith("StaleRefError:")) throw err;
      const fresh = await phone.snapshot();
      const updated = fresh.elements.find((el) => pattern.test(labelOf(el)));
      if (!updated?.ref) throw err;
      await phone.tap({ ref: updated.ref, seq: fresh.seq });
    }
  }
  await tapRef(/add to cart/i);
  await tapRef(/cart/i);
  await tapRef(/checkout/i);
  const overview = await phone.snapshot();
  const finishVisible = overview.elements.some((el) => /finish/i.test(labelOf(el)));
  return JSON.stringify({ status: finishVisible ? "passed_to_overview" : "failed", finishVisible, finishTapped: false });
`;

const turn = await lusor.interact("app://com.swaglabsmobileapp", {
  freshLaunch: true,
  code,
  formats: ["markdown"],
});

try {
  let scriptResult: { status?: string } | null = null;
  if (typeof turn.output === "string") {
    try {
      scriptResult = JSON.parse(turn.output) as { status?: string };
    } catch {
      scriptResult = null;
    }
  }

  if (!turn.success || turn.status !== "completed" || scriptResult?.status !== "passed_to_overview") {
    const fallback = await lusor.interact(turn.id, {
      prompt: "Continue to Checkout Overview, read item totals and tax, and stop before tapping Finish.",
      formats: [{ type: "json", schema: checkoutSchema }],
    });
    console.log(fallback.data?.json);
  } else {
    console.log(scriptResult);
  }
} finally {
  await lusor.stopInteraction(turn.id).catch(() => undefined);
}
```

Saída verificada do runner completo do Kit [`mobile-qa-checkout`](kits/mobile-qa-checkout), que preenche os dados de checkout do Swag Labs antes de chegar à tela Overview, em [`kits/mobile-qa-checkout/sample-output.json`](kits/mobile-qa-checkout/sample-output.json):

```json
{
  "status": "passed_to_overview",
  "app": "com.swaglabsmobileapp",
  "items": [
    {
      "name": "Sauce Labs Backpack",
      "unitPriceUsd": 29.99,
      "quantity": 1
    },
    {
      "name": "Sauce Labs Bike Light",
      "unitPriceUsd": 9.99,
      "quantity": 1
    }
  ],
  "itemTotalUsd": 39.98,
  "taxUsd": 3.2,
  "totalUsd": 43.18,
  "finishVisible": true,
  "finishTapped": false,
  "fallbackUsed": false
}
```

---

## Mais demonstrações em celulares reais

Estes clipes editados de iPhone combinam trechos sanitizados dos passos originais com exemplos separados de saída de Kits. Executar localmente com `--record` salva o rastro de ações em `steps.json` ao lado de `recording.mp4`.

### Pesquisa de marketing para startups no TikTok

O Lusor pesquisa dicas de marketing para startups no TikTok e assiste a um vídeo.

https://github.com/user-attachments/assets/9ab62e8a-730e-4e4d-b339-a67a0677f424

[Runner do Kit](kits/tiktok-video-research/run.ts) · [Exemplo de saída do Kit](kits/tiktok-video-research/sample-output.json) · [Passos sanitizados da execução](kits/tiktok-video-research/sample-steps.json)

### Busca de hospedagens no Airbnb em Alfama, Lisboa

O Lusor busca hospedagens no Airbnb em Alfama, Lisboa, com limite de $180 por noite em velocidade 4x. O exemplo separado do Kit usa um limite de $120.

https://github.com/user-attachments/assets/d912aba7-9e8c-4021-989f-c1b9d491700b

[Runner do Kit](kits/airbnb-stay-finder/run.ts) · [Exemplo de saída do Kit](kits/airbnb-stay-finder/sample-output.json) · [Passos sanitizados da execução](kits/airbnb-stay-finder/sample-steps.json)

---

## Por que escolher o Lusor

- **116/116 no AndroidWorld.** Benchmark do Google Research com 116 tarefas em 20 aplicativos Android, avaliado no fork da Mobilerun do avaliador oficial. Esse resultado foi medido na build de produção do Lusor em 9 de novembro de 2026; a CLI open-source e o runner local deste repositório não passaram por benchmark. [Resultados](https://lusor.ai/benchmarks/androidworld)
- **Mediana de 48,2 s por tarefa e custo total de modelo de $2,95 para todas as 116 tarefas.** Custo de modelo medido em toda a execução de produção de 9 de novembro de 2026, incluindo verificações auxiliares.
- **Cache de prompt amigável a prefixos.** A elisão de contexto em blocos fixos mantém as 2 leituras de UI mais recentes e a captura de tela mais recente por inteiro, enquanto compacta blocos mais antigos (8 leituras de UI ou 2 capturas de tela por vez) em resumos de texto curtos, mantendo os caches de prompt do modelo aquecidos em execuções longas.
- **Transferência para humanos e isolamento de segredos no Vault.** Os agentes pausam de forma limpa via `request_human` para decisões ambíguas e `request_secret` para senhas ou códigos 2FA. Em sessões do Lusor Cloud, `secrets` salvos no Lusor Vault e no 1Password são digitados diretamente nos campos do celular via `type_secret`, sem entrar no contexto do modelo.
- **Zero telemetria local.** `npx lusor-ai` e `@lusor/local` são distribuídos sem SDK de analytics, beacons de uso ou chamadas de retorno em segundo plano. Execuções locais de tarefas falam apenas com o celular conectado e com o seu próprio provedor de modelo; outras chamadas de rede externas ocorrem somente quando você instala skills explicitamente ou opta por `--cloud`.
- **Seu celular ou um celular na nuvem.** Execute no seu próprio Android ou iPhone, ou provisione Lusor Phones hospedados na nuvem.
- **Scripts determinísticos com fallback de agente.** Use turnos de código `phone.*` com referências geracionais `{ ref, seq }` quando as telas forem previsíveis e escale para um turno do agente Pi quando o aplicativo divergir.
- **Sete aplicativos de IA, uma única configuração.** Conecte Claude, ChatGPT, Cursor, Codex, Grok, Hermes ou Pi via MCP, ou instale Kits e App Skills com `npx skills add lusor-ai/lusor`.

---

## Como o Lusor se compara

| Framework | Árvore nativa Android + iOS (sem dependência do Mirroring) | Agente Pi + scripts `phone.*` + `{ ref, seq }` | Scraping estruturado de apps (`scrape`/`crawl`/`map`) e vídeo | Loop com cache de prompt, `request_human` e Vault | Zero telemetria local | Celulares reais na nuvem + proxies/SMS/Mail |
| --- | --- | --- | --- | --- | --- | --- |
| **Lusor** | ✓ Árvores de UI nativas no Android (`adb` Wi-Fi, USB, Emulator) e no iOS (túnel WDA, USB, Simulator), além de pareamento Wi-Fi no iOS 27. | ✓ Runtime Pi + `codemode`, scripts planos `phone.*` e refs geracionais `{ ref, seq }` (`StaleRefError`) no Android e no iOS. | ✓ `scrape`, `crawl` e `--formats video` locais (ReplayKit H.264 no iOS + áudio do app; clipes no Android). A nuvem adiciona `map` e `search()` em vídeo. | ✓ Elisão de contexto em blocos fixos para caches de prompt, pausas `request_human` / `request_secret` e isolamento via Vault / 1Password `type_secret` na nuvem. | ✓ Sem SDK de analytics nem beacons de retorno em `npx lusor-ai` ou `@lusor/local`. | ✓ Frotas hospedadas de Android e iPhone, IPs geográficos/rotativos/estáticos e SOCKS5 BYOP, números SMS reais dos EUA e Agent Mail. |
| **`phone-harness`** | Parcial. Android via `adb`; o iPhone local depende do iPhone Mirroring do macOS ou do experimental BetterMirroring via AirPlay/Bluetooth com OCR/capturas de tela. | ✗ CLI auxiliar em Python (`screenshot()`, `tap()`, `find_text()`) controlada por agentes externos; sem runtime de agente nem refs geracionais `{ ref, seq }`. | ✗ Apenas captura de tela e leituras por OCR/visão; sem `scrape`, `crawl`, `map` ou extração de vídeo/áudio. | ✗ Sem loop de elisão para cache de prompt, protocolo de pausa `request_human` / `request_secret` ou Vault isolado de credenciais. | ✗ Telemetria de analytics de produto na CLI habilitada por padrão, com opção de desativação (`DO_NOT_TRACK=1` desativa; chamadas à nuvem enviam `X-Install-Id`). | Parcial. Emuladores Android e iPhones hospedados na nuvem com eSIM opcional; sem Agent Mail nem roteamento de proxy por celular integrado. |
| **Glasshand** | ✗ API proprietária de aluguel de iPhone e Mac hospedados, controlada via HTTPS REST, WebSocket de controle e capturas JPEG (sem Android, sem driver local open-source). | ✗ API de aluguel de dispositivos para agentes externos via HTTPS REST e WebSocket; sem runtime de agente embutido, scripts determinísticos `phone.*` ou refs `{ ref, seq }`. | ✗ Controle de dispositivo hospedado e API de capturas JPEG; sem `scrape`, `crawl`, `map` ou captura de vídeo. | ✗ Sem loop de agente, elisão de cache de prompt, ferramenta de pausa `request_human` ou Vault isolado de credenciais. | ✗ Apenas serviço hospedado proprietário; sem CLI local open-source. | Parcial. iPhones e Macs dedicados hospedados com eSIM/SMS opcional; sem Cloud Android, Agent Mail ou roteamento de proxy por celular. |
| **Callstack `agent-device`** | ✓ Árvores de acessibilidade nativas em dispositivos, emuladores e simuladores Android e iOS. | Parcial. Traz refs `@e2`, diffs `--settle` e replays `.ad` / Maestro YAML via CLI, MCP e API Node; sem runtime de agente nem verificações geracionais de `seq`. | Parcial. Suporta gravação de vídeo da sessão (`record` / `--record-video`); sem `scrape`, `crawl`, `map` ou extração estruturada de dados de apps. | ✗ Apenas camada de driver de dispositivo; sem loop de agente, elisão de cache de prompt, `request_human` ou Vault. | ✓ CLI local open-source, servidor MCP e cliente Node sem telemetria de uso integrada. | Parcial. Plugins diretos de provedores terceiros (como TestMu AI) suportam dispositivos reais e virtuais hospedados, enquanto o DeviceRouter (acesso antecipado) roteia simuladores e emuladores virtuais; sem proxies, SMS ou Mail integrados. |
| **Mobilerun (`droidrun/mobilerun`)** | ✓ Drivers nativos para Android (serviço de acessibilidade Portal) e iOS. | Parcial. Extensões personalizadas em Python (`@tool`), `phone.tap_text()` / `agent.do()` e replay de macros JSONL por impressão digital de tela com transferência para agente; sem runtime Pi, REPL codemode ou refs `{ ref, seq }`. | Parcial. Extração Pydantic `output_schema=` baseada em prompt; sem `scrape`, `crawl`, `map` ou captura de vídeo. | Parcial. `mobilerun-agents` v0.2.5 mantém telas recentes em cache em provedores sem marcadores (Claude excluído) e adiciona pausas `request_user_action` para CAPTCHA e mascaramento de credenciais, sem elisão de tela em blocos fixos nem entrada de `request_secret` no dispositivo. | ✗ Telemetria de uso habilitada por padrão, com opção de desativação (`DO_NOT_TRACK=1` desativa). | Parcial. Frotas hospedadas Cloud Android e iOS, proxies Connect gerenciados e SOCKS5 BYO (com `smartIp`) e `Mailboxes`; sem números SMS reais dos EUA integrados. |
| **Mobile Next `mobile-mcp`** | ✓ Árvores de acessibilidade e capturas de tela nativas no Android (`adb`) e no iOS (`WDA` / `simctl`). | ✗ Servidor MCP enxuto com cliques por coordenadas e refs de elementos; sem runtime de agente, SDK de scripts determinístico ou verificações geracionais de `seq`. | Parcial. Gravações de tela salvas (`mobile_start_screen_recording`), logs e relatórios de falha; sem `scrape`, `crawl`, `map` ou extração estruturada de dados de apps. | ✗ Ponte MCP de dispositivo sem estado; sem loop de agente, elisão de cache de prompt, `request_human` ou Vault. | ✗ Coleta telemetria de uso anônima por padrão (desative via `MOBILEMCP_DISABLE_TELEMETRY=1` ou `DO_NOT_TRACK=1`). | Parcial. O Mobile Next Cloud opcional oferece dispositivos iOS e Android reais hospedados; sem proxies por celular, SMS ou Agent Mail integrados. |
| **Midscene.js** | ✗ Controle apenas por visão e capturas de tela no Android e no iOS; dispensa árvores de acessibilidade e seletores por design. | ✗ Runner E2E de visão em YAML e JavaScript (`act`, `tap`, `query`); sem runtime Pi, scripts `phone.*` ou refs `{ ref, seq }`. | Parcial. `query()` lê apenas uma tela visível; sem `scrape`, `crawl`, `map` ou captura de vídeo. | ✗ Runner de testes E2E sem elisão de cache de prompt em blocos fixos, `request_human` ou isolamento via Vault. | ✓ Runner local open-source que chama o modelo de visão que você configurou. | ✗ Apenas dispositivos e emuladores locais; sem frota de celulares hospedados na nuvem, proxies, SMS ou Mail. |
| **Minitap `mobile-use`** | Parcial. O setup local suporta dispositivos e emuladores Android (incluindo seu quickstart Docker exclusivo para Android) e simuladores iOS via `fb-idb` no macOS, mas não iPhones reais locais. | ✗ Loop de agente em linguagem natural com Python LangGraph; sem SDK determinístico `phone.*` ou refs `{ ref, seq }`. | Parcial. Saída JSON baseada em prompt via `--output-description`; sem `scrape`, `crawl`, `map` ou captura de vídeo. | ✗ Sem elisão de cache de prompt em blocos fixos, fluxo de pausa `request_human` / `request_secret` ou isolamento via Vault. | ✗ Distribui telemetria de uso com opção de desativação (`MOBILE_USE_TELEMETRY_ENABLED=false` desativa). | Parcial. Dispositivos hospedados na nuvem opcionais; sem Agent Mail integrado nem suíte de proxy e SMS por celular. |

Use `agent-device` ou Midscene.js quando seu foco principal for QA e testes E2E de aplicativos próprios, `mobile-mcp` para uma ponte MCP mínima de dispositivo, ou Glasshand quando você só precisar de um Mac ou iPhone alugado via HTTP. Use o Lusor quando quiser um agente Pi em ciclo fechado com elisão de cache de prompt, scripts determinísticos `phone.*` com refs geracionais, scraping estruturado de apps e leitura de vídeo, transferência para humanos isolada via Vault, zero telemetria local e celulares reais na nuvem opcionais na mesma stack.

---

## Recursos do Lusor Cloud

O Lusor Cloud ([app.lusor.ai](https://app.lusor.ai)) opera frotas hospedadas de Android e iPhone, celulares pessoais pareados e a API completa do Lusor.

| Recurso | O que está disponível |
| --- | --- |
| [**Vault e `secrets` do 1Password**](https://docs.lusor.ai/agents/answer-the-agent#use-saved-secrets) | Salve credenciais do workspace no Lusor Vault ou conecte uma conta de serviço do 1Password. Passe os nomes dos segredos em `secrets` (por exemplo `["amazon.email", "amazon.password"]`), e o Lusor digita senhas e códigos de uso único diretamente no campo do celular, sem que os valores entrem no contexto do modelo. |
| [**Números de SMS e Agent Mail**](https://docs.lusor.ai/phones/phone-numbers-and-email) | Números de entrada dos EUA reais não-VoIP (`real_sim`), números `voip` e caixas de entrada do Agent Mail. Leia SMS e e-mails recebidos pela API do workspace. |
| [**Lusor Internet e GPS**](https://docs.lusor.ai/phones/internet-and-static-ip) | IP de saída por aparelho filtrável por país, estado, cidade, rede residencial ou móvel e ASN. Suporta IPs rotativos (sob demanda ou agendados), IPs estáticos persistentes, proxies SOCKS5 próprios configurados no app Lusor e controle de [localização GPS e fuso horário](https://docs.lusor.ai/phones/location-and-timezone). |
| [**Live View, gravações e `awaiting_human`**](https://docs.lusor.ai/phones/live-view) | Abra links `liveViewUrl` somente visualização nas execuções quando disponíveis para seu plano e dispositivo. A API de stream WebRTC vinculada se aplica a celulares pareados pelo usuário; celulares hospedados com chaves de API retornam `403` no endpoint bruto de stream WebRTC. Reproduza gravações de vídeo e linhas do tempo de ações e pause execuções em `awaiting_human` (`hitl_requested`) até um humano responder via `session.answer()` ou pelo app Lusor. |
| [**Limites de gasto e recusa de senha do aparelho**](https://docs.lusor.ai/billing/credits-and-minutes) | Defina `maxCredits` em execuções `agent()` para limitar o gasto total entre IA, minutos de celular na nuvem e gravações (`stopReason: "credit_limit_reached"`). Solicitações de senha de bloqueio e Face ID são recusadas automaticamente e nunca preenchidas (`passcode_prompt` e `haltOnInterruption`). |
| [**API de dados de apps e Agentes**](https://docs.lusor.ai/core/overview) | Chamadas únicas `agent()`, `scrape()`, `map()`, `crawl()`, `interact()` (turnos de código, diretos ou por prompt), saída estruturada em JSON Schema e agentes nomeados persistentes. O `search()` em apps de vídeo está disponível em workspaces habilitados; workspaces sem acesso recebem `unsupported_format`. |
| [**Lusor Phones e pareamento pessoal**](https://docs.lusor.ai/help/lusor-phones) | Instâncias hospedadas Cloud Android e Cloud iPhone, além de pareamento pessoal de iPhone pelo app beta no TestFlight (iOS 17+, sem computador no iOS 27, ou Lusor for Mac no iOS 17 a 26) e pareamento pessoal de Android pelo Lusor Launcher. |
- Lista de espera do [Lusor Earn](https://lusor.ai/earn) para hospedar celulares reserva, racks móveis e a integração white-label disponível em breve

### Início rápido do Cloud SDK

Crie uma chave de API em [app.lusor.ai](https://app.lusor.ai) em **API keys**, conecte um celular em **Phones** e instale `@lusor/sdk`:

```bash
npm install @lusor/sdk
export LUSOR_API_KEY="lusor_..."
```

```ts
import Lusor from "@lusor/sdk";

const lusor = new Lusor({ apiKey: process.env.LUSOR_API_KEY! });

const task = await lusor.agent({
  prompt: "Open Settings, open About, and read the OS version and model.",
  maxCredits: 100,
  schema: {
    type: "object",
    properties: {
      version: { type: "string" },
      model: { type: "string" },
    },
    required: ["version", "model"],
  },
});

console.log(task.status, task.data, task.recordingUrl);
```

<details>
<summary>O mesmo com curl</summary>

```bash
# 1. Start a task on your workspace phone
TASK_ID=$(curl -sS https://api.lusor.ai/v1/agent \
  -H "X-Api-Key: $LUSOR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Open Settings, open About, and read the OS version and model.",
    "maxCredits": 100
  }' | jq -r .id)

# 2. Read the task status and output
curl -sS "https://api.lusor.ai/v1/agent/$TASK_ID" \
  -H "X-Api-Key: $LUSOR_API_KEY"
```

</details>

Consulte [`packages/sdk/README.md`](packages/sdk/README.md) para `scrape()`, `map()`, `crawl()`, `interact()`, `lusor.device(id)`, agentes nomeados persistentes (`agents.create` e `agents.turns.create`) e `secrets` do Vault em `phone.sessions.create()`. Projetos npm executáveis estão em [`examples`](examples) e [`kits`](kits).

---

## De qual Lusor eu preciso?

| Você quer | Use | Comece aqui |
| --- | --- | --- |
| Rodar localmente no seu Android ou iPhone com sua própria chave de modelo e sem conta Lusor | `npx lusor-ai` e Lusor Local neste repositório | [Início rápido no seu próprio celular](#quickstart-on-your-own-phone-no-signup) |
| Rodar tarefas repetíveis com código determinístico `phone.*` e fallback para o agente Pi | Lusor Kits e `@lusor/sdk` 2.1.0 | [Lusor Kits e App Skills](#lusor-kits-and-app-skills) |
| Delegar tarefas a um agente no seu próprio iPhone | App Lusor para iPhone no TestFlight (iOS 17+, sem computador no iOS 27, Lusor for Mac no iOS 17 a 26) | [Entrar no beta do TestFlight](https://testflight.apple.com/join/uk1zgamU) · [Instalar o app de iPhone](https://docs.lusor.ai/help/install-the-iphone-app) · [Conectar seu iPhone](https://docs.lusor.ai/help/connect-your-iphone) |
| Delegar tarefas a um agente no seu próprio Android | Lusor Launcher no celular | [Conectar seu celular Android](https://docs.lusor.ai/help/connect-your-android) |
| Provisionar celulares hospedados na nuvem com Vault, SMS/Mail e Lusor Internet | Lusor Cloud em [app.lusor.ai](https://app.lusor.ai) | [Recursos do Lusor Cloud](#lusor-cloud-capabilities) |
| Usar seus celulares pelo Claude, ChatGPT, Cursor, Codex, Grok, Hermes ou Pi | Servidor MCP do Lusor ou `@lusor/pi-phone-use` | [Adicione o Lusor ao seu agente de código](#add-lusor-to-your-coding-agent) |

## Código aberto e Lusor Cloud

| Área | Aberto neste repositório (MIT, BSD-3-Clause) | Lusor Cloud ([app.lusor.ai](https://app.lusor.ai)) |
| --- | --- | --- |
| CLI, SDKs e Kits | CLI `npx lusor-ai` (MIT), `@lusor/sdk` (MIT), SDK Python `lusor` (MIT), `@lusor/pi-phone-use` (MIT), `kits/` (MIT), `skills/` (MIT), `examples/` (MIT) | API hospedada do Lusor e servidor MCP |
| Conexões de celular | Android local via Wi-Fi (`adb connect` e Depuração sem fio), `adb` via USB e Android Emulators; iPhone local via WDA em túnel isolado (`--wda-url`), `iproxy` via USB e iOS Simulators; cliente `--cloud` | Frotas hospedadas Cloud Android e Cloud iPhone, além de pareamento sem Xcode pelo app iPhone no TestFlight, Lusor for Mac e Lusor Launcher |
| Leitura de tela e crawl | Leituras locais da árvore de UI (`--read tree`), BYOK `--read hybrid` e `--read screen`, crawl multipágina no Android (`packages/local`) e padrões públicos neutros de verificação de tela | Leitura híbrida otimizada de tela, índice de apps `map` e `search` em apps de vídeo |
| Vídeo e gravações | `recording.mp4` e `steps.json` locais (`--record`), streams ReplayKit H.264 e áudio do app no iPhone e `scrape`, `crawl` e `interact --formats video` BYOK em um único aparelho | WebRTC Live View hospedado, replays de vídeo hospedados e scraping de vídeo em tempo real em escala com múltiplos celulares |
| Segredos, mensagens e rede | Chrome Playwright CDP local (`lusor browser`), Herdr Mod e Layout e painéis de celular Rex (`lusor rex`) | Lusor Vault e `secrets` do 1Password, números SMS dos EUA reais não-VoIP, caixas Agent Mail, Lusor Internet (geo, rotativos, IPs persistentes, SOCKS5 próprio), controle de GPS, `maxCredits` e cobrança por workspace |

---

## Execute localmente no seu celular (Android ou iPhone)

O Lusor Local executa o agente, faz scrape, crawl e roda turnos `interact` no seu próprio celular a partir do seu computador. Ele chama o provedor de modelo configurado com sua própria chave de API e não exige conta Lusor.

Requisitos:

- **Runtime.** Node 22.19 ou superior, ou [Bun](https://bun.sh). Com Bun, execute `bunx --bun lusor-ai`. Para instalar o comando `lusor` globalmente, execute `npm install -g lusor-ai`.
- **Android.** `adb` no seu `PATH` e um celular Android via Wi-Fi (`adb connect` ou Depuração sem fio), `adb` via USB ou um Android Emulator.
- **iPhone.** Um Mac com Xcode rodando o runner Lusor WebDriverAgent em [`apps/ios-wda`](apps/ios-wda) por um túnel isolado (`--wda-url`, como túnel CoreDevice criptografado ou encaminhamento loopback por SSH), `iproxy` via USB ou um iOS Simulator.
- **Chave de modelo para execuções de agente.** Necessária para `run` e `interact --prompt`. O modelo padrão é `deepseek/deepseek-flash` (`DEEPSEEK_API_KEY`). Passe `--model` para outro provedor, como `anthropic/claude-sonnet-4-6` com `ANTHROPIC_API_KEY`.

```bash
export DEEPSEEK_API_KEY="sk-..."

# Run an agent task and record recording.mp4 and steps.json locally
npx lusor-ai run "Open Settings and tell me which Android version this phone runs." --record

# Send screenshots and the UI tree to your own vision model
export ANTHROPIC_API_KEY="sk-ant-..."
npx lusor-ai run "Which colour is the Settings icon?" --read hybrid --model anthropic/claude-sonnet-4-6

# Read an app page as Markdown with a saved screenshot
npx lusor-ai scrape app://settings --read hybrid --formats markdown,screenshot

# Crawl Settings and the pages its first two rows open
npx lusor-ai crawl app://settings --limit 3

# Watch five TikTok videos with your own vision model and Whisper-compatible transcriber
export OPENAI_API_KEY="sk-..."
npx lusor-ai crawl app://tiktok --formats video --limit 5

# Forward Chrome DevTools Protocol on an Android phone for Playwright
npx lusor-ai browser

# Keep the forward on a fixed local port instead of an ephemeral port
npx lusor-ai browser --port 9222
```

`devices` imprime um array JSON de celulares conectados, ou `[]` quando nenhum está conectado. Quando o `adb` está ausente e nenhum runner de iPhone responde, imprime um erro estruturado e sai com código 2. `run`, `scrape`, `crawl` e `interact` imprimem cada um um objeto JSON e saem com código 0 em caso de conclusão, 1 em falha e 2 em recusa antes da execução. Omita `--device` quando houver apenas um celular conectado. Consulte [`packages/cli/README.md`](packages/cli/README.md) para todas as flags, opções de scraping de vídeo, turnos locais `interact --code` e `--direct`, e painéis ao vivo `lusor rex` no macOS.

Execuções locais só gravam vídeo quando você passa `--record`, salvando `recording.mp4` e `steps.json` em `./lusor-artifacts/sessions/<session id>/` (ou `--artifacts <dir>`). Os arquivos de gravação permanecem na sua máquina e nunca são enviados ao Lusor, enquanto os provedores de modelo, visão e transcrição configurados por você recebem o conteúdo de tela, os quadros de vídeo e o áudio do app que você optar por enviar.

### iPhone e iOS Simulator

O Lusor Local controla um iPhone ou iOS Simulator por meio do runner Lusor WebDriverAgent em [`apps/ios-wda`](apps/ios-wda).

1. Em um Mac com Xcode, compile o runner usando os comandos em [`apps/ios-wda/README.md`](apps/ios-wda/README.md) e inicie-o com `xcodebuild test-without-building`.
2. Acesse o runner por um túnel isolado (túnel CoreDevice criptografado ou encaminhamento loopback por SSH), via USB com `iproxy 8100 8100` (do libimobiledevice) ou diretamente em `http://127.0.0.1:8100` para um iOS Simulator. Vínculos em redes Wi-Fi LAN compartilhadas são recusados.
3. Passe `--wda-url` ou exporte `LUSOR_WDA_URL`:

```bash
export LUSOR_WDA_URL=http://127.0.0.1:8100
npx lusor-ai devices --wda-url "$LUSOR_WDA_URL"
npx lusor-ai run "Open Settings and turn on dark mode" --wda-url "$LUSOR_WDA_URL" --record
npx lusor-ai scrape app://settings
```

Quando nem a flag nem a variável de ambiente estão definidas, os comandos locais sondam `http://127.0.0.1:8100`. Para gravações no iPhone e `--formats video` via `iproxy`, encaminhe as portas 9300, 9301 e 9302 junto com a 8100 e mantenha o `ffmpeg` no seu `PATH`. O ReplayKit Broadcast transporta o áudio do app enquanto o aplicativo reproduz som; clipes de vídeo no Android contêm apenas vídeo.

### Executar a partir de um clone

Instale com [Bun](https://bun.sh) e execute `src/lusor-local.ts` a partir de `apps/agent-service`:

```bash
git clone https://github.com/lusor-ai/lusor.git
cd lusor
(cd packages/local && bun install) && (cd apps/agent-service && bun install)
cd apps/agent-service

bun run src/lusor-local.ts devices
bun run src/lusor-local.ts run "Open Settings and tell me which Android version this phone runs."
bun run src/lusor-local.ts crawl app://settings --limit 3
```

Consulte [`apps/agent-service/README.md`](apps/agent-service/README.md) para incorporar `runLocal` e configurar modelos personalizados em [`config.toml`](apps/agent-service/config.toml).

### CLI nativa em Rust e crates

O workspace Rust em `crates/` distribui três pacotes MIT: [`crates/lusor-format`](crates/lusor-format) (formatador de tela com suporte a `wasm32-unknown-unknown`), [`crates/lusor-drivers`](crates/lusor-drivers) (drivers locais determinísticos Android `adb` e iPhone WebDriverAgent em loopback, além do motor de interação por snapshots geracionais) e [`crates/lusor-cli`](crates/lusor-cli) (um binário `lusor` autônomo de 3,75 MiB após strip em builds release, com inicialização a frio de 1,17 ms). O controle Android funciona via Wi-Fi (`adb connect` e Depuração sem fio), `adb` via USB e Android Emulators. O controle de iPhone se conecta ao Lusor WebDriverAgent via loopback (`http://127.0.0.1:8100`) por túnel isolado (`--wda-url`), `iproxy` via USB ou iOS Simulator.

```bash
git clone https://github.com/lusor-ai/lusor.git
cd lusor/crates
cargo build --release -p lusor-cli
cargo install --path lusor-cli

lusor --version
lusor devices
lusor doctor
lusor interact --direct '[{"type":"state"}]'
```

Consulte [`crates/lusor-cli/README.md`](crates/lusor-cli/README.md) para todos os subcomandos, códigos de saída e variáveis de ambiente.

### Port experimental em Blood

[`experimental/lusor-blood`](experimental/lusor-blood) é um port experimental sob licença MIT do núcleo determinístico do Lusor Local em [Blood](https://github.com/anomalyco/blood) (`0.0.22`). O Blood `0.0.22` é um software pré-alfa experimental. Use a CLI TypeScript `lusor-ai` ou o binário Rust `lusor-cli` em produção. Este port cobre apenas o núcleo local determinístico, omite bibliotecas de TLS e criptografia do Blood e não utiliza nenhum `std.Unsafe`.

Instale o toolchain oficial do Blood:

```bash
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh && sh install.sh
export PATH="$HOME/.blood/bin:$PATH"
```

Verifique, teste, compile e execute os benchmarks dentro de `experimental/lusor-blood`:

```bash
cd experimental/lusor-blood
blood --all-errors check
blood test
blood build --release -o ./lusor-blood
./lusor-blood devices
bash bench/run.sh
```

Resultados comparativos de paridade e desempenho entre as 3 implementações de [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md):

| Métrica | TypeScript (Bun) | Rust (`lusor-cli` / bench) | Blood (`lusor-blood`) |
| --- | ---: | ---: | ---: |
| Tamanho do binário (stripped) | 102,34 MiB (runtime Bun) | 5,85 MiB CLI / 0,52 MiB bench | 1,25 MiB |
| Inicialização a frio de `--version` (mediana) | 22,16 ms | 1,41 ms CLI / 1,06 ms bench | 1,04 ms |
| Formato `compact` de 440 nós (`large_catalog.xml`) | 2,84 ms | 1,16 ms | 1,07 ms |
| Paridade SHA-256 de saída (269 casos golden + 3 fixtures XML) | Linha de base | Correspondência exata | Correspondência exata |

Consulte [`experimental/lusor-blood/README.md`](experimental/lusor-blood/README.md) e [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md) para a metodologia completa e ressalvas.

---

## O que há neste repositório

| Caminho | O que é |
| --- | --- |
| [`packages/sdk`](packages/sdk) | `@lusor/sdk`, o cliente TypeScript para a API do Lusor tipado a partir da especificação OpenAPI. MIT. |
| [`packages/sdk-python`](packages/sdk-python) | `lusor`, o cliente Python em snake_case para a API do Lusor. MIT. |
| [`packages/cli`](packages/cli) | `lusor-ai`, a ferramenta de linha de comando para celulares locais e execuções `--cloud` (`npx lusor-ai`, `bunx --bun lusor-ai` ou `lusor` global). MIT. |
| [`packages/local`](packages/local) | `@lusor/local`, driver local Android `adb`, driver iPhone WDA, leitor da árvore de UI, `InteractEngine`, navegador de crawl, verificações de tela e gravador local. MIT. |
| [`apps/agent-service`](apps/agent-service) | Runner de agente de celular Lusor baseado em Pi, ferramentas de telefone, runners de scrape e crawl e `lusor-local`. MIT. |
| [`packages/format`](packages/format) | `@lusor/format`, que serializa elementos da tela em texto compacto para modelos. MIT. |
| [`packages/pi`](packages/pi) | `@lusor/pi-phone-use`, a extensão [Pi](https://pi.dev) que lê telas, faz crawl de apps, pesquisa apps de vídeo e executa agentes de celular pelo Lusor Cloud. MIT. |
| [`apps/ios-wda`](apps/ios-wda) | Runner Lusor WebDriverAgent, bifurcado do Appium WebDriverAgent v16.5.0. BSD-3-Clause. |
| [`apps/shared-adb-lib`](apps/shared-adb-lib) | Biblioteca Rust que valida campos de comando e texto contra uma lista de bloqueio antes que `apps/ios-wda` os execute. MIT. |
| [`crates/lusor-format`](crates/lusor-format) | Formatador de tela em Rust com paridade byte a byte com `@lusor/format`, com alvos nativos e `wasm32`. MIT. |
| [`crates/lusor-drivers`](crates/lusor-drivers) | Drivers locais Android `adb` e iPhone WDA em loopback em Rust, além do `InteractEngine` determinístico. MIT. |
| [`crates/lusor-cli`](crates/lusor-cli) | Binário CLI autônomo `lusor` em Rust para controle local de dispositivos, diagnósticos, instalação de skills e interação direta. MIT. |
| [`experimental/lusor-blood`](experimental/lusor-blood) | Port experimental pré-alfa em Blood `0.0.22` do núcleo determinístico do Lusor Local e benchmarks comparativos de 3 vias. MIT. |
| [`kits`](kits) | Tarefas executáveis de automação móvel orientadas a resultado com `SKILL.md`, runners `@lusor/sdk` tipados, JSON Schemas e saída de exemplo verificada. MIT. |
| [`skills`](skills) | Guias compactos em Markdown que ensinam um agente a navegar em um aplicativo específico, uma pasta por aplicativo. MIT. |
| [`skills-unverified`](skills-unverified) | App skills da comunidade e rascunhos antes da verificação em um celular real. MIT. |
| [`examples`](examples) | Exemplos executáveis em TypeScript usando `@lusor/sdk` 2.1.0 para agentes, saída estruturada e controle direto. MIT. |
| [`integrations/herdr`](integrations/herdr) | Herdr Mod e Layout para listar celulares, iniciar tarefas `lusor-ai` e visualizar telas ao vivo ao lado de terminais. MIT. |
| [`integrations/rex`](integrations/rex) | Painéis de celular Rex (`rexphone`) para visualizar e controlar telas locais Android, iPhone e Lusor Cloud dentro do Superlogical Rex no macOS. MIT. |
| [`integrations/raycast`](integrations/raycast) | Extensão Raycast para macOS para iniciar tarefas em celulares Lusor conectados e acompanhar status, visualização ao vivo somente leitura e replays. MIT. |
| [`benchmarks/androidworld`](benchmarks/androidworld) | Evidências da execução do Lusor no AndroidWorld em 9 de novembro de 2026, incluindo as seis app skills para os aplicativos de teste do AndroidWorld (publicadas como evidência do benchmark; o agente do Lusor não as carrega). MIT. |

## Dados do benchmark

Cada tarefa da execução de 9 de novembro de 2026 no AndroidWorld foi publicada para que qualquer pessoa possa verificar a pontuação:

- [Resultados](https://lusor.ai/benchmarks/androidworld) apresenta a pontuação nos dois avaliadores, tempos e custo.
- [Todas as 116 tarefas](https://lusor.ai/benchmarks/androidworld/tasks) lista o resultado, os passos e o vídeo de cada tarefa.
- [Dados brutos](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/index.json) fornece `task.json`, `steps.json` e o vídeo de cada tarefa, junto com [SHA256SUMS](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/SHA256SUMS).
- [lusor-ai/androidworld](https://github.com/lusor-ai/androidworld) publica o método, os resultados por tarefa e os dados de passos em um único repositório.

Essa pontuação de 116/116 foi obtida na build de produção do Lusor de 9 de novembro de 2026 com DeepSeek V4.1 Flash (baixo esforço). A CLI open-source e o runner local deste repositório são um lançamento separado e não passaram por benchmark.

## Recursos

- [Documentação](https://docs.lusor.ai)
- [Artigo de arquitetura Built on Pi](https://lusor.ai/blog/built-on-pi)
- [Referência da API](https://docs.lusor.ai/api-reference/introduction)
- [Changelog do SDK](packages/sdk/CHANGELOG.md)
- [Central de Ajuda](https://docs.lusor.ai/help)
- [Lista de espera do Lusor Earn](https://lusor.ai/earn) para hospedar celulares reserva, racks móveis e a integração white-label disponível em breve

## Contribuição

Issues e pull requests são bem-vindos, especialmente novos Kits e App Skills. Leia [CONTRIBUTING.md](CONTRIBUTING.md) primeiro. Para relatar uma vulnerabilidade, consulte [SECURITY.md](SECURITY.md).

## Uso responsável

Use o Lusor apenas com contas e aplicativos que você tem permissão para utilizar e respeite os termos de cada aplicativo. App skills e Kits cobrem navegação e uso legítimo; submissões que contornem segurança, limites de taxa ou termos de um aplicativo não são aceitas.

## Licença

A raiz do repositório, `packages/cli`, `packages/local`, `apps/agent-service`, `apps/android-engine`, `apps/android-app`, `packages/sdk`, `packages/sdk-python`, `packages/pi`, `packages/format`, `apps/shared-adb-lib`, `crates/*`, `experimental/lusor-blood`, `integrations/*`, `plugins`, `examples`, `challenges`, `skills`, `kits`, `skills-unverified`, `benchmarks` e `docs` estão licenciados sob a Licença MIT (veja [LICENSE](LICENSE)). `apps/ios-wda` é um fork do WebDriverAgent sob a Licença BSD 3-Clause em [`apps/ios-wda/LICENSE`](apps/ios-wda/LICENSE). [NOTICE](NOTICE) lista todas as licenças do repositório, incluindo código de terceiros.

---

[Site](https://lusor.ai) · [Documentação](https://docs.lusor.ai) · [Earn](https://lusor.ai/earn) · [Discord](https://discord.gg/9tET4gQPV4) · [X](https://x.com/lusor_ai) · [Privacidade](https://lusor.ai/privacy) · [Termos](https://lusor.ai/terms)
