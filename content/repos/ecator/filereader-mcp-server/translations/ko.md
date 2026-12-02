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

# 개요

Excel, Word, PowerPoint, PDF 및 텍스트 파일을 검색/읽기 위한 MCP 서버입니다.

이 MCP 서버를 사용하려면 Office 2016 이상 버전을 설치해야 합니다.

# 사용 방법

[최신 버전을 다운로드](https://github.com/ecator/filereader-mcp-server/releases)하여 원하는 위치에 압축을 푸세요.

그런 다음 MCP 서버 구성에 다음 설정을 추가하세요.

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

[Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration)를 사용하는 경우 다음을 참조하세요.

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

> **Office 2016(64비트 버전) 이상이 설치된 Windows에서만 지원된다는 점에 유의하세요!**

# 명령줄 인수

서버는 하나 이상의 디렉터리 경로를 인수로 받습니다. 이는 서버의 **허용 범위**를 정의합니다.
- **허용된 디렉터리**: 이 디렉터리(및 하위 디렉터리) 내의 파일만 검색하거나 읽을 수 있습니다. 이 경로 외부의 파일에 접근하려고 하면 오류가 발생합니다.
- **절대 경로**: 모호성을 피하기 위해 절대 경로를 사용하는 것이 강력히 권장됩니다.

# 환경 변수

- `LANGUAGE`: 검색 토큰화의 기본 언어를 지정하기 위해 `en`, `zh` 또는 `ja`로 설정합니다. 기본값은 `en`입니다.
  - **주의:** **허용된 디렉터리** 내 파일의 실제 내용에 맞게 설정해야 합니다.
- `TIMEOUT`: `search_files` 도구의 타임아웃(초)을 설정합니다. 기본값은 `180`입니다.
  - **참고:** 파일 수가 많거나 매우 큰 문서가 있는 경우 이 값을 늘려야 할 수 있습니다.
- `EXCLUDE`: 검색에서 제외할 파일의 정규 표현식 패턴을 설정합니다. 기본값은 `""`입니다. 
  - **참고:** 정규 표현식은 파일의 **전체 경로**와 대소문자를 구분하지 않고 일치합니다.
  - 예시: `"Tools\\.xlsm|SharePoint|OneDrive"`.
    - 전체 경로 내 어디에서든 "Tools.xlsm", "SharePoint", "OneDrive"와 일치합니다.

# 캐시

성능 향상을 위해 서버는 읽은 파일의 내용을 캐시합니다.
- **작동 방식**: 파일에 접근하면 서버가 마지막 수정 시간을 확인합니다. 마지막으로 캐시된 이후 파일이 변경되지 않았다면 캐시에서 직접 내용을 읽습니다. 이를 통해 특히 대용량 Office 문서와 PDF의 후속 검색 및 읽기 속도가 크게 빨라집니다.
- **캐시 경로**: `%USERPROFILE%\.filereader-mcp-server\.cache`
- **관리**: 언제든지 이 폴더를 안전하게 삭제하여 캐시를 비울 수 있습니다. 파일에 접근할 때 서버가 자동으로 다시 생성합니다.

# 도구
> [list-tools.ps1](scripts/list-tools.ps1)에 의해 생성됨

FileReader MCP 서버는 21개의 사용 가능한 도구를 제공합니다.

## get_excel_sheets
지정한 Excel 파일의 모든 시트 이름을 가져옵니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 예 | - | Excel 파일의 절대 경로. |

## get_pdf_pages
PDF 파일의 총 페이지 수를 가져옵니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 예 | - | PDF 파일의 절대 경로. |

## get_ppt_slides
PowerPoint 파일의 총 슬라이드 수를 가져옵니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 예 | - | PowerPoint 파일의 절대 경로. |

## get_text_lines
텍스트 파일의 총 줄 수를 가져옵니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 예 | - | 텍스트 파일의 절대 경로. |

## get_word_pages
Word 문서의 총 페이지 수를 가져옵니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 예 | - | Word 파일의 절대 경로. |

## grep_excel_files
여러 Excel 파일의 셀에서 정규 표현식 패턴을 검색합니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | 예 | - | 검색할 Excel 파일의 절대 경로 목록. |
| `pattern` | string | 예 | - | 각 셀과 일치시킬 정규 표현식 패턴. |
| `max` | integer | 아니오 | `1000` | 모든 파일에서 반환할 최대 일치 셀 수. |

## grep_pdf_files
여러 PDF 파일에서 정규 표현식 패턴을 검색하여 일치하는 페이지를 반환합니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | 예 | - | 검색할 PDF 파일의 절대 경로 목록. |
| `pattern` | string | 예 | - | 각 페이지와 일치시킬 정규 표현식 패턴. |
| `max` | integer | 아니오 | `100` | 모든 파일에서 반환할 최대 일치 페이지 수. |

## grep_ppt_files
여러 PowerPoint 파일에서 정규 표현식 패턴을 검색하여 일치하는 슬라이드를 반환합니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | 예 | - | 검색할 PowerPoint 파일의 절대 경로 목록. |
| `pattern` | string | 예 | - | 각 슬라이드와 일치시킬 정규 표현식 패턴. |
| `max` | integer | 아니오 | `100` | 모든 파일에서 반환할 최대 일치 슬라이드 수. |

## grep_text_files
여러 텍스트 파일의 줄에서 정규 표현식 패턴을 검색합니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | 예 | - | 검색할 텍스트 파일의 절대 경로 목록. |
| `pattern` | string | 예 | - | 각 줄과 일치시킬 정규 표현식 패턴. |
| `max` | integer | 아니오 | `1000` | 모든 파일에서 반환할 최대 일치 줄 수. |

## grep_word_files
여러 Word 문서에서 정규 표현식 패턴을 검색하여 일치하는 페이지를 반환합니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | 예 | - | 검색할 Word 파일의 절대 경로 목록. |
| `pattern` | string | 예 | - | 각 페이지와 일치시킬 정규 표현식 패턴. |
| `max` | integer | 아니오 | `100` | 모든 파일에서 반환할 최대 일치 페이지 수. |

## list_allowed_directories
허용된 모든 디렉터리를 가져옵니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| (없음) | | | | |

## list_allowed_extensions
허용된 모든 파일 확장자를 가져옵니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| (없음) | | | | |

## list_directory_tree
지정한 깊이까지 디렉터리 트리 구조를 나열합니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | 예 | - | 나열을 시작할 기본 디렉터리 경로. |
| `maxDepth` | integer | 아니오 | `5` | 출력할 디렉터리 트리의 최대 깊이. |

## list_files
파일 이름에 대한 BM25 검색(키워드 폴백 포함)을 사용하여 디렉터리의 파일을 나열하고 순위를 매깁니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | 예 | - | 파일을 나열할 디렉터리 경로. |
| `keywords` | array / null | 아니오 | - | 파일 및 디렉터리 이름으로 파일을 필터링하고 순위를 매기기 위한 선택적 키워드 배열. 지정하지 않으면 모든 파일이 포함됩니다. |
| `extensions` | array / null | 아니오 | - | 포함할 파일 확장자의 선택적 배열(예: 'xlsx', 'txt'). 지정하지 않으면 허용된 모든 확장자가 포함됩니다. 허용된 모든 확장자를 보려면 `list_allowed_extensions`를 호출할 수 있습니다. |
| `recurse` | boolean | 아니오 | `False` | 모든 하위 디렉터리에서 재귀적으로 검색할지 여부. |
| `top` | integer | 아니오 | `10` | 반환할 최대 파일 수. |

## read_excel
지정한 워크시트의 셀 또는 셀 범위 값을 YAML 형식으로 읽습니다.
셀이 비어 있으면 반환되는 결과 집합에 포함되지 않습니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 예 | - | Excel 파일의 절대 경로. |
| `sheetName` | string | 예 | - | Excel 파일의 시트 이름. |
| `startColumn` | string | 아니오 | `A` | 시작 열 문자(예: 'A'). |
| `startRow` | integer | 아니오 | `1` | 첫 번째 행 번호. |
| `endColumn` | string / null | 아니오 | - | 끝 열 문자(예: 'Z'). 비어 있으면 해당 행에서 사용된 마지막 열까지 읽습니다. |
| `endRow` | integer / null | 아니오 | - | 읽을 마지막 행 번호. 비어 있으면 해당 열에서 사용된 마지막 행까지 읽습니다. |

## read_excel_used_range
지정한 워크시트의 사용된 셀 범위 값을 YAML 형식으로 읽습니다.
셀이 비어 있으면 반환되는 결과 집합에 포함되지 않습니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 예 | - | Excel 파일의 절대 경로. |
| `sheetName` | string | 예 | - | Excel 파일의 시트 이름. |

## read_pdf
특정 페이지부터 PDF 파일의 텍스트 내용을 읽습니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 예 | - | PDF 파일의 절대 경로. |
| `fromPage` | integer | 아니오 | `1` | 읽기를 시작할 페이지 번호(1부터 시작). |
| `count` | integer / null | 아니오 | `10` | 읽을 페이지 수. |

## read_ppt
특정 슬라이드부터 PowerPoint 파일의 텍스트 내용을 읽습니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 예 | - | PowerPoint 파일의 절대 경로. |
| `fromSlide` | integer | 아니오 | `1` | 읽기를 시작할 슬라이드 번호. |
| `count` | integer / null | 아니오 | `10` | 읽을 슬라이드 수. |

## read_text
텍스트 파일에서 내용을 읽습니다(선택적으로 특정 줄부터 지정된 줄 수만큼 읽기 가능).

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 예 | - | 읽을 텍스트 파일의 절대 경로. |
| `startLine` | integer | 아니오 | `1` | 시작 줄 번호(1부터 시작). |
| `count` | integer | 아니오 | `1000` | 읽을 줄 수. |

## read_word
특정 페이지부터 Word 문서의 텍스트 내용을 읽습니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | 예 | - | Word 파일의 절대 경로. |
| `fromPage` | integer | 아니오 | `1` | 읽기를 시작할 페이지 번호(1부터 시작). |
| `count` | integer / null | 아니오 | `10` | 읽을 페이지 수. |

## search_files
키워드 폴백이 포함된 BM25 순위 지정을 사용하여 디렉터리의 파일을 전체 텍스트 검색합니다.

### 매개변수

| 이름 | 유형 | 필수 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | 예 | - | 파일을 검색할 디렉터리 경로. |
| `keywords` | array | 예 | - | 파일 내용과 일치시킬 키워드. |
| `extensions` | array / null | 아니오 | - | 포함할 파일 확장자의 선택적 배열(예: 'xlsx', 'txt'). 지정하지 않으면 허용된 모든 확장자가 포함됩니다. |
| `recurse` | boolean | 아니오 | `False` | 모든 하위 디렉터리에서 재귀적으로 검색할지 여부. |
| `top` | integer | 아니오 | `10` | 반환할 최대 일치 문서 수. |
