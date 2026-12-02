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

# 概要

Excel、Word、PowerPoint、PDF、テキストファイルの検索・読み取りを行う MCP サーバーです。

この MCP サーバーを使用するには、Office 2016 以降のバージョンをインストールする必要があります。

# 使い方

[最新バージョンをダウンロード](https://github.com/ecator/filereader-mcp-server/releases)し、任意の場所に展開します。

次に、以下の設定を MCP サーバー設定に追加します。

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

[Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration) を使用している場合は以下を参照してください。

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

> **Office 2016（64ビット版）以降がインストールされた Windows 環境でのみサポートされていますのでご注意ください！**

# コマンドライン引数

サーバーは引数として 1 つ以上のディレクトリパスを受け取ります。これらはサーバーの**許可されたスコープ**を定義します。
- **許可されたディレクトリ**：これらのディレクトリ（およびそのサブディレクトリ）内のファイルのみを検索・読み取りできます。これらのパス外のファイルにアクセスしようとするとエラーになります。
- **絶対パス**：曖昧さを避けるため、絶対パスの使用を強く推奨します。

# 環境変数

- `LANGUAGE`：検索トークン化の主要言語を指定するために `en`、`zh`、または `ja` を設定します。デフォルトは `en` です。
  - **注意：** **許可されたディレクトリ**内の実際のファイル内容に応じて設定してください。
- `TIMEOUT`：`search_files` ツールのタイムアウト時間（秒）を設定します。デフォルトは `180` です。
  - **注記：** ファイル数が多い場合や非常に大きなドキュメントがある場合は、この値を増やす必要がある場合があります。
- `EXCLUDE`：検索から除外するファイルの正規表現パターンを設定します。デフォルトは `""` です。 
  - **注記：** 正規表現はファイルの**フルパス**に対して照合されます（大文字・小文字を区別しません）。
  - 例：`"Tools\\.xlsm|SharePoint|OneDrive"`。
    - フルパス内の任意の場所にある "Tools.xlsm"、"SharePoint"、および "OneDrive" に一致します。

# キャッシュ

パフォーマンス向上のため、サーバーは読み取ったファイルの内容をキャッシュします。
- **仕組み**：ファイルにアクセスすると、サーバーは最終更新日時を確認します。前回のキャッシュ以降にファイルが変更されていなければ、キャッシュから直接内容を読み取ります。これにより、特に大きな Office ドキュメントや PDF での後続の検索や読み取りが大幅に高速化されます。
- **キャッシュパス**：`%USERPROFILE%\.filereader-mcp-server\.cache`
- **管理**：キャッシュをクリアしたい場合はいつでもこのフォルダを安全に削除できます。ファイルにアクセスするとサーバーが自動的に再構築します。

# ツール
> [list-tools.ps1](scripts/list-tools.ps1) により生成

FileReader MCP サーバーでは 21 個のツールが利用可能です。

## get_excel_sheets
指定された Excel ファイルのすべてのシート名を取得します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | はい | - | Excel ファイルの絶対パス。 |

## get_pdf_pages
PDF ファイルの総ページ数を取得します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | はい | - | PDF ファイルの絶対パス。 |

## get_ppt_slides
PowerPoint ファイルの総スライド数を取得します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | はい | - | PowerPoint ファイルの絶対パス。 |

## get_text_lines
テキストファイルの総行数を取得します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | はい | - | テキストファイルの絶対パス。 |

## get_word_pages
Word ドキュメントの総ページ数を取得します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | はい | - | Word ファイルの絶対パス。 |

## grep_excel_files
複数の Excel ファイルのセル全体から正規表現パターンを検索します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | はい | - | 検索対象の Excel ファイルの絶対パスのリスト。 |
| `pattern` | string | はい | - | 各セルに対して照合する正規表現パターン。 |
| `max` | integer | いいえ | `1000` | すべてのファイルを通じて返す一致セルの最大数。 |

## grep_pdf_files
複数の PDF ファイル全体から正規表現パターンを検索し、一致したページを返します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | はい | - | 検索対象の PDF ファイルの絶対パスのリスト。 |
| `pattern` | string | はい | - | 各ページに対して照合する正規表現パターン。 |
| `max` | integer | いいえ | `100` | すべてのファイルを通じて返す一致ページの最大数。 |

## grep_ppt_files
複数の PowerPoint ファイル全体から正規表現パターンを検索し、一致したスライドを返します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | はい | - | 検索対象の PowerPoint ファイルの絶対パスのリスト。 |
| `pattern` | string | はい | - | 各スライドに対して照合する正規表現パターン。 |
| `max` | integer | いいえ | `100` | すべてのファイルを通じて返す一致スライドの最大数。 |

## grep_text_files
複数のテキストファイルの行全体から正規表現パターンを検索します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | はい | - | 検索対象のテキストファイルの絶対パスのリスト。 |
| `pattern` | string | はい | - | 各行に対して照合する正規表現パターン。 |
| `max` | integer | いいえ | `1000` | すべてのファイルを通じて返す一致行の最大数。 |

## grep_word_files
複数の Word ドキュメント全体から正規表現パターンを検索し、一致したページを返します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | はい | - | 検索対象の Word ファイルの絶対パスのリスト。 |
| `pattern` | string | はい | - | 各ページに対して照合する正規表現パターン。 |
| `max` | integer | いいえ | `100` | すべてのファイルを通じて返す一致ページの最大数。 |

## list_allowed_directories
許可されているすべてのディレクトリを取得します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| (なし) | | | | |

## list_allowed_extensions
許可されているすべてのファイル拡張子を取得します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| (なし) | | | | |

## list_directory_tree
指定された深さまでディレクトリツリー構造を一覧表示します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | はい | - | 一覧表示を開始するベースディレクトリのパス。 |
| `maxDepth` | integer | いいえ | `5` | 出力するディレクトリツリーの最大深度。 |

## list_files
ファイル名に対する BM25 検索（キーワードフォールバック付き）を使用してディレクトリ内のファイルを一覧表示・ランク付けします。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | はい | - | ファイルを一覧表示するディレクトリのパス。 |
| `keywords` | array / null | いいえ | - | ファイル名とディレクトリ名でファイルをフィルタリングおよびランク付けするためのオプションのキーワード配列。指定しない場合、すべてのファイルが含まれます。 |
| `extensions` | array / null | いいえ | - | 含めるファイル拡張子のオプション配列（例: 'xlsx', 'txt'）。指定しない場合、許可されたすべての拡張子が含まれます。許可されたすべての拡張子を確認するには `list_allowed_extensions` を呼び出してください。 |
| `recurse` | boolean | いいえ | `False` | すべてのサブディレクトリを再帰的に検索するかどうか。 |
| `top` | integer | いいえ | `10` | 返すファイルの最大数。 |

## read_excel
指定されたワークシートのセルまたはセル範囲の値を YAML 形式で読み取ります。
セルが空の場合、返される結果セットには含まれません。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | はい | - | Excel ファイルの絶対パス。 |
| `sheetName` | string | はい | - | Excel ファイルのシート名。 |
| `startColumn` | string | いいえ | `A` | 開始列の文字（例: 'A'）。 |
| `startRow` | integer | いいえ | `1` | 最初の行番号。 |
| `endColumn` | string / null | いいえ | - | 終了列の文字（例: 'Z'）。空の場合、行内で使用されている最後の列まで読み取ります。 |
| `endRow` | integer / null | いいえ | - | 読み取る最後の行番号。空の場合、列内で使用されている最後の行まで読み取ります。 |

## read_excel_used_range
指定されたワークシートの使用済みセル範囲の値を YAML 形式で読み取ります。
セルが空の場合、返される結果セットには含まれません。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | はい | - | Excel ファイルの絶対パス。 |
| `sheetName` | string | はい | - | Excel ファイルのシート名。 |

## read_pdf
指定されたページから PDF ファイルのテキストコンテンツを読み取ります。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | はい | - | PDF ファイルの絶対パス。 |
| `fromPage` | integer | いいえ | `1` | 読み取りを開始するページ番号（1始まり）。 |
| `count` | integer / null | いいえ | `10` | 読み取るページ数。 |

## read_ppt
指定されたスライドから PowerPoint ファイルのテキストコンテンツを読み取ります。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | はい | - | PowerPoint ファイルの絶対パス。 |
| `fromSlide` | integer | いいえ | `1` | 読み取りを開始するスライド番号。 |
| `count` | integer / null | いいえ | `10` | 読み取るスライド数。 |

## read_text
テキストファイルから内容を読み取ります（オプションで開始行と行数を指定可能）。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | はい | - | 読み取るテキストファイルの絶対パス。 |
| `startLine` | integer | いいえ | `1` | 開始行番号（1始まり）。 |
| `count` | integer | いいえ | `1000` | 読み取る行数。 |

## read_word
指定されたページから Word ドキュメントのテキストコンテンツを読み取ります。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | はい | - | Word ファイルの絶対パス。 |
| `fromPage` | integer | いいえ | `1` | 読み取りを開始するページ番号（1始まり）。 |
| `count` | integer | いいえ | `10` | 読み取るページ数。 |

## search_files
キーワードフォールバック付きの BM25 ランキングを使用してディレクトリ内のファイルを全文検索します。

### パラメータ

| 名前 | 型 | 必須 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | はい | - | ファイルを検索するディレクトリのパス。 |
| `keywords` | array | はい | - | ファイル内容と照合するキーワード。 |
| `extensions` | array / null | いいえ | - | 含めるファイル拡張子のオプション配列（例: 'xlsx', 'txt'）。指定しない場合、許可されたすべての拡張子が含まれます。 |
| `recurse` | boolean | いいえ | `False` | すべてのサブディレクトリを再帰的に検索するかどうか。 |
| `top` | integer | いいえ | `10` | 返す一致ドキュメントの最大数。 |
