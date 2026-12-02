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

# 概述

用于搜索和读取 Excel、Word、PowerPoint、PDF 及文本文件的 MCP 服务器。

使用此 MCP 服务器必须安装 Office 2016 及更高版本。

# 使用方法

[下载最新版本](https://github.com/ecator/filereader-mcp-server/releases) 并将其解压到任意位置。

然后将以下配置添加到你的 MCP 服务器配置中。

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

如果你正在使用 [Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration)，请参考以下配置。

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

> **请注意，此工具仅支持安装了 Office 2016（64 位版本）或更高版本的 Windows 系统！**

# 命令行参数

服务器接受一个或多个目录路径作为参数，这些路径定义了服务器的**允许访问范围**。
- **允许的目录**：仅可搜索或读取这些目录（及其子目录）中的文件。任何访问这些路径之外文件的尝试都会导致错误。
- **绝对路径**：强烈建议使用绝对路径以避免歧义。

# 环境变量

- `LANGUAGE`：设为 `en`、`zh` 或 `ja`，用于指定搜索分词的主要语言，默认为 `en`。
  - **注意：** 应根据**允许的目录**中文件的实际内容进行设置。
- `TIMEOUT`：设置 `search_files` 工具的超时时间（秒），默认为 `180`。
  - **提示：** 如果文件数量较多或文档体积较大，可能需要调高此值。
- `EXCLUDE`：设置用于从搜索中排除文件的正则表达式模式，默认为 `""`。 
  - **提示：** 正则表达式会匹配文件的**完整路径**（不区分大小写）。
  - 示例：`"Tools\\.xlsm|SharePoint|OneDrive"`。
    - 这将匹配完整路径中任意位置包含 "Tools.xlsm"、"SharePoint" 和 "OneDrive" 的文件。

# 缓存

为提升性能，服务器会缓存已读取文件的内容。
- **机制**：访问文件时，服务器会检查其最后修改时间。如果文件自上次缓存后未发生变化，服务器将直接从缓存读取内容，从而显著加快后续搜索和读取速度，尤其是大型 Office 文档和 PDF 文件。
- **缓存路径**：`%USERPROFILE%\.filereader-mcp-server\.cache`
- **管理**：你可以随时安全地删除此文件夹以清理缓存。当再次访问文件时，服务器会自动重建缓存。

# 工具列表
> 由 [list-tools.ps1](scripts/list-tools.ps1) 生成

FileReader MCP 服务器共提供 21 个可用工具。

## get_excel_sheets
获取指定 Excel 文件的所有工作表名称。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 是 | - | Excel 文件的绝对路径。 |

## get_pdf_pages
获取 PDF 文件的总页数。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 是 | - | PDF 文件的绝对路径。 |

## get_ppt_slides
获取 PowerPoint 文件的总幻灯片页数。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 是 | - | PowerPoint 文件的绝对路径。 |

## get_text_lines
获取文本文件的总行数。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 是 | - | 文本文件的绝对路径。 |

## get_word_pages
获取 Word 文档的总页数。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 是 | - | Word 文件的绝对路径。 |

## grep_excel_files
在多个 Excel 文件的单元格中搜索正则表达式模式。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | 是 | - | 要搜索的 Excel 文件绝对路径列表。 |
| `pattern` | string | 是 | - | 用于匹配每个单元格的正则表达式模式。 |
| `max` | integer | 否 | `1000` | 所有文件中最多返回的匹配单元格数量。 |

## grep_pdf_files
在多个 PDF 文件中搜索正则表达式模式，返回匹配的页面。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | 是 | - | 要搜索的 PDF 文件绝对路径列表。 |
| `pattern` | string | 是 | - | 用于匹配每一页的正则表达式模式。 |
| `max` | integer | 否 | `100` | 所有文件中最多返回的匹配页面数量。 |

## grep_ppt_files
在多个 PowerPoint 文件中搜索正则表达式模式，返回匹配的幻灯片。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | 是 | - | 要搜索的 PowerPoint 文件绝对路径列表。 |
| `pattern` | string | 是 | - | 用于匹配每张幻灯片的正则表达式模式。 |
| `max` | integer | 否 | `100` | 所有文件中最多返回的匹配幻灯片数量。 |

## grep_text_files
在多个文本文件的行中搜索正则表达式模式。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | 是 | - | 要搜索的文本文件绝对路径列表。 |
| `pattern` | string | 是 | - | 用于匹配每一行的正则表达式模式。 |
| `max` | integer | 否 | `1000` | 所有文件中最多返回的匹配行数量。 |

## grep_word_files
在多个 Word 文档中搜索正则表达式模式，返回匹配的页面。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | 是 | - | 要搜索的 Word 文件绝对路径列表。 |
| `pattern` | string | 是 | - | 用于匹配每一页的正则表达式模式。 |
| `max` | integer | 否 | `100` | 所有文件中最多返回的匹配页面数量。 |

## list_allowed_directories
获取所有允许的目录。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| （无） | | | | |

## list_allowed_extensions
获取所有允许的文件扩展名。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| （无） | | | | |

## list_directory_tree
列出指定深度以内的目录树结构。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | 是 | - | 开始列出的基础目录路径。 |
| `maxDepth` | integer | 否 | `5` | 输出目录树的最大深度。 |

## list_files
使用基于文件名的 BM25 搜索（附带关键词回退）列出并排序目录中的文件。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | 是 | - | 要列出文件的目录路径。 |
| `keywords` | array / null | 否 | - | 可选的关键词数组，用于按文件名和目录名过滤并排序文件。若未指定，则包含所有文件。 |
| `extensions` | array / null | 否 | - | 可选的文件扩展名数组，用于指定包含的文件类型（例如 'xlsx'、'txt'）。若未指定，则包含所有允许的扩展名。可调用 `list_allowed_extensions` 查看所有允许的扩展名。 |
| `recurse` | boolean | 否 | `False` | 是否在所有子目录中递归搜索。 |
| `top` | integer | 否 | `10` | 最多返回的文件数量。 |

## read_excel
以 YAML 格式读取指定工作表中某个单元格或单元格区域的值。
如果单元格为空，则不会包含在返回的结果集中。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 是 | - | Excel 文件的绝对路径。 |
| `sheetName` | string | 是 | - | Excel 文件的工作表名称。 |
| `startColumn` | string | 否 | `A` | 起始列字母（例如 'A'）。 |
| `startRow` | integer | 否 | `1` | 起始行号。 |
| `endColumn` | string / null | 否 | - | 结束列字母（例如 'Z'）。若为空，则读取至该行中最后一个已使用的列。 |
| `endRow` | integer / null | 否 | - | 要读取的最后一行行号。若为空，则读取至该列中最后一个已使用的行。 |

## read_excel_used_range
以 YAML 格式读取指定工作表中已使用单元格区域的值。
如果单元格为空，则不会包含在返回的结果集中。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 是 | - | Excel 文件的绝对路径。 |
| `sheetName` | string | 是 | - | Excel 文件的工作表名称。 |

## read_pdf
从指定页码开始读取 PDF 文件的文本内容。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 是 | - | PDF 文件的绝对路径。 |
| `fromPage` | integer | 否 | `1` | 开始读取的页码（从 1 开始计数）。 |
| `count` | integer / null | 否 | `10` | 要读取的页数。 |

## read_ppt
从指定幻灯片开始读取 PowerPoint 文件的文本内容。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 是 | - | PowerPoint 文件的绝对路径。 |
| `fromSlide` | integer | 否 | `1` | 开始读取的幻灯片编号。 |
| `count` | integer / null | 否 | `10` | 要读取的幻灯片数量。 |

## read_text
读取文本文件内容，可选从指定行开始并读取指定行数。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 是 | - | 要读取的文本文件绝对路径。 |
| `startLine` | integer | 否 | `1` | 起始行号（从 1 开始计数）。 |
| `count` | integer | 否 | `1000` | 要读取的行数。 |

## read_word
从指定页码开始读取 Word 文档的文本内容。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 是 | - | Word 文件的绝对路径。 |
| `fromPage` | integer | 否 | `1` | 开始读取的页码（从 1 开始计数）。 |
| `count` | integer / null | 否 | `10` | 要读取的页数。 |

## search_files
使用带关键词回退的 BM25 排序对目录中的文件进行全文搜索。

### 参数

| 名称 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | 是 | - | 要搜索文件的目录路径。 |
| `keywords` | array | 是 | - | 用于匹配文件内容的关键词。 |
| `extensions` | array / null | 否 | - | 可选的文件扩展名数组，用于指定包含的文件类型（例如 'xlsx'、'txt'）。若未指定，则包含所有允许的扩展名。 |
| `recurse` | boolean | 否 | `False` | 是否在所有子目录中递归搜索。 |
| `top` | integer | 否 | `10` | 最多返回的匹配文档数量。 |
