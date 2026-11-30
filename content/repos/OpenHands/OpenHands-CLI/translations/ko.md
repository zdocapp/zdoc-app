<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands V1 CLI</h1>
  <h4>(Powered by <a href="https://github.com/OpenHands/software-agent-sdk">OpenHands Software Agent SDK</a>)</h4>
</div>


<div align="center">
  <a href="https://github.com/OpenHands/OpenHands-CLI/blob/main/LICENSE"><img src="https://img.shields.io/github/license/OpenHands/software-agent-sdk?style=for-the-badge&color=blue" alt="MIT License"></a>
  <a href="https://openhands.dev/joinslack"><img src="https://img.shields.io/badge/Slack-Join%20Us-red?logo=slack&logoColor=white&style=for-the-badge" alt="Join our Slack community"></a>
  <br>
  <a href="https://docs.openhands.dev/openhands/usage/cli/installation"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Check out the documentation"></a> 
  <br>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=zh">中文</a>
</div>
</br>
<hr>

터미널, 즐겨 사용하는 IDE, CI 파이프라인, 로컬 브라우저 또는 안전한 OpenHands Cloud 샌드박스 내에서 OpenHands 에이전트를 실행하세요.

## 프로젝트 상태

> ⚠️ **이 프로젝트는 더 이상 활발히 유지보수되지 않습니다.**

완전한 오픈 소스 기반의 커스터마이징 가능한 로컬 AI 코딩 에이전트 경험을 위해서는 [Agent Canvas](https://github.com/OpenHands/OpenHands) 사용을 권장합니다. 시작하려면 [Agent Canvas 설치 문서](https://docs.openhands.dev/openhands/usage/agent-canvas/overview) 를 참조하세요.


## 설치

### uv 사용(권장)

Python 3.12+ 및 [uv](https://docs.astral.sh/uv/) 0.11.6 이상이 필요합니다.

```bash
uv tool install openhands --python 3.12
```

### 실행 가능한 바이너리

설치 스크립트로 독립 실행형 바이너리를 설치하세요:

```bash
curl -fsSL https://install.openhands.dev/install.sh | sh
```


## 사용법

### 빠른 시작
CLI를 처음 실행하면 LLM 설정을 구성하는 과정을 안내합니다:

```bash
openhands
```


### 구성

OpenHands CLI는 `~/.openhands/` 아래에 구성을 저장합니다(최초 실행 시 생성됨):

- `agent_settings.json`: 영구 저장된 에이전트 설정(condenser 구성 포함)
- `cli_config.json`: CLI/TUI 기본 설정(예: critic 활성화)
- `mcp.json`: MCP 서버 구성

기본적으로 `LLM_API_KEY`, `LLM_MODEL`, `LLM_BASE_URL` 같은 환경 변수는 무시됩니다. 이를 적용하려면 `--override-with-envs` 를 전달하세요(영구 저장되지 않음).

### 실행 모드

| 모드 | 명령 | 적합한 용도 |
| --- | --- | --- |
| [Terminal (TUI)](https://docs.openhands.dev/openhands/usage/cli/terminal) | `openhands` | 대화형 개발 |
| [IDE 통합](https://docs.openhands.dev/openhands/usage/cli/ide/overview) | `openhands acp` | IDE(Toad, Zed, VSCode, JetBrains 등) |
| [Headless](https://docs.openhands.dev/openhands/usage/cli/headless) | `openhands --headless -t "task"` | CI, 스크립트 및 자동화 |
| [웹 인터페이스](https://docs.openhands.dev/openhands/usage/cli/web-interface) | `openhands web` | 브라우저 기반 TUI |
| [GUI 서버](https://docs.openhands.dev/openhands/usage/cli/gui-server) | `openhands serve` | [전체 웹 GUI](https://github.com/OpenHands/OpenHands)|

## 기능

### [MCP 서버](https://docs.openhands.dev/openhands/usage/cli/mcp-servers)

[Model Context Protocol (MCP)](https://modelcontextprotocol.io/) 서버로 OpenHands 기능을 확장하세요:

```bash
# List configured servers
openhands mcp list

# Add a server
openhands mcp add tavily --transport stdio \
  npx -- -y mcp-remote "https://mcp.tavily.com/mcp/?tavilyApiKey=<your-api-key>"

# Enable/disable servers
openhands mcp enable <server-name>
openhands mcp disable <server-name>
```

### [확인 모드](https://docs.openhands.dev/openhands/usage/cli/command-reference)

에이전트가 작업을 처리하는 방식을 제어합니다:

```bash
# Default: ask for confirmation on each action
openhands

# Auto-approve all actions
openhands --always-approve  # or --yolo

# LLM-based security analyzer
openhands --llm-approve
```

### [클라우드 대화](https://docs.openhands.dev/openhands/usage/cli/cloud)

OpenHands Cloud에서 작업을 실행합니다. 먼저 OpenHands Cloud에 인증하여 설정을 가져오세요:

```bash
# Login to OpenHands Cloud
openhands login

# Run a task on OpenHands Cloud
openhands cloud -t "Fix the login bug"
```


### [Headless 모드](https://docs.openhands.dev/openhands/usage/cli/headless)

CI/CD 파이프라인과 자동화를 위해 대화형 UI 없이 OpenHands를 실행합니다:

```bash
openhands --headless -t "Write unit tests for auth.py"
openhands --headless -f instructions.md  # or use a file

# With JSON output for parsing
openhands --headless --json -t "Create a Flask app"
```

### 대화 이어하기

```bash
openhands --resume              # list recent conversations
openhands --resume <id>         # resume specific conversation
openhands --resume --last       # resume most recent
```

## 문서

전체 문서는 https://docs.openhands.dev/openhands/usage/cli 에서 확인하세요.

## 라이선스

MIT License - 자세한 내용은 [LICENSE](LICENSE) 를 참조하세요.

<hr>

### 기여자 여러분께 감사드립니다

<div align="center">
  <a href="https://github.com/OpenHands/OpenHands-CLI/graphs/contributors"><img src="https://assets.openhands.dev/readme/openhands-openhands-cli-contributors.svg" /></a>
</div>

<hr>

### 다음 기업의 엔지니어들이 신뢰합니다

<div align="center">
  
  <br/><br/>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/tiktok.svg">
    <img src="https://assets.openhands.dev/logos/external/black/tiktok.svg" alt="TikTok" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/vmware.svg">
    <img src="https://assets.openhands.dev/logos/external/black/vmware.svg" alt="VMware" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/roche.svg">
    <img src="https://assets.openhands.dev/logos/external/black/roche.svg" alt="Roche" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/amazon.svg">
    <img src="https://assets.openhands.dev/logos/external/black/amazon.svg" alt="Amazon" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/c3-ai.svg">
    <img src="https://assets.openhands.dev/logos/external/black/c3-ai.svg" alt="C3 AI" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/netflix.svg">
    <img src="https://assets.openhands.dev/logos/external/black/netflix.svg" alt="Netflix" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mastercard.svg">
    <img src="https://assets.openhands.dev/logos/external/black/mastercard.svg" alt="Mastercard" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/red-hat.svg">
    <img src="https://assets.openhands.dev/logos/external/black/red-hat.svg" alt="Red Hat" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mongodb.svg">
    <img src="https://assets.openhands.dev/logos/external/black/mongodb.svg" alt="MongoDB" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/apple.svg">
    <img src="https://assets.openhands.dev/logos/external/black/apple.svg" alt="Apple" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/nvidia.svg">
    <img src="https://assets.openhands.dev/logos/external/black/nvidia.svg" alt="NVIDIA" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/google.svg">
    <img src="https://assets.openhands.dev/logos/external/black/google.svg" alt="Google" height="17" hspace="5">
  </picture>
</div>
