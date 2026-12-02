[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/filereader-mcp-server/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/filereader-mcp-server/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/filereader-mcp-server)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/filereader-mcp-server)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/filereader-mcp-server)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/filereader-mcp-server) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/filereader-mcp-server)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/filereader-mcp-server)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/filereader-mcp-server)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/filereader-mcp-server)

# Visão geral

O servidor MCP para pesquisar e ler arquivos Excel, Word, PowerPoint, PDF e de texto.

Você deve instalar o Office 2016 e versões posteriores para usar este servidor MCP.

# Uso

[Baixe a versão mais recente](https://github.com/ecator/filereader-mcp-server/releases) e extraia-a para qualquer local.

Em seguida, adicione a seguinte configuração à configuração dos servidores MCP.

```json
{
  "mcpServers": {
    "filereader": {
      "command": "DRIVER:\\PATH\\TO\\filereader-mcp-server.exe",
      "args": ["path1", "path2", "path3", "..."],
      "env": {
        "LANGUAGE": "zh",
        "TIMEOUT": "60",
        "EXCLUDE": "Tools\\.xlsm|SharePoint|OneDrive"
      }
    }
  }
}
```

Consulte o seguinte se estiver usando o [Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration).

> `%USERPROFILE%\.codex\config.toml`

```toml
[mcp_servers.filereader]
command = 'cmd'
args = [
    "/c",
    'DRIVER:\PATH\TO\filereader-mcp-server.exe',
    'path1','path2','path3', '...',
]
env = { SystemRoot = 'C:\Windows', LANGUAGE = 'zh', TIMEOUT = '60', EXCLUDE = 'Tools\.xlsm|SharePoint|OneDrive' }
startup_timeout_sec = 300
tool_timeout_sec = 300
enabled = true
```

> **Observe que isso só é compatível com Windows com Office 2016 (versão de 64 bits) ou superior instalado!**

# Argumentos de linha de comando

O servidor aceita um ou mais caminhos de diretório como argumentos. Eles definem o **escopo permitido** para o servidor.
- **Diretórios permitidos**: Somente arquivos dentro desses diretórios (e seus subdiretórios) podem ser pesquisados ou lidos. Qualquer tentativa de acessar arquivos fora desses caminhos resultará em erro.
- **Caminhos absolutos**: É altamente recomendável usar caminhos absolutos para evitar ambiguidades.

# Variáveis de ambiente

- `LANGUAGE`: Defina como `en`, `zh` ou `ja` para especificar o idioma principal da tokenização de pesquisa. O padrão é `en`.
  - **Atenção:** Isso deve ser definido de acordo com o conteúdo real dos arquivos nos **Diretórios permitidos**.
- `TIMEOUT`: Define o tempo limite em segundos para a ferramenta `search_files`. O padrão é `180`.
  - **Nota:** Se você tiver um grande número de arquivos ou documentos muito grandes, poderá precisar aumentar esse valor.
- `EXCLUDE`: Define um padrão de expressão regular para excluir arquivos da pesquisa. O padrão é `""`. 
  - **Nota:** A expressão regular é comparada com o **caminho completo** do arquivo (sem distinção entre maiúsculas e minúsculas).
  - Exemplo: `"Tools\\.xlsm|SharePoint|OneDrive"`.
    - Isso corresponderá a "Tools.xlsm", "SharePoint" e "OneDrive" em qualquer lugar do caminho completo.

# Cache

Para melhorar o desempenho, o servidor armazena em cache o conteúdo dos arquivos que lê.
- **Mecanismo**: Quando um arquivo é acessado, o servidor verifica sua data de última modificação. Se o arquivo não tiver sido alterado desde a última vez em que foi armazenado em cache, o servidor lerá o conteúdo diretamente do cache. Isso acelera significativamente pesquisas e leituras subsequentes, especialmente para documentos grandes do Office e PDFs.
- **Caminho do cache**: `%USERPROFILE%\.filereader-mcp-server\.cache`
- **Gerenciamento**: Você pode excluir esta pasta com segurança a qualquer momento para limpar o cache. O servidor a reconstruirá automaticamente conforme os arquivos forem acessados.

# Ferramentas
> Gerado por [list-tools.ps1](scripts/list-tools.ps1)

Há 21 ferramentas disponíveis fornecidas pelo servidor FileReader MCP.

## get_excel_sheets
Obtém todos os nomes das planilhas do arquivo Excel especificado.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sim | - | O caminho absoluto do arquivo Excel. |

## get_pdf_pages
Obtém o número total de páginas em um arquivo PDF.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sim | - | O caminho absoluto do arquivo PDF. |

## get_ppt_slides
Obtém o número total de slides em um arquivo PowerPoint.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sim | - | O caminho absoluto do arquivo PowerPoint. |

## get_text_lines
Obtém o número total de linhas em um arquivo de texto.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sim | - | O caminho absoluto do arquivo de texto. |

## get_word_pages
Obtém o número total de páginas em um documento Word.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sim | - | O caminho absoluto do arquivo Word. |

## grep_excel_files
Pesquisa um padrão regex nas células de vários arquivos Excel.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Sim | - | Uma lista de caminhos absolutos para os arquivos Excel a serem pesquisados. |
| `pattern` | string | Sim | - | O padrão de expressão regular para comparar com cada célula. |
| `max` | integer | Não | `1000` | O número máximo de células correspondentes a retornar entre todos os arquivos. |

## grep_pdf_files
Pesquisa um padrão regex em vários arquivos PDF, retornando as páginas correspondentes.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Sim | - | Uma lista de caminhos absolutos para os arquivos PDF a serem pesquisados. |
| `pattern` | string | Sim | - | O padrão de expressão regular para comparar com cada página. |
| `max` | integer | Não | `100` | O número máximo de páginas correspondentes a retornar entre todos os arquivos. |

## grep_ppt_files
Pesquisa um padrão regex em vários arquivos PowerPoint, retornando os slides correspondentes.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Sim | - | Uma lista de caminhos absolutos para os arquivos PowerPoint a serem pesquisados. |
| `pattern` | string | Sim | - | O padrão de expressão regular para comparar com cada slide. |
| `max` | integer | Não | `100` | O número máximo de slides correspondentes a retornar entre todos os arquivos. |

## grep_text_files
Pesquisa um padrão regex nas linhas de vários arquivos de texto.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Sim | - | Uma lista de caminhos absolutos para os arquivos de texto a serem pesquisados. |
| `pattern` | string | Sim | - | O padrão de expressão regular para comparar com cada linha. |
| `max` | integer | Não | `1000` | O número máximo de linhas correspondentes a retornar entre todos os arquivos. |

## grep_word_files
Pesquisa um padrão regex em vários documentos Word, retornando as páginas correspondentes.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Sim | - | Uma lista de caminhos absolutos para os arquivos Word a serem pesquisados. |
| `pattern` | string | Sim | - | O padrão de expressão regular para comparar com cada página. |
| `max` | integer | Não | `100` | O número máximo de páginas correspondentes a retornar entre todos os arquivos. |

## list_allowed_directories
Obtém todos os diretórios permitidos.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| (nenhum) | | | | |

## list_allowed_extensions
Obtém todas as extensões de arquivo permitidas.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| (nenhum) | | | | |

## list_directory_tree
Lista a estrutura de árvore de diretórios até uma profundidade especificada.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | Sim | - | O caminho do diretório base a partir do qual iniciar a listagem. |
| `maxDepth` | integer | Não | `5` | A profundidade máxima da árvore de diretórios a ser exibida. |

## list_files
Lista e classifica arquivos em um diretório usando pesquisa BM25 nos nomes, com fallback por palavras-chave.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | Sim | - | O caminho do diretório do qual listar os arquivos. |
| `keywords` | array / null | Não | - | Array opcional de palavras-chave para filtrar e classificar arquivos por nome de arquivo e diretório. Se não especificado, todos os arquivos serão incluídos. |
| `extensions` | array / null | Não | - | Array opcional de extensões de arquivo a incluir (por exemplo, 'xlsx', 'txt'). Se não especificado, todas as extensões permitidas serão incluídas. Você pode chamar `list_allowed_extensions` para ver todas as extensões permitidas. |
| `recurse` | boolean | Não | `False` | Se deve pesquisar recursivamente em todos os subdiretórios. |
| `top` | integer | Não | `10` | O número máximo de arquivos a retornar. |

## read_excel
Lê o valor de uma célula ou de um intervalo de células da planilha especificada no formato YAML.
Se uma célula estiver vazia, ela não será incluída no conjunto de resultados retornado.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sim | - | O caminho absoluto do arquivo Excel. |
| `sheetName` | string | Sim | - | O nome da planilha do arquivo Excel. |
| `startColumn` | string | Não | `A` | A letra da coluna inicial (por exemplo, 'A'). |
| `startRow` | integer | Não | `1` | O número da primeira linha. |
| `endColumn` | string / null | Não | - | A letra da coluna final (por exemplo, 'Z'). Se vazio, lê até a última coluna usada na linha. |
| `endRow` | integer / null | Não | - | O último número de linha a ser lido. Se vazio, lê até a última linha usada na coluna. |

## read_excel_used_range
Lê o valor do intervalo de células usado da planilha especificada no formato YAML.
Se uma célula estiver vazia, ela não será incluída no conjunto de resultados retornado.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sim | - | O caminho absoluto do arquivo Excel. |
| `sheetName` | string | Sim | - | O nome da planilha do arquivo Excel. |

## read_pdf
Lê o conteúdo de texto de um arquivo PDF, começando a partir de uma página específica.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sim | - | O caminho absoluto do arquivo PDF. |
| `fromPage` | integer | Não | `1` | O número da página inicial (indexada em 1) para leitura. |
| `count` | integer / null | Não | `10` | O número de páginas a serem lidas. |

## read_ppt
Lê o conteúdo de texto de um arquivo PowerPoint, começando a partir de um slide específico.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sim | - | O caminho absoluto do arquivo PowerPoint. |
| `fromSlide` | integer | Não | `1` | O número do slide inicial para leitura. |
| `count` | integer / null | Não | `10` | O número de slides a serem lidos. |

## read_text
Lê o conteúdo de um arquivo de texto, opcionalmente a partir de uma linha específica e por um número específico de linhas.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sim | - | O caminho absoluto do arquivo de texto a ser lido. |
| `startLine` | integer | Não | `1` | O número da linha inicial (indexada em 1). |
| `count` | integer | Não | `1000` | O número de linhas a serem lidas. |

## read_word
Lê o conteúdo de texto de um documento Word, começando a partir de uma página específica.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sim | - | O caminho absoluto do arquivo Word. |
| `fromPage` | integer | Não | `1` | O número da página inicial (indexada em 1) para leitura. |
| `count` | integer / null | Não | `10` | O número de páginas a serem lidas. |

## search_files
Pesquisa de texto completo em arquivos de um diretório usando classificação BM25 com fallback por palavras-chave.

### Parâmetros

| Nome | Tipo | Obrigatório | Padrão | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | Sim | - | O caminho do diretório no qual pesquisar arquivos. |
| `keywords` | array | Sim | - | Palavras-chave para comparar com o conteúdo do arquivo. |
| `extensions` | array / null | Não | - | Array opcional de extensões de arquivo a incluir (por exemplo, 'xlsx', 'txt'). Se não especificado, todas as extensões permitidas serão incluídas. |
| `recurse` | boolean | Não | `False` | Se deve pesquisar recursivamente em todos os subdiretórios. |
| `top` | integer | Não | `10` | O número máximo de documentos correspondentes a retornar. |
