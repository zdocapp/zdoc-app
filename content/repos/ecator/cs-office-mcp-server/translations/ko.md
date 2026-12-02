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

# 개요

Excel, Word, PowerPoint, Outlook, PDF 등의 Office 파일을 조작하기 위한 MCP 서버입니다.

이 MCP 서버를 사용하려면 Office 2016 이상 버전을 설치해야 합니다.

# 사용 방법

[최신 버전을 다운로드](https://github.com/ecator/cs-office-mcp-server/releases)하여 원하는 위치에 압축을 풉니다.

그런 다음 MCP 서버 구성에 다음 설정을 추가합니다.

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

[Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration)를 사용하는 경우 아래를 참고하세요.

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

Office 2016(64비트 버전) 이상이 설치된 Windows에서만 지원된다는 점에 유의하세요!

# 도구
## Excel

### `excel_run_macro`
지정한 Excel 파일의 매크로를 실행합니다.
#### 매개변수
- `fullName*`: Excel 파일의 전체 경로입니다.
- `macroName*`: 매크로 이름입니다.
- `macroParameters`: 매크로 매개변수입니다. 최대 개수는 30개입니다.
- `save`: 매크로 실행 후 파일을 저장합니다.
- `password`: Excel 파일의 비밀번호(있는 경우)입니다.

### `excel_read_used_range`
지정한 워크시트에서 사용된 셀 범위의 값을 읽습니다. 셀이 비어 있으면 반환되는 결과 집합에 포함되지 않습니다.
#### 매개변수
- `fullName*`: Excel 파일의 전체 경로입니다.
- `sheetName*`: Excel 파일의 시트 이름입니다.
- `password`: Excel 파일의 비밀번호(있는 경우)입니다.

### `excel_get_sheets`
지정한 Excel 파일의 모든 시트 이름을 가져옵니다.
#### 매개변수
- `fullName*`: Excel 파일의 전체 경로입니다.
- `password`: Excel 파일의 비밀번호(있는 경우)입니다.

### `excel_write`
Excel 파일의 지정한 워크시트에 있는 셀 또는 셀 범위에 데이터를 씁니다.
#### 매개변수
- `fullName*`: Excel 파일의 전체 경로입니다. 존재하지 않으면 새로 생성됩니다.
- `sheetName`: Excel 파일의 시트 이름입니다. 존재하지 않으면 새로 생성됩니다.
- `data`: 기록할 데이터입니다.
- `startColumn`: 데이터를 쓸 시작 열 문자(예: A)입니다.
- `startRow`: 데이터를 쓸 시작 행 번호입니다.
- `password`: Excel 파일의 비밀번호(있는 경우)입니다.
- `forceOverwriteFile`: 파일이 이미 존재할 때 강제로 덮어써 새 파일을 만듭니다.
- `forceOverwriteSheet`: 시트가 이미 존재할 때 강제로 덮어써 새 시트를 만듭니다.

### `excel_rename_sheet`
지정한 Excel 파일의 시트 이름을 변경합니다.
#### 매개변수
- `fullName*`: Excel 파일의 전체 경로입니다.
- `oldSheetName*`: Excel 파일의 기존 시트 이름입니다.
- `newSheetName*`: Excel 파일의 새 시트 이름입니다.
- `password`: Excel 파일의 비밀번호(있는 경우)입니다.

### `excel_copy_sheet`
지정한 Excel 파일의 시트를 복사합니다.
#### 매개변수
- `fullName*`: Excel 파일의 전체 경로입니다.
- `sourceSheetName*`: Excel 파일의 원본 시트 이름입니다.
- `targetSheetName*`: Excel 파일의 대상 시트 이름입니다.
- `deleteTargetIfExists`: 대상 시트가 존재하면 먼저 삭제합니다.
- `beforeSourceSheet`: 복사 후 대상 시트를 원본 시트의 왼쪽으로 이동합니다. 그렇지 않으면 오른쪽으로 이동합니다.
- `password`: Excel 파일의 비밀번호(있는 경우)입니다.

### `excel_get_tables`
지정한 Excel 파일의 모든 테이블 이름을 가져옵니다.
#### 매개변수
- `fullName*`: Excel 파일의 전체 경로입니다.
- `password`: Excel 파일의 비밀번호(있는 경우)입니다.

### `excel_delete_sheet`
지정한 Excel 파일의 시트를 삭제합니다.
#### 매개변수
- `fullName*`: Excel 파일의 전체 경로입니다.
- `sheetName*`: Excel 파일의 시트 이름입니다.
- `password`: Excel 파일의 비밀번호(있는 경우)입니다.

### `excel_get_table_content`
지정한 Excel 파일의 테이블 내용을 가져옵니다.
#### 매개변수
- `fullName*`: Excel 파일의 전체 경로입니다.
- `tableName*`: Excel 파일의 테이블 이름입니다.
- `password`: Excel 파일의 비밀번호(있는 경우)입니다.

### `excel_find`
Excel 파일에서 값을 찾습니다.
#### 매개변수
- `fullNameList*`: 검색할 Excel 파일의 전체 경로 목록입니다.
- `searchValue*`: 검색할 값입니다. `?`(임의의 단일 문자), `*`(임의의 문자 수), `~` 뒤에 `?`, `*`, `~`(물음표, 별표 또는 물결표) 같은 와일드카드 문자를 사용할 수 있습니다.
- `matchPart`: `true`이면 검색 텍스트의 일부와 일치시킵니다. `false`이면 검색 텍스트 전체와 일치시킵니다.
- `ignoreCase`: `true`이면 대소문자를 구분하지 않습니다. `false`이면 대소문자를 구분합니다.
- `password`: Excel 파일의 비밀번호(있으며 모두 동일한 경우)입니다.

### `excel_read`
지정한 워크시트에서 셀 또는 셀 범위의 값을 읽습니다. 셀이 비어 있으면 반환되는 결과 집합에 포함되지 않습니다.
#### 매개변수
- `fullName*`: Excel 파일의 전체 경로입니다.
- `sheetName*`: Excel 파일의 시트 이름입니다.
- `startColumn`: 시작 열 문자(예: A)입니다.
- `startRow`: 시작 행 번호입니다.
- `endColumn`: 끝 열 문자(예: Z)입니다. 비어 있으면 `startColumn` 기준으로 `xlToRight`를 사용합니다.
- `endRow`: 끝 행 번호입니다. 비어 있으면 `startRow` 기준으로 `xlDown`을 사용합니다.
- `password`: Excel 파일의 비밀번호(있는 경우)입니다.

### `excel_clear`
지정한 워크시트에서 셀 또는 셀 범위의 값을 지웁니다.
`startColumn` 또는 `startRow`가 `null`이면 시트 전체를 지웁니다.
#### 매개변수
- `fullName*`: Excel 파일의 전체 경로입니다.
- `sheetName*`: Excel 파일의 시트 이름입니다.
- `startColumn`: 시작 열 문자(예: A)입니다.
- `startRow`: 시작 행 번호입니다.
- `endColumn`: 끝 열 문자(예: Z)입니다. 비어 있으면 `startColumn` 기준으로 `xlToRight`를 사용합니다.
- `endRow`: 끝 행 번호입니다. 비어 있으면 `startRow` 기준으로 `xlDown`을 사용합니다.
- `password`: Excel 파일의 비밀번호(있는 경우)입니다.


## Word

### `word_run_macro`
지정한 Word 파일의 매크로를 실행합니다.
#### 매개변수
- `fullName*`: Word 파일의 전체 경로입니다.
- `macroName*`: 매크로 이름입니다.
- `macroParameters`: 매크로 매개변수입니다. 최대 개수는 30개입니다.
- `save`: 매크로 실행 후 파일을 저장합니다.
- `password`: Word 파일의 비밀번호(있는 경우)입니다.

### `word_clear`
지정한 Word 파일의 전체 내용을 지웁니다.
#### 매개변수
- `fullName*`: Word 파일의 전체 경로입니다.
- `password`: Word 파일의 비밀번호(있는 경우)입니다.

### `word_read`
지정한 Word 파일의 텍스트 내용을 가져옵니다.
#### 매개변수
- `fullName*`: Word 파일의 전체 경로입니다.
- `fromPage`: 읽기를 시작할 페이지 번호입니다.
- `toPage`: 읽기를 끝낼 페이지 번호입니다. 비어 있으면 마지막 페이지까지 읽습니다.
- `password`: Word 파일의 비밀번호(있는 경우)입니다.

### `word_write`
Word 파일에 데이터를 씁니다.
#### 매개변수
- `fullName*`: Word 파일의 전체 경로입니다. 존재하지 않으면 새로 생성됩니다.
- `data`: 기록할 데이터입니다.
- `insertAfter`: `true`이면 문서 끝에 추가합니다. `false`이면 문서 맨 앞에 추가합니다.
- `insertNewline`: 기존 파일에 쓸 때 줄바꿈 옵션이 `true`이면 줄바꿈을 추가합니다. 문서 끝에 추가할 때는 데이터 앞에 줄바꿈 문자가 추가되고, 문서 맨 앞에 추가할 때는 데이터 뒤에 줄바꿈 문자가 추가됩니다.
- `password`: Word 파일의 비밀번호(있는 경우)입니다.
- `forceOverwriteFile`: 파일이 이미 존재할 때 강제로 덮어써 새 파일을 만듭니다.

### `word_find`
Word 파일에서 값을 찾습니다.
#### 매개변수
- `fullNameList*`: 검색할 Word 파일의 전체 경로 목록입니다.
- `searchValue*`: 검색할 값입니다. `?`(임의의 단일 문자), `*`(임의의 문자 수), `\` 뒤에 `?`, `*`, `\`(물음표, 별표 또는 백슬래시) 같은 와일드카드 문자를 사용할 수 있습니다.
- `matchPart`: `true`이면 더 큰 단어의 일부와 일치시킵니다. `false`이면 검색 텍스트의 전체 단어와 일치시킵니다.
- `ignoreCase`: `true`이면 대소문자를 구분하지 않습니다. `false`이면 대소문자를 구분합니다.
- `password`: Word 파일의 비밀번호(있으며 모두 동일한 경우)입니다.

### `word_get_page_count`
지정한 Word 파일의 전체 페이지 수를 가져옵니다.
#### 매개변수
- `fullName*`: Word 파일의 전체 경로입니다.
- `password`: Word 파일의 비밀번호(있는 경우)입니다.

### `word_replace`
Word 파일에서 값을 바꿉니다.
#### 매개변수
- `fullNameList*`: 검색할 Word 파일의 전체 경로 목록입니다.
- `oldValue*`: 검색할 값입니다. `?`(임의의 단일 문자), `*`(임의의 문자 수), `\` 뒤에 `?`, `*`, `\`(물음표, 별표 또는 백슬래시) 같은 와일드카드 문자를 사용할 수 있습니다.
- `newValue*`: 새로 바꿀 값입니다.
- `matchPart`: `true`이면 더 큰 단어의 일부와 일치시킵니다. `false`이면 검색 텍스트의 전체 단어와 일치시킵니다.
- `ignoreCase`: `true`이면 대소문자를 구분하지 않습니다. `false`이면 대소문자를 구분합니다.
- `replaceAll`: `true`이면 일치하는 모든 항목을 바꿉니다. `false`이면 첫 번째로 일치하는 항목만 바꿉니다.
- `password`: Word 파일의 비밀번호(있으며 모두 동일한 경우)입니다.

## PowerPoint

### `powerpoint_run_macro`
지정한 PowerPoint 파일의 매크로를 실행합니다.
#### 매개변수
- `fullName*`: PowerPoint 파일의 전체 경로입니다.
- `macroName*`: 매크로 이름입니다.
- `macroParameters`: 매크로 매개변수입니다. 최대 개수는 30개입니다.
- `save`: 매크로 실행 후 파일을 저장합니다.
- `password`: PowerPoint 파일의 비밀번호(있는 경우)입니다.

### `powerpoint_read`
지정한 PowerPoint 파일의 텍스트 내용을 가져옵니다.
#### 매개변수
- `fullName*`: PowerPoint 파일의 전체 경로입니다.
- `fromSlide`: 읽기를 시작할 슬라이드 번호입니다.
- `toSlide`: 읽기를 끝낼 슬라이드 번호입니다. 비어 있으면 마지막 슬라이드까지 읽습니다.
- `password`: PowerPoint 파일의 비밀번호(있는 경우)입니다.

### `powerpoint_find`
PowerPoint 파일에서 값을 찾습니다.
#### 매개변수
- `fullNameList*`: 검색할 PowerPoint 파일의 전체 경로 목록입니다.
- `searchValue*`: 검색할 값입니다.
- `matchPart`: `true`이면 더 큰 단어의 일부와 일치시킵니다. `false`이면 검색 텍스트의 전체 단어와 일치시킵니다.
- `ignoreCase`: `true`이면 대소문자를 구분하지 않습니다. `false`이면 대소문자를 구분합니다.
- `password`: PowerPoint 파일의 비밀번호(있으며 모두 동일한 경우)입니다.

### `powerpoint_get_slide_count`
지정한 PowerPoint 파일의 전체 슬라이드 수를 가져옵니다.
#### 매개변수
- `fullName*`: PowerPoint 파일의 전체 경로입니다.
- `password`: PowerPoint 파일의 비밀번호(있는 경우)입니다.


## Outlook

### `outlook_read_appointments`
Outlook 캘린더의 일정 내용을 읽습니다.
#### 매개변수
- `withinDays`: 일정의 일수 범위입니다. 음수를 사용하면 과거 일정을 읽습니다.

### `outlook_send_appointment`
Outlook을 사용하여 일정을 보냅니다.
#### 매개변수
- `subject*`: 일정의 제목입니다.
- `participants*`: 회의 참석자를 나타내는 이메일 주소 배열입니다.
- `startTime*`: 일정 시작 시간입니다.
- `duration*`: 일정 기간(분)입니다. 0보다 커야 합니다.
- `location`: 일정 장소입니다.
- `body`: 일정 본문 내용입니다.
- `displayBeforeSend`: 보내기 전에 일정을 표시하고 수동 확인 후 전송합니다. 그렇지 않으면 바로 전송합니다.

### `outlook_get_inbox_mail_count`
Outlook 받은 편지함에 있는 메일 항목의 총 개수를 가져옵니다.
#### 매개변수
(매개변수 없음)

### `outlook_read_inbox_mails`
Outlook 받은 편지함에 있는 메일 내용을 읽습니다.
#### 매개변수
- `startItem`: 읽을 항목의 시작 위치로, 1부터 시작합니다.
- `maxItems`: 읽을 최대 메일 수입니다.
- `newestFirst`: 반환되는 메일의 정렬 순서로, 가장 최근에 수신된 항목을 우선합니다.

### `outlook_send_mail`
Outlook을 사용하여 메일을 보냅니다.
#### 매개변수
- `subject*`: 메일 제목입니다.
- `sendTo*`: 메일의 주 수신자입니다.
- `body*`: 메일 본문 내용입니다. `useHtml`에 따라 일반 텍스트 또는 HTML이 될 수 있습니다.
- `useHtml`: 메일 본문을 HTML 형식으로 지정할지 여부를 나타내는 불리언 값입니다.
- `sendCc`: 메일의 참조(CC) 수신자입니다.
- `sendBcc`: 메일의 숨은 참조(BCC) 수신자입니다.
- `displayBeforeSend`: 보내기 전에 메일을 표시하고 수동 확인 후 전송합니다. 그렇지 않으면 바로 전송합니다.

### `outlook_find_inbox_mails`
Outlook 받은 편지함에서 메일 내용을 검색합니다.
#### 매개변수
- `searchValue`: 검색할 값으로, 제목과 본문에서 검색됩니다. 비어 있으면 필터링하지 않습니다.
- `senders`: 발신자의 이메일 또는 이름을 지정해야 합니다. 비어 있으면 필터링하지 않습니다.
- `maxItems`: 반환할 최대 메일 수입니다.
- `newestFirst`: 반환되는 메일의 정렬 순서로, 가장 최근에 수신된 항목을 우선합니다.

## PDF

### `pdf_get_page_count`
지정한 PDF 파일의 전체 페이지 수를 가져옵니다.
#### 매개변수
- `fullName*`: PDF 파일의 전체 경로입니다.
- `password`: PDF 파일의 비밀번호(있는 경우)입니다.

### `pdf_read`
지정한 PDF 파일의 텍스트 내용을 가져옵니다.
#### 매개변수
- `fullName*`: PDF 파일의 전체 경로입니다.
- `fromPage`: 읽기를 시작할 페이지 번호입니다.
- `toPage`: 읽기를 끝낼 페이지 번호입니다. 비어 있으면 마지막 페이지까지 읽습니다.
- `password`: PDF 파일의 비밀번호(있는 경우)입니다.

### `pdf_find`
PDF 파일에서 값을 찾습니다.
#### 매개변수
- `fullNameList*`: 검색할 PDF 파일의 전체 경로 목록입니다.
- `searchValue*`: 검색할 값입니다. `?`(임의의 단일 문자), `*`(임의의 문자 수), `\` 뒤에 `?`, `*`, `\`(물음표, 별표 또는 백슬래시) 같은 와일드카드 문자를 사용할 수 있습니다.
- `matchPart`: `true`이면 더 큰 단어의 일부와 일치시킵니다. `false`이면 검색 텍스트의 전체 단어와 일치시킵니다.
- `ignoreCase`: `true`이면 대소문자를 구분하지 않습니다. `false`이면 대소문자를 구분합니다.
- `password`: PDF 파일의 비밀번호(있으며 모두 동일한 경우)입니다.

### `pdf_merge`
여러 PDF 파일을 하나의 PDF 파일로 병합합니다.
#### 매개변수
- `fullNameList*`: 병합할 PDF 파일의 전체 경로 목록입니다.
- `outputFullName*`: 병합된 PDF 파일의 출력 전체 경로입니다.

### `pdf_extract`
PDF 파일에서 페이지를 추출하여 새 PDF 파일로 저장합니다.
#### 매개변수
- `fullName*`: 페이지를 추출할 PDF 파일의 전체 경로입니다.
- `outputFullName*`: 추출된 PDF 파일의 출력 전체 경로입니다.
- `fromPage*`: 추출을 시작할 페이지 번호(1부터 시작)입니다.
- `toPage*`: 추출을 끝낼 페이지 번호(1부터 시작)입니다.
- `password`: PDF 파일의 비밀번호(있는 경우)입니다.
