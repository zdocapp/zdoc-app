<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/static-images/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/static-images/mobilerun.png">
  <img src="./assets/static-images/mobilerun.png" width="560" alt="Mobilerun">
</picture>

<h3>Computer use para Android e iOS: dê um smartphone a um agente de IA.</h3>

<p>
  Um framework de código aberto de agentes móveis para smartphones locais e na nuvem.<br>
  Deixe um agente de IA navegar em qualquer aplicativo a partir de um objetivo em linguagem natural: automatize testes, cadastros e coleta de dados.<br>
  Use o servidor MCP para smartphones Android e iOS direto de um chat, ou escreva o script de cada toque em Python.
</p>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/usematix?style=social)](https://x.com/usematix)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[Français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

[Novidades](#news) · [MCP](#mcp-server-for-android-and-ios) · [Conectar um telefone](#connect-a-phone) · [Recursos](#features) · [Exemplos](#examples) · [Estender o Mobilerun](#extend-mobilerun) · [Documentação](https://docs.mobilerun.ai)

<img src="./assets/static-images/mobilerun-demo.gif" alt="Um agente móvel de IA seguindo uma instrução em linguagem natural na tela de um smartphone" width="320">

</div>

## Novidades

- **30 de dez. de 2026** · [Agents 0.2.4](https://github.com/droidrun/mobilerun-agents/releases/tag/v0.2.4) chama ferramentas com mais confiabilidade. [Agents 0.2.3](https://github.com/droidrun/mobilerun-agents/releases/tag/v0.2.3) permite resolver um CAPTCHA enquanto o agente aguarda e depois continuar a mesma execução.
- **29 de dez. de 2026** · [Framework 2.0](https://github.com/droidrun/mobilerun/releases/tag/v2.0.0) permite executar qualquer operador instalado a partir do Python ou do terminal.
- **11 de dez. de 2026** · [Framework 1.0](https://github.com/droidrun/mobilerun/releases/tag/v1.0.0) introduziu uma única API de dispositivo tipada para smartphones locais e na nuvem.
- **3 de nov. de 2026** · [Mobile Harness](https://github.com/droidrun/mobile-harness), nossas skills para agentes de código, alcança [100% no AndroidWorld e uma pontuação média de 98,34% no iOSWorld](https://mobilerun.ai/benchmark/).

[Versões anteriores](https://github.com/droidrun/mobilerun/releases)

## O que faz um agente de uso de smartphone?

O Mobilerun é um framework de código aberto para controlar smartphones Android e iPhones reais, localmente ou na nuvem, construído desde o início para agentes de IA. Dê ao agente um objetivo em linguagem natural: ele abre o aplicativo, lê a tela e decide onde tocar ou o que digitar a seguir. Ele pode [testar um carrinho de compras](#mobile-qa-with-a-cloud-agent) ou [coletar dados de aplicativos sem API](#mobile-scraping-check-prices-by-country). A mesma API de dispositivo também funciona sem um LLM: crie scripts de toques e digitação diretamente, ou salve uma execução bem-sucedida como [macro](#macros) e reproduza-a.

Comece com [um smartphone](#connect-a-phone) ou execute o mesmo fluxo de trabalho em uma frota de dispositivos. Cada smartphone na nuvem pode ter sua própria identidade:

- Um [número de telefone](#phone-numbers) e uma [caixa de e-mail](#mailboxes) permitem que o agente receba códigos de verificação e [conclua cadastros](#sign-up-with-a-fresh-phone-number).
- [Credenciais salvas](#credential-vault) permitem que um agente hospedado faça login novamente sem expor a senha no prompt.
- Um [proxy](#proxies) atribui ao smartphone um endereço IP na região escolhida, para que o agente compare os preços do mesmo aplicativo em diferentes países.

## Instalação

```bash
pip install mobilerun
```

Requer Python 3.11–3.13. Em um projeto uv: `uv add mobilerun`.

Use [`mobilerun agent run`](#agent-tasks) com qualquer operador instalado. O complemento `mobilerun-agents` fornece o operador padrão.

## Servidor MCP para Android e iOS

Dê ao Claude acesso a um smartphone por meio do servidor MCP hospedado. Este comando configura o Claude Code e exibe a etapa de login:

```bash
mobilerun mcp install --agent claude-code
```

Depois, peça ao agente: *“Abra as Configurações no telefone e ative o modo escuro.”*

| Cliente | Configuração |
| --- | --- |
| Claude Code | `mobilerun mcp install --agent claude-code` |
| Codex | Para que o Codex controle um smartphone Android ou iPhone, execute `mobilerun mcp install --agent codex` e depois `codex mcp login mobilerun`. O plugin do ChatGPT também funciona no Codex. |
| Cursor | `mobilerun mcp install --agent cursor`, ou o [plugin Mobilerun](https://cursor.directory/plugins/mobilerun) no Cursor Directory |
| OpenCode | `mobilerun mcp install --agent opencode` |
| ChatGPT | [Dê acesso a um smartphone ao ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6af1abbe3dcc81919b76acb7300887db) com o plugin Mobilerun. |

Adicione `--project` para instalar apenas em um projeto. O servidor executa smartphones no [Mobilerun Cloud](https://cloud.mobilerun.ai); o uso de smartphones e de IA consome primeiro os créditos incluídos, depois créditos pré-pagos e o excedente pago permitido. Veja a [configuração MCP](mobilerun/mcp/README.md).

### Agent skills para uso móvel

Instale as agent skills do Mobilerun no Claude Code, Codex, OpenCode ou Cursor:

```bash
mobilerun skills install --all --agent claude-code
```

Para usar dispositivos móveis diretamente de um editor, consulte [mobile harness](https://github.com/droidrun/mobile-harness). Mais detalhes em [skills](mobilerun/skills/README.md).

## Conectar um telefone

Para automação Android local, conecte um telefone ou inicie um emulador Android. Para automação em iPhone, conecte um iPhone via USB ou use um dispositivo na nuvem. Os exemplos seguintes usam um smartphone na nuvem.

### Telefone local

Inicie um emulador Android. Na primeira execução, `mobilerun device setup emulator-5554` instala o Portal para que o agente possa ler os rótulos da tela. Com o ícone Settings visível:

```python
from mobilerun_core import BlockingDevice, LocalDevices

phone = BlockingDevice.get(LocalDevices(), "emulator-5554")
phone.tap_text("Settings")
phone.close()
```

### Conectar seu próprio telefone

**Android via USB.** Ative a depuração USB, conecte o telefone e aceite o aviso de depuração. Execute `mobilerun device list` para encontrar o número de série. Substitua `SERIAL` por esse valor; para ler rótulos de tela, execute `mobilerun device setup SERIAL` uma vez.

```python
phone = BlockingDevice.get(LocalDevices(), "SERIAL")
```

**Android via Wi-Fi (ADB).** Ative a depuração sem fio no telefone. No primeiro pareamento, selecione **Parear dispositivo com código de pareamento** e informe o código quando o ADB solicitar. Em seguida, conecte usando o endereço exibido na tela principal da depuração sem fio; a porta dele é diferente da porta de pareamento.

```bash
adb pair HOST:PAIRING_PORT
mobilerun device set-default HOST:PORT
```

**Android via Portal HTTP.** Ative o servidor HTTP no aplicativo Android Portal. Em uma rede confiável, use o endereço do telefone e o token obrigatório exibido na tela principal do Portal:

```python
phone = BlockingDevice.get(
    LocalDevices(), "http://PHONE_IP:8080", platform="android", token=portal_token
)
```

**iPhone via iOS Portal.** Conecte o iPhone via USB e inicie o [mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases) com `mobilerun-ios --local UDID`. Conecte-se ao endpoint local abaixo. Para um iOS Simulator executando o Portal, use a porta `6643`.

```python
phone = BlockingDevice.get(LocalDevices(), "http://localhost:8080", platform="ios")
```

### Smartphone na nuvem para agentes de IA

Comece com um smartphone na nuvem para agentes de IA e adicione outros conforme necessário, sem precisar manter uma fazenda de dispositivos.

**1. Fazer login**

```bash
mobilerun account login
```

Escaneie o QR code ou abra o link e insira o código. A etapa 2 compra um proxy residencial e um smartphone na nuvem, portanto aprove o acesso completo ou permissões que incluam compras. Execute `mobilerun account status` para verificar o login salvo.

**2. Criar um smartphone**

```bash
mobilerun proxy create --country US --type residential                     # prints PROXY_ID
mobilerun device cloud create --name demo --plan minute --proxy PROXY_ID   # prints DEVICE_ID
```

Um ID de proxy Connect existente pode ser reutilizado em vez de criar um novo; `mobilerun proxy list` lista os proxies disponíveis. A criação de um smartphone na nuvem requer um ID de proxy Connect, não uma URL de proxy personalizada.

Execute `create` novamente para cada smartphone extra e monte sua frota de dispositivos.

O tempo de telefone e o tráfego residencial consomem primeiro as franquias incluídas, depois os saldos pré-pagos e o excedente pago permitido.

**3. Conectar-se a ele**

Defina [`MOBILERUN_API_KEY`](https://docs.mobilerun.ai/api-keys) e conecte-se pelo ID. O Python lê essa chave, não o login salvo na etapa 1. As ações disponíveis dependem do telefone e do backend:

```python
from mobilerun_core import BlockingDevice, Devices

phone = BlockingDevice.get(Devices(), "DEVICE_ID")
phone.tap_text("Settings")
phone.close()
```

Para controlar vários smartphones, conecte-se a cada ID:

```python
for device_id in ["DEVICE_1", "DEVICE_2", "DEVICE_3"]:
    phone = BlockingDevice.get(Devices(), device_id)
    phone.tap_text("Settings")
    phone.close()
```

A CLI aceita o mesmo ID: `mobilerun device input tap 100 200 DEVICE_ID`.

**4. Parar ou excluir**

| Objetivo | Comando |
| --- | --- |
| Parar Cloud Android mantendo seus dados | `mobilerun device cloud stop DEVICE_ID` |
| Excluir o smartphone e seus dados | `mobilerun device cloud terminate DEVICE_ID` |

Mais informações no [guia de dispositivos na nuvem](https://docs.mobilerun.ai/cloud-devices).
Após encerrar o smartphone, libere o proxy somente se ele foi criado para este exemplo e não for mais usado: `mobilerun proxy release PROXY_ID`. Nunca libere um proxy reutilizado.

## Recursos

Os exemplos usam um smartphone na nuvem conectado, salvo indicação em contrário. `DEVICE` é o ID desse smartphone na nuvem. Os recursos variam conforme o dispositivo e o backend; exemplos específicos do Android estão identificados abaixo.

| Recurso | O que faz |
| --- | --- |
| [Controle](#control) | Tocar, digitar, rolar, abrir aplicativos, tirar capturas de tela e ler a tela. |
| [Gravações](#recordings) | Salvar cada ação de uma execução, com capturas de tela antes e depois. |
| [Macros](#macros) | Reproduzir uma execução gravada sem um LLM. |
| [Credenciais](#credentials) | Digitar uma senha salva pelo nome; o valor permanece fora do script. |
| [Mascaramento](#masking) | Ocultar segredos salvos em visualizações de tela e gravações. |
| [Tarefas de agente](#agent-tasks) | Um agente local ou hospedado conclui um objetivo descrito em linguagem natural. |
| [Números de telefone](#phone-numbers) e [caixas de e-mail](#mailboxes) | Receber códigos de verificação. |
| [Proxies](#proxies) | Atribuir um endereço IP e país a um smartphone na nuvem. |
| [Webhooks](#webhooks) | Enviar resultados de tarefas para um backend. |
| [Workspace](#workspace) | Manter aplicativos e arquivos prontos para smartphones na nuvem. |
| [Cofre de credenciais](#credential-vault) | Permitir que agentes hospedados façam login sem ver a senha. |

### Controle

Este exemplo usa um emulador Android com o Portal ativado. Substitua `emulator-5554` pelo número de série do seu smartphone, se necessário.

```python
from mobilerun_core import BlockingDevice, LocalDevices

phone = BlockingDevice.get(LocalDevices(), "emulator-5554")
phone.start_app("com.android.settings")
if phone.wait_for_text("Network"):
    phone.tap_text("Network")
    phone.scroll("down")
    phone.key("back")
image = phone.screenshot()
phone.close()
```

A CLI também oferece suporte a ações diretas no dispositivo.

```bash
mobilerun device app start com.android.settings DEVICE
mobilerun device input type "hello" DEVICE
mobilerun device screen screenshot DEVICE
mobilerun device screen ui DEVICE
```

`tap_text` localiza elementos pelo rótulo visível, permitindo que os scripts continuem funcionando em diferentes tamanhos de tela. Lista completa na [referência do SDK](https://docs.mobilerun.ai/framework/sdk/reference) e no [guia da CLI](mobilerun/cli/README.md).

> [!NOTE]
> Gravações, macros, credenciais e mascaramento usam a API assíncrona. Os exemplos abaixo usam `await` no nível superior: execute-os em um notebook ou com `python -m asyncio`. Para trechos que usam `phone`, mantenha uma conexão assíncrona aberta com `async with`, como mostrado abaixo em recursos hospedados.

### Atualizando a partir da versão 1.0

Esta versão requer o Core 3. Verifique seus complementos e versões fixadas de dependências antes de atualizar. Consulte a [tabela de migração para 2.0](CHANGELOG.md#upgrading-to-20) e as [notas de atualização](mobilerun/core/PHONES.md#upgrading-from-10).

### Gravações

Grave as ações do dispositivo uma vez para criar uma [macro](#macros) reutilizável. O gravador captura as ações realizadas pelo handle conectado `phone`:

```python
from mobilerun_core import Devices
from mobilerun.core.runs import ScreenRecording

async with Devices() as devices, await devices.get("DEVICE") as phone:
    async with ScreenRecording(phone) as recorded:
        await phone.start_app("com.android.settings")  # Android
        recorded.finish("succeeded")
    print(recorded.run_dir)
```

`ScreenRecording` armazena cada ação junto com a tela antes e depois dela. `ActionRecording` armazena apenas as ações. Veja [runs](mobilerun/core/runs/README.md).

### Macros

Transforme uma gravação em macro:

```python
from mobilerun.macro import build_macro

build_macro(recorded.run_dir / "steps.jsonl", "open-settings")
```

Volte o smartphone para a tela inicial e reproduza. Sem LLM, sem tokens:

```bash
mobilerun macro replay open-settings DEVICE
```

Revise as ações gravadas antes de reproduzir ou compartilhar. Veja [macros](mobilerun/macro/README.md).

### Credenciais

O Core exige um aplicativo em primeiro plano conhecido e um campo editável em foco. Para uma credencial local restrita a um pacote, o aplicativo em primeiro plano deve corresponder ao pacote. Se uma verificação falhar, o Core recusa a digitação.

```python
from mobilerun_core.domains import FileCredentials, type_credential

login = await FileCredentials("credentials.yaml").get("com.example.shop/login")
await type_credential(phone, login, "password")
```

Mantenha arquivos locais YAML ou JSON privados (`chmod 600` em POSIX). Para agentes hospedados, consulte o [cofre de credenciais](#credential-vault).

### Mascaramento

Passe as credenciais do Core selecionadas em `resources=`. O mascaramento precisa dos valores em memória, portanto a captura mascarada rejeita credenciais de arquivo e da nuvem.

```python
from mobilerun_core.domains import EnvCredentials
from mobilerun.core.screen import ScreenProvider

login = await EnvCredentials().get("/login")
screen = ScreenProvider(phone, resources=[login], mask=True)
snapshot = await screen.observe(screenshot=True)
```

O mascaramento é opcional e possui [limites](mobilerun/core/credentials/README.md#limits); `phone.screenshot()` sempre retorna a tela bruta.

O complemento de agente local não precisa de uma conta Mobilerun Cloud. Tarefas hospedadas e recursos na nuvem precisam. As franquias incluídas são usadas primeiro; locações pagas exigem checkout e o uso pode gerar excedentes pagos permitidos. Os trechos em Python que usam `phone` pressupõem um telefone assíncrono conectado. Execute-os dentro de um contexto assíncrono para fechar o handle mesmo em caso de erro:

```python
from mobilerun_core import Devices

async with Devices() as devices, await devices.get("DEVICE_ID") as phone:
    await phone.observe()
```

### Tarefas de agente

#### Agente local

O Framework fornece `mobilerun agent run` (anteriormente `mobilerun run`). Liste os operadores instalados e inspecione as opções padrão sem usar um smartphone.

```sh
mobilerun plugins list
mobilerun agent run --help
```

O operador padrão se chama `agent`. Instale o complemento `mobilerun-agents` e [escolha um modelo](https://github.com/droidrun/mobilerun-agents#cli-setup), depois execute um objetivo. Isso pode consumir tokens de LLM.

```sh
mobilerun agent run "Open Settings" --android -d emulator-5554 --steps 10
```

Para executar outro operador, adicione `--operator NAME` antes das opções dele. O [plugin de exemplo echo](mobilerun/addons/README.md#add-options-to-an-installed-operator) funciona sem `mobilerun-agents`.

Cada operador controla seu próprio mascaramento. Verifique a ajuda do operador selecionado antes de enviar dados sensíveis. Use `--no-record` para desativar a gravação. O comando imprime a resposta ou o motivo da falha, além da contagem de etapas e do caminho da gravação quando disponíveis. Pressione Ctrl-C para interrompê-lo.

O exemplo em Python abaixo usa o complemento `mobilerun-agents` configurado.

```python
from mobilerun_agents import MobilerunAgent
from mobilerun_core import LocalDevices


async def lookup_order(email: str) -> str:
    """Find the newest order for an email address."""
    return "A-17"


phone = await LocalDevices().get("emulator-5554")
agent = MobilerunAgent(tools=[lookup_order, phone.tap, phone.type])

task = await agent.run(device=phone, task="Open the newest order")
result = await task.wait()
print(result.message)

await phone.aclose()
```

Use [`Tasks`](mobilerun/core/operator/README.md#start-a-local-task) quando quiser listar ou consultar várias execuções.

Tudo o que você passar é adicionado às ações padrão do smartphone. Indique ações específicas do smartphone, como `phone.tap`, para restringi-lo a elas. Inclua o smartphone inteiro na lista para fornecer todas as ações do dispositivo. Passe suas funções diretamente sem decorador. Se você tiver uma caixa de e-mail aberta, pode incluí-la na mesma lista:

```python
agent = MobilerunAgent(tools=[lookup_order, phone.tap, phone.type, mailbox])
```

Para limitar as etapas ou interromper uma execução, consulte [controles do agente](mobilerun/core/operator/README.md#limit-and-stop-a-local-agent).

Experimente o [guia local de Tasks](tests/demos/LOCAL_TASKS.md) para executar uma tarefa offline, conectar um smartphone Android ou integrar seu próprio loop de agente. O exemplo offline não requer modelo, conta nem dispositivo.

#### Agente hospedado

Deixe um agente de IA controlar um smartphone Android ou iPhone descrevendo o resultado esperado. O agente hospedado navega pelas telas:

```bash
mobilerun task run "Open Settings and turn on dark mode" --device DEVICE_ID
mobilerun task list --status running --json
mobilerun task trajectory TASK_ID
```

```python
from mobilerun.core.operator.cloud import CloudAgentOperator

agent = CloudAgentOperator()
result = await agent.do(phone, "Open Settings and turn on dark mode")
print(result.success, result.answer)

await agent.expect(phone, "Dark mode is on")
```

`task trajectory` mostra cada passo executado pelo agente. `expect` lança uma exceção quando a condição não é atendida. Veja [operators](mobilerun/core/operator/README.md).

Escolha um [modelo de tarefa](https://docs.mobilerun.ai/tasks#model-selection) com `--model`, por exemplo `--model mobilerun/mobile-agent-fast`. Adicione `--vision` para tarefas que precisam interpretar imagens na tela. Para executar uma tarefa novamente de forma agendada, adicione-a como etapa em uma [Cloud routine](https://docs.mobilerun.ai/routines). Uma etapa de agente usa um modelo a cada execução; a [reprodução de macro](#macros) repete ações gravadas sem usar modelo.

### Números de telefone

```bash
mobilerun number create --country US
mobilerun number code NUMBER_ID
mobilerun number release NUMBER_ID  # only a number created for this example
```

```python
from mobilerun_core import PhoneNumbers
from mobilerun.core.phone_number import wait_for_code

async with PhoneNumbers() as numbers:
    number = await numbers.get("NUMBER_ID")
    code = await wait_for_code(number)
# The number stays; release it with `mobilerun number release NUMBER_ID`.
```

Use `mobilerun number create` para provisionar um novo número. Cobranças podem ser aplicadas.

Veja [numbers](mobilerun/core/phone_number/README.md#provision-a-number) para os planos e o checkout.

### Caixas de e-mail

```bash
mobilerun mailbox create
mobilerun mailbox code MAILBOX_ID
mobilerun mailbox release MAILBOX_ID  # only a mailbox created for this example
```

Para um operador local, selecione uma caixa de e-mail ou apenas o método de busca de código. Use o operador enquanto a coleção estiver aberta.

```python
from mobilerun_core import Mailboxes
from mobilerun.core.operator import Operator

async with Mailboxes() as mailboxes:
    mailbox = await mailboxes.get("MAILBOX_ID")
    code = (await mailbox.wait_for_otp(sender="Example")).code
    agent = Operator(tools=[mailbox])  # mailbox_wait_for_otp and mailbox_messages
    limited = Operator(tools=[mailbox.wait_for_otp])  # mailbox_wait_for_otp only
```

Use `mobilerun mailbox create` para provisionar uma nova caixa de e-mail. Cobranças podem ser aplicadas.

Veja [mailboxes](mobilerun/core/extensions/README.md#mailboxes) para os planos e o checkout.

### Proxies

```bash
mobilerun proxy create --country US --type residential
mobilerun proxy bind PROXY_ID DEVICE_ID
# After use, release only the proxy created above, not a reused proxy:
mobilerun proxy release PROXY_ID
```

Crie o proxy com a CLI e depois use seu Connect ID no Python:

```python
from mobilerun_core import ConnectProxyRef

await phone.set_proxy(ConnectProxyRef("PROXY_ID"))
```

Veja [proxies](mobilerun/core/proxy/README.md#choose-a-proxy) para proxies residenciais, móveis e personalizados.

### Webhooks

Registre um endpoint HTTPS e envie uma entrega de teste assinada:

```bash
mobilerun webhook register https://receiver.example/results
mobilerun webhook ping ENDPOINT_ID
```

```python
from mobilerun.core.webhooks import DEFAULT_WEBHOOK_EVENT, CloudWebhooks

hooks = CloudWebhooks()
registration = await hooks.register(
    "https://receiver.example/results", event_types=[DEFAULT_WEBHOOK_EVENT]
)
delivered, http_status = await hooks.ping(registration.endpoint.id)
```

Guarde o segredo de assinatura de uso único (`registration.secret`) com segurança. Veja [webhooks](mobilerun/core/webhooks/README.md).

### Workspace

Envie um aplicativo ou arquivo uma única vez para mantê-lo disponível em vários smartphones na nuvem. O APK e o destino `/sdcard` abaixo são específicos do Android:

```bash
mobilerun workspace apps upload app.apk
mobilerun workspace files upload photo.jpg
```

```python
from mobilerun import Workspace

workspace = Workspace()
file = await workspace.upload_file("photo.jpg")
await workspace.push_file(file, phone, "/sdcard/Download/photo.jpg")
```

Veja [workspace](mobilerun/core/WORKSPACE.md).

### Cofre de credenciais

Salve um login no cofre na nuvem. Os agentes hospedados recebem uma referência a ele, nunca o valor:

```bash
mobilerun credentials save com.example.shop login
```

Tarefas hospedadas podem gerar cobranças. Use a mesma conta para o smartphone na nuvem, a credencial e a tarefa. Este exemplo seleciona um login pelo UUID do proprietário.

```python
from mobilerun_core import Credentials
from mobilerun.core.operator import CloudAgentOperator

async def sign_in(phone, credential_id):
    async with Credentials() as credentials:
        login = await credentials.get(credential_id)
        agent = CloudAgentOperator(tools=[login])
        return await agent.do(phone, "Sign in to the Shop app")
```

Veja [credentials](mobilerun/core/credentials/README.md#credential-sources) para arquivos locais e variáveis de ambiente.

## Exemplos

### QA móvel com um agente na nuvem

Para testes de aplicativos móveis em dispositivos reais, forneça a um agente de IA uma jornada e um resultado esperado. Este exemplo de teste ponta a ponta usa um agente de IA para Android para fazer login, adicionar uma camiseta ao carrinho e verificar se o carrinho contém 1 item.

```bash
mobilerun workspace apps upload app.apk  # prints the workspace App ID
mobilerun device app install --app-id APP_ID --device DEVICE_ID
mobilerun task run "Open Shop, sign in, add a T-shirt to the cart" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun workspace apps remove APP_ID  # only if this upload created it
```

A CLI pede confirmação antes de instalar o aplicativo. Use `--yes` para instalações não assistidas.

Veja a [versão em Python](mobilerun/core/EXAMPLES.md#mobile-qa-with-a-cloud-agent), que também verifica o carrinho.

Tarefas e armazenamento consomem primeiro as franquias incluídas; créditos de IA pré-pagos e excedentes pagos permitidos podem ser aplicados em seguida; remova o aplicativo enviado quando não for mais necessário.

### Scraping móvel: verificar preços por país

O scraping móvel permite coletar dados de aplicativos sem API. Aqui, o agente móvel de IA lê um preço na loja alemã e retorna o produto, o preço e a moeda como campos separados.

```bash
mobilerun proxy create --country DE --type residential
mobilerun device cloud create --country DE --plan minute --proxy PROXY_ID
mobilerun task run "Find the price of a T-shirt on Amazon Germany" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun device cloud terminate DEVICE_ID
mobilerun proxy release PROXY_ID
```

Veja a [versão em Python](mobilerun/core/EXAMPLES.md#mobile-scraping-check-prices-by-country), que retorna o preço como campos tipados.

Tempo de smartphone, tráfego residencial e uso de IA consomem primeiro as franquias incluídas, depois saldos pré-pagos e excedente pago permitido.

### Cadastro com um novo número de telefone

Receba um código SMS e deixe o agente digitá-lo.

```bash
mobilerun number create --country US
```

Inicie o ouvinte de códigos em um segundo terminal **antes** de executar a tarefa de cadastro:

```bash
mobilerun number code NUMBER_ID
```

De volta ao primeiro terminal, execute o cadastro e depois insira o código impresso no segundo terminal:

```bash
mobilerun task run "Sign up in the Shop app with +1... and stop at the code screen" --device DEVICE_ID
mobilerun task run "Enter the code CODE" --device DEVICE_ID
mobilerun number release NUMBER_ID
```

Veja a [versão em Python](mobilerun/core/EXAMPLES.md#sign-up-with-a-fresh-phone-number), que aguarda o código.

Os números usam primeiro a capacidade incluída ou exigem checkout pago; as tarefas consomem créditos de IA incluídos, depois créditos pré-pagos e excedente pago permitido.

### O que os agentes fazem com um prompt

Selecione um vídeo para ver o passo a passo completo.

**Reservar hospedagem**

[![Um agente móvel procurando hospedagem em um smartphone](assets/static-images/demo-apartment-search.gif)](https://youtu.be/VUpCyq1PSXw)

**Encontrar conteúdo em alta**

[![Mobilerun encontrando conteúdo em alta](assets/static-images/demo-reddit-trends.gif)](https://youtu.be/7V8S2f8PnkQ)

**Gerar leads comerciais no Google Maps**

[![Mobilerun gerando leads comerciais com o Google Maps em um dispositivo na nuvem](assets/static-images/google-maps.gif)](https://www.youtube.com/watch?v=CaL71WorysA)

## Functions

Uma Function é um pequeno script Python com um ponto de entrada tipado que a plataforma Mobilerun executa para você, por exemplo como uma rotina. Instale o pacote opcional [`mobilerun-functions`](https://pypi.org/project/mobilerun-functions/) com suas vinculações de dispositivo para executá-la.

```bash
pip install 'mobilerun[functions]'
```

Veja [Functions](mobilerun/addons/README.md#functions) para um script completo.

## Estender o Mobilerun

O Mobilerun é construído a partir de pequenas peças que podem ser substituídas ou estendidas.

### Adicionar uma ferramenta

Uma extensão é uma classe. Todo método decorado com `@tool` torna-se uma ferramenta que operadores podem chamar e macros podem reproduzir:

```python
from mobilerun.core.extensions import Extension, tool

class Orders(Extension):
    default_name = "orders"

    @tool
    async def status(self, order_id: str) -> str:
        """Return the shipping status of an order."""
        return "shipped"
```

Veja [extensions](mobilerun/core/extensions/README.md#build-and-record-an-extension).

### Criar um operador

Um operador define como uma tarefa é executada em um smartphone. Implemente `_execute`; quem chama usa `await TapOperator().do(phone, "tap")`:

```python
from mobilerun.core.operator import Operator
from mobilerun.models.results import ExecutionResult

class TapOperator(Operator):
    async def _execute(self, device, instruction, *, output=None, max_steps=None, timeout=None):
        await device.tap(10, 20)
        return ExecutionResult(success=True, answer=instruction, device=type(device).__name__)
```

Veja [operators](mobilerun/core/operator/README.md#build-your-own-operator).

### Publicar um comando da CLI

Registre um comando [Click](https://click.palletsprojects.com) como ponto de entrada no `pyproject.toml` do plugin, e ele aparece como um comando `mobilerun`. Veja [plugins](mobilerun/addons/README.md#write-a-plugin).

## Configurações

As configurações são variáveis de ambiente. Defina-as no shell ou no CI:

| Variável | Efeito | Padrão |
| --- | --- | --- |
| `MOBILERUN_API_KEY` | Chave de API na nuvem para Python e CI. | Login salvo para a CLI |
| `MOBILERUN_LOG_LEVEL` | `debug` exibe saída de depuração para execuções de agente. | Não definido |
| `MOBILERUN_USER_CONFIG_DIR` | Pasta para configuração, credenciais, gravações e macros. | Pasta de configuração do usuário |
| `MOBILERUN_CONFIG` | Caminho para outro `config.yaml`. | `config.yaml` na pasta de configuração |
| `MOBILERUN_RUNS_DIR` | Onde as gravações são salvas. | `runs` na pasta de configuração |
| `MOBILERUN_MACRO_DIRECTORY` | Onde as macros são salvas. | `macros` na pasta de configuração |
| `MOBILERUN_MACRO_DELAY` | Segundos entre ações reproduzidas de uma macro. | `1.0` |
| `MOBILERUN_CREDENTIALS_FILE` | Arquivo local de credenciais. | `credentials.yaml` na pasta de configuração |
| `MOBILERUN_CLOUD_TASK_TIMEOUT_SECONDS` | Tempo máximo de espera por uma tarefa na nuvem. | `1800` |

Para omitir o argumento `DEVICE`, salve um dispositivo padrão:

```bash
mobilerun device set-default DEVICE
```

Depois que um comando de dispositivo é concluído com sucesso, a CLI informa a plataforma e o backend no máximo uma vez por dia UTC por instalação. Defina `DO_NOT_TRACK=1` para optar por não participar. Veja [configuração](mobilerun/config/README.md), [configurações de macro](mobilerun/macro/README.md) e [telemetria](mobilerun/telemetry/README.md).

## Perguntas frequentes

- **É necessário ter um telefone físico?** Não. Comece com um [emulador Android local](#local-phone) ou um [smartphone na nuvem para agentes de IA](#cloud-phone-for-ai-agents).
- **O computer use funciona da mesma forma no Android e no iOS?** Ambas as plataformas usam a mesma interface de dispositivo, mas as ações suportadas variam. Para um iPhone real, [conecte um dispositivo existente](#connect-your-own-phone) ou escolha hardware dedicado na nuvem.
- **Como um assistente de chat pode atuar como agente de computer use para Android e iOS?** [Conecte-o via MCP](#mcp-server-for-android-and-ios) para permitir que um LLM controle um smartphone Android ou iPhone a partir de um prompt.
- **Onde o agente é executado?** O [complemento de agente](#agent-tasks) roda localmente; tarefas hospedadas rodam no Mobilerun Cloud e exigem uma conta na nuvem.
- **É gratuito?** O framework possui [licença MIT](#license). Scripts para dispositivos locais não precisam de modelo nem chave na nuvem. Smartphones na nuvem e tarefas hospedadas usam primeiro os créditos incluídos, depois créditos pré-pagos e excedente pago permitido.

## Documentação

| Guias | Referência |
| --- | --- |
| [Início rápido do framework](https://docs.mobilerun.ai/framework/quickstart) | [Referência do SDK](https://docs.mobilerun.ai/framework/sdk/reference) |
| [Início rápido na nuvem](https://docs.mobilerun.ai/quickstart) | [Guia da CLI](mobilerun/cli/README.md) |
| [Configuração de dispositivos](https://docs.mobilerun.ai/framework/guides/device-setup) | [Mapa de pacotes](mobilerun/README.md) · [Registro de alterações](CHANGELOG.md) |

## Feedback e comunidade

Seu feedback é muito bem-vindo: quais fluxos móveis funcionaram bem e o que atrapalhou. Relate bugs ou sugira recursos no [GitHub Issues](https://github.com/droidrun/mobilerun/issues), ou participe da conversa no [Discord](https://discord.gg/ZZbKEZZkwK), [Telegram](https://t.me/+_r43WkbbyiA1OGUy) ou [X](https://x.com/usematix).

## Contribuir

Veja [CONTRIBUTING.md](CONTRIBUTING.md) para configuração do ambiente de desenvolvimento, testes e verificações de segurança (`bandit -r mobilerun`, `safety scan`).

## Licença

O Mobilerun é licenciado sob a [MIT License](LICENSE).
