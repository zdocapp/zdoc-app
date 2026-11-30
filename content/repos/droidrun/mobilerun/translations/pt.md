<picture align="center">
  <source media="(prefers-color-scheme: dark)" srcset="./static/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./static/mobilerun.png">
  <img src="./static/mobilerun.png"  width="full">
</picture>

<p align="center">
  <strong>Mobilerun é um framework de código aberto para testes de aplicativos móveis, QA e execução de agentes de IA em dispositivos Android e iOS reais.</strong><br>
  Ele fornece aos agentes ferramentas nativas móveis para inspecionar o estado da interface, entender capturas de tela, tocar, deslizar, digitar, planejar fluxos de trabalho em várias etapas e retornar resultados por meio de uma CLI ou API Python.
</p>

<div align="center">

<a href="https://docs.mobilerun.ai">📕 Documentação</a>
·
<a href="https://cloud.mobilerun.ai">☁️ Mobilerun Cloud</a>
·
<a href="https://github.com/droidrun/mobile-harness">🛡️ Mobile Harness</a>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)



<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=dark&period=daily&t=1753948032207">
  <source media="(prefers-color-scheme: light)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523">
  <a href="https://www.producthunt.com/products/droidrun-framework-for-mobile-agent?embed=true&utm_source=badge-top-post-badge&utm_medium=badge&utm_source=badge-droidrun" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523" alt="Droidrun - Dê à IA controle nativo de telefones físicos e virtuais. | Product Hunt" style="width: 200px; height: 54px;" width="200" height="54" /></a>
</picture>


[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

</div>


<p align="center">
  <img src="./static/mobilerun-demo.gif" alt="Mobilerun automatizando um telefone com linguagem natural" width="320">
</p>

- 🤖 Controle dispositivos Android e iOS com comandos em linguagem natural
- 🔀 Use modelos OpenAI, Anthropic, Gemini, xAI, Ollama, DeepSeek, OpenRouter e compatíveis com OpenAI
- 🧠 Execute tarefas diretas ou ative o modo de raciocínio para automações complexas em várias etapas
- 💻 Automatize pela CLI, uma interface de terminal, Docker ou código Python
- 🐍 Estenda agentes com ferramentas personalizadas, saída estruturada, cartões de aplicativos e credenciais
- 📸 Combine árvores de acessibilidade com capturas de tela para compreensão visual
- 🫆 Rastreie a execução com Arize Phoenix ou Langfuse

Use o framework quando quiser executar o agente na sua máquina. Use o [Mobilerun Cloud](https://cloud.mobilerun.ai) quando quiser uma solução pronta para uso para seus telefones locais ou telefones virtuais/físicos hospedados na nuvem, infraestrutura gerenciada e fluxos de trabalho de dispositivos orientados por API sem executar o agente localmente. [Confira nossos resultados de benchmark](https://mobilerun.ai/benchmark).

## 🎯 Suporte de plataformas

| Alvo | Suportado | Configuração |
| --- | :---: | --- |
| Dispositivo Android real | ✅ | `adb` ou o aplicativo [Portal](https://github.com/droidrun/mobilerun-portal) |
| Emulador Android | ✅ | Emulador em execução (`adb`) |
| Dispositivo iOS real | ✅ | [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) via USB |
| Simulador iOS | ✅ | Aplicativo [iOS Portal](https://github.com/droidrun/ios-portal) |
| Android no [Mobilerun Cloud](https://mobilerun.ai) | ✅ | Telefones hospedados ou os seus próprios |
| iOS no [Mobilerun Cloud](https://mobilerun.ai) | ✅ | iPhones hospedados ou os seus próprios |

## 📦 Instalação

> **Observação:** Python 3.14 não é suportado atualmente. Use Python `>=3.11,<3.14`.

Instale o Mobilerun com [`uv`](https://docs.astral.sh/uv/):

```bash
# CLI usage
uv tool install mobilerun
```

```bash
# CLI + Python integration
uv pip install mobilerun
```

A maioria dos provedores de LLM está incluída por padrão. Para suporte à Anthropic, instale o extra opcional:

```bash
uv tool install "mobilerun[anthropic]"
```

## 🚀 Início rápido

```bash
uv tool install mobilerun
mobilerun setup
mobilerun configure
mobilerun run "Open settings and turn on dark mode"
```

Antes de começar, certifique-se de ter o [ADB](https://developer.android.com/studio/releases/platform-tools) instalado e um dispositivo Android com as Opções do desenvolvedor e a depuração USB ativadas. Para iOS, configure o [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) para um iPhone ou o aplicativo [iOS Portal](https://github.com/droidrun/ios-portal) para o simulador.

### 1. Instale o Portal no seu dispositivo

```bash
mobilerun setup
```

Isso instala o aplicativo Mobilerun Portal, ativa seu serviço de acessibilidade e prepara o dispositivo para controle local.

### 2. Verifique a conexão

```bash
mobilerun ping
```

Você deverá ver a confirmação de que o Portal está instalado e acessível.

### 3. Configure seu provedor de LLM

```bash
mobilerun configure
```

O assistente orienta você na escolha de um provedor, método de autenticação e modelo. Você também pode usar variáveis de ambiente do provedor como `GOOGLE_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `XAI_API_KEY` ou `MINIMAX_API_KEY`.

### 4. Execute seu primeiro comando

```bash
mobilerun run "Open the settings app and tell me the Android version"
```

Opções úteis de execução:

```bash
mobilerun run "Open settings and turn on dark mode"
mobilerun run "What app is currently open?" --vision
mobilerun run "Find a contact named John and send him an email" --reasoning
mobilerun run "Take a screenshot" --ios
mobilerun run "Open Settings" --steps 30 --debug
```

Leia a [documentação completa do framework](https://docs.mobilerun.ai/framework/quickstart).

## ⚙️ Recursos

- **CLI:** Execute tarefas pontuais em linguagem natural, inspecione dispositivos, reproduza macros e depure pelo terminal.
- **API Python:** Crie fluxos de trabalho personalizados de automação móvel com Python e use ferramentas personalizadas.
- **Suporte a Android e iOS:** Controle Android pelo app Portal, iPhones pelo `mobilerun-ios` ou o Simulador iOS pelo app iOS Portal.
- **Controle baseado em Portal:** Use árvores de UI, capturas de tela, entrada de texto, gestos, abertura de apps e estado do dispositivo a partir do runtime do Portal.
- **Modo visão:** Envie capturas de tela ao LLM com `--vision`, ou use controle apenas por capturas de tela com `--vision-only` (útil para apps que não possuem informações da árvore de acessibilidade).
- **Modo raciocínio:** Use `--reasoning` para planejamento gestor-executor em tarefas mais longas ou complexas.
- **Rastreamento e telemetria:** Depure a execução com Arize Phoenix, Langfuse, trajetórias salvas e logs detalhados.
- **Saída estruturada:** Retorne dados estruturados de fluxos de trabalho móveis.
- **Cartões de aplicativos e ferramentas personalizadas:** Adicione orientações específicas por app para que o agente tenha melhor desempenho nos seus casos de uso.
- **Docker:** Execute o Mobilerun em um contêiner para ambientes locais reproduzíveis.

## ☁️ Framework vs Cloud

| | Mobilerun Framework | Mobilerun Cloud |
| --- | --- | --- |
| Melhor para | Executar agentes localmente na sua própria máquina e dispositivos | Controle pronto para uso de telefones locais, dispositivos reais ou virtuais hospedados, fluxos via API e operações gerenciadas de dispositivos |
| Ambiente de execução | Sua máquina | Infraestrutura gerenciada pela Mobilerun |
| Interface | CLI, Docker e API Python | Painel, API REST, SDKs e dispositivos hospedados |

Use o framework quando quiser controle local total do runtime do agente. Use o [Mobilerun Cloud](https://cloud.mobilerun.ai) quando quiser dispositivos gerenciados, fluxos de frota ou APIs na nuvem sem executar o agente localmente. Saiba mais na [visão geral do framework](https://docs.mobilerun.ai/framework/overview) e na [documentação da nuvem](https://docs.mobilerun.ai).

### Qual devo escolher?

- Escolha **Mobilerun Framework** para execução local de agentes e controle em nível de código.
- Escolha **Mobilerun Cloud** para telefones gerenciados, APIs e escala sem executar agentes localmente.

### Tipos de dispositivos na nuvem

| Tipo de dispositivo | O que é | Melhor para |
| --- | --- | --- |
| Personal | Seu próprio hardware conectado ao Mobilerun Cloud | Automação rápida em dispositivos que você possui |
| Cloud Phone (Hospedado) | Telefone hospedado na nuvem disponível instantaneamente | Automação hospedada escalável |
| Physical Phone (Hospedado) | Hardware real, não emulado | QA e fluxos que precisam de comportamento de dispositivo real (sensores, câmera, push, pagamentos) |

### Executar um agente em um Cloud Phone

Peça a um agente para testar o fluxo de onboarding do seu aplicativo: abrir o app, concluir as telas de boas-vindas, entrar com uma conta de teste e confirmar que a tela inicial carrega. Acompanhe cada etapa ao vivo e inspecione os resultados para diagnosticar falhas.

### Gerar leads com o Google Maps em um Cloud Phone

<a href="https://www.youtube.com/watch?v=CaL71WorysA">
  <img src="./static/google-maps.gif" alt="Mobilerun gerando leads comerciais com o Google Maps em um dispositivo na nuvem" width="800">
</a>

## 🧩 Skill de agente

Dê ao Claude Code, Codex ou outro agente de programação controle direto de dispositivos Android e iOS com a skill [mobile-harness](https://github.com/droidrun/mobile-harness). Copie e cole isto no seu agente:

```text
Set up https://github.com/droidrun/mobile-harness for me.

Read `install.md` and follow the steps to install `mobile-harness`.
```

A skill ensina o agente a operar dispositivos locais (ADB, Portal, iPhones, Simulador iOS) e telefones do Mobilerun Cloud.

## 🎬 Vídeos de demonstração

### Reservar acomodação a partir de um prompt

Mostra navegação em várias etapas, entrada de texto e raciocínio sobre o estado do app enquanto o Mobilerun busca acomodação.

<a href="https://youtu.be/VUpCyq1PSXw">
  <img src="./static/demo-apartment-search.gif" alt="Mobilerun reservando acomodação a partir de um prompt" width="800">
</a>

### Encontrar conteúdo em alta

Mostra navegação, uso de aplicativos e extração de resultados a partir de uma tarefa em linguagem natural.

<a href="https://youtu.be/7V8S2f8PnkQ">
  <img src="./static/demo-reddit-trends.gif" alt="Mobilerun encontrando conteúdo em alta a partir de um prompt" width="800">
</a>

## 💡 Exemplos de casos de uso

- QA de aplicativos móveis e testes de regressão
- Fluxos guiados para usuários não técnicos
- Automação de tarefas repetitivas em dispositivos móveis
- Automação orientada a eventos por agendamentos, notificações ou gatilhos personalizados
- Extração de dados de aplicativos móveis nativos
- Testes do mesmo fluxo em muitos dispositivos e versões de SO em paralelo

## 🌐 Parte do Mobilerun

O Mobilerun faz parte de um conjunto de ferramentas para operar telefones reais com agentes de IA:

- **[Mobilerun Portal](https://github.com/droidrun/mobilerun-portal)**: o aplicativo Android que permite controlar e automatizar seu telefone.
- **[mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases)**: conecta um iPhone via USB, seja a este framework (`--local`) ou ao Mobilerun Cloud.
- **[iOS Portal](https://github.com/droidrun/ios-portal)**: o aplicativo iOS que permite ao framework controlar o Simulador iOS.
- **[mobile-harness](https://github.com/droidrun/mobile-harness)**: uma skill de agente que permite ao Claude Code, Codex e OpenClaw controlar Android, iOS e telefones na nuvem. Cartões de aplicativos ensinam ao agente como cada app funciona, e a memória compartilhada mantém o que ele aprende entre tarefas. Alcança 100% no AndroidWorld e 98,34% no iOSWorld ([resultados de benchmark](https://mobilerun.ai/benchmark/)).
- **[Mobilerun Cloud](https://mobilerun.ai)**: telefones na nuvem para agentes de IA. Telefones Android hospedados e iPhones dedicados para testar e executar seus agentes em dispositivos reais, com números de telefone e caixas de entrada para que fluxos completos como login e verificação funcionem nos seus próprios apps, dispositivos em várias regiões para testes localizados e gatilhos agendados e por eventos. Controle tudo pela API REST, SDKs de [Python](https://github.com/droidrun/mobilerun-sdk-python) e [TypeScript](https://github.com/droidrun/mobilerun-sdk-typescript) ou MCP, e acompanhe cada etapa ao vivo.

## 📚 Documentação

- [Início rápido do framework](https://docs.mobilerun.ai/framework/quickstart)
- [Início rápido do Mobilerun Cloud](https://docs.mobilerun.ai/quickstart)
- [Configuração de dispositivos](https://docs.mobilerun.ai/framework/guides/device-setup)
- [Guia da CLI](https://docs.mobilerun.ai/framework/guides/cli)
- [Referência do SDK](https://docs.mobilerun.ai/framework/sdk/reference)
- [Ferramentas personalizadas](https://docs.mobilerun.ai/framework/features/custom-tools)
- [Arquitetura do agente](https://docs.mobilerun.ai/framework/concepts/architecture)
- [Saída estruturada](https://docs.mobilerun.ai/framework/features/structured-output)
- [Rastreamento](https://docs.mobilerun.ai/framework/features/tracing)

## 👥 Contribuindo

Contribuições são bem-vindas. Sinta-se à vontade para enviar um pull request ou abrir uma issue.

## 📄 Licença

Este projeto é licenciado sob a Licença MIT. Veja [LICENSE](./LICENSE) para detalhes.

## Verificações de segurança

Para ajudar a detectar problemas de segurança antes de enviar alterações, execute:

```bash
bandit -r mobilerun
safety scan
```
