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

# 概要

Excel、Word、PowerPoint、Outlook、PDF などの Office ファイルを操作するための MCP サーバーです。

この MCP サーバーを使用するには、Office 2016 以降のバージョンをインストールする必要があります。

# 使い方

[最新バージョンをダウンロード](https://github.com/ecator/cs-office-mcp-server/releases)し、任意の場所に展開します。

次に、MCP サーバー設定に以下の設定を追加します。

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

[Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration) を使用している場合は、以下を参照してください。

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

これは Office 2016（64 ビット版）以降がインストールされた Windows でのみサポートされています！

# ツール
## Excel

### `excel_run_macro`
指定した Excel ファイルのマクロを実行します。
#### パラメーター
- `fullName*`: Excel ファイルのフルパス。
- `macroName*`: マクロ名。
- `macroParameters`: マクロのパラメーター。最大数は 30 です。
- `save`: マクロ実行後にファイルを保存します。
- `password`: Excel ファイルのパスワード（設定されている場合）。

### `excel_read_used_range`
指定したワークシートの使用済みセル範囲の値を読み取ります。空のセルは返される結果セットに含まれません。
#### パラメーター
- `fullName*`: Excel ファイルのフルパス。
- `sheetName*`: Excel ファイルのシート名。
- `password`: Excel ファイルのパスワード（設定されている場合）。

### `excel_get_sheets`
指定した Excel ファイルのすべてのシート名を取得します。
#### パラメーター
- `fullName*`: Excel ファイルのフルパス。
- `password`: Excel ファイルのパスワード（設定されている場合）。

### `excel_write`
Excel ファイル内の指定したワークシートのセルまたはセル範囲にデータを書き込みます。
#### パラメーター
- `fullName*`: Excel ファイルのフルパス。存在しない場合は作成されます。
- `sheetName`: Excel ファイルのシート名。存在しない場合は作成されます。
- `data`: 書き込むデータ。
- `startColumn`: データを書き込む開始列の文字（例: A）。
- `startRow`: データを書き込む開始行番号。
- `password`: Excel ファイルのパスワード（設定されている場合）。
- `forceOverwriteFile`: ファイルが既に存在する場合に強制上書きして新規作成します。
- `forceOverwriteSheet`: シートが既に存在する場合に強制上書きして新規作成します。

### `excel_rename_sheet`
指定した Excel ファイルのシート名を変更します。
#### パラメーター
- `fullName*`: Excel ファイルのフルパス。
- `oldSheetName*`: Excel ファイルの古いシート名。
- `newSheetName*`: Excel ファイルの新しいシート名。
- `password`: Excel ファイルのパスワード（設定されている場合）。

### `excel_copy_sheet`
指定した Excel ファイルのシートをコピーします。
#### パラメーター
- `fullName*`: Excel ファイルのフルパス。
- `sourceSheetName*`: Excel ファイルのコピー元シート名。
- `targetSheetName*`: Excel ファイルのコピー先シート名。
- `deleteTargetIfExists`: コピー先シートが存在する場合、先に削除します。
- `beforeSourceSheet`: コピー後にコピー先シートをコピー元シートの左側に移動します。それ以外の場合は右側に移動します。
- `password`: Excel ファイルのパスワード（設定されている場合）。

### `excel_get_tables`
指定した Excel ファイルのすべてのテーブル名を取得します。
#### パラメーター
- `fullName*`: Excel ファイルのフルパス。
- `password`: Excel ファイルのパスワード（設定されている場合）。

### `excel_delete_sheet`
指定した Excel ファイルのシートを削除します。
#### パラメーター
- `fullName*`: Excel ファイルのフルパス。
- `sheetName*`: Excel ファイルのシート名。
- `password`: Excel ファイルのパスワード（設定されている場合）。

### `excel_get_table_content`
指定した Excel ファイルのテーブルの内容を取得します。
#### パラメーター
- `fullName*`: Excel ファイルのフルパス。
- `tableName*`: Excel ファイルのテーブル名。
- `password`: Excel ファイルのパスワード（設定されている場合）。

### `excel_find`
Excel ファイルから値を検索します。
#### パラメーター
- `fullNameList*`: 検索対象となる Excel ファイルのフルパス一覧。
- `searchValue*`: 検索する値。`?`（任意の 1 文字）、`*`（任意の文字数）、`~` に続く `?`・`*`・`~`（疑問符、アスタリスク、チルダ）などのワイルドカード文字を使用できます。
- `matchPart`: `true` の場合は検索テキストの一部に一致させます。`false` の場合は検索テキスト全体に一致させます。
- `ignoreCase`: `true` の場合は大文字・小文字を区別しません。`false` の場合は区別します。
- `password`: Excel ファイルのパスワード（存在し、すべて同一である場合）。

### `excel_read`
指定したワークシートのセルまたはセル範囲の値を読み取ります。空のセルは返される結果セットに含まれません。
#### パラメーター
- `fullName*`: Excel ファイルのフルパス。
- `sheetName*`: Excel ファイルのシート名。
- `startColumn`: 開始列の文字（例: A）。
- `startRow`: 開始行番号。
- `endColumn`: 終了列の文字（例: Z）。空の場合は `startColumn` を基準に `xlToRight` を使用します。
- `endRow`: 終了行番号。空の場合は `startRow` を基準に `xlDown` を使用します。
- `password`: Excel ファイルのパスワード（設定されている場合）。

### `excel_clear`
指定したワークシートのセルまたはセル範囲の値を消去します。
`startColumn` または `startRow` が `null` の場合はシート全体を消去します。
#### パラメーター
- `fullName*`: Excel ファイルのフルパス。
- `sheetName*`: Excel ファイルのシート名。
- `startColumn`: 開始列の文字（例: A）。
- `startRow`: 開始行番号。
- `endColumn`: 終了列の文字（例: Z）。空の場合は `startColumn` を基準に `xlToRight` を使用します。
- `endRow`: 終了行番号。空の場合は `startRow` を基準に `xlDown` を使用します。
- `password`: Excel ファイルのパスワード（設定されている場合）。


## Word

### `word_run_macro`
指定した Word ファイルのマクロを実行します。
#### パラメーター
- `fullName*`: Word ファイルのフルパス。
- `macroName*`: マクロ名。
- `macroParameters`: マクロのパラメーター。最大数は 30 です。
- `save`: マクロ実行後にファイルを保存します。
- `password`: Word ファイルのパスワード（設定されている場合）。

### `word_clear`
指定した Word ファイルの内容全体を消去します。
#### パラメーター
- `fullName*`: Word ファイルのフルパス。
- `password`: Word ファイルのパスワード（設定されている場合）。

### `word_read`
指定した Word ファイルのテキスト内容を取得します。
#### パラメーター
- `fullName*`: Word ファイルのフルパス。
- `fromPage`: 読み取りを開始するページ番号。
- `toPage`: 読み取りを終了するページ番号。空の場合は最終ページまで読み取ります。
- `password`: Word ファイルのパスワード（設定されている場合）。

### `word_write`
Word ファイルにデータを書き込みます。
#### パラメーター
- `fullName*`: Word ファイルのフルパス。存在しない場合は作成されます。
- `data`: 書き込むデータ。
- `insertAfter`: `true` の場合はドキュメントの末尾に追記します。`false` の場合はドキュメントの先頭に挿入します。
- `insertNewline`: 既存ファイルへの書き込み時にこのオプションが `true` の場合、改行を追加します。末尾に追記する場合はデータの前に改行文字が追加され、先頭に追加する場合はデータの後に改行文字が追加されます。
- `password`: Word ファイルのパスワード（設定されている場合）。
- `forceOverwriteFile`: ファイルが既に存在する場合に強制上書きして新規作成します。

### `word_find`
Word ファイルから値を検索します。
#### パラメーター
- `fullNameList*`: 検索対象となる Word ファイルのフルパス一覧。
- `searchValue*`: 検索する値。`?`（任意の 1 文字）、`*`（任意の文字数）、`\` に続く `?`・`*`・`\`（疑問符、アスタリスク、バックスラッシュ）などのワイルドカード文字を使用できます。
- `matchPart`: `true` の場合はより長い単語の一部に一致させます。`false` の場合は検索テキストの単語全体に一致させます。
- `ignoreCase`: `true` の場合は大文字・小文字を区別しません。`false` の場合は区別します。
- `password`: Word ファイルのパスワード（存在し、すべて同一である場合）。

### `word_get_page_count`
指定した Word ファイルの総ページ数を取得します。
#### パラメーター
- `fullName*`: Word ファイルのフルパス。
- `password`: Word ファイルのパスワード（設定されている場合）。

### `word_replace`
Word ファイル内の値を置換します。
#### パラメーター
- `fullNameList*`: 検索対象となる Word ファイルのフルパス一覧。
- `oldValue*`: 検索する値。`?`（任意の 1 文字）、`*`（任意の文字数）、`\` に続く `?`・`*`・`\`（疑問符、アスタリスク、バックスラッシュ）などのワイルドカード文字を使用できます。
- `newValue*`: 置換後の新しい値。
- `matchPart`: `true` の場合はより長い単語の一部に一致させます。`false` の場合は検索テキストの単語全体に一致させます。
- `ignoreCase`: `true` の場合は大文字・小文字を区別しません。`false` の場合は区別します。
- `replaceAll`: `true` の場合は一致するすべての項目を置換します。`false` の場合は最初に一致した項目のみを置換します。
- `password`: Word ファイルのパスワード（存在し、すべて同一である場合）。

## PowerPoint

### `powerpoint_run_macro`
指定した PowerPoint ファイルのマクロを実行します。
#### パラメーター
- `fullName*`: PowerPoint ファイルのフルパス。
- `macroName*`: マクロ名。
- `macroParameters`: マクロのパラメーター。最大数は 30 です。
- `save`: マクロ実行後にファイルを保存します。
- `password`: PowerPoint ファイルのパスワード（設定されている場合）。

### `powerpoint_read`
指定した PowerPoint ファイルのテキスト内容を取得します。
#### パラメーター
- `fullName*`: PowerPoint ファイルのフルパス。
- `fromSlide`: 読み取りを開始するスライド番号。
- `toSlide`: 読み取りを終了するスライド番号。空の場合は最終スライドまで読み取ります。
- `password`: PowerPoint ファイルのパスワード（設定されている場合）。

### `powerpoint_find`
PowerPoint ファイルから値を検索します。
#### パラメーター
- `fullNameList*`: 検索対象となる PowerPoint ファイルのフルパス一覧。
- `searchValue*`: 検索する値。
- `matchPart`: `true` の場合はより長い単語の一部に一致させます。`false` の場合は検索テキストの単語全体に一致させます。
- `ignoreCase`: `true` の場合は大文字・小文字を区別しません。`false` の場合は区別します。
- `password`: PowerPoint ファイルのパスワード（存在し、すべて同一である場合）。

### `powerpoint_get_slide_count`
指定した PowerPoint ファイルの総スライド数を取得します。
#### パラメーター
- `fullName*`: PowerPoint ファイルのフルパス。
- `password`: PowerPoint ファイルのパスワード（設定されている場合）。


## Outlook

### `outlook_read_appointments`
Outlook カレンダーの予定内容を読み取ります。
#### パラメーター
- `withinDays`: 予定の日数範囲。負の数を指定すると過去の予定を読み取ります。

### `outlook_send_appointment`
Outlook を使用して予定を送信します。
#### パラメーター
- `subject*`: 予定の件名。
- `participants*`: 会議の参加者を表すメールアドレスの配列。
- `startTime*`: 予定の開始時刻。
- `duration*`: 予定の所要時間（分）。0 より大きい必要があります。
- `location`: 予定の場所。
- `body`: 予定の本文内容。
- `displayBeforeSend`: 送信前に予定を表示し、手動確認後に送信します。それ以外の場合は直接送信します。

### `outlook_get_inbox_mail_count`
Outlook の受信トレイにあるメールアイテムの総数を取得します。
#### パラメーター
（パラメーターなし）

### `outlook_read_inbox_mails`
Outlook の受信トレイにあるメールの内容を読み取ります。
#### パラメーター
- `startItem`: 読み取るアイテムの開始位置（1 から開始）。
- `maxItems`: 読み取るメールの最大数。
- `newestFirst`: 返されるメールの並び順。特に最も新しく受信したアイテムを優先します。

### `outlook_send_mail`
Outlook を使用してメールを送信します。
#### パラメーター
- `subject*`: メールの件名。
- `sendTo*`: メールの主な宛先（To）。
- `body*`: メール本文の内容。`useHtml` に応じてプレーンテキストまたは HTML を指定できます。
- `useHtml`: メール本文を HTML としてフォーマットするかどうかを示す真偽値。
- `sendCc`: メールの CC 宛先。
- `sendBcc`: メールの BCC 宛先。
- `displayBeforeSend`: 送信前にメールを表示し、手動確認後に送信します。それ以外の場合は直接送信します。

### `outlook_find_inbox_mails`
Outlook の受信トレイにあるメールの内容を検索します。
#### パラメーター
- `searchValue`: 検索する値。件名と本文から検索されます。空の場合はフィルタリングしません。
- `senders`: 送信者のメールアドレスまたは名前を指定します。空の場合はフィルタリングしません。
- `maxItems`: 返すメールの最大数。
- `newestFirst`: 返されるメールの並び順。特に最も新しく受信したアイテムを優先します。

## PDF

### `pdf_get_page_count`
指定した PDF ファイルの総ページ数を取得します。
#### パラメーター
- `fullName*`: PDF ファイルのフルパス。
- `password`: PDF ファイルのパスワード（設定されている場合）。

### `pdf_read`
指定した PDF ファイルのテキスト内容を取得します。
#### パラメーター
- `fullName*`: PDF ファイルのフルパス。
- `fromPage`: 読み取りを開始するページ番号。
- `toPage`: 読み取りを終了するページ番号。空の場合は最終ページまで読み取ります。
- `password`: PDF ファイルのパスワード（設定されている場合）。

### `pdf_find`
PDF ファイルから値を検索します。
#### パラメーター
- `fullNameList*`: 検索対象となる PDF ファイルのフルパス一覧。
- `searchValue*`: 検索する値。`?`（任意の 1 文字）、`*`（任意の文字数）、`\` に続く `?`・`*`・`\`（疑問符、アスタリスク、バックスラッシュ）などのワイルドカード文字を使用できます。
- `matchPart`: `true` の場合はより長い単語の一部に一致させます。`false` の場合は検索テキストの単語全体に一致させます。
- `ignoreCase`: `true` の場合は大文字・小文字を区別しません。`false` の場合は区別します。
- `password`: PDF ファイルのパスワード（存在し、すべて同一である場合）。

### `pdf_merge`
複数の PDF ファイルを 1 つの PDF ファイルに結合します。
#### パラメーター
- `fullNameList*`: 結合する PDF ファイルのフルパス一覧。
- `outputFullName*`: 結合後の PDF ファイルの出力フルパス。

### `pdf_extract`
PDF ファイルからページを抽出して新しい PDF ファイルに出力します。
#### パラメーター
- `fullName*`: 抽出元となる PDF ファイルのフルパス。
- `outputFullName*`: 抽出後の PDF ファイルの出力フルパス。
- `fromPage*`: 抽出を開始するページ番号（1 始まり）。
- `toPage*`: 抽出を終了するページ番号（1 始まり）。
- `password`: PDF ファイルのパスワード（設定されている場合）。
