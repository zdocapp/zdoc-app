<h1 align='center'>OneLight Theme For Typora</h1>

<p align="center">
  <img src="https://img.shields.io/badge/unofficial%20community%20fork-xtr--hub-blue?labelColor=grey" alt="Unofficial Community Fork">
  <img src="https://img.shields.io/github/last-commit/xtr-hub/typora-onelight-theme?label=%E4%B8%8A%E6%AC%A1%E6%8F%90%E4%BA%A4&labelColor=grey&color=green" alt="Last Commit">
  <img src="https://img.shields.io/github/stars/xtr-hub/typora-onelight-theme?labelColor=grey&color=yellow" alt="Stars">
  <img src="https://img.shields.io/github/issues/xtr-hub/typora-onelight-theme?label=Issues&labelColor=grey&color=orange" alt="Issues">
</p>

> [!NOTE]
> **Sobre este repositório**
>
> Este repositório é um **fork comunitário não oficial** de [caolib/typora-onelight-theme](https://github.com/caolib/typora-onelight-theme), sem qualquer afiliação com o repositório original ou com o autor original @caolib, e não obteve nenhuma forma de autorização ou transferência. Agradecemos ao autor original pela criação deste tema.
>
> Como o repositório original deixou de ser atualizado, este repositório é mantido de forma espontânea pelo usuário [@xtr-hub](https://github.com/xtr-hub) para a manutenção diária (correção de problemas, acompanhamento das atualizações do Typora, etc.) e publica versões de maneira independente neste repositório, servindo apenas para referência e aprendizagem.

<p align="center">
	简体中文 |
	<a href="https://zdoc.app/de/xtr-hub/typora-onelight-theme">Deutsch</a> | 
	<a href="https://zdoc.app/en/xtr-hub/typora-onelight-theme">English</a> | 
	<a href="https://zdoc.app/es/xtr-hub/typora-onelight-theme">Español</a> | 
	<a href="https://zdoc.app/fr/xtr-hub/typora-onelight-theme">français</a> | 
	<a href="https://zdoc.app/ja/xtr-hub/typora-onelight-theme">日本語</a> | 
	<a href="https://zdoc.app/ko/xtr-hub/typora-onelight-theme">한국어</a> | 
	<a href="https://zdoc.app/pt/xtr-hub/typora-onelight-theme">Português</a> | 
	<a href="https://zdoc.app/ru/xtr-hub/typora-onelight-theme">Русский</a>
</p>


<p align="center">
  <img src="https://img.shields.io/github/downloads/xtr-hub/typora-onelight-theme/total?labelColor=grey&color=blue" alt="Downloads">
  <img src="https://img.shields.io/github/v/release/xtr-hub/typora-onelight-theme?labelColor=grey&color=red" alt="Release">
  <img src="https://img.shields.io/github/license/xtr-hub/typora-onelight-theme" alt="License">
</p>

## 1. Visão geral

---

![image-20250531153638583](docs/img/readme/overview-1.png)

![image-20250531153718830](docs/img/readme/overview-2.png)

![image-20250511190116728](docs/img/readme/overview-3.png)

![image-20250511184920000](docs/img/readme/overview-4.png)

![image-20250511200329113](docs/img/readme/overview-5.png)

![image-20250511185936255](docs/img/readme/overview-6.png)

<details><summary><kbd>Expandir para ver mais capturas de tela</summary></kbd>
  <img src="docs/img/readme/overview-more-1.png"></br>
  <img src="docs/img/readme/overview-more-2.png"></br>
  <img src="docs/img/readme/overview-more-3.png"></br>
  <img src="docs/img/readme/overview-more-4.png"></br>
  <img src="docs/img/readme/overview-more-5.png"></br>
  <img src="docs/img/readme/overview-more-6.png"></br>
</details>


---

## 2. Como usar

Escolha um dos dois métodos abaixo conforme a sua conveniência:

### 2.1 Baixar arquivos (recomendado)

> 1. Baixe o [arquivo compactado do tema](https://github.com/xtr-hub/typora-onelight-theme/releases)
> 2. No Typora, selecione Arquivo → Preferências → Aparência → Abrir pasta do tema
> 3. Descompacte o pacote baixado e cole os **arquivos CSS** e as **pastas** na pasta de temas `themes` do Typora
> 4. Reinicie o Typora e alterne o tema na barra de menus; tudo pronto!
>
> A vantagem deste método é que são baixados menos arquivos, contendo apenas os arquivos necessários para o tema. A desvantagem é que é mais trabalhoso, pois se quiser atualizar mais tarde precisará baixar novamente e substituir os arquivos.

### 2.2 Clonar

> [!CAUTION]
>
> 1. Conforme acima, localize a pasta de temas `themes` do Typora e abra um terminal dentro dessa pasta.
>
> 2. **Para evitar clonar arquivos irrelevantes de outras ramificações, certifique-se de usar o comando abaixo para clonar!! Caso contrário, levará muito tempo para baixar** (o projeto é um fork do repositório oficial e o histórico de commits inclui registros da ramificação gh-pages).
>
>    ```shell
>    git clone --single-branch https://github.com/xtr-hub/typora-onelight-theme.git
>    ```
>
> A vantagem deste método é a conveniência; para atualizações futuras basta usar o comando `git pull` para obter os commits mais recentes. A desvantagem é que a clonagem baixa todos os arquivos do projeto, incluindo arquivos md desnecessários, etc.

---

## 3. Sobre personalização

### 3.1 Estrutura de pastas

```
📂 themes                              # Typora 主题根目录
├── 📂 onelight                        # OneLight 主题资源目录
│   ├── 📂 fonts                       # 字体资源目录
│   │   ├── CascadiaCode.woff2        
│   │   └── MiaoZi-GuoZhiTi.woff2     
│   ├── 📂 img                         # 图片资源目录
│   │   ├── bg.gif                     
│   │   ├── ...                                  
│   └── 📂 style                       # 样式文件目录
│       ├── blockquote.css             # 引用块样式
│       ├── code.css                   # 代码块样式
│       ├── editor.css                 # 编辑器样式
│       └── ...
├── onelight-dark.css                  # OneLight 暗色主题样式文件
├── onelight.css                       # OneLight 主题的主样式文件
├── onelight.user.css                  # 用户自定义样式文件（仓库中没有，有需要自己创建，样式优先级高）
└── onelight-dark.user.css             # 同上，但是深色主题自定义样式文件
```

### 3.2 Configuração personalizada

Se você quiser adicionar alguns estilos próprios, não é recomendável modificar diretamente o arquivo `onelight.css`.

Você pode criar um novo arquivo `onelight.user.css` no mesmo diretório de `onelight.css` e colocar seus estilos nesse arquivo. Ele tem uma prioridade mais alta e, caso precise atualizar no futuro, basta atualizar `onelight.css` sem que seus estilos sejam substituídos.

⚠️ Para o tema escuro, adicione o arquivo `onelight-dark.user.css`.

Se `onelight.user.css` não surtir efeito, talvez seja necessário adicionar `!important` para aumentar a prioridade.

### 3.3 Referência de estilos legados

As instruções e capturas de tela a seguir sobre a alternância de estilos comentando/descomentando instruções de importação aplicam-se a versões antigas do tema. A versão atual utiliza uniformemente `onelight/style/theme.css`, sendo recomendado ajustar a aparência através da [Página de configurações do tema](#8主题设置页与静态部署).

> [!IMPORTANT]
>
> **Como alternar estilos?**
>
> Modifique `onelight.css` para o tema claro e `onelight-dark.css` para o tema escuro.
>
> No topo do arquivo há instruções de importação semelhantes às mostradas abaixo. Você pode **comentar** e **descomentar** seletivamente para escolher o estilo correspondente:
>
> ```css
> // ...exist code
> 
> /* 引用块，警告框样式 依次为 原样式 默认*/
> /* @import './onelight/style/blockquote/blockquote.css'; */
> @import './onelight/style/blockquote/blockquote2.css';
> 
> // ...exist code
> ```
>
> Por exemplo, se eu quiser alterar o estilo do bloco de citação e caixa de alerta para o "Estilo original", posso modificar desta forma; a escolha de outros estilos segue o mesmo princípio e não será repetida aqui:
>
> ```css
> // ...exist code
> 
> /* 引用块，警告框样式 依次为 原样式 默认*/
> @import './onelight/style/blockquote/blockquote.css';
> /* @import './onelight/style/blockquote/blockquote2.css'; */
> 
> // ...exist code
> ```

#### 3.2.1 Títulos

<div align="center">
  <table>
    <tr>
      <th>Padrão</th>
      <th>Colorido</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/heading-default-1.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-1.gif"/></td>
    <tr>
	    <td><img src="docs/img/readme/heading-default-2.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-2.gif"/></td>
  </table>
</div>

#### 3.2.2 Listas

> [!WARNING]
>
> Em determinadas situações, o estilo padrão pode apresentar [desalinhamento](https://github.com/xtr-hub/typora-onelight-theme/issues) (problema conhecido).

<div align="center">
  <table>
    <tr>
      <th>Padrão</th>
      <th>Normal</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/list-default-1.png"/></td>
      <td><img src="docs/img/readme/list-normal-1.png"/></td>
    </tr>
    <tr>
	    <td><img src="docs/img/readme/list-default-2.png"/></td>
      <td><img src="docs/img/readme/list-normal-2.png"/></td>
    </tr>
  </table>
</div>

#### 3.2.3 Caixas de alerta

<div align="center">
  <table>
    <tr>
      <th>Padrão</th>
      <th>Estilo original</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/warning-default-1.png"/></td>
      <td><img src="docs/img/readme/warning-original-1.png"/></td>
    </tr>
    <tr>
	    <td><img src="docs/img/readme/warning-default-2.png"/></td>
      <td><img src="docs/img/readme/warning-original-2.png"/></td>
    </tr>
  </table>
</div>

#### 3.2.4 Plano de fundo

O plano de fundo dinâmico de céu estrelado é voltado para o tema escuro. Adicione o seguinte no topo de `onelight-dark.user.css`:

```css
@import './onelight/style/background/grok.css';
@import './onelight/style/background/grok-gpu.css';
```

<div align="center">
  <table>
    <tr>
      <th>Padrão</th>
      <th>Céu estrelado dinâmico</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/background-default.png"/></td>
      <td><img src="docs/img/readme/background-galaxy.gif"/></td> 
    </tr>
  </table>
</div>

## 4. Sobre fontes

No arquivo `font.css`, a fonte padrão está definida e pode ser modificada livremente. Se precisar importar arquivos de fontes, você pode configurá-los em `font.css`.

---

## 5. Imagens de plano de fundo

Na versão atual, é possível escolher diretamente planos de fundo personalizados e figurinhas na [Página de configurações do tema](#8主题设置页与静态部署). As seguintes instruções para modificação manual em `editor.css` aplicam-se a versões antigas do tema.

> [!IMPORTANT]
>
> As imagens de plano de fundo ficam na pasta `onelight/img`. Além disso, há outras imagens disponíveis no caminho `docs/img` do repositório. Você também pode adicionar suas próprias imagens (de preferência com fundo transparente) e, em seguida, pesquisar pela palavra-chave `背景图片` no arquivo `editor.css` para localizar o código abaixo e substituir o nome da imagem:
>
> ```css
> div#megamenu-section-open {
>     // ...
>     background-image: url('../img/mutou.gif');
>     // ...
> }
> 
> content {
>     //...
>     background-image: url('../img/mutou.gif');
>     //...
> }
> ```
>
> <img src="docs/img/readme/background-image-preview.png" style="zoom: 50%;" />

---

## 6. Outros

<img align='right' src="docs/img/readme/star.png" alt="Curtir" />⭐ Se você gostou do tema, por favor, deixe uma estrela (star). Muito obrigado! 🙏

✅ O efeito do tema fica ainda melhor no modo integrado (unibody) ✨

❓ Em caso de dúvidas, você pode perguntar nas [Issues](https://github.com/xtr-hub/typora-onelight-theme/issues). Todas as sugestões são bem-vindas!

📄 A pasta [docs](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/docs) contém arquivos Markdown de artigos de exemplo 📄

🖼️ A pasta [img](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/onelight/img) contém as imagens de plano de fundo do tema; se não precisar delas, pode excluí-las diretamente

---

## 7. Captura automática de imagens de demonstração

O repositório disponibiliza uma ferramenta de captura de tela baseada no **toolkit de temas oficial do Typora `html-preview`** para gerar automaticamente imagens de pré-visualização dos temas claro e escuro. Ela utiliza diretamente a página oficial de pré-visualização, sem implementar um renderizador próprio de Markdown e sem controlar o Typora ou a área de trabalho.

```bash
cd tools/demo-shots
npm install
npm run shots
```

A primeira execução baixará automaticamente o toolkit oficial. Os resultados gerados ficam por padrão em `docs/img/preview/`. Para detalhes de uso e limitações, consulte [tools/demo-shots/README.md](tools/demo-shots/README.md).

---

## 8. Página de configurações do tema e implantação estática

A página visual de configurações oferece suporte a pré-visualização em tempo real dos modos claro e escuro, ajuste de cores de destaque, tipografia e cantos arredondados, personalização de planos de fundo e figurinhas usando imagens locais ou links, além de ajuste de posição e dimensões. As configurações podem ser exportadas como JSON ou importadas novamente.

Primeiro, instale a versão do tema deste repositório e, em seguida, inicie a pré-visualização local no diretório raiz do repositório:

```bash
node tools/theme-configurator/serve.mjs
```

Acesse `http://127.0.0.1:4173/tools/theme-configurator/`. Em «Preferências → Aparência» do Typora, abra a pasta de temas, selecione essa pasta na página web e salve; você também pode baixar o CSS e inseri-lo manualmente. O Typora carregará `onelight.user.css` e `onelight-dark.user.css`, que entrarão em vigor após reiniciar ou alternar o tema. Salvar diretamente preservará outros estilos CSS personalizados já existentes no arquivo.

O site em si é totalmente estático. Após executar `node tools/theme-configurator/build.mjs`, você pode implantar a pasta `dist/` como diretório de publicação em serviços de hospedagem estática, sem a necessidade de executar um backend. `dist/` é um artefato de build e não é enviado ao repositório. A gravação direta na pasta requer um navegador compatível com a File System Access API e suporte a HTTPS ou localhost; em outros ambientes, você pode baixar o CSS para instalação manual.

Um fluxo de trabalho do GitHub Pages já está configurado no repositório: após selecionar **GitHub Actions** em **Settings → Pages → Build and deployment → Source** no repositório, qualquer push para a ramificação `onelight` iniciará o build e a implantação automáticos. O status da implantação e o endereço do site podem ser visualizados nos registros de execução das Actions.

Para obter instruções completas, consulte [tools/theme-configurator/README.md](tools/theme-configurator/README.md).
