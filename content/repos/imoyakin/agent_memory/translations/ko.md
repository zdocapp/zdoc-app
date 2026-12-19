# Agent Memory

Agent Memory는 코딩 에이전트를 위한 로컬 우선 메모리 시스템입니다. 메모리 데이터베이스를 호스팅 서비스로 전송하지 않고도 컨텍스트 초기화, 새 세션, 서로 다른 작업일을 거쳐 유지되는 지속적인 프로젝트 메모리를 에이전트에 제공합니다.

프로젝트 규칙, 의사결정, 알려진 실패 사례, 사용자 선호도, 환경 정보, 조사 결론을 에이전트가 기억하고 향후 작업 전에 해당 컨텍스트를 검색하도록 하고 싶을 때 사용하세요.

## 주요 기능

- 내용, 요약, 키, 태그, 출처, 신뢰도, 신뢰성 메타데이터 및 임베딩 상태가 포함된 구조화된 레코드로 영구 메모리를 저장합니다.
- 정확 일치 검색과 벡터 검색을 결합해 메모리를 탐색하며, 에이전트가 현재 저장소의 실제 상태와 대조해야 하는 참고용 결과를 반환합니다.
- 프로젝트 루트당 하나의 상주 서비스를 실행하여 임베딩 작업, Qdrant, IPC 상태 및 로컬 프로세스 탐색을 감독합니다.
- 기본적으로 로컬 Qdrant 스토리지를 사용합니다. Docker가 필요하지 않습니다.
- 안정적인 `bin/agent-memory` 진입점을 갖춘 Codex 스킬로 설치됩니다.
- 향후 에이전트가 현재 저장소의 메모리를 탐색, 검색 및 기록하는 방법을 알 수 있도록 관리형 `AGENTS.md` 블록을 삽입합니다.
- 시각적 검사를 위한 로컬 게이트웨이와 Qdrant 대시보드 프록시를 제공합니다.
- GitHub Releases의 바이너리 설치 또는 Cargo를 통한 로컬 소스 빌드를 지원합니다.

메모리는 참고용입니다. 현재 사용자 지시, 최신 저장소 내용, 공식 문서 및 최신 도구 출력이 항상 저장된 메모리보다 우선합니다.

## 설치

이 저장소를 스킬 디렉터리로 클론합니다:

```bash
git clone https://github.com/imoyakin/agent_memory ~/.codex/skills/agent-memory
~/.codex/skills/agent-memory/scripts/install-agent-memory.sh
```

설치 스크립트는 두 가지 모드를 제공합니다:

- 바이너리 설치는 GitHub Releases에서 `agent-memory-<platform>`을 `bin/`으로 다운로드합니다.
- 소스 설치는 이 체크아웃을 Cargo로 로컬 빌드합니다.

두 모드 모두 다음 경로로 수렴합니다:

```bash
~/.codex/skills/agent-memory/bin/agent-memory
```

선택한 모드, 릴리스 태그, 플랫폼 및 주간 업데이트 확인 시각은 `bin/install-state.json`에 저장됩니다. 이 파일은 로컬 런타임 메타데이터이며 커밋되지 않습니다.

스킬을 설치하거나 업데이트한 후에는 업데이트된 `SKILL.md`가 로드되도록 Codex를 재시작하세요.

## 프로젝트 초기화

메모리를 적용할 저장소에서 설정을 실행합니다:

```bash
agent-memory setup
```

생성된 `memory.yaml`을 편집해 임베딩 제공자, 모델, 차원 수 및 엔드포인트를 지정합니다. 그런 다음 런타임 상태를 초기화하고 감독 서비스를 시작합니다:

```bash
agent-memory init --start-service
```

기본적으로 설정은 `.agents/agent_memory/memory.yaml`을 작성하고 해당 경로를 관리형 `AGENTS.md` 블록에 기록합니다. 탐색은 다음 순서를 확인합니다:

1. `AGENTS.md` 메모리 설정 포인터
2. `memory.yaml`
3. `.memory/memory.yaml`
4. `.agents/agent_memory/memory.yaml`

설정을 다른 지원 경로에 두려면 `--config`를 사용하세요. 공유 예제로 `assets/memory.example.yaml`을 커밋하고, 프로젝트가 의도적으로 공유하려는 경우가 아니라면 실제 `memory.yaml` 파일은 로컬에 유지하세요.

## 일상 에이전트 워크플로

활성 설정 탐색:

```bash
agent-memory --agent memory discover
```

이력에 민감한 작업 전 검색:

```bash
agent-memory --agent memory search "release packaging qdrant ownership"
```

근거가 뒷받침된 발견 후 영구 메모리 추가:

```bash
agent-memory --agent memory add \
  --content "Prefer repo truth over stale memory when answering code questions." \
  --type preference \
  --source-kind user \
  --source-ref "user instruction" \
  --keys "repo truth,stale memory,user preference" \
  --confidence 0.95
```

대기 중인 레코드 임베딩:

```bash
agent-memory --agent service worker --once
```

기본 출력은 사람이 읽기 쉬운 형식입니다. 에이전트, 스크립트, 테스트 및 연동 도구는 터미널 표를 스크래핑하지 말고 `--agent`를 전달해 JSON을 파싱해야 합니다.

## 런타임 모델

`--root` 또는 `memory_root`가 다른 위치를 가리키지 않는 한 런타임 상태는 프로젝트 루트에 로컬로 저장됩니다:

- `.memory/config.json`은 정규화된 런타임 설정을 저장합니다.
- `.memory/service.json`, `.memory/service.lock`, `.memory/service.log`는 상주 서비스를 추적합니다.
- `.memory/qdrant/<project>-<storage.instance_uuid>/`는 로컬 Qdrant 데이터를 저장합니다.
- `.memory/qdrant-server.json` 및 `.memory/qdrant-server.log`는 서비스가 소유한 Qdrant 프로세스를 추적합니다.

레코드는 설정된 벡터 데이터베이스에만 존재합니다. 실시간 JSONL, SQLite 또는 임시 파일 데이터베이스는 없습니다. 새 레코드는 `embedding_status: pending`으로 삽입되며, 워커가 동일한 포인트를 `embedding`, `embedded` 또는 `failed`로 업데이트합니다.

Qdrant는 상주 `agent-memory` 서비스에 의해서만 시작됩니다. 설정된 엔드포인트가 이 루트의 서비스 하위 프로세스가 아닌 Qdrant 프로세스에 의해 이미 점유되어 있다면, 잘못된 데이터베이스를 조용히 재사용하지 않고 시작에 실패합니다.

## 서비스 및 UI

상주 서비스 시작 또는 재사용:

```bash
agent-memory service start
agent-memory service status
```

로컬 Agent Memory 프로세스 목록 조회:

```bash
agent-memory ps
```

Agent Memory 게이트웨이를 통해 로컬 Qdrant 대시보드 열기:

```bash
agent-memory service ui start
```

반환되는 URL은 다음과 같습니다:

```text
http://127.0.0.1:19531/view/<root_hash>/dashboard
```

게이트웨이는 SSH로 명시적으로 포워딩된 원격 게이트웨이도 연결할 수 있습니다:

```bash
ssh -L 19532:127.0.0.1:19531 user@host
agent-memory gateway attach --name workbox --url http://127.0.0.1:19532 --token <token>
agent-memory gateway remotes
```

Agent Memory는 SSH 터널을 생성하지 않으며 원격 호스트로부터의 콜백을 시작하지도 않습니다.

## 업데이트

스킬 루트에서 주간 릴리스 확인을 실행합니다:

```bash
scripts/install-agent-memory.sh --check-updates
```

바이너리 설치는 `bin/agent-memory`를 교체하고 릴리스에 패키징된 스킬 파일을 갱신하여 조용히 업데이트됩니다. 소스 설치는 조용히 재빌드하지 않으며, Cargo 재빌드에 시간이 걸릴 수 있으므로 스크립트가 에이전트에게 사용자에게 업데이트 여부를 묻도록 안내합니다.

업데이트 확인 및 릴리스 패키지 갱신은 대상 저장소의 `memory.yaml`, `.memory/`, `.agents/agent_memory/` 설정을 덮어쓰지 않습니다.

## 릴리스

GitHub Releases는 버전 태그로부터 CI가 자동 생성합니다:

```bash
git tag v0.1.0
git push origin v0.1.0
```

릴리스 워크플로는 다음 항목을 빌드하고 업로드합니다:

- `agent-memory-darwin-arm64`
- `agent-memory-darwin-x64`
- `agent-memory-linux-x64`
- `agent-memory-windows-x64.exe`
- 대응하는 `.sha256` 파일
- `agent-memory-skill.tar.gz`
- `agent-memory-skill.tar.gz.sha256`

릴리스 스킬 패키지에는 스킬 텍스트, 설치 스크립트, Rust 소스, 에셋, 레퍼런스 및 설계 문서가 포함됩니다. 로컬의 `memory.yaml`, `.memory/`, `.agents/`, `bin/` 런타임 상태는 포함되지 않습니다.

릴리스 바이너리는 이 저장소의 Cargo 릴리스 프로필을 사용하며, `opt-level = "z"`, LTO, 단일 코드 생성 유닛, 심볼 제거 및 `panic = "abort"`로 작은 패키지 크기를 우선합니다.

## 설정

기본 로컬 Ollama 임베딩 설정:

```yaml
embedding:
  provider: ollama
  model: qwen3-embedding:8b
  dim: 4096
  endpoint: http://localhost:11434
```

OpenAI 호환 임베딩:

```yaml
embedding:
  provider: openai
  model: text-embedding-3-small
  dim: 1536
  endpoint: https://api.openai.com/v1/embeddings
```

OpenAI 호환 제공자의 경우 `OPENAI_API_KEY`와 같은 환경 변수를 통해 자격 증명을 전달하세요. `memory.yaml`에 API 키를 저장하지 마세요.

전체 설정 규약은 `references/configuration.md`를 참고하세요.

## 제거

프로젝트 연동 제거:

```bash
~/.codex/skills/agent-memory/scripts/uninstall-agent-memory.sh --project-root <repo>
```

제거 스크립트는 Agent Memory가 생성한 정확한 관리형 AGENTS 블록만 제거합니다. 사용자가 해당 마커 블록을 편집했다면 제거 시 그대로 유지합니다.

## 다국어 README

zdoc은 현재 GitHub README를 여러 언어로 번역하고 최신 상태로 유지하는 무료 도구로 소개되고 있습니다:

```text
https://www.zdoc.app/en/imoyakin/agent_memory
```

이 저장소에서 zdoc이 무료로 유지되는 동안 공개 다국어 README 진입점으로 사용하세요. 유료 요건이 도입되거나 이 저장소에 대한 지원이 중단되면 영문 README를 기준 원본으로 유지하고 저장소에서 직접 관리하는 Markdown 파일로 번역을 게시하세요.
