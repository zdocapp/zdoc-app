<a name="readme-top"></a>

<div align="center">
  <img src="https://assets.openhands.dev/logo-whitebackground.png" alt="OpenHands logo" width="340">
  <h1 align="center" style="border-bottom: none">Agent Canvas</h1>
  <p align="center">
    <strong>O centro de controle auto-hospedado para desenvolvedores de agentes de código e automações.</strong>
  </p>
  <p align="center">
    Execute OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode ou qualquer agente compatível com ACP em backends locais, remotos e na nuvem.
  </p>
</div>
<div align="center">
  <a href="https://github.com/OpenHands/OpenHands/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/OpenHands/OpenHands/ci.yml?branch=main&style=for-the-badge" alt="CI status"></a>
  <a href="https://www.npmjs.com/package/@openhands/agent-canvas"><img src="https://img.shields.io/npm/v/%40openhands%2Fagent-canvas?style=for-the-badge&logo=npm" alt="npm version"></a>
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/backends"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Documentation"></a>
  <a href="https://go.openhands.dev/slack"><img src="https://img.shields.io/badge/Slack-Join%20the%20community-611f69?logo=slack&logoColor=white&style=for-the-badge" alt="Join us on Slack"></a>
</div>
<div align="center">
  <a href="#quickstart">Início rápido</a> |
  <a href="./docs/README.md">Documentação</a> |
  <a href="./docs/SELF_HOSTING.md">Auto-hospedagem</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents">Agentes ACP</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations">Automações</a> |
  <a href="https://go.openhands.dev/slack">Slack</a>
</div>
<p align="center">
  <img src="https://assets.openhands.dev/screenshot/automation-preview.png" alt="Prévia de automação do Agent Canvas" width="100%">
</p>
<hr>

O OpenHands Agent Canvas transforma seus agentes de código em uma equipe de engenharia auto-hospedada e sempre ativa. É um centro de controle para desenvolvedores iniciar conversas e automatizar tarefas diárias — como gerar relatórios publicados no Slack ou decompor automaticamente issues do GitHub em tarefas.

Ele roda localmente na sua máquina por padrão, mas pode se conectar a vários “backends de agentes”, como agentes em contêineres Docker, em VMs ou na infraestrutura da sua empresa. Opcionalmente, você pode executar agentes no OpenHands Cloud ou na infraestrutura do OpenHands Enterprise.

O Agent Canvas executa o agente open source OpenHands pronto para uso, mas pode utilizar agentes de terceiros como Claude Code, Codex, Gemini CLI, Pi e OpenCode.

|                                                                                                                      |                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [**Auto-hospede do seu jeito**](https://docs.openhands.dev/openhands/usage/agent-canvas/backend-setup/vm)            | Execute agentes localmente, no Docker, em VMs ou em qualquer lugar onde possa rodar um backend Agent Server                              |
| [**Alterne entre diferentes backends**](https://docs.openhands.dev/openhands/usage/agent-canvas/backends)            | Alterne entre agentes locais, remotos e na nuvem sem perder o foco                                                                       |
| [**Crie automações**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)                  | Crie automações e fluxos integrados com Slack, GitHub, Linear e mais, executados por agendamento ou em resposta a webhooks               |
| [**Integre com suas ferramentas**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)     | Conecte suas automações a serviços externos como Slack, GitHub, Notion e outros para automatizar fluxos de trabalho                      |
| [**Traga seu próprio modelo**](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles)        | Use com qualquer LLM                                                                                                                     |
| [**Use com qualquer agente**](https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents)                    | Use com OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode ou qualquer agente com Agent-Client Protocol (ACP).                          |

Se tiver dúvidas ou feedback, abra uma issue no GitHub ou entre no [canal #proj-agent-canvas no Slack](https://openhands.dev/joinslack).

## Início rápido

Você pode instalar o OpenHands para executar agentes em qualquer máquina: no seu notebook, em um computador dedicado como um Mac Mini ou em um servidor na nuvem.

A forma mais poderosa de executar o OpenHands é em um servidor na nuvem. Isso permite que seus agentes continuem funcionando mesmo quando seu notebook está fechado e facilita acioná-los por serviços de terceiros como Slack, GitHub e Datadog. Consulte [SELF_HOSTING.md](docs/SELF_HOSTING.md) para detalhes, especialmente sobre reforço de segurança.

Em especial, você pode rodar o backend em _múltiplos ambientes diferentes_ e alternar entre eles a partir do mesmo frontend do Agent Canvas. Por exemplo, você pode compartilhar um Agent Server com sua equipe para revisão de código e atualização de dependências, enquanto mantém seus agentes pessoais no notebook.

### Opção 1: Sem sandbox

> [!WARNING]
> Isso executa o agent-server diretamente na máquina onde você o instala — o agente terá acesso total ao seu sistema de arquivos!

**Pré-requisitos**: [Node.js](https://nodejs.org/) 24 ou superior, `uv`

```sh
npm install -g @openhands/agent-canvas
agent-canvas
```

O comando `agent-canvas` inicia por padrão toda a stack local. Você também pode dividi-lo caso queira executar partes separadamente:

```sh
agent-canvas --frontend-only  # static frontend + ingress only
agent-canvas --backend-only   # agent server + automation backend + ingress only
```

Quando o resumo de inicialização exibir `Main UI: http://localhost:8000/`, abra [http://localhost:8000](http://localhost:8000).

### Opção 2: Com sandbox Docker

Instale o Docker Desktop no macOS/Windows, ou o Docker Engine/Docker Desktop no Linux.
Usuários de Windows podem seguir o [início rápido no PowerShell](./README.windows.md).

Os passos abaixo são para macOS e Linux. Um volume Docker nomeado armazena configurações, segredos e conversas; os projetos são montados em `/projects`.

**1. Prepare um workspace**

```sh
export PROJECTS_PATH="$HOME/projects"  # directory containing your project folders
mkdir -p "$PROJECTS_PATH"
```

No **Linux Docker Engine**, o uid 10001 dentro do contêiner precisa conseguir ler e gravar no workspace e em seus arquivos existentes. Conceda acesso a esse usuário usando propriedade ou ACLs adequadas ao seu sistema. Para um workspace dedicado que você se sinta confortável em compartilhar com todos os usuários locais, há também esta opção:

```sh
find "$PROJECTS_PATH" -type d -exec chmod a+rwX {} +
find "$PROJECTS_PATH" -type f -exec chmod a+rw {} +
```

Esses comandos concedem acesso ao workspace a todos os usuários do host. Mantenha-o separado de `~/.openhands` e de outros dados sensíveis. O Docker Desktop no macOS/Windows gerencia permissões de bind-mount, portanto esses comandos normalmente não são necessários lá.

**2. Inicie o Agent Canvas**

```sh
docker run -it --rm \
  -p 127.0.0.1:8000:8000 \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -v openhands-state:/home/openhands/.openhands \
  -v "${PROJECTS_PATH}:/projects" \
  ghcr.io/openhands/agent-canvas:1.49.0 # x-release-please-version
```

Abra [http://localhost:8000/canvas](http://localhost:8000/canvas). Reutilize `openhands-state` para preservar o estado entre remoções de contêineres. Um volume novo não contém dados existentes de `~/.openhands`; inspecione ou faça backup com `docker volume inspect openhands-state`.

<details>
<summary>Solução de problemas de permissões no Linux e estado existente</summary>

Se a inicialização relatar `Permission denied`, verifique o acesso ao caminho citado no erro. Em hosts com SELinux, verifique se o bind mount precisa de um rótulo `:z` ou `:Z`. Se você fizer bind-mount de um estado `~/.openhands` existente em vez do volume nomeado, o uid 10001 precisa de acesso aos seus diretórios, arquivos de chave existentes e banco de dados de automação. Conceda acesso usando propriedade ou ACLs mantendo as chaves privadas. Tornar diretórios de estado graváveis por todos os usuários pode permitir que outro usuário local substitua a chave de sessão; não use permissões recursivas de escrita global ali.

Mantenha o usuário padrão do contêiner. Substituí-lo pode tornar o diretório de configuração do navegador inacessível. Se substituir o usuário, configure um `XDG_CONFIG_HOME` gravável e garanta que os pontos de montagem de estado e workspace estejam acessíveis.

</details>

> [!NOTE]
> O entrypoint encerra o contêiner com código de saída 1 quando o Agent Server deixa de responder à verificação `/alive` por cerca de 30 segundos, garantindo que uma falha ou travamento fique visível em vez de deixar um contêiner retornando 502 para todas as requisições.
> A recuperação automática requer uma política de reinicialização: use `--restart unless-stopped` em vez de `--rm`, ou `restart: unless-stopped` no Docker Compose.

O agente poderá acessar qualquer projeto dentro de `PROJECTS_PATH`.

Quando os logs do contêiner exibirem `All services started`, o OpenHands estará pronto. Abra [http://localhost:8000/canvas](http://localhost:8000/canvas).

### Opção 3: Com múltiplos sandboxes Docker

Execute cada nova conversa em seu próprio contêiner Docker, com seu próprio Agent Server e ferramentas. Isso é útil para executar vários agentes simultaneamente. O Canvas e o Agent Server externo rodam no seu host e roteiam as requisições de conversa para os contêineres.

**Pré-requisitos**: Node.js 24 ou superior, `uv` e Docker Desktop (macOS) ou Docker Engine/Desktop (Linux) em execução. O usuário que inicia o Canvas precisa conseguir executar comandos `docker`.

**macOS / Linux:**

```sh
npm install -g @openhands/agent-canvas
OH_CONVERSATION_RUNTIME=docker agent-canvas
```

Abra [http://localhost:8000](http://localhost:8000) e inicie uma nova conversa. Conversas locais existentes não são convertidas. Cada contêiner monta o workspace e o estado persistido da sua conversa, portanto os arquivos do workspace e o histórico sobrevivem à substituição do contêiner. Conversas que usam o mesmo workspace do host continuam compartilhando esses arquivos; escolha diretórios ou worktrees separados para evitar edições conflitantes.

Essa configuração isola a execução das conversas; ela não move todo o Canvas nem o serviço de automação para dentro de um sandbox. Para Windows, consulte [README.windows.md](./README.windows.md#option-3-with-multiple-docker-sandboxes-wsl-2).

### Opção 4: A partir do código-fonte

> [!WARNING]
> Isso executa o agent-server diretamente na máquina onde você o instala — o agente terá acesso total ao seu sistema de arquivos!

**Pré-requisitos**: [Node.js](https://nodejs.org/) 24 ou superior, npm 11.12.1 (versão fixada no repositório), `uv` (para executar o agent server via `uvx`)

Verifique `npm --version` antes de resolver dependências. O filtro de idade de lançamento de sete dias (`npm install --min-release-age=7`) exige npm >=11.10; versões anteriores não o aplicam. Use `npm ci` para reproduzir o lockfile commitado. Esse requisito do npm destina-se à resolução de dependências de contribuidores, não à instalação do pacote Canvas publicado.

```sh
git clone https://github.com/OpenHands/OpenHands.git
cd OpenHands
npm ci
npm run dev
```

Quando o resumo de inicialização exibir `Main UI: http://localhost:8000/`, abra [http://localhost:8000](http://localhost:8000).

---

### Próximos passos

1. Siga o [guia de configuração inicial](https://docs.openhands.dev/openhands/usage/agent-canvas/first-time-setup) para escolher um agente, verificar seu backend, configurar um LLM e começar a trabalhar.
2. Opcionalmente, [configure perfis de LLM adicionais](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles) ou [adicione outro backend](https://docs.openhands.dev/openhands/usage/agent-canvas/backends), como um Agent Server remoto ou o OpenHands Cloud.

Listeners locais (`npx` / `npm run dev`) vinculam-se **apenas ao loopback** (`127.0.0.1`) para que a chave de sessão injetada automaticamente não fique acessível a outras máquinas na rede. Para escutar em todas as interfaces, passe `--host 0.0.0.0` (ou defina `OH_BIND_HOST`); nesse caso a chave de sessão **não** é injetada e a interface usa a mesma tela de entrada de chave API que `--public`. Um listener em loopback responde apenas a nomes `Host` e `Origin` de loopback (proteção contra DNS rebinding); para acessá-lo via ngrok ou proxy reverso que encaminhe seu hostname público, liste esse hostname em `OH_ALLOWED_HOSTS` (separado por vírgulas, por exemplo `OH_ALLOWED_HOSTS=abc.ngrok.app`).

O Docker escuta em todas as interfaces do contêiner para que a publicação de portas funcione, mas não injeta sua chave de sessão no HTML por padrão. O início rápido acima habilita explicitamente a injeção enquanto publica a porta do host apenas em `127.0.0.1`. Se você publicar o Docker em uma LAN ou interface pública, omita `AGENT_CANVAS_ALLOW_LAN_SESSION_KEY` e informe a chave API na interface. Defina `LOCAL_BACKEND_API_KEY` com um valor forte ou recupere o valor gerado com `docker exec <container> sh -c 'cat "$STATE_DIR/api-key.txt"'`. Para instalações expostas à internet, siga [auto-hospedagem](./docs/SELF_HOSTING.md).

# Arquitetura

O Agent Canvas é alimentado pelo [OpenHands Agent Server](https://github.com/OpenHands/software-agent-sdk/tree/main/openhands-agent-server/openhands/agent_server), uma API REST para executar múltiplos agentes em uma única máquina. Cada Agent Server roda em um host/porta; o Agent Canvas pode se conectar a vários Agent Servers e alternar facilmente entre eles.

Você pode executar um Agent Server em qualquer lugar:

- Diretamente no seu notebook (tenha cuidado!)
- Em uma máquina dedicada como um Mac Mini
- Em uma máquina virtual na nuvem
- Dentro do OpenHands Cloud (nossa oferta comercial)

O Agent Server costuma ser combinado com um [Automation Server](https://github.com/OpenHands/automation), que permite configurar agentes executados por agendamento ou em resposta a eventos.

<img width="1456" height="1258" alt="image" src="https://github.com/user-attachments/assets/cb6de6f5-ac30-4d04-a76a-b5c259f0c163" />

### Fronteiras entre repositórios

O Agent Canvas faz parte de um sistema OpenHands multirrepositório. As alterações devem ir para o repositório responsável pelo comportamento:

| Repositório                                                                       | Responsabilidade                                                                                          |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands)                   | Frontend do Agent Canvas, centro de controle voltado ao usuário, seleção de backend e orquestração local. |
| [`OpenHands/software-agent-sdk`](https://github.com/OpenHands/software-agent-sdk) | SDK Python, Agent Server, agentes, ferramentas, conversas, workspaces, eventos e a API canônica do servidor. |
| [`OpenHands/typescript-client`](https://github.com/OpenHands/typescript-client)   | Cliente TypeScript compatível com navegador para a API do Agent Server.                                   |
| [`OpenHands/automation`](https://github.com/OpenHands/automation)                 | Definições de automação, agendamento, webhooks, histórico de execuções e despacho.                        |

A API do Agent Server é implementada pelo SDK e consumida pelo Agent Canvas por meio do cliente TypeScript. O serviço de automação decide quando o trabalho é executado e despacha conversas para o Agent Server/SDK, que decide o que é executado. Consulte [`AGENTS.md`](./AGENTS.md) para fronteiras específicas de contribuidores e o guia obrigatório de revisão de código.

## Mais documentação

- [Índice de documentação](./docs/README.md)
- [Visão geral da arquitetura](./docs/architecture.md)
- [Guia de desenvolvimento](./docs/DEVELOPMENT.md), incluindo [incorporação de componentes do Canvas em uma aplicação hospedeira](./docs/DEVELOPMENT.md#css-isolation-and-host-app-customization) (carregue `@openhands/agent-canvas/styles.css` uma vez junto às importações de componentes)
- [Guia de auto-hospedagem](./docs/SELF_HOSTING.md)
