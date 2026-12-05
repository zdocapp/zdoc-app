<a name="readme-top"></a>

<div align="center">
  <img src="https://assets.openhands.dev/logo-whitebackground.png" alt="OpenHands logo" width="340">
  <h1 align="center" style="border-bottom: none">Agent Canvas</h1>
  <p align="center">
    <strong>코딩 에이전트와 자동화를 위한 셀프 호스팅 개발자 컨트롤 센터.</strong>
  </p>
  <p align="center">
    로컬, 원격, 클라우드 백엔드 전반에서 OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode 또는 모든 ACP 호환 에이전트를 실행하세요.
  </p>
</div>
<div align="center">
  <a href="https://github.com/OpenHands/OpenHands/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/OpenHands/OpenHands/ci.yml?branch=main&style=for-the-badge" alt="CI status"></a>
  <a href="https://www.npmjs.com/package/@openhands/agent-canvas"><img src="https://img.shields.io/npm/v/%40openhands%2Fagent-canvas?style=for-the-badge&logo=npm" alt="npm version"></a>
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/backends"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Documentation"></a>
  <a href="https://go.openhands.dev/slack"><img src="https://img.shields.io/badge/Slack-Join%20the%20community-611f69?logo=slack&logoColor=white&style=for-the-badge" alt="Join us on Slack"></a>
</div>
<div align="center">
  <a href="#quickstart">빠른 시작</a> |
  <a href="./docs/README.md">문서</a> |
  <a href="./docs/SELF_HOSTING.md">셀프 호스팅</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents">ACP 에이전트</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations">자동화</a> |
  <a href="https://go.openhands.dev/slack">Slack</a>
</div>
<p align="center">
  <img src="https://assets.openhands.dev/screenshot/automation-preview.png" alt="Agent Canvas 자동화 미리보기" width="100%">
</p>
<hr>

OpenHands Agent Canvas는 코딩 에이전트를 셀프 호스팅 방식의 상시 가동 엔지니어링 팀으로 만들어 줍니다. 대화를 시작하고 Slack에 보고서를 게시하거나 GitHub 이슈를 자동으로 작업 단위로 분해하는 등 일상적인 작업을 자동화할 수 있는 개발자 컨트롤 센터입니다.

기본적으로는 로컬 머신에서 실행되지만 Docker 컨테이너, VM 또는 사내 인프라에서 실행되는 여러 “에이전트 백엔드”에 연결할 수 있습니다. 원한다면 OpenHands Cloud 또는 OpenHands Enterprise 인프라에서 에이전트를 실행할 수도 있습니다.

Agent Canvas는 오픈소스 OpenHands 에이전트를 기본으로 실행하며, Claude Code, Codex, Gemini CLI, Pi, OpenCode 같은 서드파티 에이전트도 함께 사용할 수 있습니다.

|                                                                                                                      |                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [**원하는 방식으로 셀프 호스팅**](https://docs.openhands.dev/openhands/usage/agent-canvas/backend-setup/vm)          | 로컬, Docker, VM 등 Agent Server 백엔드를 실행할 수 있는 모든 환경에서 에이전트 실행                                                     |
| [**다양한 백엔드 간 자유로운 전환**](https://docs.openhands.dev/openhands/usage/agent-canvas/backends)               | 흐름을 끊지 않고 로컬, 원격, 클라우드 에이전트 사이를 전환                                                                               |
| [**자동화 생성**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)                      | Slack, GitHub, Linear 등과 연동되는 자동화 및 워크플로우를 구축하고 일정 또는 웹훅 이벤트로 실행                                         |
| [**사용 중인 도구와 통합**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)            | Slack, GitHub, Notion 등 서드파티 서비스와 자동화를 연결하여 워크플로우 자동화                                                           |
| [**원하는 모델 직접 사용**](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles)           | 모든 LLM과 함께 사용 가능                                                                                                                |
| [**모든 에이전트와 함께 사용**](https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents)                  | OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode 또는 Agent-Client Protocol(ACP)을 지원하는 모든 에이전트와 함께 사용 가능.           |

질문이나 피드백이 있다면 GitHub 이슈를 열거나 [Slack의 #proj-agent-canvas 채널](https://openhands.dev/joinslack)에 참여해 주세요.

## 빠른 시작

노트북, Mac Mini 같은 전용 머신, 클라우드 서버 등 원하는 어떤 머신에도 OpenHands를 설치해 에이전트를 실행할 수 있습니다.

OpenHands를 가장 강력하게 활용하는 방법은 클라우드 서버에서 실행하는 것입니다. 노트북을 닫아 두어도 에이전트가 계속 동작하며, Slack, GitHub, Datadog 같은 서드파티 서비스를 통해 에이전트를 쉽게 트리거할 수 있습니다. 특히 보안 강화에 관한 자세한 내용은 [SELF_HOSTING.md](docs/SELF_HOSTING.md)를 참고하세요.

특히 _여러 서로 다른 환경_에서 백엔드를 실행하고 동일한 Agent Canvas 프론트엔드에서 전환하며 사용할 수 있습니다. 예를 들어 코드 리뷰와 의존성 업데이트를 담당하는 Agent Server는 팀과 공유하면서, 개인용 에이전트는 노트북에서 실행할 수 있습니다.

### 옵션 1: 샌드박스 없이 실행

> [!WARNING]
> 설치한 머신에서 agent-server가 직접 실행되므로 에이전트가 파일 시스템 전체에 접근할 수 있습니다!

**사전 요구 사항**: [Node.js](https://nodejs.org/) 24 이상, `uv`

```sh
npm install -g @openhands/agent-canvas
agent-canvas
```

`agent-canvas` 명령은 기본적으로 전체 로컬 스택을 시작합니다. 구성 요소를 따로 실행하고 싶다면 다음과 같이 나눌 수 있습니다:

```sh
agent-canvas --frontend-only  # static frontend + ingress only
agent-canvas --backend-only   # agent server + automation backend + ingress only
```

시작 요약에 `Main UI: http://localhost:8000/`이 표시되면 [http://localhost:8000](http://localhost:8000)을 엽니다.

### 옵션 2: Docker 샌드박스로 실행

macOS/Windows에서는 Docker Desktop을, Linux에서는 Docker Engine 또는 Docker Desktop을 설치하세요.
Windows 사용자는 [PowerShell 빠른 시작](./README.windows.md)을 참고할 수 있습니다.

아래 단계는 macOS와 Linux 기준입니다. 이름 지정 Docker 볼륨이 설정, 시크릿, 대화를 저장하며 프로젝트는 `/projects`에 마운트됩니다.

**1. 워크스페이스 준비**

```sh
export PROJECTS_PATH="$HOME/projects"  # directory containing your project folders
mkdir -p "$PROJECTS_PATH"
```

**Linux Docker Engine**에서는 컨테이너 내부의 uid 10001이 워크스페이스와 기존 파일을 읽고 쓸 수 있어야 합니다. 시스템에 맞는 소유권이나 ACL로 해당 사용자에게 접근 권한을 부여하세요. 모든 로컬 사용자와 공유해도 무방한 전용 워크스페이스라면 다음 방법도 사용할 수 있습니다:

```sh
find "$PROJECTS_PATH" -type d -exec chmod a+rwX {} +
find "$PROJECTS_PATH" -type f -exec chmod a+rw {} +
```

이 명령들은 호스트의 모든 사용자에게 워크스페이스 접근 권한을 부여합니다. `~/.openhands` 및 기타 민감한 데이터와 분리해 두세요. macOS/Windows의 Docker Desktop은 바인드 마운트 권한을 자동으로 처리하므로 보통 이 명령이 필요하지 않습니다.

**2. Agent Canvas 시작**

```sh
docker run -it --rm \
  -p 127.0.0.1:8000:8000 \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -v openhands-state:/home/openhands/.openhands \
  -v "${PROJECTS_PATH}:/projects" \
  ghcr.io/openhands/agent-canvas:1.49.0 # x-release-please-version
```

[http://localhost:8000/canvas](http://localhost:8000/canvas)를 엽니다. 컨테이너를 제거해도 상태를 유지하려면 `openhands-state`를 재사용하세요. 새 볼륨에는 기존 `~/.openhands` 데이터가 포함되지 않으므로 `docker volume inspect openhands-state`로 확인하거나 백업하세요.

<details>
<summary>Linux 권한 문제 해결 및 기존 상태 사용</summary>

시작 시 `Permission denied`가 표시되면 오류에 명시된 경로의 접근 권한을 확인하세요. SELinux 호스트에서는 바인드 마운트에 `:z` 또는 `:Z` 레이블이 필요한지 확인하세요. 이름 지정 볼륨 대신 기존 `~/.openhands` 상태를 바인드 마운트하는 경우 uid 10001이 해당 디렉터리, 기존 키 파일 및 자동화 데이터베이스에 접근할 수 있어야 합니다. 키는 비공개로 유지하면서 소유권이나 ACL로 접근 권한을 부여하세요. 상태 디렉터리를 모든 사용자가 쓸 수 있게 만들면 다른 로컬 사용자가 세션 키를 교체할 수 있으므로 재귀적인 전체 쓰기 권한은 사용하지 마세요.

기본 컨테이너 사용자를 유지하세요. 사용자를 재정의하면 브라우저 구성 디렉터리에 접근하지 못할 수 있습니다. 사용자를 재정의하는 경우 쓰기 가능한 `XDG_CONFIG_HOME`을 구성하고 상태 및 워크스페이스 마운트에 접근 가능한지 확인하세요.

</details>

> [!NOTE]
> Agent Server가 약 30초 동안 `/alive` 체크에 응답하지 않으면 엔트리포인트가 종료 코드 1로 컨테이너를 중지합니다. 이를 통해 모든 요청에 502를 반환하는 컨테이너가 방치되지 않고 장애나 멈춤을 명확히 확인할 수 있습니다.
> 자동 복구를 위해서는 재시작 정책이 필요합니다. `--rm` 대신 `--restart unless-stopped`를 사용하거나 Docker Compose에서 `restart: unless-stopped`를 설정하세요.

에이전트는 `PROJECTS_PATH` 아래의 모든 프로젝트에 접근할 수 있습니다.

컨테이너 로그에 `All services started`가 표시되면 OpenHands가 준비된 것입니다. [http://localhost:8000/canvas](http://localhost:8000/canvas)를 엽니다.

### 옵션 3: 여러 Docker 샌드박스로 실행

새 대화마다 자체 Agent Server와 도구를 갖춘 개별 Docker 컨테이너에서 실행합니다. 여러 에이전트를 동시에 실행할 때 유용합니다. Canvas와 외부 Agent Server는 호스트에서 실행되며 대화 요청을 각 컨테이너로 라우팅합니다.

**사전 요구 사항**: Node.js 24 이상, `uv`, 실행 중인 Docker Desktop(macOS) 또는 Docker Engine/Desktop(Linux). Canvas를 시작하는 사용자가 `docker` 명령을 실행할 수 있어야 합니다.

**macOS / Linux:**

```sh
npm install -g @openhands/agent-canvas
OH_CONVERSATION_RUNTIME=docker agent-canvas
```

[http://localhost:8000](http://localhost:8000)을 열고 새 대화를 시작하세요. 기존 로컬 대화는 변환되지 않습니다. 각 컨테이너는 해당 대화의 워크스페이스와 영구 상태를 마운트하므로 컨테이너가 교체되어도 워크스페이스 파일과 대화 기록이 유지됩니다. 동일한 호스트 워크스페이스를 사용하는 대화들은 해당 파일을 계속 공유하므로 편집 충돌을 피하려면 별도의 디렉터리나 worktree를 선택하세요.

이 설정은 대화 실행을 격리하며, Canvas 전체나 자동화 서비스를 샌드박스로 옮기지는 않습니다. Windows의 경우 [README.windows.md](./README.windows.md#option-3-with-multiple-docker-sandboxes-wsl-2)를 참고하세요.

### 옵션 4: 소스에서 실행

> [!WARNING]
> 설치한 머신에서 agent-server가 직접 실행되므로 에이전트가 파일 시스템 전체에 접근할 수 있습니다!

**사전 요구 사항**: [Node.js](https://nodejs.org/) 24 이상, npm 11.12.1(저장소 고정 버전), `uv`(`uvx`로 agent server 실행용)

의존성을 해결하기 전에 `npm --version`을 확인하세요. 7일 릴리스 경과 필터(`npm install --min-release-age=7`)에는 npm >=11.10이 필요하며 이전 버전에서는 적용되지 않습니다. 커밋된 lockfile을 그대로 재현하려면 `npm ci`를 사용하세요. 이 npm 요구 사항은 기여자의 의존성 해결을 위한 것이며 배포된 Canvas 패키지 설치에는 필요하지 않습니다.

```sh
git clone https://github.com/OpenHands/OpenHands.git
cd OpenHands
npm ci
npm run dev
```

시작 요약에 `Main UI: http://localhost:8000/`이 표시되면 [http://localhost:8000](http://localhost:8000)을 엽니다.

---

### 다음 단계

1. [초기 설정 가이드](https://docs.openhands.dev/openhands/usage/agent-canvas/first-time-setup)를 따라 에이전트를 선택하고 백엔드를 확인한 뒤 LLM을 구성해 작업을 시작하세요.
2. 필요에 따라 [추가 LLM 프로필을 구성](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles)하거나 원격 Agent Server, OpenHands Cloud 같은 [다른 백엔드를 추가](https://docs.openhands.dev/openhands/usage/agent-canvas/backends)할 수 있습니다.

로컬 리스너(`npx` / `npm run dev`)는 자동 주입된 세션 키가 네트워크의 다른 머신에 노출되지 않도록 **루프백 전용**(`127.0.0.1`)으로 바인딩됩니다. 모든 인터페이스에서 수신하려면 `--host 0.0.0.0`을 전달하거나 `OH_BIND_HOST`를 설정하세요. 이 경우 세션 키는 자동 주입되지 **않으며** UI는 `--public`과 동일한 API 키 입력 화면을 표시합니다. 루프백 리스너는 루프백 `Host` 및 `Origin` 이름에만 응답합니다(DNS 리바인딩 보호). 공개 호스트 이름을 전달하는 ngrok이나 리버스 프록시를 통해 접근하려면 해당 호스트 이름을 `OH_ALLOWED_HOSTS`에 쉼표로 구분해 지정하세요(예: `OH_ALLOWED_HOSTS=abc.ngrok.app`).

Docker는 포트 게시가 작동하도록 모든 컨테이너 인터페이스에서 수신하지만 기본적으로 HTML에 세션 키를 주입하지 않습니다. 위 빠른 시작은 호스트 포트를 `127.0.0.1`에만 게시하면서 명시적으로 주입을 활성화합니다. Docker를 LAN이나 공개 인터페이스에 게시하는 경우 `AGENT_CANVAS_ALLOW_LAN_SESSION_KEY`를 생략하고 UI에서 API 키를 입력하세요. `LOCAL_BACKEND_API_KEY`를 강력한 값으로 설정하거나 `docker exec <container> sh -c 'cat "$STATE_DIR/api-key.txt"'`로 생성된 값을 확인하세요. 인터넷에 노출되는 설치는 [셀프 호스팅 가이드](./docs/SELF_HOSTING.md)를 따르세요.

# 아키텍처

Agent Canvas는 단일 머신에서 여러 에이전트를 실행하기 위한 REST API인 [OpenHands Agent Server](https://github.com/OpenHands/software-agent-sdk/tree/main/openhands-agent-server/openhands/agent_server)로 구동됩니다. 각 Agent Server는 단일 호스트/포트에서 실행되며, Agent Canvas는 여러 Agent Server에 연결해 손쉽게 전환할 수 있습니다.

Agent Server는 어디서든 실행할 수 있습니다:

- 노트북에서 직접 실행(주의 필요!)
- Mac Mini 같은 전용 머신
- 클라우드 가상 머신
- OpenHands Cloud 내부(상용 서비스)

Agent Server는 일정이나 이벤트에 따라 에이전트를 실행할 수 있게 해 주는 [Automation Server](https://github.com/OpenHands/automation)와 자주 함께 사용됩니다.

<img width="1456" height="1258" alt="image" src="https://github.com/user-attachments/assets/cb6de6f5-ac30-4d04-a76a-b5c259f0c163" />

### 저장소 경계

Agent Canvas는 다중 저장소로 구성된 OpenHands 시스템의 일부입니다. 변경 사항은 해당 동작을 담당하는 저장소에 반영해야 합니다:

| 저장소                                                                            | 역할                                                                                                      |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands)                   | Agent Canvas 프론트엔드, 사용자 컨트롤 센터, 백엔드 선택 및 로컬 스택 오케스트레이션.                     |
| [`OpenHands/software-agent-sdk`](https://github.com/OpenHands/software-agent-sdk) | Python SDK, Agent Server, 에이전트, 도구, 대화, 워크스페이스, 이벤트 및 표준 서버 API.                    |
| [`OpenHands/typescript-client`](https://github.com/OpenHands/typescript-client)   | Agent Server API용 브라우저 호환 TypeScript 클라이언트.                                                   |
| [`OpenHands/automation`](https://github.com/OpenHands/automation)                 | 자동화 정의, 스케줄링, 웹훅, 실행 이력 및 디스패치.                                                       |

Agent Server API는 SDK에서 구현하며 Agent Canvas가 TypeScript 클라이언트를 통해 소비합니다. 자동화 서비스는 작업 실행 시점을 결정해 대화를 Agent Server/SDK로 전달하고, 실제 실행 내용은 Agent Server/SDK가 결정합니다. 기여자별 경계 및 필수 커스텀 코드 리뷰 가이드는 [`AGENTS.md`](./AGENTS.md)를 참고하세요.

## 추가 문서

- [문서 색인](./docs/README.md)
- [아키텍처 개요](./docs/architecture.md)
- [개발 가이드](./docs/DEVELOPMENT.md) — [호스트 앱에 Canvas 컴포넌트 임베딩하기](./docs/DEVELOPMENT.md#css-isolation-and-host-app-customization) 포함(컴포넌트 임포트 옆에서 `@openhands/agent-canvas/styles.css`를 한 번 로드)
- [셀프 호스팅 가이드](./docs/SELF_HOSTING.md)
