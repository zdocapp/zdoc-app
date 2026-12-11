<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->

<div align="center">

<img width="800" alt="Prévia do Weblab" src="assets/web-preview.webp">

<h3>Weblab</h3>

  <p align="center">
    Cursor para designers
    <br />
    <a href="https://docs.weblab.build"><strong>Explorar a documentação »</strong></a>
    <br />
    <br />
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=bug&template=bug-report---.md">Reportar bug</a>
    ·
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=enhancement&template=feature-request---.md">Solicitar recurso</a>
  </p>
  <!-- PROJECT SHIELDS -->
<!--
*** I'm using markdown "reference style" links for readability.
*** Reference links are enclosed in brackets [ ] instead of parentheses ( ).
*** See the bottom of this document for the declaration of the reference variables
*** for forks-url, stars-url, etc. This is an optional, concise syntax you may use.
*** https://www.markdownguide.org/basic-syntax/#reference-style-links
-->
<!-- [![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![Apache License][license-shield]][license-url] -->

> 📚 **Procurando documentação?** Consulte [`docs/README.md`](./docs/README.md) para ver o índice principal com documentação de agentes, guias, auditorias, notas de trabalho, produto/marketing, planos de recursos e arquivo. O código-fonte do site de documentação publicado fica em [`apps/docs`](./apps/docs).

[中文](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=zh) |
[Español](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=es) |
[Deutsch](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=de) |
[français](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=fr) |
[Português](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=pt) |
[Русский](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ru) |
[日本語](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ja) |
[한국어](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ko)

</div>

# Weblab

Um editor de código open source com foco visual para criar e editar projetos web reais com IA. O Weblab permite gerar projetos, inspecionar a prévia ao vivo, editar visualmente e manter essas alterações conectadas ao código.

Atualmente, o Weblab foca em React e projetos web como Next.js, Vite, Remix, Astro, TanStack Start e HTML estático, com suporte de primeira classe para TailwindCSS.

### 🚧 🚧 🚧 O Weblab ainda está em desenvolvimento 🚧 🚧 🚧

Estamos procurando ativamente contribuidores para ajudar a tornar o Weblab for Web uma experiência incrível de prompt-to-build. Confira as [issues abertas](https://github.com/Ludvig-Hedin/Weblab/issues) para ver a lista completa de recursos propostos (e problemas conhecidos) e colaborar com outros construtores.

## O que você pode fazer com o Weblab

- [x] Criar apps web em segundos
  - [x] Começar a partir de texto ou imagem
  - [x] Usar templates pré-construídos
  - [x] Detectar frameworks do projeto automaticamente
  - [x] Importar do Figma
  - [x] Importar de um repositório do GitHub
  - [ ] Abrir um PR em um repositório do GitHub (Em breve)
- [x] Editar seu app visualmente
  - [x] Usar uma interface no estilo Figma
  - [x] Visualizar seu app em tempo real
  - [x] Gerenciar ativos de marca e tokens
  - [x] Criar e navegar entre páginas
  - [x] Navegar por camadas
  - [x] Gerenciar imagens do projeto
  - [x] Detectar e usar componentes – _Anteriormente no [Weblab Desktop](https://github.com/Ludvig-Hedin/desktop)_
  - [ ] Painel de componentes com arrastar e soltar (Em breve)
  - [x] Usar Branching para experimentar designs
- [x] Ferramentas de desenvolvimento
  - [x] Editor de código em tempo real
  - [x] Salvar e restaurar checkpoints
  - [x] Executar comandos via CLI
  - [x] Conectar ao marketplace de apps
- [x] Fazer deploy do seu app em segundos
  - [x] Gerar links compartilháveis
  - [x] Vincular seu domínio personalizado
- [x] Colaborar com sua equipe
  - [x] Edição em tempo real
  - [x] Deixar comentários
- [ ] Recursos avançados de IA
  - [x] Enfileirar várias mensagens de uma vez
  - [x] Usar imagens como referências e ativos em um projeto
  - [ ] Configurar e usar MCPs em projetos
  - [ ] Permitir que o Weblab use a si mesmo como toolcall para criação e iteração de branches
- [x] Suporte avançado a projetos
  - [x] Suporte a projetos que não usam Next.js
  - [x] Suporte a projetos que não usam Tailwind

## Primeiros passos

Use nosso [app hospedado](https://weblab.build) ou [execute localmente](https://docs.weblab.build/developers/running-locally).

### Instaladores para Mac

- [Weblab para Mac 0.2.0, Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/desktop-local-v0.2.0/Weblab-mac-arm64.dmg)
- [Weblab Mini 0.1.0 build de teste, Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/weblab-mini-v0.1.0-20260928/Weblab-Mini-0.1.0-arm64.dmg)
- [Instaladores anteriores para Mac](https://github.com/Ludvig-Hedin/Weblab/releases)

Os instaladores são downloads de releases e não ficam armazenados no checkout do Git.

### Uso

Importe um projeto existente para o Weblab ou comece do zero dentro do editor. O Weblab é otimizado para apps web baseados em componentes e funciona com Next.js, Vite, Remix, Astro, TanStack Start e projetos HTML estáticos.

Use o chat de IA para criar ou editar o projeto em que você está trabalhando. A qualquer momento, você pode clicar com o botão direito em um elemento para abrir sua localização exata no código.

<br>

Desenhe novas divs e reorganize-as dentro de seus contêineres pai arrastando e soltando.

<img width="600" alt="imagem" src="assets/insert-div.png">

<br>

Visualize o código lado a lado com o design do seu site.

<img width="600" alt="imagem" src="assets/code-connect.png">

<br>

Use a barra de ferramentas do editor do Weblab para ajustar estilos Tailwind, manipular objetos diretamente e experimentar layouts.

<img width="600" alt="imagem" src="assets/text-styling.png" />

## Documentação

Para a documentação completa, acesse [docs.weblab.build](https://docs.weblab.build).

Para ver como contribuir, acesse [Contribuindo com o Weblab](https://docs.weblab.build/developers) em nossa documentação.

## Como funciona

<img width="676" alt="arquitetura" src="assets/architecture.png">

1. Quando você cria um app, carregamos o código em um web container
2. O container executa e serve o código
3. Nosso editor recebe o link de prévia e o exibe em um iFrame
4. Nosso editor lê e indexa o código a partir do container
5. Instrumentamos o código para mapear os elementos até o seu lugar no código
6. Quando o elemento é editado, atualizamos primeiro no iFrame e depois no código
7. Nosso chat de IA também tem acesso ao código e ferramentas para entendê-lo e editá-lo

Essa arquitetura pode escalar para qualquer linguagem ou framework que exiba elementos DOM de forma declarativa, como JSX, TSX e HTML. Atualmente, o Weblab foca na stack web moderna mantendo a camada de frameworks extensível.

Para um passo a passo completo, confira nossa [Documentação de Arquitetura](https://docs.weblab.build/developers/architecture).

### Nossa Stack Tecnológica

#### Frontend e editor

- [Next.js](https://nextjs.org/) - Aplicação web App Router
- [React](https://react.dev/) - Runtime de UI
- [TailwindCSS](https://tailwindcss.com/) - Estilização
- [MobX](https://mobx.js.org/) - Gerenciamento de estado do editor
- [CodeMirror](https://codemirror.net/) - Edição de código
- [TipTap](https://tiptap.dev/) - Compositor de prompts de IA

#### Backend, dados e autenticação

- [Convex](https://www.convex.dev/) - Backend da aplicação, dados em tempo real e armazenamento de arquivos
- [Clerk](https://clerk.com/) - Autenticação e identidade de usuário
- [tRPC](https://trpc.io/) - Camada de API legada enquanto os pontos de chamada restantes migram para o Convex
- [Supabase](https://supabase.com/) + [Drizzle](https://orm.drizzle.team/) - Camada de dados legada mantida para compatibilidade de migração

#### IA

- [AI SDK](https://ai-sdk.dev/) - Cliente LLM e UI em streaming
- [OpenRouter](https://openrouter.ai/) - Provedor de modelos LLM
- [Morph Fast Apply](https://morphllm.com) - Provedor de modelos fast apply
- [Relace](https://relace.ai) - Provedor de modelos fast apply

#### Sandboxes, deploy e infraestrutura

- [CodeSandbox SDK](https://codesandbox.io/docs/sdk) - Sandboxes de desenvolvimento na nuvem
- [Vercel Sandbox](https://vercel.com/docs/vercel-sandbox) - Runtime de sandbox em nuvem opcional
- [Freestyle](https://www.freestyle.sh/) - Hospedagem gerenciada de apps
- [Railway](https://railway.com/) - Deploy do app Weblab e da documentação

#### Runtime

- [Bun](https://bun.sh/) - Gerenciador de pacotes do monorepo, scripts e runtime
- [Docker](https://www.docker.com/) - Gerenciamento de contêineres

## Contribuindo

![imagem](https://github.com/user-attachments/assets/ecc94303-df23-46ae-87dc-66b040396e0b)

Se você tiver uma sugestão para melhorar o projeto, faça um fork do repositório e abra um pull request. Você também pode [abrir issues](https://github.com/Ludvig-Hedin/Weblab/issues).

Veja [CONTRIBUTING.md](CONTRIBUTING.md) para instruções e código de conduta.

## Contato

- Equipe:
  [E-mail](mailto:contact@weblab.build)
- Projeto:
  [https://github.com/Ludvig-Hedin/Weblab](https://github.com/Ludvig-Hedin/Weblab)
- Site: [https://weblab.build](https://weblab.build)

## Licença

Distribuído sob a licença Apache 2.0. Veja [LICENSE.md](LICENSE.md) para mais informações.

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[forks-shield]: https://img.shields.io/github/forks/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[forks-url]: https://github.com/Ludvig-Hedin/Weblab/network/members
[stars-shield]: https://img.shields.io/github/stars/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[stars-url]: https://github.com/Ludvig-Hedin/Weblab/stargazers
[issues-shield]: https://img.shields.io/github/issues/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[issues-url]: https://github.com/Ludvig-Hedin/Weblab/issues
[license-shield]: https://img.shields.io/github/license/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[license-url]: https://github.com/Ludvig-Hedin/Weblab/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/company/weblab
[twitter-shield]: https://img.shields.io/badge/-Twitter-black?logo=x&colorB=555
[twitter-url]: https://x.com/weblab
[discord-shield]: https://img.shields.io/badge/-Discord-black?logo=discord&colorB=555
[discord-url]: https://discord.gg/hERDfFZCsH
[React.js]: https://img.shields.io/badge/react-%2320232a.svg?logo=react&logoColor=%2361DAFB
[React-url]: https://reactjs.org/
[TailwindCSS]: https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?logo=tailwind-css&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[Electron.js]: https://img.shields.io/badge/Electron-191970?logo=Electron&logoColor=white
[Electron-url]: https://www.electronjs.org/
[Vite.js]: https://img.shields.io/badge/vite-%23646CFF.svg?logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev/
[product-screenshot]: assets/brand.png
[weave-shield]: https://img.shields.io/endpoint?url=https%3A%2F%2Fapp.workweave.ai%2Fapi%2Frepository%2Fbadge%2Forg_pWcXBHJo3Li2Te2Y4WkCPA33%2F820087727&cacheSeconds=3600&labelColor=#131313
[weave-url]: https://app.workweave.ai/reports/repository/org_pWcXBHJo3Li2Te2Y4WkCPA33/820087727
