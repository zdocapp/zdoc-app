<div align="center">

<img src="docs/assets/icon.png" width="108" height="108" alt="Ícone do aplicativo Noda" />

# Noda

**Quadro branco infinito e ferramenta de diagramas de arquitetura nativos em Swift puro para macOS**

*O calor do desenho à mão do Excalidraw × A precisão arquitetural do Draw.io × Local-First × IA nativa*

<p>
  <a href="https://woodui.com/noda/">
    <img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Site oficial" />
  </a>
  <a href="https://woodui.com/noda/docs/">
    <img src="https://img.shields.io/badge/Docs-%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C-0EA5E9?style=flat-square" alt="Guia do usuário" />
  </a>
  <a href="https://github.com/woodti/noda/releases/latest">
    <img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Latest Release" />
  </a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Pure Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Apple Notarized" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT License" />
  </a>
  <a href="https://linux.do/">
    <img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" />
  </a>
  <a href="https://t.me/noda_mac">
    <img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Grupo do Telegram" />
  </a>
</p>

<p>
  <a href="https://woodui.com/noda/"><b>Site oficial</b></a> ·
  <a href="https://woodui.com/noda/docs/"><b>Guia do usuário</b></a> ·
  <a href="https://woodui.com/noda/download/"><b>Download direto</b></a> ·
  <a href="https://t.me/noda_mac"><b>Grupo do Telegram</b></a> ·
  <a href="#双风格与主题工作室">Visual</a> ·
  <a href="#为什么选择诺达画板">Comparação</a> ·
  <a href="#安装与使用">Instalação</a> ·
  <a href="#常用快捷键">Atalhos</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/woodti/noda) | 
[English](https://zdoc.app/en/woodti/noda) | 
[Español](https://zdoc.app/es/woodti/noda) | 
[Français](https://zdoc.app/fr/woodti/noda) | 
[日本語](https://zdoc.app/ja/woodti/noda) | 
[한국어](https://zdoc.app/ko/woodti/noda) | 
[Português](https://zdoc.app/pt/woodti/noda) | 
[Русский](https://zdoc.app/ru/woodti/noda)

<br />

<img src="docs/assets/hero-showcase.gif" alt="Demonstração real do Noda: alternância de estilo duplo, planta técnica, mapas mentais e tabelas interativas" width="100%" />

</div>

---

> **O quadro branco desenhado à mão do Excalidraw + a precisão de arquitetura do Draw.io, além de mapas mentais nativos, tabelas Markdown e AI Skills.**
> O Noda é construído de forma totalmente nativa com **Swift + SwiftUI + AppKit**, sem dependências de terceiros, seguindo a linguagem de design macOS 26 Liquid Glass. O instalador tem apenas cerca de **3,5 MB**, sem Electron, com abertura instantânea e zoom fluido a 120 Hz. Todos os quadros ficam como arquivos abertos no seu próprio Mac, gratuito e open source para sempre.
>
> 🌐 **Site**: [woodui.com/noda](https://woodui.com/noda/) ｜ 📖 **Guia completo**: [woodui.com/noda/docs](https://woodui.com/noda/docs/) ｜ ⬇️ **Downloads**: [woodui.com/noda/download](https://woodui.com/noda/download/)

---

## Estúdio de estilo duplo e temas

O mesmo diagrama serve tanto para brainstorming quanto para entrar diretamente em documentos de revisão técnica. Alterne com um clique na parte inferior entre a **textura desenhada à mão do Excalidraw** e o **estilo de arquitetura precisa do Draw.io**, com **7 temas de tela selecionados** (Papel Quente, Branco Puro, Ciano Conforto, Céu Claro, Planta de Engenharia, Espaço Escuro, Seguir Sistema) e **5 fundos infinitos** (Pontilhado, Grade de Engenharia, Grade Isométrica 30°, Linhas, Sólido).

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Estilo manual Excalidraw + Papel Quente pontilhado" />
      <br />
      <sub><b>Desenho à mão · Papel Quente</b> — Expresse ideias com leveza e traço artesanal</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Arquitetura precisa Draw.io + Tema Planta de Engenharia" />
      <br />
      <sub><b>Arquitetura precisa · Planta Técnica</b> — Vetores nítidos e roteamento ortogonal prontos para apresentação</sub>
    </td>
  </tr>
</table>

- **Cadernos multipágina (`⌘T`)**: Organize livremente "Arquitetura do Sistema", "Mapa Mental", "Cronograma de Lançamento" e outras telas no mesmo arquivo.
- **Conectores inteligentes por âncoras**: Passe o cursor pela borda de um nó para puxar setas com encaixe magnético; ao mover os nós, as linhas são rerroteadas automaticamente, com suporte a curvas, retas e caminhos ortogonais de 90°.

---

## Criação fluida: mapas mentais, tabelas e tipografia

Muito além de caixas e setas — o Noda reúne as ferramentas mais usadas por engenheiros e product managers (**diagramas de arquitetura, mapas mentais e tabelas de dados**) em uma única tela infinita, totalmente operável pelo teclado.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Barra flutuante de formatação de texto, inspetor de propriedades e três layouts automáticos de mapa mental" width="100%" />
</div>

<br />

- **Mapas mentais interativos nativos (`M`)**
  - `Tab` adiciona um nó filho e `⌘↩` adiciona um nó irmão sem quebrar seu raciocínio.
  - Alterne com um clique entre três layouts automáticos: **Equilibrado dos dois lados / Expansão à direita / Organograma descendente**, com recolhimento de ramos em um clique (selo `+N`) e exportação para esboço Markdown.
- **Tabelas estruturadas editáveis (`G`)**
  - Dê um duplo clique na célula para editar sem bordas, use `Tab` / `⇧Tab` para navegar continuamente (adicionando linha automática na última célula) e arraste as linhas verticais para ajustar larguras de coluna.
  - Copie qualquer **tabela Markdown** e cole com `⌘V` na tela para criar na hora uma tabela interativa editável, com exportação de volta para Markdown em um clique.
- **Texto intuitivo e formatação flutuante**
  - Arraste para desenhar caixas de texto ou dê um duplo clique em qualquer forma para editar o texto; ao selecionar, surge no topo a **barra flutuante Liquid Glass** (tamanho `A- / A+`, negrito, fonte, alinhamento, cor), e arrastar os cantos de uma caixa de texto simples redimensiona diretamente a fonte.

---

## IA nativa, galeria e busca Pinyin em milissegundos

Da ideia ao diagrama pronto, de alguns rascunhos a centenas de documentos de arquitetura: tudo responde localmente em milissegundos.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Pastas da galeria, busca por iniciais Pinyin, Estúdio AI & Skills, edição bidirecional Mermaid e paleta ⌘K" width="100%" />
</div>

<br />

- **Estúdio de arquitetura AI & Skills (`⇧⌘A`)**
  - **Quatro modos**: Gere **diagramas de arquitetura**, **mapas mentais** e **tabelas de dados** com uma única frase, além de **edição parcial de precisão** para adicionar, alterar ou remover elementos em telas existentes (toda alteração pode ser desfeita em um passo com `⌘Z`).
  - **Sistema empilhável `SKILL.md`**: Inclui 8 habilidades integradas (Arquiteto Cloud-Native, AI Agent & RAG Blueprint, Fluxo de Produto, ER de Banco de Dados, Arquitetura Nativa Apple, Diagnóstico de Falhas, etc.), permitindo criar ou importar Markdown Skills a qualquer momento para consolidar padrões da equipe.
  - **Suporte flexível a modelos**: funciona com DeepSeek, modelos Apple Intelligence no dispositivo, qualquer API compatível com OpenAI (completa `/v1` automaticamente) e **Ollama** local sem chave, com «Testar conexão» em um clique nos Ajustes.
- **Galeria visual e pastas locais (`⇧⌘O`)**
  - Galeria de miniaturas WYSIWYG em tempo real mapeada diretamente para pastas aninhadas reais em `~/Documents/Noda/`, com suporte a fixar, mover de categoria e duplicar; gerencie e faça backup livremente via Finder, Git ou iCloud.
- **Busca full-stack com Pinyin em milissegundos (`⌘F`) & Spotlight**
  - Suporta **Pinyin completo e iniciais de Pinyin** (digite `jg` para encontrar "架构", `swdt` para "思维导图"), combinação de termos, filtros `#标签` e `@角色`, e busca textual completa entre quadros na galeria.
  - Ao salvar, sincroniza automaticamente com o **Spotlight** do macOS para abrir qualquer quadro direto pelo `⌘Space`.
- **Formatos abertos, sem aprisionamento**
  - **Estúdio Mermaid bidirecional (`⇧⌘M`)** integrado para converter livremente entre código e tela.
  - Importação e exportação nativa de **Excalidraw (`.excalidraw`)**, **SVG** vetorial e **PNG HD 2×** (com `⇧⌘C` para copiar a imagem em alta resolução para a área de transferência).

---

## Por que escolher o Noda

| Recurso | Noda | Excalidraw | Draw.io | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: |
| **Desempenho macOS 100% nativo (zero Electron)** | ✅ Swift nativo | ❌ Web / PWA | ❌ Electron / Web | ✅ Nativo |
| **Desenho à mão ↔ Arquitetura precisa em um clique** | ✅ Motor duplo | Só desenho à mão | Só arquitetura | ❌ |
| **Mapas mentais nativos (multilayout) e tabelas** | ✅ Nativo profundo | ❌ | Parcial | ❌ |
| **Pastas locais reais + galeria de miniaturas** | ✅ Local-First | Gestão manual | Gestão manual | Só iCloud |
| **Busca textual completa em Pinyin + Spotlight** | ✅ ms entre quadros | ❌ | ❌ | Busca básica |
| **Geração com AI Skills + edição parcial precisa** | ✅ Nativo integrado | Texto-para-diagrama básico | ❌ | ❌ |
| **Interoperabilidade bidirecional Mermaid & Excalidraw** | ✅ Ambos suportados | Só importação | Parcial | ❌ |
| **Open-source e gratuito para sempre** | ✅ Licença MIT | ✅ MIT | ✅ Apache-2.0 | Grátis, código fechado |

---

## Instalação e uso

> **Requisitos do sistema**: macOS 26.0+ · Apple Silicon (chips série M)

### Opção 1: Instalar via Homebrew (recomendado)

```bash
brew install --cask woodti/tap/noda
```

### Opção 2: Download direto do instalador

Acesse a [página oficial de downloads](https://woodui.com/noda/download/) ou o [GitHub Releases](https://github.com/woodti/noda/releases/latest) para baixar o `Noda-x.y.z-arm64.dmg` mais recente (assinado e notarizado com Apple Developer ID, sem avisos do Gatekeeper), abra-o e arraste **Noda.app** (exibido como **诺达画板** em sistemas em chinês) para **Applications**; o Spotlight o encontra com `noda` ou `诺达画板`, e o Finder abre arquivos `.noda` / `.excalidraw` diretamente.

### Opção 3: Compilar a partir do código-fonte

```bash
git clone https://github.com/woodti/noda.git
cd noda
swift run Noda
```

Para gerar um `.app` ou `.dmg` distribuível:

```bash
./scripts/build-app.sh
open dist/Noda.app
```

### Configurar IA (opcional)

Todos os recursos de tela, mapas mentais, tabelas, galeria e busca funcionam totalmente offline sem nenhuma chave de API. Para ativar a geração de arquitetura com IA na nuvem:

1. Adicione sua chave em `~/.env` (lida apenas localmente em tempo de execução, sem envio de dados desnecessários):
   ```bash
   DEEPSEEK_API="sk-your-key"
   ```
2. Ou pressione `⌘,` para abrir os Ajustes e mudar para **Apple Intelligence no dispositivo**, qualquer **endpoint compatível com OpenAI** ou **Ollama** local sem chave; clique em «Testar conexão» para verificar.

> Para mais tutoriais ilustrados, consulte o guia online: [https://woodui.com/noda/docs/](https://woodui.com/noda/docs/)

---

## Atalhos frequentes

<details>
<summary>Clique para expandir a lista completa de atalhos de teclado</summary>

| Categoria | Atalho | Função |
| :--- | :--- | :--- |
| **Navegação na tela** | `Space + 拖拽` / Deslizar com dois dedos | Mover a tela infinita |
| | `⌘0` / `⌘1` | Redefinir zoom / Ajustar a todo o conteúdo |
| | `⌘T` | Criar nova página de tela |
| **Ferramentas principais** | `V` / `H` | Ferramenta de seleção / Mão de arrasto |
| | `R` / `U` / `O` / `D` / `B` | Retângulo / Cartão arredondado / Elipse / Losango / Banco de dados |
| | `A` / `L` / `P` / `T` | Conector de seta / Linha / Caneta livre / Caixa de texto |
| | `N` / `M` / `G` / `F` | Nota adesiva / Mapa mental / Tabela editável / Quadro de grupo |
| **Mapa mental e tabela** | `Tab` / `⌘↩` | Adicionar nó filho / nó irmão (próxima célula na tabela) |
| **Busca e produtividade** | `⌘F` | Busca em milissegundos (Pinyin, `#标签`, `@角色`) |
| | `⌘K` | Paleta de comandos |
| | `⇧⌘O` | Abrir visão geral da galeria e pastas |
| | `⇧⌘A` / `⇧⌘M` | Abrir Estúdio AI & Skills / Estúdio Mermaid bidirecional |
| **Compartilhar e exportar** | `⇧⌘C` | Copiar PNG HD 2× para a área de transferência |
| | `⌘,` | Abrir configurações do app |

</details>

---

## Agradecimentos

Este projeto foi compartilhado no [LINUX DO](https://linux.do/) — uma comunidade técnica sincera, amigável, unida e profissional.

O Noda foi construído nativamente em Swift puro com zero dependências de terceiros, e sua filosofia de interação, estilos de renderização e interoperabilidade com formatos abertos foram profundamente inspirados pelos seguintes projetos open-source:

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — Inspiraram a textura de traço à mão e a compatibilidade de leitura/escrita bidirecional `.excalidraw`
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — Inspirou o estilo vetorial de arquitetura precisa, conectores com roteamento ortogonal e cadernos multipágina
- [tldraw](https://github.com/tldraw/tldraw) — Inspirou a interação leve e fluida da tela infinita e a abordagem local-first
- [Mermaid](https://github.com/mermaid-js/mermaid) — Inspirou a conversão bidirecional texto ↔ tela para fluxogramas e mapas mentais
- [Homebrew](https://github.com/Homebrew/brew) — Proporciona instalação e distribuição simples e fluida em um clique no macOS

## Contribuição e licença

- Junte-se ao [grupo do Telegram](https://t.me/noda_mac) para trocar dicas de uso, dar feedback ou compartilhar seus modelos `SKILL.md`.
- Sinta-se à vontade para abrir um [Issue](https://github.com/woodti/noda/issues) ou enviar um Pull Request para melhorar o Noda juntos.
- Para entender os módulos internos e o design dos formatos de dados, leia a [documentação de arquitetura](docs/ARCHITECTURE.md).
- Este projeto é distribuído sob a [MIT License](LICENSE).

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Escaneie para entrar no grupo do Telegram do Noda" />
  </a>
  <br />
  <sub>Escaneie ou clique para entrar no <a href="https://t.me/noda_mac">grupo do Telegram (t.me/noda_mac)</a></sub>
  <br /><br />
  <sub>Se o Noda ajudou você a criar um ótimo diagrama de arquitetura ou mapa mental, deixe uma <b>⭐ Star</b> para apoiar softwares open-source nativos para macOS!</sub>
</div>
