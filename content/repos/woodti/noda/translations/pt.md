<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Ícone do app Noda" />

# Noda

### Deixe o Claude Code e o Codex desenharem diagramas de arquitetura — e depois refine-os nativamente no macOS.

*Acolhimento do rascunho à la Excalidraw × precisão arquitetural à la Draw.io · CLI `noda` e Agent Skill integrados · Swift puro, zero Electron*

<p>
  <a href="https://woodui.com/noda/en/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Site oficial" /></a>
  <a href="https://woodui.com/noda/en/templates/"><img src="https://img.shields.io/badge/Templates-10%20Free%20Boards-0EA5E9?style=flat-square" alt="Central de modelos" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Última versão" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Swift puro" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Notarizado pela Apple" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="Licença MIT" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-Community-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-Community-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Grupo no Telegram" /></a>
</p>

<p>
  <b>English</b> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a>
</p>

<p>
  <a href="#use-with-claude-code--codex">Claude Code &amp; Codex</a> ·
  <a href="#two-visual-engines">Estilos duplos</a> ·
  <a href="#mind-maps-tables--fluid-editing">Mapas mentais &amp; tabelas</a> ·
  <a href="#why-noda">Comparativo</a> ·
  <a href="#installation">Instalação</a> ·
  <a href="https://woodui.com/noda/en/docs/cli-and-agent-skill/">Docs da CLI</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Demo do quadro branco nativo do Noda para macOS: estilos Sketchy e Engineering Blueprint, diagramas de arquitetura, mapas mentais e tabelas interativas" width="100%" />

</div>

---

> **Chega de se contentar com arte ASCII estática ou blocos Mermaid descartáveis no chat do terminal.**
> O **Noda** é um **app de quadro branco e diagramação para macOS em Swift puro**, local-first (zero Electron, zero dependências de terceiros, código aberto MIT), que já vem com a **CLI `noda`** e um **Agent Skill**. Deixe o **Claude Code**, o **Codex**, o **Cursor** ou o **OpenCode** escanear sua base de código e criar ou aplicar patches cirúrgicos em diagramas `.noda` reais — enquanto você arrasta o layout, alterna entre os estilos Sketchy ↔ Engineering Blueprint e exporta PNG/SVG Retina 2× a 120 Hz.
>
> 🌐 **Site**: [woodui.com/noda/en](https://woodui.com/noda/en/) · 🧩 **Modelos gratuitos**: [Central de modelos](https://woodui.com/noda/en/templates/) · 📖 **Guia da CLI**: [Docs de CLI & Agent Skill](https://woodui.com/noda/en/docs/cli-and-agent-skill/)

---

## Uso com Claude Code e Codex

Coloque agentes de codificação com IA para desenhar diretamente no seu canvas nativo do macOS em 30 segundos:

### 1. Instale o Noda e a CLI `noda`

```bash
brew install --cask woodti/tap/noda
```

*(Instalou pelo DMG? Disponibilize a CLI incluída com `ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda`.)*

### 2. Adicione o plugin oficial ou o Agent Skill

| Ferramenta | Comando de instalação |
| :--- | :--- |
| **Claude Code** (plugin oficial) | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. Peça ao seu agente de codificação para desenhar

- *"Analise este repositório e desenhe a arquitetura de serviços no Noda usando o estilo blueprint."*
- *"Leia o quadro `Order Service` no Noda, adicione um cache Redis e uma DLQ do Kafka sem mover os nós existentes e abra-o."*
- *"Transforme `docs/rfc-auth.md` em um mapa mental equilibrado e uma tabela comparativa de SLA em uma segunda página."*
- *"Exporte `Order Service` como PNG 2× para `./docs/architecture.png` para o PR."*

### Recarga do canvas em tempo real + Desfazer em um passo com `⌘Z`

Quando um agente executa `noda patch` ou `noda mermaid` em um quadro aberto no **Noda.app**, o canvas **recarrega a quente no próprio lugar**, preservando sua visualização e gravando um snapshot de desfazer — pressione `⌘Z` a qualquer momento para reverter uma edição do agente ou continue refinando o layout manualmente.

<details>
<summary><b>Veja os comandos da CLI <code>noda</code> que seu agente utiliza</b></summary>

```bash
# Create a board from Mermaid and open it immediately in Noda.app
noda create "Order Service" --style architectural --theme blueprint --bg grid --mermaid - --open <<'EOF'
flowchart LR
  Client[Web & iOS] --> GW[API Gateway]
  GW --> Order[Order Service]
  Order --> DB[(PostgreSQL)]
  Order --> Cache[(Redis)]
EOF

# Inspect an existing board as token-efficient semantic JSON (node refs n1, n2, e1...)
noda list
noda read "Order Service" --format json

# Surgically add/update/delete/connect/group nodes without redrawing the whole board
noda patch "Order Service" --open <<'EOF'
{
  "summary": "Add Kafka event bus",
  "operations": [
    { "op": "createNode", "ref": "mq", "kind": "database", "role": "queue", "text": "Kafka", "near": "n3", "placement": "below", "stroke": "purple", "fill": "fillPurple" },
    { "op": "connect", "from": "n3", "to": "mq", "label": "OrderCreated", "routing": "orthogonal" }
  ]
}
EOF

# Generate native mind maps, Markdown tables, multi-page workbooks, and headless exports
noda mindmap "Roadmap" --outline @roadmap.md --layout balanced --open
noda table "Order Service" --new-page "SLAs" --markdown @slas.md
noda export "Order Service" --to ./docs/architecture.png --scale 2
noda schema   # Print full CanvasPatchBatch JSON schema for AI agents
```

</details>

---

## Dois motores visuais

Alterne exatamente o mesmo diagrama entre o **traço acolhedor desenhado à mão no estilo Excalidraw** (para brainstorms e RFCs) e a **precisão arquitetural nítida no estilo Draw.io** (para documentos de design e revisões) com um clique. Inclui **7 temas selecionados** (*Warm Paper, Pure White, Sage, Mist, Blueprint, Midnight, Adaptive*) e **5 fundos de grade infinita**.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Estilo Sketchy do Noda sobre Warm Paper" />
      <br />
      <sub><b>Sketchy · Warm Paper</b> — clareza acessível desenhada à mão para exploração</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Estilo Architectural do Noda sobre Engineering Blueprint" />
      <br />
      <sub><b>Architectural · Blueprint</b> — vetores nítidos &amp; roteamento ortogonal prontos para revisões</sub>
    </td>
  </tr>
</table>

- **Cadernos multipágina (`⌘T`)**: Mantenha a arquitetura de alto nível, fluxos de requisições, mapas mentais e tabelas de SLA juntos em um único documento `.noda`.
- **Conectores com ancoragem inteligente**: Arraste a partir de qualquer porta de borda para encaixar conectores; mover nós redireciona automaticamente setas curvas, retas ou ortogonais de 90°.

---

## Mapas mentais, tabelas e edição fluida

Muito além de caixas e setas — o Noda reúne os três recursos visuais mais frequentes da engenharia (**diagramas de arquitetura, mapas mentais e tabelas estruturadas**) em um único canvas nativo infinito.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Barra flutuante de tipografia Liquid Glass do Noda, Inspetor e mapas mentais com múltiplos layouts" width="100%" />
</div>

<br />

- **Mapas mentais interativos nativos (`M`)**: Pressione `Tab` para nós filhos e `⌘↩` para nós irmãos; alterne entre os layouts automáticos **Equilibrado / Árvore à direita / Organograma de cima para baixo**, recolha ramos (selo `+N`) e importe/exporte tópicos em Markdown.
- **Tabelas estruturadas editáveis (`G`)**: Dê um clique duplo nas células para editar inline, navegue com `Tab` / `⇧Tab`, arraste os divisores de coluna, cole qualquer **tabela Markdown** (`⌘V`) diretamente no canvas e exporte de volta para Markdown.
- **Tipografia Liquid Glass**: Arraste caixas de texto diretamente ou dê clique duplo em qualquer forma; uma barra flutuante Liquid Glass do macOS 26 oferece controle instantâneo de tamanho, peso, família, alinhamento e cor da fonte.

---

## Galeria local, busca instantânea e estúdio de IA integrado

Tudo fica salvo como arquivos JSON locais portáteis e versionáveis em `~/Documents/Noda/` — prontos para o Finder, Git ou iCloud, sem aprisionamento na nuvem.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Galeria visual do Noda, pastas reais, busca instantânea, AI & Skills Studio, Mermaid Studio e paleta de comandos" width="100%" />
</div>

<br />

- **Galeria visual e pastas reais (`⇧⌘O`)**: Galeria de miniaturas ao vivo mapeada 1:1 para pastas aninhadas reais no disco, com fixação, duplicação e filtragem instantânea por pasta.
- **Busca de texto completo abaixo de um milissegundo (`⌘F`) e macOS Spotlight**: Pesquise em todos os quadros e páginas por texto, `#tag`, `@role` ou iniciais em Pinyin chinês — além de indexação automática via macOS CoreSpotlight.
- **AI & Skills Studio integrado (`⇧⌘A`)**: Gere diagramas, mapas mentais, tabelas ou patches cirúrgicos dentro do app usando **DeepSeek**, **Apple Intelligence**, qualquer **endpoint compatível com OpenAI** ou **Ollama** local, guiado por prompts `SKILL.md` combináveis.
- **Formatos abertos, zero aprisionamento**: **Mermaid Studio bidirecional (`⇧⌘M`)**, importação/exportação nativa de `.excalidraw`, **SVG** vetorial e **PNG Retina 2×** (`⇧⌘C` copia diretamente para a área de transferência).
- **8 idiomas nativos de interface**: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Español e Français.

---

## Por que o Noda

| Recurso | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **CLI para Claude Code e Codex + Agent Skill** | ✅ Integrado + recarga ao vivo | ❌ | ❌ | JSON manual | ❌ |
| **macOS nativo em Swift puro (sem Electron)** | ✅ Swift puro | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ Nativo |
| **Alternância Sketchy ↔ Architectural em 1 clique** | ✅ Motor duplo | Apenas Sketchy | Apenas Architectural | Cartões de notas | ❌ |
| **Mapas mentais multilayout e tabelas nativas** | ✅ Nativo | ❌ | Parcial | Cartões Markdown | ❌ |
| **Pastas locais reais + Galeria visual** | ✅ Local-First | Arquivos manuais | Arquivos manuais | ✅ Cofre local | Apenas iCloud |
| **Ida e volta com Mermaid e `.excalidraw`** | ✅ Bidirecional | Apenas importação | Parcial | Via plugins | ❌ |
| **Código aberto e gratuito para sempre** | ✅ MIT | ✅ MIT | ✅ Apache-2.0 | Código fechado | Código fechado |

> Leia os guias completos: [Comparativo de quadros brancos para macOS 2026 (incl. Miro e Canva)](https://woodui.com/noda/en/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs Noda](https://woodui.com/noda/en/blog/obsidian-canvas-vs-noda/)

---

## Instalação

> **Requisitos**: macOS 26.0+ · Apple Silicon (série M) · Assinado com Apple Developer ID e notarizado

### Opção 1: Homebrew (Recomendado — instala tanto o `Noda.app` quanto a CLI `noda`)

```bash
brew install --cask woodti/tap/noda
```

### Opção 2: DMG assinado e notarizado

Baixe o `Noda-x.y.z-arm64.dmg` em [GitHub Releases](https://github.com/woodti/noda/releases/latest) ou [woodui.com/noda/en/download](https://woodui.com/noda/en/download/). Arraste o **Noda.app** para **Aplicativos**. Para adicionar a CLI ao `$PATH`:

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

## FAQ e atalhos de teclado

<details>
<summary><b>Perguntas frequentes</b></summary>

- **Preciso de uma chave de API para usar o Noda ou a CLI `noda` com Claude Code / Codex?**
  Não. Todos os recursos do canvas e todos os comandos da CLI `noda` rodam 100% localmente e offline. Seu agente de codificação invoca o `noda` diretamente, sem nenhuma chave de API extra. A IA integrada no app (`⇧⌘A`) é opcional e suporta DeepSeek, Apple Intelligence, endpoints compatíveis com OpenAI e Ollama local.
- **Como compartilho quadros com colegas que usam Windows ou Linux?**
  Exporte para `.excalidraw` padrão, SVG, PNG 2× ou Mermaid pelo app ou via `noda export`.
- **O Noda suporta multiplayer em tempo real?**
  Ainda não. O Noda foi feito para fluxos de trabalho individuais local-first e baseados em Git. Se a colaboração ao vivo no navegador for sua prioridade máxima, combine o Noda com o Excalidraw web (usando a exportação `.excalidraw`) ou o Miro.

</details>

<details>
<summary><b>Atalhos de teclado completos</b></summary>

| Categoria | Atalho | Ação |
| :--- | :--- | :--- |
| **Navegação** | `Space + Drag` / Rolagem com dois dedos | Mover o canvas infinito |
| | `⌘0` / `⌘1` | Redefinir zoom / Ajustar à tela |
| | `⌘T` | Nova página no caderno |
| **Ferramentas** | `V` / `H` | Ferramenta Seleção / Mão |
| | `R` / `U` / `O` / `D` / `B` | Retângulo / Cartão arredondado / Elipse / Losango / Banco de dados |
| | `A` / `L` / `P` / `T` | Seta / Linha / Mão livre / Texto |
| | `N` / `M` / `G` / `F` | Nota adesiva / Mapa mental / Tabela / Quadro |
| **Mapa mental e tabela** | `Tab` / `⌘↩` | Adicionar nó filho / irmão (ou navegar pelas células da tabela) |
| **Produtividade** | `⌘F` | Busca de texto completo (`#tag`, `@role`, Pinyin) |
| | `⌘K` | Paleta de comandos estilo Spotlight |
| | `⇧⌘O` | Galeria visual e pastas |
| | `⇧⌘A` / `⇧⌘M` | AI & Skills Studio / Mermaid Studio |
| **Exportação** | `⇧⌘C` | Copiar PNG Retina 2× para a área de transferência |
| | `⌘,` | Ajustes |

</details>

---

## Agradecimentos e licença

Compartilhado com a comunidade [LINUX DO](https://linux.do/).

O Noda é desenvolvido em Swift puro sem dependências de terceiros, inspirado nestes excelentes projetos de código aberto e interoperável com eles:

- [Excalidraw](https://github.com/excalidraw/excalidraw) e [Rough.js](https://github.com/rough-stuff/rough) — estética desenhada à mão e suporte bidirecional ao formato `.excalidraw`
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — precisão arquitetural, conectores ortogonais e cadernos multipágina
- [tldraw](https://github.com/tldraw/tldraw) — interação fluida em canvas infinito e filosofia local-first
- [Mermaid](https://github.com/mermaid-js/mermaid) — fluxos de trabalho texto-para-diagrama e diagrama-para-texto
- [Homebrew](https://github.com/Homebrew/brew) — instalação descomplicada no macOS

Issues e Pull Requests são bem-vindos. Licenciado sob a [Licença MIT](LICENSE).

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="156" height="156" alt="Entrar no grupo do Telegram do Noda" />
  </a>
  <br />
  <sub>Escaneie ou clique para entrar no <a href="https://t.me/noda_mac">grupo do Telegram do Noda (t.me/noda_mac)</a></sub>
  <br /><br />
  <sub>Feito com Swift para macOS · Criado para humanos e agentes de codificação com IA</sub>
</div>