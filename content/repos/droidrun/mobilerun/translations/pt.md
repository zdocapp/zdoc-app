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
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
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

[MCP](#mcp-server-for-android-and-ios) · [Conectar um telefone](#connect-a-phone) · [Recursos](#features) · [Exemplos](#examples) · [Estender o Mobilerun](#extend-mobilerun) · [Documentação](https://docs.mobilerun.ai)

<img src="./assets/static-images/mobilerun-demo.gif" alt="Um agente móvel de IA seguindo uma instrução em linguagem natural na tela de um smartphone" width="320">

</div>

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

Para executar um agente de IA local no seu smartphone, instale o [complemento `mobilerun-agents`](#agent-tasks). Ele fornece `mobilerun agent run`, anteriormente `mobilerun run`.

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
from mobilerun_core import Mobilerun

phone = Mobilerun().connect("emulator-5554")   # -> Device wrapping AsyncAdbAndroidDevice
phone.tap_text("Settings")
```

### Conectar seu próprio telefone

**Android via USB.** Ative a depuração USB, conecte o telefone e aceite o aviso de depuração. Execute `mobilerun device list` para encontrar o número de série. Substitua `SERIAL` por esse valor; para ler rótulos de tela, execute `mobilerun device setup SERIAL` uma vez.

```python
phone = Mobilerun().connect("SERIAL")
```

**Android via Wi-Fi (ADB).** Ative a depuração sem fio no telefone. No primeiro pareamento, selecione **Parear dispositivo com código de pareamento** e informe o código quando o ADB solicitar. Em seguida, conecte usando o endereço exibido na tela principal da depuração sem fio; a porta dele é diferente da porta de pareamento.

```bash
adb pair HOST:PAIRING_PORT
mobilerun device set-default HOST:PORT
```

**Android via Portal HTTP.** Ative o servidor HTTP no aplicativo Android Portal. Em uma rede confiável, use o endereço do telefone e o token obrigatório exibido na tela principal do Portal:

```python
phone = Mobilerun().connect(url="http://PHONE_IP:8080", platform="android", token=portal_token)
```

**iPhone via iOS Portal.** Conecte o iPhone via USB e inicie o [mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases) com `mobilerun-ios --local UDID`. Conecte-se ao endpoint local abaixo. Para um iOS Simulator executando o Portal, use a porta `6643`.

```python
phone = Mobilerun().connect(url="http://localhost:8080", platform="ios")
```

### Smartphone na nuvem para agentes de IA

Comece com um smartphone na nuvem para agentes de IA e adicione outros conforme necessário, sem precisar manter uma fazenda de dispositivos.

**1. Fazer login**

```bash
mobilerun account login
```

**2. Criar um smartphone**

```bash
mobilerun proxy create --country US --type residential                     # prints PROXY_ID
mobilerun device cloud create --name demo --plan minute --proxy PROXY_ID   # prints DEVICE_ID
```

Um ID de proxy Connect existente pode ser reutilizado em vez de criar um novo; `mobilerun proxy list` lista os proxies disponíveis. A criação de um smartphone na nuvem requer um ID de proxy Connect, não uma URL de proxy personalizada.

Execute `create` novamente para cada smartphone extra e monte sua frota de dispositivos.

O tempo de telefone e o tráfego residencial consomem primeiro as franquias incluídas, depois os saldos pré-pagos e o excedente pago permitido.

**3. Conectar-se a ele**

Defina [`MOBILERUN_API_KEY`](https://docs.mobilerun.ai/api-keys) e conecte-se pelo ID. As ações disponíveis dependem do telefone e do backend:

```python
from mobilerun_core import Mobilerun

with Mobilerun() as run:
    phone = run.connect("DEVICE_ID")
    phone.tap_text("Settings")
```

Para controlar vários smartphones, conecte-se a cada ID:

```python
with Mobilerun() as run:
    for device_id in ["DEVICE_1", "DEVICE_2", "DEVICE_3"]:
        run.connect(device_id).tap_text("Settings")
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

Os exemplos usam um smartphone na nuvem conectado. `DEVICE` é o ID desse smartphone na nuvem. Os recursos variam conforme o dispositivo e o backend; exemplos específicos do Android estão identificados abaixo.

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

O pacote de configurações abaixo é específico do Android:

```python
phone.start_app("com.android.settings")
phone.tap_text("Network")
phone.type("hello")
phone.scroll("down")
phone.key("back")
image = phone.screenshot()
```

Cada ação também é um comando da CLI:

```bash
mobilerun device app start com.android.settings DEVICE
mobilerun device input type "hello" DEVICE
mobilerun device screen screenshot DEVICE
mobilerun device screen ui DEVICE
```

`tap_text` localiza elementos pelo rótulo visível, permitindo que os scripts continuem funcionando em diferentes tamanhos de tela. Lista completa na [referência do SDK](https://docs.mobilerun.ai/framework/sdk/reference) e no [guia da CLI](mobilerun/cli/README.md).

> [!NOTE]
> Gravações, macros, credenciais e mascaramento usam a API assíncrona. Os exemplos abaixo usam `await` no nível superior: execute-os em um notebook ou com `python -m asyncio`. Para trechos que usam `phone`, mantenha uma conexão assíncrona aberta com `async with`, como mostrado abaixo em recursos hospedados.

### Gravações

Grave as ações do dispositivo uma vez para criar uma [macro](#macros) reutilizável. O gravador captura as ações realizadas pelo handle conectado `phone`:

```python
from mobilerun_core import AsyncMobilerun
from mobilerun.core.runs import ScreenRecording

async with AsyncMobilerun() as run:
    phone = await run.connect("DEVICE")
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

Armazene um login em um [`credentials.yaml` privado](mobilerun/core/credentials/README.md), foque o campo de senha e digite-o pelo nome. No core 2.0, `type_secret` requer um backend Android Portal e não é suportado em todos os smartphones:

```python
from mobilerun.core.credentials import FileCredentials

vault = FileCredentials("credentials.yaml", device=phone)
await vault.type_secret("login")
```

Para logins de aplicativos, use `FileCredentials` com um arquivo local privado YAML/JSON (`chmod 600` em POSIX) ou `EnvCredentials` para variáveis de ambiente com o prefixo `MOBILERUN_SECRET_`. Use [CloudCredentials](#credential-vault) para tarefas de agentes hospedados: eles recebem referências do cofre, não valores de arquivos locais ou de ambiente. Essas credenciais de aplicativo são separadas da autenticação de proxy.

### Mascaramento

Passe o cofre para uma visualização de tela ou gravação e defina `mask=True`. Segredos salvos e campos de senha são substituídos no texto da tela e ocultados em preto nas capturas:

```python
from mobilerun.core.credentials import FileCredentials
from mobilerun.core.screen import ScreenProvider

vault = FileCredentials("credentials.yaml", device=phone)
screen = ScreenProvider(phone, extensions=[vault], mask=True)
snapshot = await screen.observe(screenshot=True)
```

O mascaramento é opcional e possui [limites](mobilerun/core/credentials/README.md#limits); `phone.screenshot()` sempre retorna a tela bruta.

O complemento de agente local não precisa de uma conta Mobilerun Cloud. Tarefas hospedadas e recursos na nuvem precisam. As franquias incluídas são usadas primeiro; locações pagas exigem checkout e o uso pode gerar excedentes pagos permitidos. Os trechos em Python que usam `phone` pressupõem um telefone assíncrono conectado. Execute-os dentro de um contexto assíncrono para fechar o handle mesmo em caso de erro:

```python
from mobilerun_core import AsyncMobilerun

async with AsyncMobilerun() as run:
    phone = await run.connect("DEVICE_ID")
    # Run async phone examples here.
```

### Tarefas de agente

#### Agente local

Os agentes LLM locais ficam no complemento `mobilerun-agents` (`pip install mobilerun-agents`). Ele fornece `mobilerun agent run "goal"`, anteriormente `mobilerun run`. O suporte para modelos de ponta como Claude e GPT usando o smartphone diretamente como operador chegará em breve.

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
from mobilerun.core.phone_number import CloudPhoneNumber

async with CloudPhoneNumber(country="US") as number:
    print(number.phone_number)
    code = await number.wait_for_code()
# The owned number is released on exit.
```

| Opção | Python / CLI | O que faz |
| --- | --- | --- |
| Incluído primeiro | `billing_preference="included"` / `--plan included` | Usa a cota incluída e depois aluga. |
| Apenas incluído | `billing_preference="included_only"` / `--plan included_only` | Usa apenas a cota incluída; nunca aluga. |
| Alugar | `billing_preference="rent"` / `--plan rent` | Sempre aluga. |
| ID existente | `CloudPhoneNumber("NUMBER_ID")` / `number status NUMBER_ID` | Reutiliza um número existente (não é liberado ao sair). |

Omitir a preferência usa o padrão do servidor. Números só podem ser vinculados a smartphones na nuvem com telefonia.

Veja [numbers](mobilerun/core/phone_number/README.md).

### Caixas de e-mail

```bash
mobilerun mailbox create
mobilerun mailbox code MAILBOX_ID
mobilerun mailbox release MAILBOX_ID  # only a mailbox created for this example
```

```python
from mobilerun.core.mailbox import CloudMailbox

async with CloudMailbox() as mailbox:
    print(mailbox.address)
    code = await mailbox.wait_for_code()
# The owned mailbox is released on exit.
```

| Opção | Python / CLI | O que faz |
| --- | --- | --- |
| Incluído primeiro | `billing_preference="included"` / `--plan included` | Usa a cota incluída e depois aluga. |
| Apenas incluído | `billing_preference="included_only"` / `--plan included_only` | Usa apenas a cota incluída; nunca aluga. |
| Alugar | `billing_preference="rent"` / `--plan rent` | Sempre aluga. |
| ID existente | `CloudMailbox("MAILBOX_ID")` / `mailbox status MAILBOX_ID` | Reutiliza uma caixa de e-mail existente (não é liberada ao sair). |

Omitir a preferência usa o padrão do servidor.

Veja [mailboxes](mobilerun/core/mailbox/README.md).

> [!NOTE]
> Um número ou caixa de e-mail fora da cota incluída exige pagamento. Passe `checkout="browser"` para abrir a página de checkout e aguardar; sem isso, a criação lança `PaymentRequired`.

### Proxies

```bash
mobilerun proxy create --country US --type residential
mobilerun proxy bind PROXY_ID DEVICE_ID
# After use, release only the proxy created above, not a reused proxy:
mobilerun proxy release PROXY_ID
```

Crie um proxy residencial padrão em Python. O Connect ID retornado pode ser usado ao criar um smartphone na nuvem:

```python
from mobilerun.core.proxy import CloudRotatingProxy

proxy = await CloudRotatingProxy(country="US")
print(proxy.id)
# Use the proxy while it is needed.
```

| Opção | Criar com | Funciona em |
| --- | --- | --- |
| Residencial padrão | `await CloudRotatingProxy(country="US")` / `proxy create --type residential` | Smartphone na nuvem; criação de smartphone na nuvem |
| Residencial dedicado | `await CloudFixedProxy(country="US")` / `proxy create --type dedicated_residential` | Smartphone na nuvem; criação de smartphone na nuvem |
| Móvel | `proxy create --type mobile` | Smartphone na nuvem; criação de smartphone na nuvem |
| Connect ID existente | `CloudRotatingProxy("PROXY_ID")` / `proxy bind PROXY_ID DEVICE_ID` | Smartphone na nuvem; criação de smartphone na nuvem |
| SOCKS5 personalizado | `CloudSocks5Proxy.from_url(...)` | Smartphone na nuvem |
| HTTP personalizado | `await phone.set_proxy(HttpProxy(...))` | Android ADB local |

Veja [proxies](mobilerun/core/proxy/README.md).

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

```python
from mobilerun.core.credentials import CloudCredentials
from mobilerun.core.operator.cloud import CloudAgentOperator

vault = CloudCredentials()
agent = CloudAgentOperator(extensions=[vault])
await agent.do(phone, "Sign in to the Shop app")
```

| Origem | Classe / CLI | Funciona com | Quando escolher |
| --- | --- | --- | --- |
| Cofre na nuvem | `CloudCredentials` / `credentials save` | Tarefas hospedadas na nuvem; digitação local via Android Portal | Referências gerenciadas do cofre. |
| Arquivo local privado | `FileCredentials` / `credentials save --local` | Digitação local via Android Portal | Credenciais armazenadas em arquivo privado. |
| Variáveis de ambiente | `EnvCredentials` / variáveis `MOBILERUN_SECRET_` | Digitação local via Android Portal | Credenciais fornecidas pelo ambiente. |

Veja [credentials](mobilerun/core/credentials/README.md).

## Exemplos

Os trechos em Python usam `await` no nível superior; salvo indicação em contrário, `phone` é uma conexão assíncrona na nuvem já estabelecida, encerrada como em [recursos hospedados](#agent-tasks).

### QA móvel com um agente na nuvem

Para testes de aplicativos móveis em dispositivos reais, forneça a um agente de IA uma jornada e um resultado esperado. Este exemplo de teste ponta a ponta usa um agente de IA para Android para fazer login, adicionar uma camiseta ao carrinho e verificar se o carrinho contém 1 item.

```bash
mobilerun workspace apps upload app.apk  # prints the workspace App ID
mobilerun device app install --app-id APP_ID --device DEVICE_ID
mobilerun task run "Open Shop, sign in, add a T-shirt to the cart" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun workspace apps remove APP_ID  # remove only the app uploaded above
```

```python
from mobilerun import Workspace
from mobilerun_core import AsyncMobilerun
from mobilerun.core.operator.cloud import CloudAgentOperator

async with AsyncMobilerun(hitl_gate=lambda action, args: action == "device.install_app") as run:
    phone = await run.connect("DEVICE_ID")
    app = await Workspace().upload_app("app.apk")
    await phone.install_app(app.identity)
    agent = CloudAgentOperator()
    result = await agent.do(phone, "Open Shop, sign in, add a T-shirt to the cart")
    print(result.success)
    await agent.expect(phone, "The cart shows 1 item")
```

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

```python
from pydantic import BaseModel
from mobilerun_core import AsyncMobilerun
from mobilerun.core.operator.cloud import CloudAgentOperator
from mobilerun.core.proxy import CloudRotatingProxy

class Price(BaseModel):
    product: str
    price: str
    currency: str

proxy = await CloudRotatingProxy(country="DE")
async with AsyncMobilerun(hitl_gate=lambda action, args: action == "device.create_cloud") as run:
    phone = await run.create_cloud(country="DE", plan="minute", proxy=proxy.as_device_proxy())
    result = await CloudAgentOperator().do(phone, "Find the price of a T-shirt on Amazon Germany", output=Price)
    print(result.output)
# The owned phone is terminated on exit.
```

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

```python
from datetime import datetime, timezone

from mobilerun.core.operator.cloud import CloudAgentOperator
from mobilerun.core.phone_number import CloudPhoneNumber

async with CloudPhoneNumber(country="US") as number:
    agent = CloudAgentOperator()
    since = datetime.now(timezone.utc)
    await agent.do(phone, f"Sign up in the Shop app with {number.phone_number} and stop at the code screen")
    code = await number.wait_for_code(after=since)
    await agent.do(phone, f"Enter the code {code}")
```

Os números usam primeiro a capacidade incluída ou exigem checkout pago; as tarefas consomem créditos de IA incluídos, depois créditos pré-pagos e excedente pago permitido; não é necessário vincular o número ao telefone para ler o código SMS.

### O que os agentes fazem com um prompt

Selecione um vídeo para ver o passo a passo completo.

**Reservar hospedagem**

[![Um agente móvel procurando hospedagem em um smartphone](assets/static-images/demo-apartment-search.gif)](https://youtu.be/VUpCyq1PSXw)

**Encontrar conteúdo em alta**

[![Mobilerun encontrando conteúdo em alta](assets/static-images/demo-reddit-trends.gif)](https://youtu.be/7V8S2f8PnkQ)

**Gerar leads comerciais no Google Maps**

[![Mobilerun gerando leads comerciais com o Google Maps em um dispositivo na nuvem](assets/static-images/google-maps.gif)](https://www.youtube.com/watch?v=CaL71WorysA)

## Estender o Mobilerun

O Mobilerun é construído a partir de pequenas peças que podem ser substituídas ou estendidas.

### Adicionar uma ferramenta

Uma extensão é uma classe. Todo método decorado com `@function` torna-se uma ferramenta que operadores podem chamar e macros podem reproduzir:

```python
from mobilerun.core.extensions import Extension, function

class Orders(Extension):
    default_name = "orders"

    @function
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
        return ExecutionResult(success=True, answer=instruction, device=device.info().device_id)
```

Veja [operators](mobilerun/core/operator/README.md#build-your-own-operator).

### Publicar um comando da CLI

Registre um comando [Click](https://click.palletsprojects.com) como ponto de entrada no `pyproject.toml` do plugin:

```toml
[project.entry-points."mobilerun.cli"]
hello = "example_plugin.cli:hello"
```

```python
# example_plugin/cli.py
import click

PLUGIN_API_VERSION = 1

@click.command()
def hello():
    click.echo("Hello from a plugin")
```

Agora `mobilerun hello` exibe a saudação. Veja [plugins](mobilerun/addons/README.md#write-a-plugin).

## Configurações

As configurações são variáveis de ambiente. Defina-as no shell ou no CI:

| Variável | Efeito | Padrão |
| --- | --- | --- |
| `MOBILERUN_API_KEY` | Chave de API na nuvem para Python e CI. | Login salvo |
| `MOBILERUN_LOG_LEVEL` | `quiet`, `normal`, `verbose` ou `debug`. | `normal` |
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

O framework em si não envia eventos de telemetria. Veja [configuração](mobilerun/config/README.md), [configurações de macro](mobilerun/macro/README.md) e [telemetria](mobilerun/telemetry/README.md).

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

Seu feedback é muito bem-vindo: quais fluxos móveis funcionaram bem e o que atrapalhou. Relate bugs ou sugira recursos no [GitHub Issues](https://github.com/droidrun/mobilerun/issues), ou participe da conversa no [Discord](https://discord.gg/ZZbKEZZkwK), [Telegram](https://t.me/+_r43WkbbyiA1OGUy) ou [X](https://x.com/mobilerun_ai).

## Contribuir

Veja [CONTRIBUTING.md](CONTRIBUTING.md) para configuração do ambiente de desenvolvimento, testes e verificações de segurança (`bandit -r mobilerun`, `safety scan`).

## Licença

O Mobilerun é licenciado sob a [MIT License](LICENSE).
