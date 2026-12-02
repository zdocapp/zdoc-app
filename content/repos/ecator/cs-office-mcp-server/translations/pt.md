[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/cs-office-mcp-server/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/cs-office-mcp-server/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/cs-office-mcp-server)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/cs-office-mcp-server)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/cs-office-mcp-server)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/cs-office-mcp-server) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/cs-office-mcp-server)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/cs-office-mcp-server)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/cs-office-mcp-server)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/cs-office-mcp-server)

# Visão geral

O servidor MCP para operar arquivos do Office, como Excel, Word, PowerPoint, Outlook e PDF.

Você deve instalar o Office 2016 ou versões posteriores para usar este servidor MCP.

# Uso

[Baixe a versão mais recente](https://github.com/ecator/cs-office-mcp-server/releases) e extraia-a para qualquer local.

Em seguida, adicione a seguinte configuração à configuração dos servidores MCP.

```json
{
  "mcpServers": {
    "office": {
      "command": "DRIVER:\\PATH\\TO\\cs-office-mcp-server.exe",
      "args": [],
      "env": {}
    }
  }
}
```

Consulte o seguinte se você estiver usando o [Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration).

> `%USERPROFILE%\.codex\config.toml`

```toml
[mcp_servers.office]
command = 'cmd'
args = [
    "/c",
    'DRIVER:\PATH\TO\cs-office-mcp-server.exe',
]
env = { SystemRoot = 'C:\Windows' }
startup_timeout_sec = 300
tool_timeout_sec = 300
enabled = true
```

Observe que isso só tem suporte no Windows com o Office 2016 (versão 64 bits) ou superior instalado!

# Ferramentas
## Excel

### `excel_run_macro`
Executa uma macro do arquivo Excel especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Excel.
- `macroName*`: O nome da macro.
- `macroParameters`: Os parâmetros da macro. O número máximo é 30.
- `save`: Salva o arquivo após executar a macro.
- `password`: A senha do arquivo Excel, se houver.

### `excel_read_used_range`
Lê o valor do intervalo de células usado na planilha especificada. Se uma célula estiver vazia, ela não será incluída no conjunto de resultados retornado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Excel.
- `sheetName*`: O nome da planilha do arquivo Excel.
- `password`: A senha do arquivo Excel, se houver.

### `excel_get_sheets`
Obtém todos os nomes de planilhas do arquivo Excel especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Excel.
- `password`: A senha do arquivo Excel, se houver.

### `excel_write`
Grava dados em uma célula ou intervalo de células da planilha especificada em um arquivo Excel.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Excel. Será criado se não existir.
- `sheetName`: O nome da planilha do arquivo Excel. Será criada se não existir.
- `data`: Os dados que precisam ser gravados.
- `startColumn`: A primeira coluna como letra onde os dados serão gravados (como A).
- `startRow`: O primeiro número de linha onde os dados serão gravados.
- `password`: A senha do arquivo Excel, se houver.
- `forceOverwriteFile`: Força a sobrescrita para criar um novo arquivo quando o arquivo existir.
- `forceOverwriteSheet`: Força a sobrescrita para criar uma nova planilha quando a planilha existir.

### `excel_rename_sheet`
Altera o nome da planilha do arquivo Excel especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Excel.
- `oldSheetName*`: O nome antigo da planilha do arquivo Excel.
- `newSheetName*`: O novo nome da planilha do arquivo Excel.
- `password`: A senha do arquivo Excel, se houver.

### `excel_copy_sheet`
Copia a planilha do arquivo Excel especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Excel.
- `sourceSheetName*`: O nome da planilha de origem do arquivo Excel.
- `targetSheetName*`: O nome da planilha de destino do arquivo Excel.
- `deleteTargetIfExists`: Se a planilha de destino existir, exclua-a primeiro.
- `beforeSourceSheet`: Move a planilha de destino para a esquerda da planilha de origem após copiar; caso contrário, para a direita da planilha de origem.
- `password`: A senha do arquivo Excel, se houver.

### `excel_get_tables`
Obtém todos os nomes de tabelas do arquivo Excel especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Excel.
- `password`: A senha do arquivo Excel, se houver.

### `excel_delete_sheet`
Exclui a planilha do arquivo Excel especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Excel.
- `sheetName*`: O nome da planilha do arquivo Excel.
- `password`: A senha do arquivo Excel, se houver.

### `excel_get_table_content`
Obtém o conteúdo de uma tabela do arquivo Excel especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Excel.
- `tableName*`: O nome da tabela do arquivo Excel.
- `password`: A senha do arquivo Excel, se houver.

### `excel_find`
Localiza um valor em arquivos Excel.
#### parâmetros
- `fullNameList*`: A lista de caminhos completos dos arquivos Excel que precisam ser pesquisados.
- `searchValue*`: O valor a ser pesquisado, podendo usar caracteres curinga como `?` (qualquer caractere único), `*` (qualquer número de caracteres), `~` seguido de `?`, `*` ou `~` (ponto de interrogação, asterisco ou til).
- `matchPart`: Corresponde a qualquer parte do texto pesquisado quando `true`. Corresponde a todo o texto pesquisado quando `false`.
- `ignoreCase`: Ignora diferenças entre minúsculas e maiúsculas quando `true`. Diferencia maiúsculas e minúsculas quando `false`.
- `password`: A senha dos arquivos Excel, se houver e for a mesma para todos.

### `excel_read`
Lê o valor de uma célula ou intervalo de células da planilha especificada. Se uma célula estiver vazia, ela não será incluída no conjunto de resultados retornado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Excel.
- `sheetName*`: O nome da planilha do arquivo Excel.
- `startColumn`: A primeira coluna como letra (como A).
- `startRow`: O primeiro número de linha.
- `endColumn`: A última coluna como letra (como Z). Se vazio, usa `xlToRight` relativo a `startColumn`.
- `endRow`: O último número de linha. Se vazio, usa `xlDown` relativo a `startRow`.
- `password`: A senha do arquivo Excel, se houver.

### `excel_clear`
Limpa o valor de uma célula ou intervalo de células da planilha especificada.
Limpa a planilha inteira se `startColumn` ou `startRow` for `null`.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Excel.
- `sheetName*`: O nome da planilha do arquivo Excel.
- `startColumn`: A primeira coluna como letra (como A).
- `startRow`: O primeiro número de linha.
- `endColumn`: A última coluna como letra (como Z). Se vazio, usa `xlToRight` relativo a `startColumn`.
- `endRow`: O último número de linha. Se vazio, usa `xlDown` relativo a `startRow`.
- `password`: A senha do arquivo Excel, se houver.


## Word

### `word_run_macro`
Executa uma macro do arquivo Word especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Word.
- `macroName*`: O nome da macro.
- `macroParameters`: Os parâmetros da macro. O número máximo é 30.
- `save`: Salva o arquivo após executar a macro.
- `password`: A senha do arquivo Word, se houver.

### `word_clear`
Limpa todo o conteúdo do arquivo Word especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Word.
- `password`: A senha do arquivo Word, se houver.

### `word_read`
Obtém o conteúdo de texto do arquivo Word especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Word.
- `fromPage`: O número da página inicial para leitura.
- `toPage`: O número da página final para leitura. Se vazio, lê até a última página.
- `password`: A senha do arquivo Word, se houver.

### `word_write`
Grava dados em um arquivo Word.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Word. Será criado se não existir.
- `data`: Os dados que precisam ser gravados.
- `insertAfter`: Anexa ao final do documento quando `true`. Insere no início do documento quando `false`.
- `insertNewline`: Adiciona uma quebra de linha ao gravar em um arquivo existente quando a opção de quebra de linha é `true`. Quando os dados são anexados ao final do documento, um caractere de quebra de linha é adicionado antes dos dados. Quando inseridos no início, é adicionado após os dados.
- `password`: A senha do arquivo Word, se houver.
- `forceOverwriteFile`: Força a sobrescrita para criar um novo arquivo quando o arquivo existir.

### `word_find`
Localiza um valor em arquivos Word.
#### parâmetros
- `fullNameList*`: A lista de caminhos completos dos arquivos Word que precisam ser pesquisados.
- `searchValue*`: O valor a ser pesquisado, podendo usar caracteres curinga como `?` (qualquer caractere único), `*` (qualquer número de caracteres), `\` seguido de `?`, `*` ou `\` (ponto de interrogação, asterisco ou barra invertida).
- `matchPart`: Corresponde a qualquer parte de uma palavra maior quando `true`. Corresponde às palavras inteiras do texto pesquisado quando `false`.
- `ignoreCase`: Ignora diferenças entre minúsculas e maiúsculas quando `true`. Diferencia maiúsculas e minúsculas quando `false`.
- `password`: A senha dos arquivos Word, se houver e for a mesma para todos.

### `word_get_page_count`
Obtém o número total de páginas do arquivo Word especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo Word.
- `password`: A senha do arquivo Word, se houver.

### `word_replace`
Substitui um valor em arquivos Word.
#### parâmetros
- `fullNameList*`: A lista de caminhos completos dos arquivos Word que precisam ser pesquisados.
- `oldValue*`: O valor a ser pesquisado, podendo usar caracteres curinga como `?` (qualquer caractere único), `*` (qualquer número de caracteres), `\` seguido de `?`, `*` ou `\` (ponto de interrogação, asterisco ou barra invertida).
- `newValue*`: O novo valor de substituição.
- `matchPart`: Corresponde a qualquer parte de uma palavra maior quando `true`. Corresponde às palavras inteiras do texto pesquisado quando `false`.
- `ignoreCase`: Ignora diferenças entre minúsculas e maiúsculas quando `true`. Diferencia maiúsculas e minúsculas quando `false`.
- `replaceAll`: Substitui todos os itens correspondentes quando `true`. Substitui apenas o primeiro item correspondente quando `false`.
- `password`: A senha dos arquivos Word, se houver e for a mesma para todos.

## PowerPoint

### `powerpoint_run_macro`
Executa uma macro do arquivo PowerPoint especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo PowerPoint.
- `macroName*`: O nome da macro.
- `macroParameters`: Os parâmetros da macro. O número máximo é 30.
- `save`: Salva o arquivo após executar a macro.
- `password`: A senha do arquivo PowerPoint, se houver.

### `powerpoint_read`
Obtém o conteúdo de texto do arquivo PowerPoint especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo PowerPoint.
- `fromSlide`: O número do slide inicial para leitura.
- `toSlide`: O número do slide final para leitura. Se vazio, lê até o último slide.
- `password`: A senha do arquivo PowerPoint, se houver.

### `powerpoint_find`
Localiza um valor em arquivos PowerPoint.
#### parâmetros
- `fullNameList*`: A lista de caminhos completos dos arquivos PowerPoint que precisam ser pesquisados.
- `searchValue*`: O valor a ser pesquisado.
- `matchPart`: Corresponde a qualquer parte de uma palavra maior quando `true`. Corresponde às palavras inteiras do texto pesquisado quando `false`.
- `ignoreCase`: Ignora diferenças entre minúsculas e maiúsculas quando `true`. Diferencia maiúsculas e minúsculas quando `false`.
- `password`: A senha dos arquivos PowerPoint, se houver e for a mesma para todos.

### `powerpoint_get_slide_count`
Obtém o número total de slides do arquivo PowerPoint especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo PowerPoint.
- `password`: A senha do arquivo PowerPoint, se houver.


## Outlook

### `outlook_read_appointments`
Lê o conteúdo dos compromissos no calendário do Outlook.
#### parâmetros
- `withinDays`: O intervalo de dias para os compromissos. Lê compromissos passados se um número negativo for usado.

### `outlook_send_appointment`
Envia um compromisso usando o Outlook.
#### parâmetros
- `subject*`: O assunto do compromisso.
- `participants*`: Um array de endereços de e-mail representando os participantes da reunião.
- `startTime*`: A hora de início do compromisso.
- `duration*`: A duração do compromisso em minutos. Deve ser maior que 0.
- `location`: O local do compromisso.
- `body`: O conteúdo do corpo do compromisso.
- `displayBeforeSend`: Exibe o compromisso antes de enviar e o envia após confirmação manual; caso contrário, envia diretamente.

### `outlook_get_inbox_mail_count`
Obtém o número total de e-mails na caixa de entrada do Outlook.
#### parâmetros
(Sem parâmetros)

### `outlook_read_inbox_mails`
Lê o conteúdo dos e-mails na caixa de entrada do Outlook.
#### parâmetros
- `startItem`: A posição inicial do item a ser lido, começando em 1.
- `maxItems`: Número máximo de e-mails a serem lidos.
- `newestFirst`: A ordem de classificação dos e-mails retornados, priorizando especificamente os itens recebidos mais recentemente.

### `outlook_send_mail`
Envia um e-mail usando o Outlook.
#### parâmetros
- `subject*`: O assunto do e-mail.
- `sendTo*`: Os destinatários principais do e-mail.
- `body*`: O conteúdo do corpo do e-mail. Pode ser texto simples ou HTML, dependendo de `useHtml`.
- `useHtml`: Um valor booleano indicando se o corpo do e-mail deve ser formatado como HTML.
- `sendCc`: Os destinatários em cópia (CC) do e-mail.
- `sendBcc`: Os destinatários em cópia oculta (BCC) do e-mail.
- `displayBeforeSend`: Exibe o e-mail antes de enviar e o envia após confirmação manual; caso contrário, envia diretamente.

### `outlook_find_inbox_mails`
Localiza o conteúdo dos e-mails na caixa de entrada do Outlook.
#### parâmetros
- `searchValue`: O valor a ser pesquisado será buscado no assunto e no corpo. Sem filtragem se vazio.
- `senders`: O e-mail ou nome dos remetentes deve ser especificado. Sem filtragem se vazio.
- `maxItems`: Número máximo de e-mails a retornar.
- `newestFirst`: A ordem de classificação dos e-mails retornados, priorizando especificamente os itens recebidos mais recentemente.

## PDF

### `pdf_get_page_count`
Obtém o número total de páginas do arquivo PDF especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo PDF.
- `password`: A senha do arquivo PDF, se houver.

### `pdf_read`
Obtém o conteúdo de texto do arquivo PDF especificado.
#### parâmetros
- `fullName*`: O caminho completo do arquivo PDF.
- `fromPage`: O número da página inicial para leitura.
- `toPage`: O número da página final para leitura. Se vazio, lê até a última página.
- `password`: A senha do arquivo PDF, se houver.

### `pdf_find`
Localiza um valor em arquivos PDF.
#### parâmetros
- `fullNameList*`: A lista de caminhos completos dos arquivos PDF que precisam ser pesquisados.
- `searchValue*`: O valor a ser pesquisado, podendo usar caracteres curinga como `?` (qualquer caractere único), `*` (qualquer número de caracteres), `\` seguido de `?`, `*` ou `\` (ponto de interrogação, asterisco ou barra invertida).
- `matchPart`: Corresponde a qualquer parte de uma palavra maior quando `true`. Corresponde às palavras inteiras do texto pesquisado quando `false`.
- `ignoreCase`: Ignora diferenças entre minúsculas e maiúsculas quando `true`. Diferencia maiúsculas e minúsculas quando `false`.
- `password`: A senha dos arquivos PDF, se houver e for a mesma para todos.

### `pdf_merge`
Mescla vários arquivos PDF em um único arquivo PDF.
#### parâmetros
- `fullNameList*`: A lista de caminhos completos dos arquivos PDF a mesclar.
- `outputFullName*`: O caminho completo de saída do arquivo PDF mesclado.

### `pdf_extract`
Extrai páginas de um arquivo PDF para um novo arquivo PDF.
#### parâmetros
- `fullName*`: O caminho completo do arquivo PDF de origem.
- `outputFullName*`: O caminho completo de saída do arquivo PDF extraído.
- `fromPage*`: O número da página inicial para extrair (baseado em 1).
- `toPage*`: O número da página final para extrair (baseado em 1).
- `password`: A senha do arquivo PDF, se houver.
