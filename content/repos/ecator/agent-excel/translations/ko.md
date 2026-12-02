[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/agent-excel/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/agent-excel/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/agent-excel)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/agent-excel)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/agent-excel)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/agent-excel) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/agent-excel)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/agent-excel)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/agent-excel)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/agent-excel)


# AgentExcel

AI 에이전트를 위해 특별히 설계된, RESTful API를 통해 Microsoft Excel을 제어하는 로컬 HTTP API 서비스 및 경량 CLI 클라이언트입니다.

아키텍처는 다음과 같습니다:

```mermaid
graph LR
    A[Agent]
    
    subgraph Daemon ["AgentExcel Daemon Process"]
        B[Daemon HTTP Service]
        C[Excel COM Interop Layer]
        B --> C
    end

    subgraph Excel ["Excel Process (excel.exe)"]
        D[Excel COM Server]
    end

    A -->|HTTP Request| B
    B -->|HTTP Response| A

    C -->|COM / RPC| D
```

## 설계 철학: 보는 것이 곧 AI가 보는 것 (What You See Is What AI Sees)

AgentExcel은 실시간 스프레드시트에서 인간과 AI가 매끄럽게 실시간 협업한다는 원칙을 기반으로 구축되었습니다:

- **공유 Excel 인스턴스**: AI가 사용자가 작업 중인 바로 그 Excel 프로세스와 활성 통합 문서 내에서 직접 작동하므로, 분리된 백그라운드 복사본이나 파일 동기화 문제가 발생하지 않습니다.
- **시각적 투명성 (`Visible = true`)**: 의도적으로 `Visible = true` 상태로 작동하여 AI가 Excel에서 수행하는 모든 작업을 실시간으로 시각적으로 확인할 수 있습니다. 이를 통해 완전한 투명성과 즉각적인 피드백을 제공하며, 언제든지 자연스럽게 개입하거나 제어권을 넘겨받을 수 있습니다.

## 설치

[use-agent-excel.zip](https://github.com/ecator/agent-excel/releases/latest)을 다운로드하여 에이전트의 skills 폴더(예: `.agents/skills`)에 압축을 해제하세요.
설치 후 에이전트에게 다음과 같이 질문할 수 있습니다:
```
What workbooks are currently open?
```

## 핵심 기능

- **고빈도 제어**: AI 에이전트가 현재 사용자가 열어 작업 중인 Excel 시트를 매우 빠른 속도로 읽고 쓸 수 있게 합니다.
- **클라이언트-데몬 아키텍처**:
  - **데몬**: Excel COM 객체 핸들을 장기간 유지하며 로컬 HTTP 엔드포인트를 노출하는 상주 백그라운드 서비스입니다.
  - **클라이언트**: 데몬을 시작, 중지하거나 상태를 확인하는 경량 CLI 트리거입니다.
- **COM 안전성**: 기존 Excel 인스턴스에 연결하고 메모리 누수나 좀비 프로세스를 방지하는 데 중점을 둡니다.
- **비활성 시 해제**: 5분간 비활성 상태(Excel 요청 없음)가 지속되면 Excel COM 인스턴스를 자동으로 해제합니다. 해제 전 열려 있는 통합 문서가 없으면 Excel 프로세스도 종료합니다. 이를 통해 백그라운드에서 좀비 Excel 프로세스가 무한정 실행되며 시스템 종료를 막는 현상을 방지합니다.

## 기술 스택

- **언어/프레임워크**: C# 13 / .NET 10 (Windows 플랫폼 전용)
- **프레임워크**: ASP.NET Core Minimal APIs
- **종속성**: Microsoft Office Excel COM Interop

## 빠른 시작

### CLI 수명 주기 관리

**서비스 시작** (백그라운드에서 데몬을 조용히 실행):
```powershell
AgentExcel.exe start
```

**상태 확인**:
```powershell
AgentExcel.exe status
```

**서비스 중지**:
```powershell
AgentExcel.exe stop
```

**API 문서 보기**:
```powershell
AgentExcel.exe api
```
> API 사용에 대한 자세한 내용은 [SKILL.md](skills/use-agent-excel/SKILL.md)를 참조하세요.

## 개발자 가이드

자세한 지침, 코드 스타일 표준 및 COM 메모리 관리 규칙은 [AGENTS.md](AGENTS.md)를 참조하세요.

### 개발 스크립트

이 프로젝트는 일반적인 개발 작업을 자동화하기 위해 `scripts/` 디렉터리에 PowerShell 스크립트를 제공합니다:

*   **`build.ps1`**: 파일 잠금을 방지하기 위해 실행 중인 백그라운드 데몬을 중지한 후 솔루션을 빌드합니다.
*   **`cli.ps1`**: `AgentExcel.exe` CLI 명령을 실행하기 위한 래퍼입니다. 소스 파일이 업데이트된 경우 프로젝트를 자동으로 다시 빌드합니다.
*   **`format.ps1`**: `dotnet format`을 사용하여 C# 소스 파일의 서식을 지정합니다.
*   **`publish.ps1`**: `skills/use-agent-excel/bin/` 아래에 자체 포함된 단일 파일 실행 파일로 프로젝트를 게시합니다.
*   **`start.ps1`**: CLI 래퍼를 통해 포트 `4869`에서 데몬 서버를 시작합니다.
*   **`stop.ps1`**: 실행 중인 데몬 서버를 정상적으로 중지합니다.
*   **`test.ps1`**: Microsoft Excel이 실행 중인지 확인(필요 시 실행)하고 `dotnet test`로 단위/통합 테스트를 실행합니다. 추가 인수(예: `--filter`)를 전달할 수 있습니다.
*   **`version.ps1 <version>`**: `AgentExcel.csproj`와 스킬 매니페스트 `SKILL.md`의 버전 번호를 업데이트합니다.

### 새 버전 릴리스

AgentExcel의 새 버전을 릴리스하려면 다음 단계를 따르세요:

1.  버전 관리 스크립트를 사용하여 저장소 전체의 버전 번호를 업데이트합니다:
```powershell
.\scripts\version.ps1 x.y.z
```
2.  스킬 폴더에 게시합니다:
```powershell
.\scripts\publish.ps1
```
3.  변경 사항을 스테이징합니다:
```powershell
git add .
```
4.  변경 사항을 커밋합니다(예: Conventional Commit 메시지 사용):
```powershell
git commit -m "chore: bump version to x.y.z"
```
5.  새 버전에 대한 Git 태그를 생성합니다:
```powershell
git tag vx.y.z
```
6.  커밋과 태그를 원격 저장소에 푸시합니다:
```powershell
git push
git push --tags
```
