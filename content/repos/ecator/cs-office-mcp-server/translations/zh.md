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

# 概述

用于操作 Excel、Word、PowerPoint、Outlook 和 PDF 等 Office 文件的 MCP 服务器。

使用此 MCP 服务器前，必须先安装 Office 2016 及更高版本。

# 使用方法

[下载最新版本](https://github.com/ecator/cs-office-mcp-server/releases) 并解压到任意位置。

然后在 MCP 服务器配置中添加以下配置：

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

如果你使用的是 [Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration)，请参考以下配置：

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

请注意，仅支持安装了 Office 2016（64 位版本）或更高版本的 Windows 系统！

# 工具列表
## Excel

### `excel_run_macro`
运行指定 Excel 文件中的宏。
#### 参数
- `fullName*`：Excel 文件的完整路径。
- `macroName*`：宏名称。
- `macroParameters`：宏参数，最多支持 30 个。
- `save`：执行宏后保存文件。
- `password`：Excel 文件的密码（如有）。

### `excel_read_used_range`
读取指定工作表中已使用单元格区域的值。若单元格为空，则不会包含在返回的结果集中。
#### 参数
- `fullName*`：Excel 文件的完整路径。
- `sheetName*`：Excel 文件的工作表名称。
- `password`：Excel 文件的密码（如有）。

### `excel_get_sheets`
获取指定 Excel 文件中的所有工作表名称。
#### 参数
- `fullName*`：Excel 文件的完整路径。
- `password`：Excel 文件的密码（如有）。

### `excel_write`
将数据写入 Excel 文件中指定工作表的单元格或单元格区域。
#### 参数
- `fullName*`：Excel 文件的完整路径。若不存在则会创建。
- `sheetName`：Excel 文件的工作表名称。若不存在则会创建。
- `data`：需要写入的数据。
- `startColumn`：数据写入的起始列字母（如 A）。
- `startRow`：数据写入的起始行号。
- `password`：Excel 文件的密码（如有）。
- `forceOverwriteFile`：当文件已存在时，强制覆盖并创建新文件。
- `forceOverwriteSheet`：当工作表已存在时，强制覆盖并创建新工作表。

### `excel_rename_sheet`
更改指定 Excel 文件的工作表名称。
#### 参数
- `fullName*`：Excel 文件的完整路径。
- `oldSheetName*`：Excel 文件的旧工作表名称。
- `newSheetName*`：Excel 文件的新工作表名称。
- `password`：Excel 文件的密码（如有）。

### `excel_copy_sheet`
复制指定 Excel 文件的工作表。
#### 参数
- `fullName*`：Excel 文件的完整路径。
- `sourceSheetName*`：Excel 文件的源工作表名称。
- `targetSheetName*`：Excel 文件的目标工作表名称。
- `deleteTargetIfExists`：若目标工作表已存在，则先删除。
- `beforeSourceSheet`：复制后将目标工作表移动到源工作表左侧，否则移动到右侧。
- `password`：Excel 文件的密码（如有）。

### `excel_get_tables`
获取指定 Excel 文件中的所有表格名称。
#### 参数
- `fullName*`：Excel 文件的完整路径。
- `password`：Excel 文件的密码（如有）。

### `excel_delete_sheet`
删除指定 Excel 文件的工作表。
#### 参数
- `fullName*`：Excel 文件的完整路径。
- `sheetName*`：Excel 文件的工作表名称。
- `password`：Excel 文件的密码（如有）。

### `excel_get_table_content`
获取指定 Excel 文件中某个表格的内容。
#### 参数
- `fullName*`：Excel 文件的完整路径。
- `tableName*`：Excel 文件的表格名称。
- `password`：Excel 文件的密码（如有）。

### `excel_find`
在 Excel 文件中查找值。
#### 参数
- `fullNameList*`：需要搜索的 Excel 文件完整路径列表。
- `searchValue*`：要搜索的值，可使用通配符，例如 `?`（任意单个字符）、`*`（任意数量字符）、`~` 后接 `?`、`*` 或 `~`（分别匹配问号、星号或波浪号本身）。
- `matchPart`：为 `true` 时匹配搜索文本的任意部分；为 `false` 时匹配整个搜索文本。
- `ignoreCase`：为 `true` 时忽略大小写差异；为 `false` 时区分大小写。
- `password`：Excel 文件的密码（如有且全部相同）。

### `excel_read`
读取指定工作表中单元格或单元格区域的值。若单元格为空，则不会包含在返回的结果集中。
#### 参数
- `fullName*`：Excel 文件的完整路径。
- `sheetName*`：Excel 文件的工作表名称。
- `startColumn`：起始列字母（如 A）。
- `startRow`：起始行号。
- `endColumn`：结束列字母（如 Z）。若为空，则相对于 `startColumn` 使用 `xlToRight`。
- `endRow`：结束行号。若为空，则相对于 `startRow` 使用 `xlDown`。
- `password`：Excel 文件的密码（如有）。

### `excel_clear`
清除指定工作表中单元格或单元格区域的值。
如果 `startColumn` 或 `startRow` 为 `null`，则清除整个工作表。
#### 参数
- `fullName*`：Excel 文件的完整路径。
- `sheetName*`：Excel 文件的工作表名称。
- `startColumn`：起始列字母（如 A）。
- `startRow`：起始行号。
- `endColumn`：结束列字母（如 Z）。若为空，则相对于 `startColumn` 使用 `xlToRight`。
- `endRow`：结束行号。若为空，则相对于 `startRow` 使用 `xlDown`。
- `password`：Excel 文件的密码（如有）。


## Word

### `word_run_macro`
运行指定 Word 文件中的宏。
#### 参数
- `fullName*`：Word 文件的完整路径。
- `macroName*`：宏名称。
- `macroParameters`：宏参数，最多支持 30 个。
- `save`：执行宏后保存文件。
- `password`：Word 文件的密码（如有）。

### `word_clear`
清除指定 Word 文件的全部内容。
#### 参数
- `fullName*`：Word 文件的完整路径。
- `password`：Word 文件的密码（如有）。

### `word_read`
获取指定 Word 文件的文本内容。
#### 参数
- `fullName*`：Word 文件的完整路径。
- `fromPage`：要读取的起始页码。
- `toPage`：要读取的结束页码。若为空，则读取至最后一页。
- `password`：Word 文件的密码（如有）。

### `word_write`
将数据写入 Word 文件。
#### 参数
- `fullName*`：Word 文件的完整路径。若不存在则会创建。
- `data`：需要写入的数据。
- `insertAfter`：为 `true` 时追加到文档末尾；为 `false` 时插入到文档开头。
- `insertNewline`：写入现有文件且换行选项为 `true` 时追加换行符。追加到文档末尾时在数据前添加换行符；插入到文档开头时在数据后添加换行符。
- `password`：Word 文件的密码（如有）。
- `forceOverwriteFile`：当文件已存在时，强制覆盖并创建新文件。

### `word_find`
在 Word 文件中查找值。
#### 参数
- `fullNameList*`：需要搜索的 Word 文件完整路径列表。
- `searchValue*`：要搜索的值，可使用通配符，例如 `?`（任意单个字符）、`*`（任意数量字符）、`\` 后接 `?`、`*` 或 `\`（分别匹配问号、星号或反斜杠）。
- `matchPart`：为 `true` 时匹配更长单词的任意部分；为 `false` 时匹配搜索文本的完整单词。
- `ignoreCase`：为 `true` 时忽略大小写差异；为 `false` 时区分大小写。
- `password`：Word 文件的密码（如有且全部相同）。

### `word_get_page_count`
获取指定 Word 文件的总页数。
#### 参数
- `fullName*`：Word 文件的完整路径。
- `password`：Word 文件的密码（如有）。

### `word_replace`
替换 Word 文件中的值。
#### 参数
- `fullNameList*`：需要搜索的 Word 文件完整路径列表。
- `oldValue*`：要搜索的值，可使用通配符，例如 `?`（任意单个字符）、`*`（任意数量字符）、`\` 后接 `?`、`*` 或 `\`（分别匹配问号、星号或反斜杠）。
- `newValue*`：用于替换的新值。
- `matchPart`：为 `true` 时匹配更长单词的任意部分；为 `false` 时匹配搜索文本的完整单词。
- `ignoreCase`：为 `true` 时忽略大小写差异；为 `false` 时区分大小写。
- `replaceAll`：为 `true` 时替换所有匹配项；为 `false` 时仅替换第一个匹配项。
- `password`：Word 文件的密码（如有且全部相同）。

## PowerPoint

### `powerpoint_run_macro`
运行指定 PowerPoint 文件中的宏。
#### 参数
- `fullName*`：PowerPoint 文件的完整路径。
- `macroName*`：宏名称。
- `macroParameters`：宏参数，最多支持 30 个。
- `save`：执行宏后保存文件。
- `password`：PowerPoint 文件的密码（如有）。

### `powerpoint_read`
获取指定 PowerPoint 文件的文本内容。
#### 参数
- `fullName*`：PowerPoint 文件的完整路径。
- `fromSlide`：要读取的起始幻灯片编号。
- `toSlide`：要读取的结束幻灯片编号。若为空，则读取至最后一张幻灯片。
- `password`：PowerPoint 文件的密码（如有）。

### `powerpoint_find`
在 PowerPoint 文件中查找值。
#### 参数
- `fullNameList*`：需要搜索的 PowerPoint 文件完整路径列表。
- `searchValue*`：要搜索的值。
- `matchPart`：为 `true` 时匹配更长单词的任意部分；为 `false` 时匹配搜索文本的完整单词。
- `ignoreCase`：为 `true` 时忽略大小写差异；为 `false` 时区分大小写。
- `password`：PowerPoint 文件的密码（如有且全部相同）。

### `powerpoint_get_slide_count`
获取指定 PowerPoint 文件的总幻灯片数。
#### 参数
- `fullName*`：PowerPoint 文件的完整路径。
- `password`：PowerPoint 文件的密码（如有）。


## Outlook

### `outlook_read_appointments`
读取 Outlook 日历中的日程内容。
#### 参数
- `withinDays`：日程的天数范围。若使用负数，则读取过去的日程。

### `outlook_send_appointment`
使用 Outlook 发送日程邀请。
#### 参数
- `subject*`：日程主题。
- `participants*`：表示会议参与者的电子邮箱地址数组。
- `startTime*`：日程开始时间。
- `duration*`：日程持续时间（分钟），必须大于 0。
- `location`：日程地点。
- `body`：日程正文内容。
- `displayBeforeSend`：发送前先显示日程并在手动确认后发送；否则直接发送。

### `outlook_get_inbox_mail_count`
获取 Outlook 收件箱中的邮件总数。
#### 参数
（无参数）

### `outlook_read_inbox_mails`
读取 Outlook 收件箱中的邮件内容。
#### 参数
- `startItem`：要读取的起始邮件位置（从 1 开始）。
- `maxItems`：最多读取的邮件数量。
- `newestFirst`：返回邮件的排序方式，优先显示最近收到的邮件。

### `outlook_send_mail`
使用 Outlook 发送邮件。
#### 参数
- `subject*`：邮件主题。
- `sendTo*`：邮件的主要收件人。
- `body*`：邮件正文内容。根据 `useHtml` 可以是纯文本或 HTML。
- `useHtml`：布尔值，指示是否将邮件正文格式化为 HTML。
- `sendCc`：邮件的抄送（CC）收件人。
- `sendBcc`：邮件的密送（BCC）收件人。
- `displayBeforeSend`：发送前先显示邮件并在手动确认后发送；否则直接发送。

### `outlook_find_inbox_mails`
在 Outlook 收件箱中查找邮件内容。
#### 参数
- `searchValue`：要搜索的值，将在主题和正文中搜索。为空则不筛选。
- `senders`：需指定发件人的邮箱或姓名。为空则不筛选。
- `maxItems`：最多返回的邮件数量。
- `newestFirst`：返回邮件的排序方式，优先显示最近收到的邮件。

## PDF

### `pdf_get_page_count`
获取指定 PDF 文件的总页数。
#### 参数
- `fullName*`：PDF 文件的完整路径。
- `password`：PDF 文件的密码（如有）。

### `pdf_read`
获取指定 PDF 文件的文本内容。
#### 参数
- `fullName*`：PDF 文件的完整路径。
- `fromPage`：要读取的起始页码。
- `toPage`：要读取的结束页码。若为空，则读取至最后一页。
- `password`：PDF 文件的密码（如有）。

### `pdf_find`
在 PDF 文件中查找值。
#### 参数
- `fullNameList*`：需要搜索的 PDF 文件完整路径列表。
- `searchValue*`：要搜索的值，可使用通配符，例如 `?`（任意单个字符）、`*`（任意数量字符）、`\` 后接 `?`、`*` 或 `\`（分别匹配问号、星号或反斜杠）。
- `matchPart`：为 `true` 时匹配更长单词的任意部分；为 `false` 时匹配搜索文本的完整单词。
- `ignoreCase`：为 `true` 时忽略大小写差异；为 `false` 时区分大小写。
- `password`：PDF 文件的密码（如有且全部相同）。

### `pdf_merge`
将多个 PDF 文件合并为单个 PDF 文件。
#### 参数
- `fullNameList*`：需要合并的 PDF 文件完整路径列表。
- `outputFullName*`：合并后 PDF 文件的输出完整路径。

### `pdf_extract`
从 PDF 文件中提取页面并生成新的 PDF 文件。
#### 参数
- `fullName*`：要从中提取页面的 PDF 文件完整路径。
- `outputFullName*`：提取后 PDF 文件的输出完整路径。
- `fromPage*`：要提取的起始页码（从 1 开始）。
- `toPage*`：要提取的结束页码（从 1 开始）。
- `password`：PDF 文件的密码（如有）。
