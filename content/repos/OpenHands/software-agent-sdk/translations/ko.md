<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands Software Agent SDK </h1>
</div>


<div align="center">
  <a href="https://github.com/OpenHands/software-agent-sdk/blob/main/LICENSE"><img src="https://img.shields.io/github/license/OpenHands/software-agent-sdk?style=for-the-badge&color=blue" alt="MIT License"></a>
  <a href="https://openhands.dev/joinslack"><img src="https://img.shields.io/badge/Slack-Join%20Us-red?logo=slack&logoColor=white&style=for-the-badge" alt="Join our Slack community"></a>
  <br>
  <a href="https://docs.openhands.dev/sdk"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Check out the documentation"></a>
  <a href="https://arxiv.org/abs/2511.03690"><img src="https://img.shields.io/badge/Paper-000?logoColor=FFE165&logo=arxiv&style=for-the-badge" alt="Tech Report"></a>
  <a href="https://docs.google.com/spreadsheets/d/1wOUdFCMyY6Nt0AIqF705KN4JKOWgeI4wUGUP60krXXs/edit?gid=811504672#gid=811504672"><img src="https://img.shields.io/badge/SWEBench-77.6-000?logoColor=FFE165&style=for-the-badge" alt="Benchmark Score"></a>
  <br>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=zh">中文</a>

  <hr>
</div>

OpenHands Software Agent SDK는 **코드와 함께 작동하는 에이전트를 구축**하기 위한 Python, TypeScript 및 REST API를 제공합니다.

OpenHands Software Agent SDK는 다음과 같은 작업에 사용할 수 있습니다:
* 저장소의 README 작성과 같은 일회성 작업
* 종속성 업데이트와 같은 일상적인 유지보수 작업
* 리팩터링 및 재작성과 같이 여러 에이전트가 참여하는 대규모 작업

중요한 점은 에이전트가 로컬 머신을 워크스페이스로 사용할 수도 있고, Agent Server를 사용하여 임시 워크스페이스(예: Docker 또는 Kubernetes) 내부에서 실행될 수도 있다는 것입니다.

이 SDK를 사용하여 새로운 개발자 경험을 구축할 수도 있습니다. 이는 [OpenHands CLI](https://github.com/OpenHands/OpenHands-CLI) 와 [OpenHands Cloud](https://github.com/OpenHands/OpenHands) 의 기반 엔진입니다.

몇 가지 [예제](https://docs.openhands.dev/sdk/guides/hello-world) 로 시작하거나 [문서](https://docs.openhands.dev/sdk) 를 확인하여 자세히 알아보세요.

## 빠른 시작

SDK로 구축하는 방법은 다음과 같습니다:

```python
import os

from openhands.sdk import LLM, Agent, Conversation, Tool
from openhands.tools.file_editor import FileEditorTool
from openhands.tools.task_tracker import TaskTrackerTool
from openhands.tools.terminal import TerminalTool


llm = LLM(
    model="gpt-5.5",
    api_key=os.getenv("LLM_API_KEY"),
)

agent = Agent(
    llm=llm,
    tools=[
        Tool(name=TerminalTool.name),
        Tool(name=FileEditorTool.name),
        Tool(name=TaskTrackerTool.name),
    ],
)

cwd = os.getcwd()
conversation = Conversation(agent=agent, workspace=cwd)

conversation.send_message("Write 3 facts about the current project into FACTS.txt.")
conversation.run()
print("All done!")
```

설치 방법 및 자세한 설정은 [시작 가이드](https://docs.openhands.dev/sdk/getting-started) 를 참조하세요.
이 저장소에서 로컬 개발을 진행하려면 `make build` 를 실행하여 워크스페이스 종속성과 pre-commit 훅을 설치하세요.

## 저장소 경계

이 저장소는 표준 Python SDK 및 Agent Server 구현과 브라우저 호환 [TypeScript 클라이언트](clients/typescript/) 를 소유합니다. 에이전트, 도구, 대화, 워크스페이스, 이벤트, REST/WebSocket API 및 해당 API에 대한 타입이 지정된 클라이언트 접근을 관리합니다. [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands) 는 이 TypeScript 클라이언트를 Agent Canvas로 사용하며, [`OpenHands/automation`](https://github.com/OpenHands/automation) 은 스케줄링, 웹훅, 실행 이력 및 디스패치를 담당합니다. SDK/Agent Server는 automation이 디스패치한 대화를 실행합니다.

일반적인 흐름은 SDK/Agent Server → OpenAPI 계약 → `clients/typescript` → Agent Canvas입니다. 백엔드 동작과 엔드포인트는 Python SDK 또는 Agent Server 패키지에 속하며, 브라우저 호환 클라이언트 접근은 `clients/typescript` 에, UI는 Agent Canvas에, 자동화 수명 주기 동작은 `automation` 에 속합니다.

## 문서

자세한 문서, 튜토리얼 및 API 레퍼런스는 다음을 방문하세요:

**[https://docs.openhands.dev/sdk](https://docs.openhands.dev/sdk)**

문서에는 다음 내용이 포함됩니다:
- [시작 가이드](https://docs.openhands.dev/sdk/getting-started) - 설치 및 설정
- [아키텍처 및 핵심 개념](https://docs.openhands.dev/sdk/arch/overview) - 에이전트, 도구, 워크스페이스 등
- [가이드](https://docs.openhands.dev/sdk/guides/hello-world) - Hello World, 사용자 지정 도구, MCP, 스킬 등
- [Agent Server API 레퍼런스](https://docs.openhands.dev/sdk/guides/agent-server/api-reference/server-details/alive) - 원격 에이전트 서버용 REST API 레퍼런스

## 예제

`examples/` 디렉터리에는 포괄적인 사용 예제가 포함되어 있습니다:

- **독립형 SDK** (`examples/01_standalone_sdk/`) - 기본 에이전트 사용법, 사용자 지정 도구 및 핵심 워크플로우
- **원격 Agent Server** (`examples/02_remote_agent_server/`) - 클라이언트-서버 아키텍처 및 WebSocket 연결
- **GitHub 워크플로우** (`examples/03_github_workflows/`) - CI/CD 통합 및 자동화 워크플로우
- **스킬 및 플러그인** (`examples/05_skills_and_plugins/`) - AgentSkills, 플러그인 및 마켓플레이스 예제

## 최신 패키지 도구를 위한 스킬

`AgentContext(load_public_skills=True)` 로 공개 스킬을 활성화하면 기본 `OpenHands/extensions` 마켓플레이스에 예를 들어 `uv` 및 `deno` 스킬이 포함됩니다.
에이전트는 `uv.lock`, `deno.json`, `deno.jsonc`, `deno.lock` 같은 마커를 사용하는 저장소에 대해 최신 패키지 관리 가이드를 자동으로 가져올 수 있습니다.

공개 스킬 로딩을 활성화하는 최소 예제는 `examples/01_standalone_sdk/03_activate_skill.py` 를 참조하세요.

## 기여하기

개발 환경 설정, 테스트 및 기여 지침은 [DEVELOPMENT.md](DEVELOPMENT.md) 를 참조하세요.

## 커뮤니티

- [Slack 참여](https://openhands.dev/joinslack) - OpenHands 커뮤니티와 연결
- [GitHub 저장소](https://github.com/OpenHands/software-agent-sdk) - 소스 코드 및 이슈
- [문서](https://docs.openhands.dev/sdk) - 전체 문서

## 인용

```
@misc{wang2025openhandssoftwareagentsdk,
      title={The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents}, 
      author={Xingyao Wang and Simon Rosenberg and Juan Michelini and Calvin Smith and Hoang Tran and Engel Nyst and Rohit Malhotra and Xuhui Zhou and Valerie Chen and Robert Brennan and Graham Neubig},
      year={2025},
      eprint={2511.03690},
      archivePrefix={arXiv},
      primaryClass={cs.SE},
      url={https://arxiv.org/abs/2511.03690}, 
}
```
<hr>

### 기여자 여러분께 감사드립니다

[![Contributors](https://assets.openhands.dev/readme/openhands-software-agent-sdk-contributors.svg)](https://github.com/OpenHands/software-agent-sdk/graphs/contributors)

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
