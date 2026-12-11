<p align="center">
<img width="2428" alt="cocoindex code" src="https://github.com/user-attachments/assets/d05961b4-0b7b-42ea-834a-59c3c01717ca" />
</p>


<h1 align="center">AST 기반 시맨틱 코드 검색</h1>

![effect](https://github.com/user-attachments/assets/cb3a4cae-0e1f-49c4-890b-7bb93317ab60)


CocoIndex Code는 Rust 데이터 변환 엔진 [CocoIndex](https://github.com/cocoindex-io/cocoindex)를 기반으로 구축된 코드베이스용 AST 기반 시맨틱 검색을 제공합니다. CLI에서 직접 사용하거나 [Skill](#skill-recommended) 또는 [MCP](#mcp-server)를 통해 Claude, Codex, Cursor 및 기타 코딩 에이전트를 연결할 수 있습니다.

<div align="center">

[![Discord](https://img.shields.io/discord/1314801574169673738?logo=discord&color=5B5BD6&logoColor=white)](https://discord.com/invite/zpA9S2DR7s)
[![GitHub](https://img.shields.io/github/stars/cocoindex-io/cocoindex?color=5B5BD6)](https://github.com/cocoindex-io/cocoindex)
[![Documentation](https://img.shields.io/badge/Documentation-394e79?logo=readthedocs&logoColor=00B9FF)](https://cocoindex.io/docs/getting_started/quickstart)
[![License](https://img.shields.io/badge/license-Apache%202.0-5B5BD6?logoColor=white)](https://opensource.org/licenses/Apache-2.0)
[![cocoindex-code MCP server](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code/badge)](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code)
<!--[![PyPI - Downloads](https://img.shields.io/pypi/dm/cocoindex)](https://pypistats.org/packages/cocoindex) -->
[![PyPI Downloads](https://static.pepy.tech/badge/cocoindex/month)](https://pepy.tech/projects/cocoindex)
[![CI](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml)
[![release](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml)


유용하다면 [CocoIndex](https://github.com/cocoindex-io/cocoindex)에 스타를 눌러 주세요.

[Deutsch](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=de) |
[English](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=en) |
[Español](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=es) |
[français](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=fr) |
[日本語](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ja) |
[한국어](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ko) |
[Português](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=pt) |
[Русский](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ru) |
[中文](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=zh)

</div>


<a id="get-started--zero-config-lets-go"></a>

## 시작하기

### 설치

[pipx](https://pipx.pypa.io/stable/installation/) 사용:
```bash
pipx install 'cocoindex-code[full]'          # batteries included (local embeddings)
pipx upgrade cocoindex-code                  # upgrade
```

[uv](https://docs.astral.sh/uv/getting-started/installation/) 사용:
```bash
uv tool install --upgrade 'cocoindex-code[full]'
```

두 가지 설치 방식 — 동일한 이름의 Docker 이미지 변형에 대응합니다:
- `cocoindex-code[full]` — 올인원 구성. `sentence-transformers`를 함께 설치해 API 키 없이도 로컬 임베딩이 즉시 동작합니다. `ccc init` 대화형 프롬프트는 기본적으로 [Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs)를 사용합니다.
- `cocoindex-code` (slim) — LiteLLM 전용; 클라우드 임베딩 제공자와 API 키가 필요합니다. 로컬 임베딩 의존성(torch + transformers 약 1 GB)을 원치 않을 때 사용하세요.

다음으로 [코딩 에이전트 연동](#coding-agent-integration)을 설정하거나, 직접 제어를 원하면 [수동 CLI 사용법](#manual-cli-usage)으로 건너뛰세요.

## 코딩 에이전트 연동

이 저장소는 **Claude Code**와 **Grok** 모두에서 소비하는 **단일 플러그인 마켓플레이스**(`.claude-plugin/marketplace.json`)입니다 — 동일한 플러그인 ID `cocoindex-code`, 동일한 `ccc` 스킬을 사용합니다. Grok은 `--trust`를 통해 번들된 훅과 MCP 서버를 선택적으로 활성화할 수 있으며, Claude Code 사용자는 동일한 마켓플레이스를 설치해 스킬만 사용하거나 필요에 따라 플러그인에서 훅/MCP를 불러올 수 있습니다.

### Skill (권장)

코딩 에이전트가 필요할 때 자동으로 시맨틱 검색을 사용하도록 `ccc` 스킬을 설치하세요:

```bash
npx skills add cocoindex-io/cocoindex-code
```

스킬이 초기화, 인덱싱, 검색 방법을 에이전트에게 알려주므로 `ccc init`이나 `ccc index`를 직접 실행할 필요가 없습니다. 에이전트가 작업하는 동안 인덱스를 최신 상태로 유지합니다.

에이전트는 도움이 될 때 자동으로 시맨틱 검색을 사용합니다. 명시적으로 요청할 수도 있습니다 — 예를 들어 *"find how user sessions are managed"*처럼 코드베이스 검색을 요청하거나 `/ccc`를 입력해 스킬을 직접 호출하세요.

[Claude Code](https://docs.anthropic.com/en/docs/claude-code) 및 기타 스킬 호환 에이전트에서 동작합니다.

#### Claude Code 플러그인 마켓플레이스

Claude Code 사용자의 경우 이 저장소는 [플러그인 마켓플레이스](https://code.claude.com/docs/en/plugin-marketplaces)로도 동작합니다. Claude Code 내부에서 다음 명령으로 스킬을 설치하세요:

```text
/plugin marketplace add cocoindex-io/cocoindex-code
/plugin install cocoindex-code@cocoindex-code
```

동일한 `ccc` 스킬을 포함하며, 버전 고정과 `/plugin marketplace update`로 업데이트할 수 있습니다.

훅과 MCP 서버 없이 스킬만 담은 플러그인 사본이 Claude 플러그인 디렉터리용으로 [`plugins/cocoindex-code/`](plugins/cocoindex-code/)에 있습니다. 동일한 `ccc` 스킬, 아이콘, 짧은 README만 포함합니다.

이 저장소는 Grok(및 해당 파일을 로드하는 Claude Code 플러그인 설치)을 위해 `hooks/hooks.json`과 `.mcp.json`도 제공합니다. 스킬 전용 검색을 원하는 Claude 사용자는 스킬만 사용하고, 번들된 `.mcp.json` 대신 아래 [MCP 서버](#mcp-server) 섹션에서 MCP를 수동으로 추가하면 됩니다.

#### Grok 플러그인

[Grok](https://github.com/xai-org/grok) 사용자는 Grok의 플러그인 시스템을 통해 설치하세요. 플러그인은 세 가지 구성 요소를 포함합니다:

| 구성 요소 | 용도 |
|-----------|---------|
| **Skill** (`skills/ccc/`) | 에이전트가 CLI를 통해 `ccc search` / `ccc index` 실행 (위 Claude Code와 동일) |
| **Hook** (`hooks/hooks.json`) | `SessionStart` + `PostToolUse` (Edit/Write/…) → `.cocoindex_code/settings.yml`이 존재할 때 증분 `ccc index` 실행 (ccc 사용자 설정을 보관하는 디렉터리, 기본값 `~`에서는 절대 실행 안 함) |
| **MCP** (`.mcp.json`) | `ccc mcp` stdio 서버 — 기본값 `refresh_index=true`인 `search` 도구 |

Grok은 Claude의 `enabledPlugins`나 플러그인 캐시를 가져오지 **않습니다**. Claude Code에서 이미 cocoindex를 사용 중이더라도 별도로 설치하세요.

**전체 설치** (스킬 + 훅 + MCP):

```bash
grok plugin marketplace add cocoindex-io/cocoindex-code
grok plugin install cocoindex-io/cocoindex-code --trust
grok plugin enable cocoindex-code
```

설치 시에는 GitHub 축약 표기(`cocoindex-io/cocoindex-code`)를 사용하세요 — `grok plugin install cocoindex-code`는 마켓플레이스에 해당 단순 이름과 일치하는 플러그인이 없으면 실패할 수 있습니다.

Grok이 플러그인의 훅과 MCP 서버를 활성화하려면 `--trust`가 필요합니다(스킬은 플러그인이 활성화되면 로드됩니다).

**스킬만 사용** (Claude Code와 동일 — 자동 인덱스 훅 없음, MCP 도구 없음):

위와 같이 설치 및 활성화한 후 선택적 구성 요소를 비활성화하세요:

1. **Hooks** — `/hooks`를 열고 `cocoindex-code`의 `SessionStart` / `PostToolUse` 훅을 선택한 뒤 `Space`를 눌러 비활성화합니다.
2. **MCP** — `/mcps`를 열고 `cocoindex-code`를 선택한 뒤 `Space`를 눌러 비활성화하거나 `~/.grok/config.toml`에 영구 저장합니다:

```toml
[mcp_servers.cocoindex-code]
enabled = false
```

에이전트는 Claude Code와 마찬가지로 `ccc` 스킬(`ccc index` / 오래된 경우 `ccc search --refresh`)을 통해 계속 인덱싱을 담당합니다.

(이 플러그인과 무관한) Claude/Cursor 사용자 설정에서 MCP 서버를 가져오지 않으려면:

```toml
[compat.claude]
mcps = false

[compat.cursor]
mcps = false
```

#### Oh My Pi 플러그인

[Oh My Pi](https://github.com/can1357/oh-my-pi)는 `.omp-plugin/marketplace.json`을 우선 읽고, 없으면 `.claude-plugin/marketplace.json`으로 폴백합니다.

```bash
omp plugin marketplace add cocoindex-io/cocoindex-code
omp plugin install cocoindex-code@cocoindex-code --scope project
```

그런 다음 세션을 재시작하세요(`/reload-plugins`는 확장을 다시 로드하지 않습니다). `PATH`에 `ccc`가 있어야 합니다(`uv tool install --upgrade 'cocoindex-code[full]'`).

| 구성 요소 | 용도 |
|-----------|---------|
| **Skill** (`skills/ccc/`) | 에이전트가 CLI를 통해 `ccc search` / `ccc index` 실행 |
| **Hook** (`package.json#omp.extensions`를 통한 `extensions/ccc-index.ts`) | `session_start` + 편집 후 `tool_result` → `.cocoindex_code/settings.yml`이 존재할 때 증분 `ccc index` 실행 (ccc 사용자 설정을 보관하는 디렉터리, 기본값 `~`에서는 절대 실행 안 함) |
| **MCP** (`.mcp.json`) | `ccc mcp` stdio 서버 |

OMP는 Claude의 `hooks/hooks.json` 명령 훅을 실행하지 **않습니다**. TypeScript 확장이 Claude/Grok의 SessionStart + PostToolUse 쌍에 해당하는 OMP 구현입니다.

스킬만 사용(MCP 없음, 자동 인덱스 없음): `npx skills add cocoindex-io/cocoindex-code`로 스킬을 설치하거나 셸에서 `ccc search` / `ccc index`를 실행하세요.

#### Gemini CLI 확장

[Gemini CLI](https://github.com/google-gemini/gemini-cli)는 이 저장소를 확장으로 설치합니다(`gemini-extension.json`): `ccc mcp` 서버와 함께 `ccc` 스킬 지침을 확장 컨텍스트 파일로 담은 `GEMINI.md`가 포함됩니다.

```bash
gemini extensions install https://github.com/cocoindex-io/cocoindex-code
```

`ccc`가 `PATH`에 있어야 합니다(`uv tool install --upgrade 'cocoindex-code[full]'`). `gemini extensions update cocoindex-code`로 업데이트합니다.

#### Agent Plugins 매니페스트

저장소 루트에는 [Agent Plugins](https://agent-plugins.org/) 형식의 `plugin.json`과 `mcp.json`도 있어 Codex 등 이 표준을 읽는 클라이언트에서 사용할 수 있습니다: `skills/` 아래의 `ccc` 스킬과 [MCP 서버](#mcp-server) 섹션의 Codex 줄이 수동으로 등록하는 것과 동일한 `ccc mcp` 서버입니다.

### MCP 서버

<!-- Ownership marker for the official MCP registry. It must match "name" in server.json. Keep the next line. -->
<!-- mcp-name: io.github.cocoindex-io/cocoindex-code -->

또는 `ccc mcp`를 사용해 MCP 서버로 실행할 수 있습니다:

<details>
<summary>Claude Code</summary>

```bash
claude mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>OpenCode</summary>

```bash
opencode mcp add
```
MCP 서버 이름 입력: `cocoindex-code`
MCP 서버 유형 선택: `local`
실행할 명령 입력: `ccc mcp`

또는 opencode.json 사용:
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": [
        "ccc", "mcp"
      ]
    }
  }
}
```
</details>

<details>
<summary>Kilo Code</summary>

`~/.config/kilo/kilo.jsonc`, `kilo.jsonc` 또는 `.kilo/kilo.jsonc`에 로컬 MCP 서버를 추가하세요:

```json
{
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": ["ccc", "mcp"],
      "enabled": true
    }
  }
}
```
</details>

<details>
<summary>Oh My Pi</summary>

위의 마켓플레이스 설치를 권장합니다. 수동 프로젝트 MCP (`.omp/mcp.json`):

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "command": "ccc",
      "args": ["mcp"]
    }
  }
}
```
</details>

구성이 완료되면 에이전트는 시맨틱 검색을 통해 설명만으로 코드를 찾고, 낯선 코드베이스를 탐색하며, 정확한 이름을 몰라도 구현 위치를 찾아낼 수 있습니다.

> **참고:** 하위 명령 없는 `cocoindex-code` 명령도 하위 호환성을 위해 계속 MCP 서버로 동작합니다. 첫 실행 시 환경 변수에서 설정을 자동으로 생성합니다.

<details>
<summary>MCP 도구 레퍼런스</summary>

MCP 서버(`ccc mcp`)로 실행할 때 다음 도구가 노출됩니다:

**`search`** — 의미적 유사도를 사용하여 코드베이스를 검색합니다.

```
search(
    query: str,                          # Natural language query or code snippet
    limit: int = 5,                      # Maximum results (1-100)
    offset: int = 0,                     # Pagination offset
    refresh_index: bool = True,          # Refresh index before querying
    languages: list[str] | None = None,  # Filter by language (e.g. ["python", "typescript"])
    paths: list[str] | None = None,      # Filter by path glob (e.g. ["src/utils/*"])
)
```

일치하는 코드 청크를 파일 경로, 언어, 코드 내용, 줄 번호, 유사도 점수와 함께 반환합니다.
</details>

## 수동 CLI 사용법

CLI를 직접 사용할 수도 있습니다 — 수동 제어, 설정 변경 후 인덱싱 실행, 상태 확인, 에이전트 외부에서의 검색에 유용합니다.

```bash
ccc init                                # initialize project (creates settings)
ccc index                               # build the index
ccc search "authentication logic"       # search!
```

백그라운드 데몬은 첫 사용 시 자동으로 시작됩니다.

> **팁:** `ccc init`을 건너뛰고 바로 `ccc index`를 실행할 수 있습니다 — 새 프로젝트를 기본 설정으로 자동 초기화합니다. 전역 설정도 없는 경우(머신에서 첫 사용) 대화형으로 실행하면 `ccc init`과 동일한 모델 설정 과정을 안내합니다. 비대화형 실행(스크립트, 훅)에서는 여전히 먼저 한 번 `ccc init`을 실행해야 합니다.

> **참고:** `ccc index`는 ccc 사용자 설정 디렉터리를 보관하는 디렉터리를 절대 자동 초기화하지 않습니다: 기본값은 홈 디렉터리(`~/.cocoindex_code`에 전역 설정 및 데몬 파일 저장), 또는 해당 디렉터리 이름이 `.cocoindex_code`인 경우 `$COCOINDEX_CODE_DIR`의 상위 디렉터리입니다. 그 위치에 프로젝트가 있으면 그 아래의 모든 저장소를 포괄하게 되기 때문입니다. 에디터 훅도 해당 디렉터리가 이미 프로젝트이더라도 건너뜁니다. 이전 버전의 ccc가 홈 디렉터리를 프로젝트로 만든 경우(`~/.cocoindex_code/settings.yml`이 존재하는 경우) 홈 디렉터리에서 `ccc reset --all`을 실행하세요: 해당 프로젝트의 설정과 인덱스만 삭제하고 전역 설정은 유지합니다. 의도적으로 홈 디렉터리 전체를 인덱싱하려면 해당 위치에서 `ccc init`을 실행하세요.

### CLI 레퍼런스

| 명령 | 설명 |
|---------|-------------|
| `ccc init` | 프로젝트 초기화 — 설정 파일 생성, `.cocoindex_code/`를 `.gitignore`에 추가 |
| `ccc index` | 인덱스 구축 또는 업데이트(필요 시 자동 초기화). 스트리밍 진행률 표시 |
| `ccc search <query>` | 코드베이스 전반 시맨틱 검색 |
| `ccc grep <pattern> [path]` | 예시 기반 구조적 코드 검색(인덱스 불필요) |
| `ccc status` | 인덱스 통계 표시(청크 수, 파일 수, 언어별 분포) |
| `ccc duplicates` | 기존 인덱스에서 유사한 청크 그룹화 |
| `ccc mcp` | stdio 모드의 MCP 서버로 실행 |
| `ccc doctor` | 진단 실행 — 설정, 데몬, 모델, 파일 매칭 및 인덱스 상태 점검 |
| `ccc reset` | 인덱스 데이터베이스 삭제. `--all`은 설정도 함께 삭제. `-f`는 확인 생략 |
| `ccc version` | CLI 버전 출력 |
| `ccc daemon status` | 데몬 버전, 가동 시간 및 로드된 프로젝트 표시 |
| `ccc daemon restart` | 백그라운드 데몬 재시작 |
| `ccc daemon stop` | 데몬 중지 |

### 검색 옵션

```bash
ccc search database schema                           # basic search
ccc search --lang python --lang markdown schema      # filter by language
ccc search --path 'src/utils/*' query handler        # filter by path
ccc search --offset 10 --limit 5 database schema     # pagination
ccc search --refresh database schema                 # update index first, then search
```

기본적으로 `ccc search`는 결과를 현재 작업 디렉터리(프로젝트 루트 기준 상대 경로)로 제한합니다. 재정의하려면 `--path`를 사용하세요.

### 저장소에서 유사한 코드 찾기

`ccc duplicates`를 실행하기 전에 `ccc index`로 인덱스를 구축하세요.

```bash
ccc duplicates                                          # whole index, default threshold 0.95
ccc duplicates --lang python --path 'src/*'             # filter by language and path
ccc duplicates --threshold 0.98 --min-lines 10 --json   # near-identical chunks of 10+ lines
```

이 명령은 모델을 실행하거나 인덱스를 새로 고치지 않고 저장된 임베딩을 읽습니다. 각 그룹은 `--threshold`(기본값 `0.95`) 이상의 점수를 갖는 쌍들로 연결됩니다. 같은 그룹의 두 청크는 서로의 점수가 임계값보다 낮더라도 세 번째 청크를 통해 연결될 수 있으므로, 임계값을 낮추면 느슨하게 관련된 여러 청크가 하나의 큰 그룹으로 합쳐질 수 있습니다. 인덱서가 인접 청크를 겹치게 분할하므로, 같은 파일에서 줄 범위가 겹치는 청크끼리는 절대 매칭되지 않습니다. 유사도 그룹은 수동 검토 후보로 다루세요. 정확한 비교는 선택된 청크 수에 대해 제곱 시간이 걸리므로, 큰 인덱스에서는 파일 및 언어 필터를 사용하세요.

### 구조적 검색 (`ccc grep`)

`ccc grep`은 텍스트가 아니라 **구조**로 코드를 찾습니다 — 예시 패턴을 작성하면 (cocoindex의 `code_match`를 통해) 구문 트리와 매칭하므로 서식, 공백, 중간 토큰은 중요하지 않습니다. 완전히 로컬에서 실행되며 인덱스, 데몬, 임베딩이 필요 없습니다.

```bash
ccc grep 'def \NAME(\(ARGS*\)):'                      # every Python function def under the cwd
ccc grep 'foo(\(ARGS*\))' src/                        # calls to foo(...) anywhere under src/
ccc grep 'fn \NAME(\(A*\))' --lang rust               # restrict to one language
ccc grep 'class \NAME:' --path 'tests/**'            # restrict to a path glob
ccc grep 'TODO(\(A*\))' path/to/file.py               # a single file
```

메타변수는 `\` 기호를 사용합니다: `\NAME`은 노드 하나를, `\(NAME*\)`은 형제 노드 시퀀스를 캡처하며 `\_`/`\*`는 익명으로 매칭합니다. 패턴은 언어별로 매칭되므로 한 번 호출로 지원되는 모든 소스 파일을 스캔합니다(나머지는 건너뜀). 초기화된 프로젝트 내부에서는 `ccc grep`이 프로젝트의 include/exclude 패턴과 `.gitignore`를 준수하며, 그렇지 않으면 경로 아래의 모든 지원 소스 파일을 스캔합니다.

결과는 마지막에 한꺼번에 출력되지 않고 각 일치가 발견되는 대로 파일 단위로 터미널에 스트리밍됩니다(파일이 병렬 매칭되므로 완료 순서대로 출력). 일치한 각 파일은 일치 줄 범위를 표시하며, TTY에서는 경로가 색상으로 표시되고 줄 번호와 일치 주변의 불일치 컨텍스트가 흐리게 표시되어 일치 부분이 돋보입니다.

> **참고:** `ccc grep`은 cocoindex의 구조적 `code_match` 기능에 의존합니다. 릴리스된 cocoindex에 포함되기 전까지는 로컬 cocoindex 빌드를 대상으로 실행하세요.

## Docker

호스트에 Python, `uv`, 시스템 의존성 없이 재현 가능하고 의존성 없는 구성을 원하는 팀을 위해 Docker 이미지를 제공합니다.

권장 방식은 **영구 컨테이너**입니다: 한 번 시작해 두고 `docker exec`를 사용해 CLI 명령을 실행하거나 MCP 세션을 연결하세요. 내부 데몬이 세션 간에 웜 상태를 유지하므로 임베딩 모델이 한 번만 로드됩니다.

### 이미지 선택

각 릴리스마다 두 가지 변형이 게시됩니다:

| 태그 | 크기 | 임베딩 백엔드 | 선택 기준 |
|---|---|---|---|
| `cocoindex/cocoindex-code:latest` (slim, 기본) | ~450 MB | LiteLLM (클라우드: OpenAI, Voyage, Gemini, Ollama, …) | 대부분의 사용자. 클라우드 기반 임베딩, 더 작은 이미지, 빠른 풀. |
| `cocoindex/cocoindex-code:full` | ~5 GB | sentence-transformers (로컬) + LiteLLM | API 키 없이 로컬 임베딩이 필요하거나 오프라인 대응 컨테이너가 필요한 경우. torch + transformers로 인해 용량이 큼. |

이 섹션의 나머지 부분은 `:latest`를 기준으로 설명합니다 — 전체 변형을 원하면 `image:` / `docker run` 명령에서 `:full`로 바꾸세요.

> **`:full` 변형을 실행하는 Mac 사용자:** macOS의 Docker는 Apple의 Metal(MPS) GPU에 접근할 수 없으므로 Docker 내부의 로컬 임베딩 추론은 CPU 전용으로 실행됩니다. 로컬 임베딩과 빠른 추론을 원한다면 대신 네이티브로 설치하세요: `pipx install 'cocoindex-code[full]'`. `:latest`(slim) 변형은 영향을 받지 않습니다 — LiteLLM은 제공자 측에서 모델을 실행하므로 Docker와 네이티브 간 차이가 없습니다.

### 빠른 시작 — `docker compose up -d`

복제(clone) 없이 한 줄로 실행하세요 (bash / zsh):

```bash
# macOS / Windows
docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d

# Linux (aligns file ownership on bind-mounted paths with your host user)
PUID=$(id -u) PGID=$(id -g) docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d
```

또는 [`docker/docker-compose.yml`](./docker/docker-compose.yml)을 받아 그 옆에서 `docker compose up -d`를 실행하세요(Windows cmd / PowerShell을 포함한 모든 셸에서 동작).

기본적으로 홈 디렉터리가 컨테이너에 마운트됩니다(특정 코드 폴더로 좁히려면 `COCOINDEX_HOST_WORKSPACE`를 설정하세요). 인덱스 데이터와 임베딩 모델 캐시는 재시작 후에도 Docker 볼륨에 유지됩니다. `$HOME/.cocoindex_code/global_settings.yml`의 전역 설정 파일은 호스트에서 보고 편집할 수 있으며, 변경 사항은 다음 `ccc` 명령부터 적용됩니다.

> **다른 이미지 선택:** `COCOINDEX_CODE_IMAGE`를 설정해 기본값을 재정의하세요. 예를 들어 `:full` 변형이나 GHCR:
> ```bash
> COCOINDEX_CODE_IMAGE=cocoindex/cocoindex-code:full docker compose up -d
> COCOINDEX_CODE_IMAGE=ghcr.io/cocoindex-io/cocoindex-code:latest docker compose up -d
> ```

### 또는: `docker run`

<details>
<summary>Docker Desktop (macOS / Windows)</summary>

```bash
docker run -d --name cocoindex-code \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

<details>
<summary>Linux (<code>PUID</code>/<code>PGID</code> 포함)</summary>

```bash
docker run -d --name cocoindex-code \
  -e PUID=$(id -u) -e PGID=$(id -g) \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

### `ccc` 명령용 셸 래퍼

호스트에서 `ccc`가 네이티브처럼 동작하고 현재 디렉터리를 기준으로 알맞은 프로젝트를 선택하도록 `~/.bashrc` / `~/.zshrc`에 붙여 넣으세요:

```bash
ccc() {
  docker exec -it -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc "$@"
}
```

이제 워크스페이스 아래의 프로젝트로 `cd`한 뒤 `ccc init`, `ccc index`, `ccc search ...` 또는 `ccc status`를 실행하세요.

### 코딩 에이전트 연결

<details>
<summary>Claude Code</summary>

`$PWD`가 대상 프로젝트를 가리키도록 대상 프로젝트 내부에서 MCP를 등록하세요:

```bash
claude mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```

또는 `.mcp.json`을 통해:

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "type": "stdio",
      "command": "docker",
      "args": [
        "exec",
        "-i",
        "-e",
        "COCOINDEX_CODE_HOST_CWD=${PWD}",
        "cocoindex-code",
        "ccc",
        "mcp"
      ]
    }
  }
}
```

> 참고: `-it`가 아니라 `-i`를 사용하세요. `-t` 플래그는 터미널을 할당하여 stdin/stdout을 통한 MCP의 JSON 메시지 통신을 방해합니다 — `ccc init` 같은 대화형 `ccc` 명령에만 추가하세요.
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```
</details>

### 이전 이미지에서 업그레이드

이전 이미지는 별도의 `cocoindex-db`와 `cocoindex-model-cache` 볼륨을 사용했지만, 현재 이미지는 이를 단일 `cocoindex-data` 볼륨으로 통합했습니다. 새 이미지를 풀하기 전에 기존 컨테이너와 볼륨을 제거하세요 — 인덱스는 다음 `ccc index` 시 재구축되며 임베딩 모델은 첫 시작 시 자동으로 다시 채워집니다:

```bash
docker rm -f cocoindex-code
docker volume rm cocoindex-db cocoindex-model-cache
```

### 환경 변수를 통한 설정

`-e`로 `docker run` / compose에 설정을 전달하세요:

```bash
# Extra extensions (e.g. Typesafe Config, SBT build files)
-e COCOINDEX_CODE_EXTRA_EXTENSIONS="conf,sbt"

# Exclude build artefacts (Scala/SBT example)
-e COCOINDEX_CODE_EXCLUDE_PATTERNS='["**/target/**","**/.bloop/**","**/.metals/**"]'

# Set an API key
-e VOYAGE_API_KEY=your-key
```

> **보안 참고:** `$HOME`을 마운트하면 컨테이너에 그 하위 모든 항목에 대한 읽기/쓰기 권한이 부여됩니다. 범위가 너무 넓다면 더 좁은 디렉터리를 바인드 마운트하세요(`COCOINDEX_HOST_WORKSPACE=/path/to/code`).

### 로컬에서 이미지 빌드

```bash
docker build -t cocoindex-code:local -f docker/Dockerfile .
```

## 기능
- **시맨틱 코드 검색**: grep이 잘 작동하지 않을 때 자연어 쿼리로 관련 코드를 찾습니다.
- **증분 인덱싱**: [Rust 인덱싱 엔진](https://github.com/cocoindex-io/cocoindex)이 변경된 파일만 다시 인덱싱합니다.
- **다중 언어 지원**: Python, JavaScript/TypeScript, Rust, Go, Java, C/C++, C#, SQL, Shell 등.
- **내장 스토리지**: 별도의 데이터베이스 설정이 필요 없습니다.
- **임베딩 제공자**: `[full]` extra를 통해 API 키 없는 로컬 SentenceTransformers 또는 LiteLLM을 통한 100개 이상의 클라우드 제공자 지원.

## 설정

임베딩 모델 선택 및 설정에 대한 자세한 가이드는 [EMBEDDINGS.md](EMBEDDINGS.md)를 참조하세요.

설정은 두 개의 YAML 파일에 저장되며, 둘 다 `ccc init`으로 자동 생성됩니다.

### 사용자 설정 (`~/.cocoindex_code/global_settings.yml`)

모든 프로젝트에서 공유됩니다. 임베딩 모델과 데몬용 환경 변수를 제어합니다.

```yaml
embedding:
  provider: sentence-transformers                    # or "litellm"
  model: Snowflake/snowflake-arctic-embed-xs
  device: mps                                        # optional: cpu, cuda, mps (auto-detected if omitted)
  min_interval_ms: 300                               # optional: pace LiteLLM embedding requests to reduce 429s; defaults to 5 for LiteLLM
  mps_low_watermark_ratio: 0.4                       # optional: PyTorch allocator soft limit
  mps_high_watermark_ratio: 0.5                      # optional: PyTorch allocator hard limit

  # Optional extra kwargs passed to the embedder, separately for indexing vs query.
  # `ccc init` auto-populates these for known models (e.g. Cohere, Voyage, Nvidia NIM,
  # nomic-ai code-retrieval models, Snowflake arctic-embed).
  # indexing_params:
  #   input_type: search_document        # litellm: input_type
  # query_params:
  #   input_type: search_query           # sentence-transformers: prompt_name

envs:                                                # extra environment variables for the daemon
  OPENAI_API_KEY: your-key                           # only needed if not already in your shell environment

daemon:
  idle_timeout_minutes: 180                          # optional: exit the daemon after this long without client activity (default 180, 0 = never)
  keep_alive_with_mcp: true                          # optional: keep the daemon warm while an MCP client is connected (default true)
```

> **참고:** 데몬은 셸 환경을 상속합니다. API 키(예: `OPENAI_API_KEY`)가 이미 환경 변수로 설정되어 있다면 `envs`에 중복 입력할 필요가 없습니다. `envs` 필드는 환경에 없는 값 전용입니다.

> **Apple Silicon 메모리 안전성:** MPS SentenceTransformer 호출은 [CocoIndex의 격리된 GPU 하위 프로세스](https://github.com/cocoindex-io/cocoindex/blob/v1.0.18/python/cocoindex/_internal/runner.py)를 사용하여 모델을 로드한 상태로 유지하면서 Metal 할당을 데몬으로부터 격리합니다. 하한 및 상한 워터마크는 PyTorch가 권장하는 최대 작업 세트의 비율이며 여기서는 기본값이 `0.4`와 `0.5`입니다. CocoIndex는 MPS 메모리 부족 오류 시 배치를 점진적으로 줄여 재시도하며, cocoindex-code는 각 인덱스 실행 후 [사용하지 않는 할당자 캐시를 해제](https://docs.pytorch.org/docs/stable/generated/torch.mps.empty_cache.html)합니다. 명시적인 `COCOINDEX_RUN_GPU_IN_SUBPROCESS`, `PYTORCH_MPS_LOW_WATERMARK_RATIO`, `PYTORCH_MPS_HIGH_WATERMARK_RATIO` 환경 변수가 이러한 기본값보다 우선합니다.

> **인덱싱 동시성:** 여러 프로젝트가 동시에 인덱스를 준비할 수 있으며, CocoIndex는 단일 MPS 하위 프로세스를 통해 GPU 호출을 직렬화합니다. 검색은 자신의 프로젝트가 아직 초기 인덱스를 필요로 할 때만 대기합니다.

> **유휴 시간 초과:** 백그라운드 데몬은 임베딩 모델을 RAM에 보관하므로 클라이언트 활동이 `daemon.idle_timeout_minutes` 동안 없으면 종료되고 다음 `ccc` 명령이나 MCP 검색 시 자동으로 재시작됩니다. 기본적으로 활성 MCP 세션은 주기적인 하트비트를 보내 코딩 에이전트가 연결된 동안 데몬을 웜 상태로 유지합니다. 장기 실행 MCP 세션 중 유휴 종료를 허용해 실제 요청 사이에 모델을 해제하려면 `daemon.keep_alive_with_mcp: false`로 설정하세요. 데몬을 영구적으로 유지하려면 `idle_timeout_minutes: 0`을 설정하세요.

> **사용자 지정 위치:** `COCOINDEX_CODE_DIR`을 설정해 `global_settings.yml`을 `~/.cocoindex_code/` 외의 위치에 둘 수 있습니다 — 파일을 프로젝트와 함께(예: 동기화 폴더에) 보관하고 싶을 때 유용합니다.

#### `indexing_params` / `query_params`

일부 임베딩 모델은 문서와 쿼리에 대해 서로 다른 모드(비대칭 검색)를 제공합니다. 예를 들어 Cohere의 v3 모델은 코퍼스 콘텐츠를 임베딩할 때 `input_type: search_document`를, 사용자 쿼리를 임베딩할 때 `input_type: search_query`를 요구하며, 여러 SentenceTransformers 모델은 같은 목적으로 `prompt_name: passage` / `prompt_name: query`를 사용합니다. 이러한 설정은 `indexing_params` 및 `query_params` 아래에 위치합니다:

```yaml
embedding:
  provider: litellm
  model: cohere/embed-english-v3.0
  indexing_params:
    input_type: search_document
  query_params:
    input_type: search_query
```

`ccc init`은 인식하는 모델 — 모든 Cohere v3, Voyage, Nvidia NIM, Gemini 임베딩(`gemini/gemini-embedding-*`, `gemini/text-embedding-*`, `gemini/embedding-*` — LiteLLM이 `input_type`을 Gemini의 `task_type`에 자동 매핑), `nomic-ai/CodeRankEmbed`, `nomic-ai/nomic-embed-code`, `nomic-ai/nomic-embed-text-v1`/`v1.5`, `mixedbread-ai/mxbai-embed-large-v1`, 그리고 `Snowflake/snowflake-arctic-embed-*` 패밀리 포함 — 에 대해 이를 자동으로 채우고 선택된 기본값을 출력합니다. 다른 모델의 경우 `embedding:` 아래에 주석 처리된 템플릿을 남겨 수동으로 채울 수 있게 합니다.

OpenAI 임베딩(`text-embedding-3-*`, `text-embedding-ada-002`)은 의도적으로 목록에 없습니다: 대칭형이며 동등한 설정 항목이 없기 때문입니다.

**허용되는 키:** `prompt_name` (sentence-transformers) 및 `input_type` (litellm). 다른 키는 데몬 시작 시 명확한 오류와 함께 거부됩니다. 참고: `dimensions`는 의도적으로 여기에 노출되지 않습니다 — 출력 차원은 인덱싱과 쿼리에서 동일해야 하므로 한쪽별 설정이 아닌 모델 전체 설정입니다.

**Doctor는 양쪽을 모두 점검합니다.** `ccc doctor`는 `indexing_params`로 한 번, `query_params`로 한 번 모델을 실행하여 각각 별도의 `Model Check (indexing)` / `Model Check (query)` 항목으로 보고하므로 한쪽의 잘못된 설정이 다른 쪽 뒤에 숨지 않고 진단됩니다.

**레거시 브리지 경고:** 이전 버전에서 업그레이드했고 `global_settings.yml`이 `indexing_params` / `query_params` 없이 `nomic-ai/CodeRankEmbed` 또는 `nomic-ai/nomic-embed-code`를 사용하는 경우, 데몬은 기존 동작(쿼리 시 `prompt_name: query`)을 계속 적용하면서 설정을 명시하도록 요청하는 1회성 경고를 출력합니다. `query_params: {}` 같은 빈 블록을 추가하면 경고를 끌 수 있습니다.

### 프로젝트 설정 (`<project>/.cocoindex_code/settings.yml`)

프로젝트별 설정입니다. 어떤 파일을 인덱싱할지 제어합니다.

```yaml
include_patterns:
  - "**/*.py"
  - "**/*.js"
  - "**/*.ts"
  - "**/*.rs"
  - "**/*.go"
  # ... (sensible defaults for 28+ file types)

exclude_patterns:
  - "**/.*"                # hidden directories
  - "**/__pycache__"
  - "**/node_modules"
  - "**/dist"
  # ...

max_file_size: 500KB       # skip files larger than this (default: no limit)

language_overrides:
  - ext: inc               # treat .inc files as PHP
    lang: php

chunkers:
  - ext: toml              # use a custom chunker for .toml files
    module: example_toml_chunker:toml_chunker
```

> `.cocoindex_code/`는 초기화 시 `.gitignore`에 자동 추가됩니다.

`max_file_size`를 사용하면 `exclude_patterns`에 일일이 나열하지 않고도 번들 파일이나 생성된 파일을 인덱스에서 제외할 수 있습니다. 일반 바이트 수(`1048576`) 또는 이진 단위 접미사가 붙은 크기(`B`, `KB`, `MB`, `GB` — 대소문자를 구분하지 않으므로 `500KB`와 `500 kb`는 동일)를 허용합니다. 제한은 포함(inclusive) 기준이며 키를 생략하면 모든 크기의 파일을 인덱싱합니다. 프로젝트 파일 매칭이 적용되는 모든 곳에 적용되므로 `ccc grep`도 동일한 파일을 건너뜁니다.

`include_patterns`, `exclude_patterns`, `max_file_size` 또는 `language_overrides`를 편집한 후:

- `ccc doctor`를 실행하여 어떤 파일이 일치하는지 미리 확인하세요.
- `ccc index` 또는 `ccc search --refresh ...`를 실행하여 기존 인덱스를 업데이트하세요.
- 이러한 파일 매칭 변경에는 인덱스를 삭제하거나 데몬을 재시작할 필요가 없습니다.
- `language_overrides`를 변경한 후 다음 실행에서는 내용이 바뀌지 않은 파일을 포함해 모든 파일을 다시 청킹하며 재처리된 것으로 보고합니다. 텍스트가 바뀌지 않은 청크는 캐시된 임베딩을 유지합니다.

사용자 지정 `chunkers`를 추가 또는 변경하거나 청커 모듈을 편집한 경우 데몬을 재시작(`ccc daemon restart`)한 다음 `ccc index`를 실행하세요. 데몬은 시작 시 청커를 한 번만 임포트하므로 재시작할 때까지 이전 청커 코드를 계속 실행합니다. 재시작 후 첫 실행은 변경된 항목이 적용되는 파일뿐만 아니라 모든 파일을 다시 청킹하며, 텍스트가 바뀌지 않은 청크는 캐시된 임베딩을 유지합니다. 청커는 `module:` 값이 변경되거나 지정된 모듈의 파일이 변경될 때 변경된 것으로 간주됩니다. 해당 파일이 임포트하는 다른 모듈의 편집은 감지되지 않으므로, 그러한 편집 후에는 청커 자체의 모듈 파일도 함께 변경하세요(예: 내부의 버전 주석을 올리기).

인덱싱 전에 파일 유형을 청크로 분할하는 방식을 제어하고 싶을 때 `chunkers`를 사용하세요.

`module: example_toml_chunker:toml_chunker`의 의미:
- `example_toml_chunker`는 로컬 Python 모듈
- `toml_chunker`는 해당 모듈 내부의 함수

실제로는 보통 다음을 의미합니다:
- 프로젝트에 Python 파일(예: `example_toml_chunker.py`)을 만듭니다
- 해당 파일에 함수를 추가합니다
- `settings.yml`에서 `module.path:function_name`으로 가리킵니다

함수는 다음 시그니처를 사용해야 합니다:

```python
from pathlib import Path
from cocoindex_code.chunking import Chunk

def my_chunker(path: Path, content: str) -> tuple[str | None, list[Chunk]]:
    ...
```

- `path`는 인덱싱 중인 파일입니다
- `content`는 해당 파일의 전체 텍스트입니다
- 언어 감지를 재정의하려면 `language_override`로 `"toml"` 같은 문자열을 반환하세요
- 감지된 언어를 유지하려면 `language_override`로 `None`을 반환하세요
- 인덱스에 저장할 청크들이 담긴 `list[Chunk]`를 반환하세요

공개 타입은 [`src/cocoindex_code/chunking.py`](./src/cocoindex_code/chunking.py)를, 전체 예시는 [`tests/example_toml_chunker.py`](./tests/example_toml_chunker.py)를 참조하세요.

## 임베딩 모델

`[full]` extra가 설치되어 있으면 `ccc init`은 기본적으로 로컬 SentenceTransformers 모델([Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs))을 사용합니다 — API 키가 필요 없습니다. 다른 모델을 사용하려면 `~/.cocoindex_code/global_settings.yml`을 편집하세요.

> 아래의 `envs` 항목은 키가 셸 환경에 아직 없는 경우에만 필요합니다 — 데몬은 환경을 자동으로 상속합니다.

<details>
<summary>Ollama (로컬)</summary>

```yaml
embedding:
  model: ollama/nomic-embed-text
```

Ollama 서버가 `http://localhost:11434` 에 있지 않다면 `envs:`에 `OLLAMA_API_BASE`를 설정하세요.

</details>

<details>
<summary>OpenAI</summary>

```yaml
embedding:
  model: text-embedding-3-small
  min_interval_ms: 300                               # optional: override the 5ms LiteLLM default
envs:
  OPENAI_API_KEY: your-api-key
```

</details>

<details>
<summary>OpenAI 호환 (사용자 지정 엔드포인트)</summary>

많은 제공자(vLLM, LM Studio, LocalAI, Together, Fireworks, DeepInfra 등)가 OpenAI 호환 임베딩 API를 제공합니다. `openai/` 접두사를 사용하고 `OPENAI_BASE_URL`을 엔드포인트로 지정하세요:

```yaml
embedding:
  model: openai/your-model-name
envs:
  OPENAI_BASE_URL: https://your-endpoint/v1
  OPENAI_API_KEY: your-api-key
```

기본 URL 끝에 `/embeddings`를 붙이지 마세요 — LiteLLM이 처리합니다.

</details>

<details>
<summary>Azure OpenAI</summary>

```yaml
embedding:
  model: azure/your-deployment-name
envs:
  AZURE_API_KEY: your-api-key
  AZURE_API_BASE: https://your-resource.openai.azure.com
  AZURE_API_VERSION: "2024-06-01"
```

</details>

<details>
<summary>Gemini</summary>

```yaml
embedding:
  model: gemini/gemini-embedding-001
envs:
  GEMINI_API_KEY: your-api-key
```

</details>

<details>
<summary>Mistral</summary>

```yaml
embedding:
  model: mistral/mistral-embed
envs:
  MISTRAL_API_KEY: your-api-key
```

</details>

<details>
<summary>Voyage (코드 최적화)</summary>

```yaml
embedding:
  model: voyage/voyage-code-3
envs:
  VOYAGE_API_KEY: your-api-key
```

</details>

<details>
<summary>Cohere</summary>

```yaml
embedding:
  model: cohere/embed-v4.0
envs:
  COHERE_API_KEY: your-api-key
```

</details>

<details>
<summary>AWS Bedrock</summary>

```yaml
embedding:
  model: bedrock/amazon.titan-embed-text-v2:0
envs:
  AWS_ACCESS_KEY_ID: your-access-key
  AWS_SECRET_ACCESS_KEY: your-secret-key
  AWS_REGION_NAME: us-east-1
```

</details>

<details>
<summary>Nebius</summary>

```yaml
embedding:
  model: nebius/BAAI/bge-en-icl
envs:
  NEBIUS_API_KEY: your-api-key
```

</details>

[LiteLLM이 지원하는 모든 모델](https://docs.litellm.ai/docs/embedding/supported_embedding)이 동작합니다. LiteLLM 모델을 사용할 때는 `provider: litellm`을 설정하세요(또는 `provider`를 생략하세요 — `sentence-transformers`가 아닌 모델의 기본값은 LiteLLM입니다). 각 제공자가 읽는 전체 환경 변수 목록(API 키, 기본 URL, 리전 등)은 LiteLLM의 [Setting API Keys](https://docs.litellm.ai/docs/set_keys)를 참조하세요.

### 로컬 SentenceTransformers 모델

`provider: sentence-transformers`를 설정하고 원하는 [SentenceTransformers](https://www.sbert.net/) 모델을 사용하세요(API 키 불필요).

**예시 — 범용 텍스트 모델:**
```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/nomic-embed-text-v1.5
```

**GPU 최적화 코드 검색:**

[`nomic-ai/CodeRankEmbed`](https://huggingface.co/nomic-ai/CodeRankEmbed)는 기본 모델보다 훨씬 뛰어난 코드 검색 성능을 제공합니다. 137M 파라미터, ~1 GB VRAM 필요, 8192 토큰 컨텍스트 창을 갖춥니다.

```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/CodeRankEmbed
```

**참고:** 모델을 전환할 때는 벡터 차원이 다르므로 코드베이스를 다시 인덱싱(`ccc reset && ccc index`)해야 합니다.

## 지원 언어

| 언어 | 별칭 | 파일 확장자 |
|----------|---------|-----------------|
| c | | `.c` |
| cpp | c++ | `.cpp`, `.cc`, `.cxx`, `.h`, `.hpp` |
| csharp | csharp, cs | `.cs` |
| css | | `.css`, `.scss` |
| dart | | `.dart` |
| dtd | | `.dtd` |
| elixir | | `.ex`, `.exs` |
| fortran | f, f90, f95, f03 | `.f`, `.f90`, `.f95`, `.f03` |
| go | golang | `.go` |
| html | | `.html`, `.htm` |
| java | | `.java` |
| javascript | js | `.js` |
| json | | `.json` |
| kotlin | | `.kt`, `.kts` |
| lua | | `.lua` |
| markdown | md | `.md`, `.mdx` |
| pascal | pas, dpr, delphi | `.pas`, `.dpr` |
| php | | `.php` |
| python | | `.py` |
| r | | `.r` |
| ruby | | `.rb` |
| rust | rs | `.rs` |
| scala | | `.scala` |
| solidity | | `.sol` |
| sql | | `.sql` |
| svelte | | `.svelte` |
| swift | | `.swift` |
| toml | | `.toml` |
| tsx | | `.tsx` |
| typescript | ts | `.ts` |
| vue | | `.vue` |
| xml | | `.xml` |
| yaml | | `.yaml`, `.yml` |

### 사용자 지정 데이터베이스 위치

기본적으로 인덱스 데이터베이스(`cocoindex.db` 및 `target_sqlite.db`)는 설정과 함께 `<project>/.cocoindex_code/`에 위치합니다. Docker에서 실행할 때 소스 코드와 설정은 마운트된 볼륨에 두면서 성능을 위해 데이터베이스는 컨테이너의 네이티브 파일 시스템에 두고 싶을 수 있습니다(LMDB는 마운트된 볼륨에서 잘 동작하지 않습니다).

경로 접두사로 데이터베이스 위치를 다시 매핑하려면 `COCOINDEX_CODE_DB_PATH_MAPPING`을 설정하세요:

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files
```

이 매핑을 사용하면 `/workspace/myrepo`의 프로젝트는 `/workspace/myrepo/.cocoindex_code/` 대신 `/db-files/myrepo/`에 데이터베이스를 저장합니다. 설정 파일은 원래 위치에 그대로 남습니다.

여러 매핑은 쉼표로 구분하며 순서대로 해석됩니다(첫 번째 일치가 우선):

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files,/workspace2=/db-files2
```

원본과 대상 모두 절대 경로여야 합니다. 일치하는 매핑이 없으면 기본 위치가 사용됩니다.

## 문제 해결

`ccc doctor`를 실행하여 설정, 데몬 상태, 임베딩 모델, 파일 매칭 및 인덱스 상태를 확인하세요.

### `sqlite3.Connection object has no attribute enable_load_extension`

일부 Python 설치(예: macOS에 사전 설치된 버전)는 확장을 활성화하지 않은 SQLite 라이브러리와 함께 제공됩니다.

**macOS 해결 방법:** [Homebrew](https://brew.sh/)를 통해 Python을 설치하세요:

```bash
brew install python3
```

그런 다음 cocoindex-code를 다시 설치하세요(설치 옵션은 [시작하기](#get-started) 참조):

pipx 사용:
```bash
pipx install cocoindex-code       # first install
pipx upgrade cocoindex-code       # upgrade
```

uv 사용(설치 또는 업그레이드):
```bash
uv tool install --upgrade cocoindex-code
```

### `MDB_MAP_FULL: Environment mapsize limit reached`

인덱스는 데몬이 시작될 때 최대 크기가 고정되는 LMDB 데이터베이스에 저장됩니다. 기본 상한은 **4 GiB**이며, 수만 개의 파일이 있는 코드베이스에서는 특히 `nomic-ai/CodeRankEmbed` 같은 고차원 임베딩 모델을 사용할 때 이 한도를 초과할 수 있습니다.

`COCOINDEX_LMDB_MAP_SIZE` 환경 변수(**바이트** 단위 값)로 상한을 높이세요. LMDB는 데이터가 기록될 때만 파일을 키우므로 높은 제한을 설정해도 디스크를 미리 할당하지 않습니다 — 여유 있게 설정해도 안전합니다:

```yaml
# ~/.cocoindex_code/global_settings.yml
envs:
  COCOINDEX_LMDB_MAP_SIZE: "34359738368"   # 32 GiB (= 32 * 1024^3)
```

또는 셸 환경에 설정할 수도 있습니다(데몬이 상속합니다):

```bash
export COCOINDEX_LMDB_MAP_SIZE=$((32 * 1024 * 1024 * 1024))   # 32 GiB
```

맵 크기는 데몬이 시작할 때 읽히므로 변경 사항을 반영하려면 재시작한 뒤 다시 인덱싱하세요:

```bash
ccc daemon restart
ccc index
```

> 이 수동 단계는 임시 조치입니다. [cocoindex#2108](https://github.com/cocoindex-io/cocoindex/issues/2108)이 반영되면 필요 시 맵 크기가 자동으로 커지며 `COCOINDEX_LMDB_MAP_SIZE`가 필요 없어집니다.

## 레거시: 환경 변수

이전에 환경 변수를 통해 `cocoindex-code`를 구성했다면, `cocoindex-code` MCP 명령이 여전히 이를 읽고 첫 실행 시 YAML 설정으로 자동 마이그레이션합니다. 새 설정에는 YAML 설정으로 전환하는 것을 권장합니다.

| 환경 변수 | YAML 대응 항목 |
|---------------------|-----------------|
| `COCOINDEX_CODE_EMBEDDING_MODEL` | `global_settings.yml`의 `embedding.model` |
| `COCOINDEX_CODE_DEVICE` | `global_settings.yml`의 `embedding.device` |
| `COCOINDEX_CODE_ROOT_PATH` | 대신 프로젝트 루트에서 `ccc init` 실행 |
| `COCOINDEX_CODE_EXCLUDED_PATTERNS` | 프로젝트 `settings.yml`의 `exclude_patterns` |
| `COCOINDEX_CODE_EXTRA_EXTENSIONS` | 프로젝트 `settings.yml`의 `include_patterns` + `language_overrides` |

## 텔레메트리

`cocoindex-code`는 도구가 전체적으로 어떻게 사용되는지 파악하고 개선 우선순위를 정할 수 있도록 CocoIndex를 통해 익명 사용 텔레메트리를 전송합니다. 이벤트는 `application: cocoindex-code`로 식별됩니다.

소스 코드, 파일 경로, 쿼리, 검색 결과, 임베딩, 설정 또는 코드베이스나 환경의 어떠한 콘텐츠도 **수집하지 않습니다**.

비활성화하려면 다음을 설정하세요:

```bash
export COCOINDEX_DISABLE_USAGE_TRACKING=1
```

## 대규모 코드베이스 / 엔터프라이즈
대규모 또는 여러 저장소를 인덱싱하는 팀은 개발자 간에 [CocoIndex](https://github.com/cocoindex-io/cocoindex) 인덱스를 공유할 수 있습니다. 엔터프라이즈 기능에는 브랜치 간 중복 제거가 포함됩니다.

> 인덱싱이 `MDB_MAP_FULL`로 실패하면 LMDB 맵 크기를 높이세요. 문제 해결의 [`MDB_MAP_FULL: Environment mapsize limit reached`](#mdb_map_full-environment-mapsize-limit-reached)를 참조하세요.

원격 설정에 대한 도움이 필요하면 linghua@cocoindex.io로 이메일을 보내세요.

## 기여하기

기여를 환영합니다. 이 프로젝트는 개발에 [uv](https://docs.astral.sh/uv/getting-started/installation/)를 사용합니다. CI는 모든 PR에 대해 lint, 포맷팅, 타입 및 테스트를 검사합니다. PR을 열기 전에 로컬에서 동일한 검사를 실행하세요. pre-commit 검사 실패는 들어오는 PR에서 CI가 빨간불이 되는 가장 흔한 원인입니다.

### 1. 개발 의존성 설치

[uv](https://docs.astral.sh/uv/getting-started/installation/)를 설치한 후 프로젝트를 동기화하세요. 이렇게 하면 빠른 pre-commit 실행기인 [prek](https://github.com/j178/prek)와 Ruff, mypy, pytest 등 검사에 필요한 모든 것이 설치됩니다:

```bash
uv sync
```

### 2. 모든 PR 전에 전체 검사 실행

모든 파일에 대해 전체 훅 스위트를 실행하세요 — 이것이 바로 CI가 실행하는 내용입니다:

```bash
uv run prek run --all-files
```

후행 공백/파일 끝 수정, Ruff lint(`--fix`) 및 포맷, `uv.lock` 검증, mypy 타입 검사, pytest 스위트를 실행합니다. 보고된 모든 문제를 수정하고(Ruff가 대부분의 lint/포맷 문제를 자동 수정함) 통과할 때까지 다시 실행한 뒤 푸시하세요.

### 3. (선택) 커밋마다 자동 실행

매 `git commit`마다 동일한 검사가 실행되도록 하려면 git 훅을 한 번만 설치하세요:

```bash
uv run prek install
```

자세한 내용은 [기여 가이드](https://cocoindex.io/docs/contributing/guide)를 참조하세요.

## 라이선스

Apache-2.0
