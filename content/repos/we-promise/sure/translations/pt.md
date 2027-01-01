[![Ask DeepWiki](https://img.shields.io/badge/Ask-DeepWiki-blue)](https://deepwiki.com/we-promise/sure)
[![Ver dados de desempenho no Skylight](https://badges.skylight.io/typical/s6PEZSKwcklL.svg)](https://oss.skylight.io/app/applications/s6PEZSKwcklL)
[![Dosu](https://raw.githubusercontent.com/dosu-ai/assets/main/dosu-badge.svg)](https://app.dosu.dev/a72bdcfd-15f5-4edc-bd85-ea0daa6c3adc/ask)
[![Pipelock Security Scan](https://github.com/we-promise/sure/actions/workflows/pipelock.yml/badge.svg)](https://github.com/we-promise/sure/actions/workflows/pipelock.yml)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-dark.webp">
  <img alt="O painel do Sure em duas colunas (fluxo de caixa, patrimônio líquido, gastos e saídas) ao lado do assistente de IA respondendo a uma pergunta sobre economias" src="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-light.webp">
</picture>

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://readme-i18n.com/de/we-promise/sure">Deutsch</a> | 
  <a href="https://readme-i18n.com/es/we-promise/sure">Español</a> | 
  <a href="https://readme-i18n.com/fr/we-promise/sure">Français</a> | 
  <a href="https://readme-i18n.com/ja/we-promise/sure">日本語</a> | 
  <a href="https://readme-i18n.com/ko/we-promise/sure">한국어</a> | 
  <a href="https://readme-i18n.com/pt/we-promise/sure">Português</a> | 
  <a href="https://readme-i18n.com/ru/we-promise/sure">Русский</a> | 
  <a href="https://readme-i18n.com/zh/we-promise/sure">中文</a>
</p>

# Sure: O aplicativo de finanças pessoais para todos

<b>Participe: [Discord](https://discord.gg/36ZGBsxYEK) • [Site](https://sure.am) • [Issues](https://github.com/we-promise/sure/issues)</b>

> [!IMPORTANT]
> Este repositório é um fork comunitário do agora abandonado projeto Maybe Finance. <br />
> Saiba mais no documento da [versão final](https://github.com/maybe-finance/maybe/releases/tag/v0.6.0).

## História de origem

A equipe da [Maybe Finance](https://github.com/maybe-finance/maybe) (repositório arquivado/abandonado) passou a maior parte de 2021–2022 construindo um aplicativo completo de finanças pessoais e gestão de patrimônio. Ele incluía até um recurso “Ask an Advisor” que conectava os usuários a um CFP/CFA real — tudo incluído na sua assinatura.

O lado comercial não deu certo e eles encerraram o desenvolvimento do aplicativo em meados de 2023.

Depois de gastar quase US$ 1 milhão em desenvolvimento (funcionários, contratados, provedores de dados, infraestrutura etc.), a equipe tornou o aplicativo de código aberto. O objetivo era permitir que os usuários o auto-hospedassem gratuitamente — e eventualmente lançar uma versão hospedada por uma pequena taxa.

Eles de fato lançaram essa versão hospedada … brevemente.

Isso também não funcionou — pelo menos não como um negócio B2C sustentável — então aqui estamos: mantendo um fork mantido pela comunidade para manter a base de código viva e ver aonde isso pode chegar.

Junte-se a nós!

## Hospedando o Sure

O Sure é um aplicativo de finanças pessoais totalmente funcional que pode ser [auto-hospedado com Docker](docs/hosting/docker.md).
O Sure pode ser acessado por um navegador, pelo aplicativo de desktop para macOS, pelo aplicativo móvel, por clientes de API e por agentes LLM. Veja [Clientes do Sure](docs/clients.md) para uma visão geral.

## Forking e atribuição

Este repositório é um fork comunitário do repositório arquivado Maybe Finance.
Você é livre para fazer fork sob a licença AGPLv3 — mas adoraríamos que você ficasse por aqui e contribuísse neste repositório.

Para permanecer em conformidade e evitar problemas de marca registrada:

- Certifique-se de incluir a [licença AGPLv3](https://github.com/maybe-finance/maybe/blob/main/LICENSE) original e declarar claramente no seu README que o seu fork é baseado no Maybe Finance, mas **não é afiliado nem endossado pela** Maybe Finance Inc.
- "Maybe" é uma marca registrada da Maybe Finance Inc. e, portanto, seu uso NÃO é permitido em repositórios bifurcados (nem o logotipo).

## Problemas de desempenho

Com aplicativos intensivos em dados, inevitavelmente surgem problemas de desempenho. Configuramos um painel público mostrando as requisições problemáticas observadas no site de demonstração, junto com os stacktraces para ajudar a depurá-las.

[https://oss.skylight.io/app/applications/F83VKBPfaAlS/recent/6h/endpoints](https://oss.skylight.io/app/applications/F83VKBPfaAlS/recent/6h/endpoints)

Qualquer contribuição que ajude a melhorar o desempenho é muito bem-vinda.

## Configuração de desenvolvimento local

**Se você está tentando _auto-hospedar_ o aplicativo, [leia este guia para começar](docs/hosting/docker.md).**
Baixe os arquivos compose da [versão mais recente](https://github.com/we-promise/sure/releases/latest), conforme indicado no guia. Os arquivos `compose.example*.yml` em `main` acompanham o desenvolvimento e podem exigir uma imagem mais recente do que `stable`.

As instruções abaixo são para desenvolvedores começarem a contribuir com o aplicativo.

### Requisitos

- Veja o arquivo `.ruby-version` para a versão do Ruby necessária
- PostgreSQL 12 ou posterior (última versão estável recomendada)
- Redis > 5.4 (última versão estável recomendada)

### Primeiros passos
```sh
cd sure
cp .env.local.example .env.local
bin/setup
bin/dev

# Optionally, load demo data
rake demo_data:default
```

Acesse http://localhost:3000 para ver o aplicativo.

Se você carregou os dados de demonstração opcionais, faça login com estas credenciais:

- E-mail: `user@example.com`
- Senha: `Password1!`

Para mais instruções, veja os guias abaixo.

### Guias de configuração

- [Configuração de desenvolvimento no Mac](https://github.com/we-promise/sure/wiki/Mac-Dev-Setup-Guide)
- [Configuração de desenvolvimento no Linux](https://github.com/we-promise/sure/wiki/Linux-Dev-Setup-Guide)
- [Configuração de desenvolvimento no Windows](https://github.com/we-promise/sure/wiki/Windows-Dev-Setup-Guide)
- Dev containers - visite [este guia](https://code.visualstudio.com/docs/devcontainers/containers)

### Instalação em um clique

O Render espera que cada branch de destino do botão tenha um arquivo `render.yaml` na raiz do repositório. Os arquivos Blueprint prontos por branch ficam em `branches/<branch-name>/render.yaml` em um repositório separado e podem ser copiados para a raiz de cada branch correspondente.

[![Sure no CoreHost: a partir de US$2.30/mês](https://api.corehost.io/public/v1/apps/sure/badge/price?theme=light)](https://corehost.io/p/sure?utm_source=github&utm_medium=readme)

| Opção | O que implanta | `latest` | `stable` |
| --- | --- | --- | --- |
| **Sure - No AI** | Sure web, worker Sidekiq, Render Postgres e Render Key Value. Tokens de IA ficam intencionalmente em branco. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai) |
| **Sure - Simple AI** | Sure com configurações de IA baseadas em OpenAI, Postgres pronto para pgvector, Sidekiq e Render Key Value. O Render solicita o token da OpenAI. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai) |
| **Sure - External AI** | Sure com configurações de assistente externo mais AlphaClaw, que gerencia o gateway OpenClaw no Render. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai) |

[![Run on PikaPods](https://www.pikapods.com/static/run-button.svg)](https://www.pikapods.com/pods?run=sure)

[![Deploy on Hostim](https://hostim.dev/img/deploy-button.svg)](https://console.hostim.dev/dashboard?preview=1&modal=1&template=sure)

[![Implantar Sure no Weeny Cloud](https://weeny.cloud/deploy-on-weeny-cloud.svg)](https://weeny.cloud/deploy/sure)

## Licença e marcas registradas

Maybe e Sure são ambos distribuídos sob uma [licença AGPLv3](https://github.com/we-promise/sure/blob/main/LICENSE).
- "Maybe" é uma marca registrada da Maybe Finance, Inc.
- "Sure" não é, e refere-se a este fork comunitário.
