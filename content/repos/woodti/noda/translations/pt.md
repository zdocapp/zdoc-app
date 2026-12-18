<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Ícone do app Noda" />

# Noda

### Quadro branco infinito nativo para macOS em Swift puro, sem dependências, sem Electron, local-first e com suporte a AI Agent

*Calor artesanal do Excalidraw × precisão arquitetural do Draw.io · ~5 MB superleve · `noda` CLI &amp; Claude Code / Codex Skill integrados*

<p>
  <a href="https://woodui.com/noda/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Site oficial" /></a>
  <a href="https://woodui.com/noda/templates/"><img src="https://img.shields.io/badge/Templates-10%E5%A5%97%E5%85%8D%E8%B4%B9%E6%A8%A1%E6%9D%BF-0EA5E9?style=flat-square" alt="Central de modelos" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Última versão" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Swift puro" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Notarizado pela Apple" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="Licença MIT" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Grupo do Telegram" /></a>
  <a href="#community"><img src="https://img.shields.io/badge/WeChat-%E5%BE%AE%E4%BF%A1%E4%BA%A4%E6%B5%81%E7%BE%A4-07C160?style=flat-square&logo=wechat&logoColor=white" alt="Grupo do WeChat" /></a>
</p>

<p>
  <b>简体中文</b> ·
  <a href="README.en.md">English</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a>
</p>

<p>
  <a href="#接入-claude-code-与-codex">Claude Code &amp; Codex</a> ·
  <a href="#双风格与主题工作室">Motor de estilo duplo</a> ·
  <a href="#丝滑创作思维导图表格与排版">Mapas mentais e tabelas</a> ·
  <a href="#为什么选择诺达画板">Comparativo</a> ·
  <a href="#安装与使用">Instalação</a> ·
  <a href="#community">Comunidade WeChat / TG</a> ·
  <a href="https://woodui.com/noda/docs/cli-and-agent-skill/">Docs da CLI</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Demonstração ao vivo do Noda: alternância de estilo duplo, blueprint de engenharia, mapas mentais e tabelas interativas" width="100%" />

</div>

---

> **Ferramenta nativa para macOS de quadro branco infinito e diagramas de arquitetura em Swift puro, sem dependências de terceiros, sem Electron, local-first e ultraleve (código aberto MIT, grátis para sempre).**
> Combina a **estética desenhada à mão do Excalidraw** com a **precisão arquitetural do Draw.io**, trazendo mapas mentais com múltiplos layouts, tabelas editáveis, galeria de pastas locais e busca em Pinyin em milissegundos. Também oferece suporte nativo a **AI Agents** (`noda` CLI e Agent Skill integrados para que **Claude Code**, **Codex**, **Cursor** e **OpenCode** criem diagramas, apliquem patches parciais e façam hot reload em tempo real, além de integração opcional com DeepSeek, Ollama e Apple Intelligence no app).
>
> 🌐 **Site oficial**: [woodui.com/noda](https://woodui.com/noda/) · 🧩 **Modelos gratuitos**: [10 modelos open source](https://woodui.com/noda/templates/) · 📖 **Docs da CLI**: [Guia de CLI &amp; Agent Skill](https://woodui.com/noda/docs/cli-and-agent-skill/)

---

## Uso com Claude Code & Codex

Em 30 segundos, coloque seu assistente de código com IA para desenhar, editar e exportar diagramas diretamente no Noda:

### 1. Instale o Noda e a CLI `noda`

```bash
brew install --cask woodti/tap/noda
```

*(Se instalou manualmente via DMG, execute `ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda` para adicionar a CLI integrada ao PATH.)*

### 2. Instale o plugin oficial ou o Agent Skill

| Ferramenta | Comando de instalação |
| :--- | :--- |
| **Claude Code** (Plugin oficial) | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. Peça para a IA desenhar diretamente no chat

- "Analise a cadeia de chamadas de serviços deste repositório, desenhe um diagrama de arquitetura de sistema no estilo blueprint no Noda e abra-o."
- "Leia o quadro 'Order Service Architecture' no Noda, adicione um cache Redis e uma fila dead-letter Kafka sem bagunçar o layout existente."
- "Transforme `docs/rfc-auth.md` em uma página de mapa mental e uma segunda página com tabela comparativa de SLA."
- "Exporte este diagrama de arquitetura como PNG 2× em alta resolução para `./docs/architecture.png` para incluir no PR."

### Hot reload em tempo real + Desfazer em um passo (`⌘Z`)

Quando o Claude Code ou Codex modifica via `noda patch` um quadro aberto no **Noda.app**, a tela faz **hot reload automaticamente** preservando o enquadramento e empilha um snapshot de Undo — pressione `⌘Z` para reverter na hora se não gostar, ou ajuste o layout manualmente se aprovar.

<details>
<summary><b>Expandir para ver comandos comuns da CLI <code>noda</code></b></summary>

```bash
# 用 Mermaid 直接创建架构图并在 Noda.app 中打开
noda create "订单服务架构" --style architectural --theme blueprint --bg grid --mermaid - --open <<'EOF'
flowchart LR
  Client[Web & iOS] --> GW[API Gateway]
  GW --> Order[订单服务]
  Order --> DB[(PostgreSQL)]
  Order --> Cache[(Redis)]
EOF

# 列出画板 & 读取 Token 优化语义 JSON（含节点引用 n1, n2, e1...）
noda list
noda read "订单服务架构" --format json

# 对已有画板做局部增量补丁（增/改/删节点、连线、分组、换肤，不重画整张图）
noda patch "订单服务架构" --open <<'EOF'
{
  "summary": "补充 Kafka 事件总线",
  "operations": [
    { "op": "createNode", "ref": "mq", "kind": "database", "role": "queue", "text": "Kafka", "near": "n3", "placement": "below", "stroke": "purple", "fill": "fillPurple" },
    { "op": "connect", "from": "n3", "to": "mq", "label": "OrderCreated", "routing": "orthogonal" }
  ]
}
EOF

# 原生思维导图、Markdown 表格、多分页工作簿与无头高清导出
noda mindmap "版本路线图" --outline @roadmap.md --layout balanced --open
noda table "订单服务架构" --new-page "服务 SLA" --markdown @slas.md
noda export "订单服务架构" --to ./docs/architecture.png --scale 2
noda schema   # 查看完整 CanvasPatchBatch JSON 协议定义
```

</details>

---

## Estilo duplo e estúdio de temas

O mesmo diagrama serve tanto para brainstorming quanto para documentos de revisão técnica. Alterne com um clique na parte inferior entre o **estilo artesanal do Excalidraw** e o **estilo arquitetural preciso do Draw.io**, combinados com **7 temas selecionados** (Papel quente, Branco puro, Menta suave, Azul céu, Blueprint de engenharia, Espaço escuro, Seguir sistema) e **5 fundos infinitos** (Pontos, Grade de engenharia, Grade isométrica 30°, Pautado, Sólido).

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Estilo desenhado à mão Excalidraw + grade de pontos Papel quente" />
      <br />
      <sub><b>Desenhado à mão · Papel quente</b> — Expresse ideias com leveza e traço artesanal</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Estilo arquitetural preciso Draw.io + tema Blueprint de engenharia" />
      <br />
      <sub><b>Arquitetura · Blueprint</b> — Vetores nítidos e roteamento ortogonal prontos para apresentar</sub>
    </td>
  </tr>
</table>

- **Cadernos multipágina (`⌘T`)**: Organize várias telas como "Arquitetura do sistema", "Mapa mental" e "Cronograma de releases" no mesmo quadro.
- **Conectores com ancoragem inteligente**: Passe o cursor pela borda de qualquer nó para puxar setas magnéticas que se rerroteiam automaticamente ao mover nós, com suporte a linhas curvas, retas e ortogonais de 90°.

---

## Criação fluida: mapas mentais, tabelas e tipografia

Muito além de caixas e setas — o Noda reúne os três formatos mais usados por engenheiros e product managers (**diagramas de arquitetura, mapas mentais e tabelas de dados**) em uma única tela infinita com fluidez total pelo teclado.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Demonstração da barra tipográfica flutuante, inspetor de propriedades e três layouts automáticos de mapa mental" width="100%" />
</div>

<br />

- **Mapas mentais interativos nativos (`M`)**: `Tab` cria nó filho, `⌘↩` cria nó irmão, com troca em um clique entre os layouts automáticos **Equilibrado / Expansão à direita / Organograma descendente**, recolhimento de ramos (badge `+N`) e importação/exportação de tópicos Markdown.
- **Tabelas estruturadas editáveis (`G`)**: Dê duplo clique em qualquer célula para editar sem bordas, navegue com `Tab` / `⇧Tab`, arraste divisórias para ajustar colunas ou cole qualquer **tabela Markdown** com `⌘V` para gerar uma tabela interativa na hora.
- **Tipografia flutuante Liquid Glass**: Arraste para criar caixas de texto ou dê duplo clique em formas para digitar; ao selecionar, surge a barra de formatação macOS 26 Liquid Glass, e arrastar os cantos de caixas de texto puro escala diretamente o tamanho da fonte.

---

## Galeria local, busca instantânea em Pinyin e estúdio de IA integrado

Todos os quadros são salvos em JSON aberto com `schemaVersion` em `~/Documents/Noda/`, prontos para gerenciamento ou backup com Finder, Git ou iCloud.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Pastas da galeria, busca por iniciais Pinyin, estúdio AI &amp; Skills, edição bidirecional Mermaid e paleta de comandos ⌘K" width="100%" />
</div>

<br />

- **Galeria visual e pastas locais (`⇧⌘O`)**: Galeria com miniaturas em tempo real mapeada 1:1 para pastas aninhadas reais, com fixação, movimentação e duplicação.
- **Busca Pinyin em milissegundos (`⌘F`) e Spotlight do sistema**: Suporte a Pinyin completo e iniciais (`jg` encontra "架构" instantaneamente), filtros por `#tag` e `@função`, busca em texto completo entre quadros e sincronização automática com o CoreSpotlight ao salvar.
- **Estúdio AI &amp; Skills integrado (`⇧⌘A`)**: Compatível com DeepSeek (chave API manual ou leitura de `~/.env`), Apple Intelligence local no dispositivo, qualquer endpoint compatível com OpenAI e Ollama local, combinando 8 `SKILL.md` integrados e personalizados.
- **Formatos abertos, sem aprisionamento**: **Estúdio Mermaid bidirecional (`⇧⌘M`)**, leitura/escrita nativa de `.excalidraw`, **SVG** vetorial e **PNG 2× em alta resolução** (cópia em um clique com `⇧⌘C`).
- **8 idiomas nativos na interface**: Chinês simplificado, chinês tradicional, inglês, japonês, coreano, alemão, espanhol e francês.

---

## Por que escolher o Noda

| Recurso | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Claude Code &amp; Codex CLI + Agent Skill** | ✅ Integrado + hot reload | ❌ | ❌ | Edição manual de JSON | ❌ |
| **Desempenho nativo macOS (sem Electron)** | ✅ Swift puro nativo | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ Nativo |
| **Troca em um clique: À mão livre ↔ Arquitetura** | ✅ Motor duplo | Apenas rascunho | Apenas arquitetura | Conexões de cartões | ❌ |
| **Mapas mentais nativos e tabelas interativas** | ✅ Totalmente nativo | ❌ | Parcial | Cartões Markdown | ❌ |
| **Pastas locais reais + galeria de miniaturas** | ✅ Local-first | Gestão manual | Gestão manual | ✅ Vault local | Apenas iCloud |
| **Busca em texto completo Pinyin + Spotlight** | ✅ Em milissegundos | ❌ | ❌ | Busca no Vault | Busca básica |
| **Interoperabilidade bidirecional Mermaid &amp; Excalidraw** | ✅ Ambos suportados | Apenas importação | Parcial | Requer plugin | ❌ |
| **Código aberto e grátis para sempre** | ✅ Código aberto MIT | ✅ MIT | ✅ Apache-2.0 | Grátis fechado | Grátis fechado |

> Leia os guias completos: [Comparativo 2026 de quadros brancos e ferramentas de diagramas para Mac (incluindo Miro / Canva)](https://woodui.com/noda/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs Noda](https://woodui.com/noda/blog/obsidian-canvas-vs-noda/)

---

## Instalação e uso

> **Requisitos do sistema**: macOS 26.0+ · Apple Silicon (chips série M) · Assinado e notarizado com Apple Developer ID

### Opção 1: Instalar via Homebrew (recomendado — instala o app e a CLI `noda`)

```bash
brew install --cask woodti/tap/noda
```

### Opção 2: Baixar o DMG notarizado diretamente

Baixe `Noda-x.y.z-arm64.dmg` na [página oficial de download](https://woodui.com/noda/download/) ou no [GitHub Releases](https://github.com/woodti/noda/releases/latest) e arraste para **Applications**. Abra pelo Spotlight buscando `noda` ou `诺达画板`. Para adicionar a CLI integrada ao PATH:

```bash
ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda
```

### Opção 3: Compilar a partir do código-fonte

```bash
git clone https://github.com/woodti/noda.git
cd noda
./scripts/build-app.sh
open dist/Noda.app
```

---

## Perguntas frequentes e atalhos

<details>
<summary><b>Perguntas frequentes (FAQ)</b></summary>

- **Preciso de uma chave de API de IA extra para o Claude Code / Codex chamar o `noda`?**
  Não. A CLI `noda` roda totalmente offline localmente e é invocada diretamente pelo seu agente de código sem depender de chaves dentro do app. O estúdio de IA integrado (`⇧⌘A`) é opcional.
- **Como compartilhar diagramas com colegas que usam Windows ou Linux?**
  Exporte arquivos `.excalidraw` padrão, SVG vetorial, PNG 2× ou código Mermaid pelo app ou via `noda export`.
- **Há suporte para colaboração multiusuário em tempo real no navegador?**
  O foco atual é fluxo local-first e colaboração por arquivos com Git. Se a coedição em tempo real for essencial, recomenda-se exportar `.excalidraw` para a versão web ou usar o Miro.

</details>

<details>
<summary><b>Guia completo de atalhos de teclado</b></summary>

| Categoria | Atalho | Ação |
| :--- | :--- | :--- |
| **Navegação na tela** | `Space + Arrastar` / Rolagem com dois dedos | Mover a tela infinita |
| | `⌘0` / `⌘1` | Redefinir zoom / Ajustar todo o conteúdo |
| | `⌘T` | Nova página de tela |
| **Ferramentas principais** | `V` / `H` | Ferramenta de seleção / Mão para mover |
| | `R` / `U` / `O` / `D` / `B` | Retângulo / Cartão arredondado / Elipse / Losango / Banco de dados |
| | `A` / `L` / `P` / `T` | Seta conectora / Linha / Caneta livre / Caixa de texto |
| | `N` / `M` / `G` / `F` | Nota adesiva / Mapa mental / Tabela editável / Quadro de grupo |
| **Mapas mentais e tabelas** | `Tab` / `⌘↩` | Novo nó filho / nó irmão (navegar células em tabelas) |
| **Busca e produtividade** | `⌘F` | Busca completa em milissegundos (Pinyin, `#tag`, `@função`) |
| | `⌘K` | Paleta de comandos estilo Spotlight |
| | `⇧⌘O` | Abrir galeria e visão geral de pastas |
| | `⇧⌘A` / `⇧⌘M` | Abrir estúdio AI &amp; Skills / Estúdio Mermaid bidirecional |
| **Compartilhar e exportar** | `⇧⌘C` | Copiar PNG 2× em alta resolução para a área de transferência |
| | `⌘,` | Abrir ajustes do aplicativo |

</details>

---

## Agradecimentos e comunidade

Projeto compartilhado na [LINUX DO](https://linux.do/) — uma comunidade técnica sincera, amigável, unida e profissional.

O Noda é construído nativamente em Swift puro sem dependências de terceiros, inspirado e apoiado por estes excelentes projetos open source:

- [Excalidraw](https://github.com/excalidraw/excalidraw) &amp; [Rough.js](https://github.com/rough-stuff/rough) — Estética de traço manual e leitura/escrita bidirecional de `.excalidraw`
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — Estilo vetorial arquitetural preciso, conectores ortogonais e cadernos multipágina
- [tldraw](https://github.com/tldraw/tldraw) — Interação leve e fluida em tela infinita e filosofia local-first
- [Mermaid](https://github.com/mermaid-js/mermaid) — Conversão bidirecional texto ↔ tela para fluxogramas e mapas mentais
- [Homebrew](https://github.com/Homebrew/brew) — Experiência fluida de instalação em um comando no macOS

Participe da **comunidade WeChat do Noda** ou do [grupo no Telegram](https://t.me/noda_mac), e fique à vontade para abrir uma [Issue](https://github.com/woodti/noda/issues) ou Pull Request. Licenciado sob a [Licença MIT](LICENSE).

<a id="community"></a>

<div align="center">
  <br />
  <table>
    <tr>
      <td align="center" width="220">
        <img src="docs/assets/wechat-qr.png" width="160" alt="Escaneie para entrar na comunidade WeChat do Noda" />
        <br />
        <sub><b>Comunidade WeChat do Noda</b><br />Escaneie no WeChat para entrar (abra uma Issue se o QR expirar)</sub>
      </td>
      <td align="center" width="220">
        <a href="https://t.me/noda_mac">
          <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Escaneie para entrar no grupo do Telegram do Noda" />
        </a>
        <br />
        <sub><b>Grupo no Telegram</b><br /><a href="https://t.me/noda_mac">t.me/noda_mac</a></sub>
      </td>
    </tr>
  </table>
  <br />
  <sub>Feito nativamente para macOS em Swift · Desenhe lado a lado com ferramentas de programação com IA</sub>
</div>
