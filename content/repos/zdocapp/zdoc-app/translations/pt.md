<div align="center">

# zdoc.app

**Traduções de README em 9 idiomas, gratuitas e sem poluir seu repositório, para projetos open-source no GitHub — sincronizadas diariamente.**

[Site](https://zdoc.app) · [Adicionar seu repositório (30s)](https://zdoc.app/en/add) · [GitHub Trending](https://zdoc.app/en/trending) · [Enviar via Issue](https://github.com/zdocapp/zdoc-app/issues/new?template=submit-repo.yml)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/zdocapp/zdoc-app) | 
[Español](https://zdoc.app/es/zdocapp/zdoc-app) | 
[Français](https://zdoc.app/fr/zdocapp/zdoc-app) | 
[日本語](https://zdoc.app/ja/zdocapp/zdoc-app) | 
[한국어](https://zdoc.app/ko/zdocapp/zdoc-app) | 
[Português](https://zdoc.app/pt/zdocapp/zdoc-app) | 
[Русский](https://zdoc.app/ru/zdocapp/zdoc-app) | 
[中文](https://zdoc.app/zh/zdocapp/zdoc-app)

</div>

---

## Por que mantenedores usam o zdoc.app

- **Zero poluição no repositório** — Mantenha seu repositório e o histórico do git limpos. Sem arquivos `README_xx.md` para manter, sem PRs de tradução ruidosos para revisar e sem segredos de CI para configurar.
- **Sincronização incremental diária** — As atualizações no `README.md` upstream são acompanhadas diariamente via `git diff` exato, atualizando apenas as seções modificadas para manter as traduções existentes consistentes.
- **Analytics de leitores gratuito em tempo real** — Cada página de projeto inclui um painel ao vivo de UV/PV multilíngue para que você veja de onde vêm seus leitores globais (`简体中文`, `日本語`, `한국어`, `Español`, etc.).
- **Markdown pronto para LLMs** — Leitores e ferramentas de IA podem copiar o Markdown traduzido limpo (`Copy page for LLMs`), baixar arquivos `.md` diretamente ou abrir páginas no ChatGPT com um clique.
- **Qualidade aberta e verificável** — Cada arquivo traduzido, verificação estática rigorosa e diff de atualização fica disponível de forma transparente neste repositório público.

## Como funciona e garantia de qualidade

```text
Upstream README Commit ──▶ Exact git diff ──▶ Coding Agent Harness ──▶ Strict Static Gate ──▶ Global Edge (zdoc.app)
```

A maioria dos bots de tradução de README fatia o Markdown em blocos arbitrários, insere placeholders frágeis, chama APIs brutas de LLM de forma isolada e junta o texto novamente — frequentemente perdendo o contexto do documento, quebrando HTML/tabelas complexas ou perdendo consistência terminológica.

**O zdoc.app adota uma abordagem fundamentalmente diferente:**

- **Coding Agent Harness, não fragmentação via API bruta** — Em vez de dividir e remontar texto artificialmente, o zdoc executa um **Coding Agent** diretamente sobre o seu `README.md` completo. Com contexto integral do arquivo e ferramentas nativas de edição de arquivos, ele realiza uma tradução cirúrgica que preserva o tom, a precisão técnica e a estrutura do documento muito melhor do que chamadas isoladas de API.
- **Atualizações incrementais cirúrgicas com `git diff`** — Quando o seu README upstream muda, o zdoc nunca retraduz o documento inteiro sem necessidade. Ele inspeciona o `git diff` exato e atualiza apenas os parágrafos, títulos ou linhas de tabela alterados, mantendo estáveis as traduções já validadas.
- **Preservação rigorosa de estrutura e terminologia** — Blocos de código delimitados, código inline, comandos CLI, caminhos de arquivo, badges, layouts HTML (`<details>`, `<picture>`, `<table>`), GitHub Callouts (`[!NOTE]`, `[!TIP]`, `[!WARNING]`, etc.) e `preserve_terms` específicos do repositório são estritamente preservados. Links e imagens relativos são resolvidos automaticamente em tempo de build para que nada quebre.
- **Gate de qualidade determinístico sem avisos** — Antes de qualquer atualização ir ao ar, cada arquivo de idioma precisa passar pelo `validate.mjs --strict` com **0 erros e 0 avisos**: verificando o alinhamento do SHA de commit de origem, contagem balanceada de delimitadores de blocos de código, paridade de URLs 1:1 (zero links alterados ou perdidos), contagem de GitHub Callouts, integridade do sistema de escrita de destino, proteção contra truncamento e ausência de preâmbulos de IA ou resíduos de placeholders.

## Analytics de leitores integrado

Veja quais regiões e idiomas realmente leem sua documentação — incluído automaticamente para cada repositório indexado, sem scripts de rastreamento ou criação de conta:

<p align="center">
  <img src="./docs/assets/reader-analytics-preview.png" alt="Painel de Analytics de leitores do zdoc.app mostrando leitores online em tempo real, tendências multilíngues de 30 dias e detalhamento por idioma" width="780" />
</p>

## Idiomas suportados (9)

`English` · `简体中文` · `日本語` · `한국어` · `Español` · `Français` · `Deutsch` · `Português` · `Русский`

## Projetos em destaque com zdoc.app

| Repositório | Stars | Prévias ao vivo (Todos os 8 idiomas traduzidos) |
| --- | :---: | --- |
| [`Significant-Gravitas/AutoGPT`](https://github.com/Significant-Gravitas/AutoGPT) | ![Stars](https://img.shields.io/github/stars/Significant-Gravitas/AutoGPT?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Significant-Gravitas/AutoGPT) · [日本語](https://zdoc.app/ja/Significant-Gravitas/AutoGPT) · [한국어](https://zdoc.app/ko/Significant-Gravitas/AutoGPT) · [Español](https://zdoc.app/es/Significant-Gravitas/AutoGPT) · [Français](https://zdoc.app/fr/Significant-Gravitas/AutoGPT) · [Deutsch](https://zdoc.app/de/Significant-Gravitas/AutoGPT) · [Português](https://zdoc.app/pt/Significant-Gravitas/AutoGPT) · [Русский](https://zdoc.app/ru/Significant-Gravitas/AutoGPT) |
| [`Shubhamsaboo/awesome-llm-apps`](https://github.com/Shubhamsaboo/awesome-llm-apps) | ![Stars](https://img.shields.io/github/stars/Shubhamsaboo/awesome-llm-apps?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Shubhamsaboo/awesome-llm-apps) · [日本語](https://zdoc.app/ja/Shubhamsaboo/awesome-llm-apps) · [한국어](https://zdoc.app/ko/Shubhamsaboo/awesome-llm-apps) · [Español](https://zdoc.app/es/Shubhamsaboo/awesome-llm-apps) · [Français](https://zdoc.app/fr/Shubhamsaboo/awesome-llm-apps) · [Deutsch](https://zdoc.app/de/Shubhamsaboo/awesome-llm-apps) · [Português](https://zdoc.app/pt/Shubhamsaboo/awesome-llm-apps) · [Русский](https://zdoc.app/ru/Shubhamsaboo/awesome-llm-apps) |
| [`shiyu-coder/Kronos`](https://github.com/shiyu-coder/Kronos) | ![Stars](https://img.shields.io/github/stars/shiyu-coder/Kronos?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/shiyu-coder/Kronos) · [日本語](https://zdoc.app/ja/shiyu-coder/Kronos) · [한국어](https://zdoc.app/ko/shiyu-coder/Kronos) · [Español](https://zdoc.app/es/shiyu-coder/Kronos) · [Français](https://zdoc.app/fr/shiyu-coder/Kronos) · [Deutsch](https://zdoc.app/de/shiyu-coder/Kronos) · [Português](https://zdoc.app/pt/shiyu-coder/Kronos) · [Русский](https://zdoc.app/ru/shiyu-coder/Kronos) |
| [`lfnovo/open-notebook`](https://github.com/lfnovo/open-notebook) | ![Stars](https://img.shields.io/github/stars/lfnovo/open-notebook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/lfnovo/open-notebook) · [日本語](https://zdoc.app/ja/lfnovo/open-notebook) · [한국어](https://zdoc.app/ko/lfnovo/open-notebook) · [Español](https://zdoc.app/es/lfnovo/open-notebook) · [Français](https://zdoc.app/fr/lfnovo/open-notebook) · [Deutsch](https://zdoc.app/de/lfnovo/open-notebook) · [Português](https://zdoc.app/pt/lfnovo/open-notebook) · [Русский](https://zdoc.app/ru/lfnovo/open-notebook) |
| [`rustfs/rustfs`](https://github.com/rustfs/rustfs) | ![Stars](https://img.shields.io/github/stars/rustfs/rustfs?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/rustfs/rustfs) · [日本語](https://zdoc.app/ja/rustfs/rustfs) · [한국어](https://zdoc.app/ko/rustfs/rustfs) · [Español](https://zdoc.app/es/rustfs/rustfs) · [Français](https://zdoc.app/fr/rustfs/rustfs) · [Deutsch](https://zdoc.app/de/rustfs/rustfs) · [Português](https://zdoc.app/pt/rustfs/rustfs) · [Русский](https://zdoc.app/ru/rustfs/rustfs) |
| [`topoteretes/cognee`](https://github.com/topoteretes/cognee) | ![Stars](https://img.shields.io/github/stars/topoteretes/cognee?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/topoteretes/cognee) · [日本語](https://zdoc.app/ja/topoteretes/cognee) · [한국어](https://zdoc.app/ko/topoteretes/cognee) · [Español](https://zdoc.app/es/topoteretes/cognee) · [Français](https://zdoc.app/fr/topoteretes/cognee) · [Deutsch](https://zdoc.app/de/topoteretes/cognee) · [Português](https://zdoc.app/pt/topoteretes/cognee) · [Русский](https://zdoc.app/ru/topoteretes/cognee) |
| [`onlook-dev/onlook`](https://github.com/onlook-dev/onlook) | ![Stars](https://img.shields.io/github/stars/onlook-dev/onlook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/onlook-dev/onlook) · [日本語](https://zdoc.app/ja/onlook-dev/onlook) · [한국어](https://zdoc.app/ko/onlook-dev/onlook) · [Español](https://zdoc.app/es/onlook-dev/onlook) · [Français](https://zdoc.app/fr/onlook-dev/onlook) · [Deutsch](https://zdoc.app/de/onlook-dev/onlook) · [Português](https://zdoc.app/pt/onlook-dev/onlook) · [Русский](https://zdoc.app/ru/onlook-dev/onlook) |
| [`BuilderIO/gpt-crawler`](https://github.com/BuilderIO/gpt-crawler) | ![Stars](https://img.shields.io/github/stars/BuilderIO/gpt-crawler?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/BuilderIO/gpt-crawler) · [日本語](https://zdoc.app/ja/BuilderIO/gpt-crawler) · [한국어](https://zdoc.app/ko/BuilderIO/gpt-crawler) · [Español](https://zdoc.app/es/BuilderIO/gpt-crawler) · [Français](https://zdoc.app/fr/BuilderIO/gpt-crawler) · [Deutsch](https://zdoc.app/de/BuilderIO/gpt-crawler) · [Português](https://zdoc.app/pt/BuilderIO/gpt-crawler) · [Русский](https://zdoc.app/ru/BuilderIO/gpt-crawler) |
| [`confident-ai/deepeval`](https://github.com/confident-ai/deepeval) | ![Stars](https://img.shields.io/github/stars/confident-ai/deepeval?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/confident-ai/deepeval) · [日本語](https://zdoc.app/ja/confident-ai/deepeval) · [한국어](https://zdoc.app/ko/confident-ai/deepeval) · [Español](https://zdoc.app/es/confident-ai/deepeval) · [Français](https://zdoc.app/fr/confident-ai/deepeval) · [Deutsch](https://zdoc.app/de/confident-ai/deepeval) · [Português](https://zdoc.app/pt/confident-ai/deepeval) · [Русский](https://zdoc.app/ru/confident-ai/deepeval) |
| [`HuLaSpark/HuLa`](https://github.com/HuLaSpark/HuLa) | ![Stars](https://img.shields.io/github/stars/HuLaSpark/HuLa?style=flat-square&label=%E2%98%85) | [English](https://zdoc.app/en/HuLaSpark/HuLa) · [日本語](https://zdoc.app/ja/HuLaSpark/HuLa) · [한국어](https://zdoc.app/ko/HuLaSpark/HuLa) · [Español](https://zdoc.app/es/HuLaSpark/HuLa) · [Français](https://zdoc.app/fr/HuLaSpark/HuLa) · [Deutsch](https://zdoc.app/de/HuLaSpark/HuLa) · [Português](https://zdoc.app/pt/HuLaSpark/HuLa) · [Русский](https://zdoc.app/ru/HuLaSpark/HuLa) |

## Adicione seu repositório em 30 segundos

1. Abra **[zdoc.app/en/add](https://zdoc.app/en/add)** (ou **[zdoc.app/zh/add](https://zdoc.app/zh/add)**) e informe `owner/repo` — o idioma original do seu README é excluído automaticamente do trecho gerado, e você pode escolher todos os idiomas suportados ou um subconjunto.
2. Copie a barra de idiomas em Markdown ou HTML gerada para o topo do seu `README.md` e faça push para o branch padrão.
3. Clique em **Verificar link e enviar** (ou simplesmente clique em qualquer link do zdoc que você acabou de adicionar) — após a verificação, seu repositório entra automaticamente na fila sem precisar preencher uma Issue manual, e as traduções são publicadas no lote diário (normalmente no ar em até 24 horas).

## Perguntas frequentes (FAQ)

**O zdoc vai abrir PRs ou adicionar arquivos ao meu repositório?**  
Não. O zdoc nunca escreve no seu repositório, nunca abre PRs de tradução e não exige instalação de GitHub App nem tokens. Você simplesmente adiciona uma barra de idiomas apontando para o `zdoc.app` no seu `README.md`.

**É realmente gratuito?**  
Sim — 100% gratuito para repositórios públicos open-source, sem cadastro, sem paywall e sem cartão de crédito.

**Como as atualizações são sincronizadas? Editar 1 linha retraduz meu README inteiro?**  
O zdoc verifica os repositórios indexados diariamente. Quando seu `README.md` muda, ele calcula o `git diff` exato e aplica edições incrementais cirúrgicas apenas nas seções modificadas, mantendo intactas as seções não alteradas.

**Isso vai quebrar meus blocos de código, caminhos relativos de imagens, badges ou HTML complexo?**  
Não. Blocos de código, código inline, atributos HTML, badges e GitHub Callouts são estritamente preservados, links e imagens relativos são resolvidos automaticamente para o seu repositório e cada atualização precisa passar pelo `validate.mjs --strict` com 0 erros e 0 avisos antes de ser publicada.

**Posso escolher apenas idiomas específicos ou proteger nomes de marca e termos técnicos?**  
Sim. Em [zdoc.app/en/add](https://zdoc.app/en/add), selecione todos os idiomas suportados ou apenas o subconjunto desejado — o zdoc corresponde automaticamente aos idiomas incorporados no seu README. Para manter nomes de marca ou termos técnicos específicos sem tradução (`preserve_terms`), informe-os ao enviar ou abra uma Issue a qualquer momento.

**Como vejo o analytics de leitores do meu projeto?**  
Não são necessários scripts de rastreamento nem contas. Abra qualquer página do seu projeto no `zdoc.app` e clique em **Ver tendências** na parte inferior para ver leitores online em tempo real e o tráfego de 7D/30D detalhado por idioma.

**Como posso relatar um problema de tradução ou cancelar a participação?**  
Cada arquivo traduzido está hospedado publicamente neste repositório — fique à vontade para abrir uma Issue ou enviar um PR para aprimorar qualquer trecho. Se quiser parar de usar o serviço, basta remover os links do zdoc do seu `README.md`; não há nenhum vínculo (lock-in).
