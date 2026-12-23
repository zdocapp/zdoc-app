# Passenger

**디버거, 프로파일러, Hot Reload 내장.** C# 및 .NET을 위한 무료 IDE입니다. 어느 중단 지점에서든 그곳에 이르게 한 호출들을 거슬러 올라가며 확인하고, 각 줄의 값을 읽고, 실행 중에 코드를 수정하며, 시간과 메모리가 어디에 쓰이는지 살펴보고, 데이터베이스를 쿼리 및 편집하고, 입력하는 동안 XAML이 어떻게 구성되는지 확인하며, compose 파일이나 Aspire 앱의 모든 서비스를 디버깅할 수 있습니다. 코딩 에이전트도 이 모든 기능을 활용할 수 있습니다. .NET 11 기반으로 구축되어 C# 15를 이해하고 런타임 async를 작성된 그대로 스텝 실행합니다([.NET 11](#net-11-and-c-15)). MIT 라이선스의 무료 오픈 소스로 Windows, macOS, Linux를 지원하며([설치](#installing)), 영어 외에 10개 언어를 제공합니다([사용 언어](#in-your-language)).

<p align="center">
  <a href="https://passenger-ide.net">웹사이트</a> •
  <a href="https://passenger-ide.net/#download">다운로드</a> •
  <a href="docs/release-notes/0.5.8.md">0.5.8 새 기능</a> •
  <a href="#what-it-does">주요 기능</a> •
  <a href="#installing">설치</a> •
  <a href="#your-coding-agent-using-the-ide-as-you-do">코딩 에이전트</a> •
  <a href="#building">빌드</a> •
  <a href="CONTRIBUTING.md">기여하기</a>
</p>

<p align="center">
  <a href="https://www.star-history.com/zaneris/passenger">
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank"><img alt="Star History: GitHub 상위 저장소, 글로벌 순위" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank&theme=dark"></picture>
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending"><img alt="Star History: 오늘의 GitHub 트렌딩 저장소" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending&theme=dark"></picture>
  </a>
</p>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/step-back-light.webp">
  <img src="site/images/step-back-dark.webp" alt="C# 메서드의 처리되지 않은 예외에서 중단된 Passenger: 예외를 발생시킨 줄 아래에 메시지, 예외를 발생시킨 호출로 되돌아가기 및 스택 추적이 담긴 예외 카드가 있고, 그 아래 Debug 창의 타임라인에는 프레임 및 값 옆에 기록된 세 번의 메서드 호출과 인수·결과가 표시되어 있습니다">
</picture>

이와 같은 도구는 보통 유료 IDE나 애드온에서 제공됩니다. Passenger에서는 이러한 기능이 IDE 자체에 포함되어 있으며, MIT 라이선스의 무료 오픈 소스로 업무용과 개인 프로젝트 모두에서 계정, 라이선스 키, 텔레메트리 없이 사용할 수 있습니다:

- **첫 세션부터 활성화된 스텝 백 디버깅:** 디버깅하는 모든 프로그램은 실행되는 동안 기록되므로, 처리되지 않은 예외를 포함한 어떤 중단 지점에서든 그곳에 도달하기까지의 호출과 값을 거슬러 올라가며 확인하고 앞으로 실행되지 않을 코드를 파악할 수 있습니다.
- **Hot Reload 지원 디버거:** 실행 중인 프로그램에 편집 내용을 적용하고, 메서드 반환값, Smart Step Into, 프로그램을 멈추지 않는 스냅샷 포인트, 디컴파일된 라이브러리, 여러 프로그램 동시 디버깅을 지원합니다.
- **CPU 및 메모리 프로파일링:** 호출 트리, 플레임 그래프, 힙 스냅샷 비교를 제공합니다.
- **데이터베이스 도구 DB Deck:** SQLite, PostgreSQL, SQL Server, MySQL, MongoDB, Redis, DynamoDB, Azure 및 AWS 데이터베이스 등을 탐색하고 라이브 스키마 기반 자동 완성으로 쿼리하며 단일 트랜잭션으로 편집할 수 있습니다.
- **디자이너 및 라이브 트리:** Windows에서 Windows Forms가 직접 그리는 Windows Forms 디자이너, 입력 즉시 반영되는 Avalonia·WPF·.NET MAUI XAML 미리 보기, 실행 중인 앱의 Live Visual Tree(WinUI 포함), XAML Hot Reload를 지원합니다.
- **커버리지 및 지속적 테스트:** 테스트 실행이 도달한 줄과 분기를 거터에 표시하고, 편집 내용이 영향을 주는 테스트를 저장 시 자동으로 다시 실행합니다.
- **AI 에이전트가 직접 다룰 수 있는 IDE:** Claude Code, Codex, GitHub Copilot, Antigravity 또는 모든 MCP 에이전트가 Passenger를 통해 빌드, 테스트, 디버깅, 프로파일링을 수행하고 만든 앱이나 게임을 직접 실행해 볼 수 있습니다.
- **SQL이 함께 보이는 실시간 요청 및 EF Core 마이그레이션:** N+1 문제를 표시하고, `dotnet ef`를 중단시킬 원인을 먼저 해결한 뒤 마이그레이션을 실행합니다.
- **컨테이너 및 Aspire 디버깅:** compose 파일, Dockerfile 또는 AppHost의 모든 .NET 서비스를 실행 중인 곳에서 디버깅, 리로드, 프로파일링하고 Aspire 메트릭을 차트로 표시합니다.
- **브라우저에서 디버깅하는 Blazor WebAssembly:** 서버 코드 옆에서 디버깅하며 Hot Reload로 페이지를 유지합니다.
- **이미지가 포함된 실패 테스트:** 실패한 Avalonia 헤드리스 테스트(xUnit v3)는 당시 각 창의 이미지를 함께 제공하며, Unit Tests 창에서 xUnit, NUnit, MSTest, TUnit 및 Godot의 GdUnit4, GUT, GoDotTest를 실행합니다.
- **로컬 기록 및 3방향 병합:** Passenger가 본 모든 파일 버전과 Git 충돌 병합 기능을 제공합니다.
- **C# 및 GDScript 기반 Godot 4 게임:** 게임을 실행, 디버깅, 프로파일링, Hot Reload하며 C#을 씬과 대조 검사하고 GDScript와 셰이더를 Godot과 동일하게 분석하여 실행 중인 게임의 트리와 값을 코드 옆에 표시합니다.

Visual Studio에서 넘어오셨나요? Visual Studio 단축키가 기본값이며, VS Code와 IntelliJ IDEA 단축키는 Rider 키맵 기준으로 설정 한 번이면 전환할 수 있습니다. 2024년 8월 Visual Studio for Mac이 종료된 Mac 환경에서 Passenger는 Apple Silicon 및 Intel Mac 모두에서 네이티브로 실행되는 완전한 .NET IDE입니다.

향후 계획은 진행 중인 릴리스를 포함해 [milestones](https://github.com/Zaneris/passenger/milestones)에서 확인할 수 있습니다. 여기에 실린 이미지는 이 저장소에 포함된 샘플 프로젝트를 시스템의 라이트/다크 테마에 맞춰 표시한 것입니다.

## 주요 기능

### .NET 11 및 C# 15

Passenger는 .NET 11 기반으로 구축되었으며 자체 .NET 11 런타임을 내장해 실행됩니다. 프로젝트는 .NET 8 이상을 대상으로 할 수 있습니다. C# 15를 그대로 이해해 union은 선언 위치에서 색상으로 구분되고 디버거에서 보유 값으로 표시되며, 컬렉션 식의 `with(…)` 인수는 프리뷰 오류 없이 빌드되고, 프로젝트 파일은 `net11.0`과 `LangVersion` 15를 자동 완성합니다. .NET 11 런타임 async로 컴파일된 코드는 작성한 그대로 단계별 실행됩니다. `await`에 대한 Step Over는 어떤 스레드에서 재개되든 메서드의 다음 줄에서 멈추며, Step Out은 대기하던 호출자에서 반환값을 표시하고 멈춥니다. 실시간 메트릭, Requests 창, 에이전트 텔레메트리는 .NET 11 프로그램을 시작 직후부터 읽고(이전 버전은 먼저 몇 초 대기), 메모리 스냅샷은 힙을 읽습니다. Hot Reload에서는 .NET 11 SDK의 브라우저 새로 고침을 통해 디버깅 중인 웹 앱의 열린 페이지가 편집 내용을 따라가며, Migrations 창은 `.config/dotnet-ef.json`의 기본값으로 EF Core 11의 `dotnet ef`를 실행하고, .NET 10과 .NET 11을 대상으로 빌드된 프로젝트는 각 런타임에서 테스트를 실행합니다. SDK가 없는 .NET 11 프로젝트를 열면 Passenger가 필요한 SDK를 알려주고 설치 즉시 인식합니다.

### 디버깅

디버깅하는 모든 프로그램은 별도 설정 없이 실행 중 자동 기록됩니다. 처리되지 않은 예외를 포함한 어떤 중단 지점에서든 Step Back과 Step Forward로 인수, 반환값, 예외와 함께 호출 내역을 탐색할 수 있고, 스레드를 넘나드는 비동기 메서드도 추적되며, Timeline에 현재 메서드의 각 호출이 나열됩니다. 레코더는 프로그램 내부에서 실행되며 아무것도 중단시키지 않고 호출당 약 0.27 µs만 소요되며, 이조차 중요하다면 Settings에서 끌 수 있습니다([기록 내용 및 비용](docs/breakpoints.md#recorded-calls)). 중단 시마다 편집기는 현재 값 기준으로 실행되지 않을 뒤쪽 코드를 회색으로 표시하고 비동기 메서드에서도 지역 변수의 예정 값을 보여 주며, 스냅샷 포인트는 프로그램을 멈추지 않고 특정 줄에서 스택과 값을 캡처합니다.

Passenger의 자체 디버거(ICorDebug 기반, SharpDbg 및 ICorDebugSharp에서 시작): 조건·적중 횟수·로그 메시지 중단점, 예외 중단점, 비동기 코드(.NET 11 런타임 async 포함) 단계별 실행, Smart Step Into, 메서드 반환값, Run to Cursor, Set Next Statement, 조사식 및 평가, 각 줄에서 사용된 값의 인라인 표시를 제공합니다. 여러 프로그램을 각각의 탭에서 동시에 디버깅할 수 있습니다. 심볼이 없는 라이브러리 프레임은 디컴파일된 코드를 표시합니다. 런타임이 지원하는 Windows x64에서는 데이터 중단점도 동작합니다.

디버깅 중에 코드를 수정하면 일시 중지 중이든 실행 중이든 Hot Reload가 프로그램에 반영합니다. 적용할 수 없는 편집은 이유와 함께 Problems에 표시되며 기본적으로 프로그램을 재시작해 적용합니다. 디버거 없이 사용할 때는 `dotnet watch`로 Hot Reload가 실행됩니다.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/debugger-light.webp">
  <img src="site/images/debugger-dark.webp" alt="중단점에서 정지된 모습: 줄 뒤에 표시된 값들과 Debug 창의 프레임 및 변수">
</picture>

Run | Attach to Process(Ctrl+Alt+P, Mac에서는 ⌘⌥P)는 로컬 머신과 실행 중인 모든 컨테이너의 .NET 프로그램을 나열하고 선택한 프로그램을 Passenger가 시작한 것처럼 디버깅합니다. Reattach to Process(Alt+Shift+P)는 마지막 프로세스에 다시 연결합니다. Mac에서는 Developer Tools 권한, 디버거 권한 부여, 서명 같은 별도 설정이 필요 없습니다. 디버거는 임시 폴더의 파이프를 통해 런타임에 연결하므로 프로그램은 현재 사용자 권한과 `TMPDIR`, 그리고 `DOTNET_EnableDiagnostics`가 0이 아닌 상태로 실행되어야 합니다. .NET Framework와 Mono는 지원하지 않습니다.

Blazor Web App의 WebAssembly 컴포넌트는 서버 코드와 마찬가지로 브라우저에서 디버깅됩니다. Chrome, Edge 또는 다른 Chromium 브라우저에서 .NET 자체 브라우저 디버그 프록시를 통해 중단점, 단계 실행, 프레임, 값을 확인할 수 있으며 Aspire 및 컨테이너 환경에서도 동작합니다. Hot Reload로 컴포넌트 편집 내용이 즉시 반영되고 저장된 스타일시트는 새로 고침 없이 적용됩니다.

### 프로파일링

런타임 EventPipe 기반 샘플링 프로파일러로 프로그램의 첫 명령부터 시작하거나 이미 실행 중인 프로세스에 연결할 수 있습니다. 호출 트리, 핫스팟, 플레임 그래프, 할당 및 가비지 컬렉션을 타임라인의 원하는 구간으로 좁혀 분석할 수 있습니다. 메모리 스냅샷은 타입별 힙을 집계하여 각 객체의 보존 크기와 객체를 살려 두는 최단 경로를 보여 주며, 두 스냅샷을 비교하면 새 객체, 해제된 객체, 살아남은 객체를 구분할 수 있습니다.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/profiler-light.webp">
  <img src="site/images/profiler-dark.webp" alt="실행 프로파일: 호출 트리 위의 타임라인">
</picture>

### 디자이너 및 XAML

`.axaml` 파일은 프로젝트 자체 어셈블리와 Avalonia 컴파일러·프리뷰어를 기반으로 C#과 동일한 지원을 받습니다. 컨트롤, 속성, 값, 리소스, 셀렉터, `x:DataType` 기준 바인딩 경로 자동 완성, 해당 줄의 XAML 컴파일러 오류 표시, C#으로 Go to Declaration, C#과 XAML 양방향 이름 바꾸기, Extract Resource, Extract Style, 사용 위치에서 누락된 속성·명령·컨버터 생성을 지원합니다. XAML Preview는 입력하는 동안 옆에 파일을 그리고, XAML 작업 공간은 파일, 미리 보기, 실행 중인 앱의 트리를 나란히 배치해 단일 선택을 공유합니다. 저장된 XAML 파일은 XAML Hot Reload로 실행 중인 Avalonia 또는 WPF 앱에 반영됩니다.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/xaml-light.webp">
  <img src="site/images/xaml-dark.webp" alt="XAML 자동 완성이 열린 Avalonia .axaml 파일과 편집기 옆에 그려진 XAML Preview">
</picture>

Avalonia 앱을 디버깅하면 Live Visual Tree가 현재 컨트롤 구조를 보여 주고, Properties 창이 선택한 컨트롤의 각 속성 값 출처와 각 스타일 적용 여부를 알려 주며, XAML은 각 줄 뒤에 바인딩 값을 표시합니다. 요소, 속성 또는 속성의 다음 변경 시점에 중단점을 걸 수 있고, 실패한 바인딩은 예외처럼 디버거를 멈출 수 있는 수정 기능과 함께 Problems에 표시됩니다. 프로파일러는 Avalonia 앱의 프레임을 차트로 그리며, 실패한 Avalonia.Headless 테스트(xUnit v3)는 당시 각 창의 이미지를 포함합니다.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/live-tree-light.webp">
  <img src="site/images/live-tree-dark.webp" alt="Avalonia 앱 디버깅: 요소 세부 정보를 보여 주는 Live Visual Tree와 XAML 줄 뒤에 표시된 바인딩 값">
</picture>

WPF 프로젝트는 모든 OS에서 디자인 타임 데이터 컨텍스트에 대해 바인딩 경로를 검증하는 동일한 XAML 지원을 받습니다. Windows에서는 XAML Preview가 WPF 파일을 그리고, 디버깅 중인 WPF 앱의 Live Visual Tree는 각 값의 출처와 적용된 스타일·트리거, Break When Value Changes 및 실패한 바인딩을 표시합니다. 다른 OS에서는 코드 지원을 위해 WPF 또는 Windows Forms 프로젝트를 빌드하고 Windows에서만 실행됨을 알립니다.

Windows에서는 Windows Forms 폼 디자인이 코드 옆에 표시되며 입력할 때마다 Windows Forms 자체가 직접 그립니다. Toolbox에서 컨트롤을 끌어다 놓고 배치·고정·도킹하고 속성과 이벤트를 편집하면 모든 변경 사항이 Windows Forms 디자이너처럼 `.Designer.cs`에 한 번의 실행 취소 단위로 기록됩니다. WinUI의 XAML은 입력과 동시에 자동 완성 및 검사(페이지 코드 대비 `{x:Bind}` 포함)되며, 패키징된 앱과 비패키징 앱 모두 Hot Reload로 실행·디버깅됩니다. .NET MAUI 페이지는 모든 OS에서 휴대폰, 태블릿, 데스크톱 형태로 미리 볼 수 있으며, 포함된 뷰를 편집하면 다시 그려집니다. Android 기기/에뮬레이터, iOS 시뮬레이터, Mac에서 실행 중인 앱에 XAML Hot Reload가 적용됩니다. 자세한 내용은 웹사이트의 [디자이너 페이지](https://passenger-ide.net/designers)에서 확인할 수 있습니다.

### 컨테이너 및 Aspire

솔루션을 열면 각 compose 파일(오버라이드 포함), Dockerfile이 있거나 .NET SDK에 이미지를 요청하는 프로젝트, `.dcproj`, Aspire AppHost가 실행 구성으로 등록되며 그 안의 모든 .NET 서비스가 디버거, Hot Reload, 프로파일러 아래에서 실행됩니다. Passenger는 사용자의 `docker` 명령과 그 컨텍스트(Docker Desktop, Colima, OrbStack, Rancher Desktop, Podman 또는 원격 엔진)를 그대로 사용합니다. 기본적으로 .NET 서비스를 직접 빌드하고 빌드 결과에서 실행하므로 코드 변경 시 이미지를 다시 빌드할 필요가 없으며, Rerun은 빌드가 바뀐 서비스만 재시작합니다. Debug는 각 서비스를 시작 시점에 대기시켜 컨테이너 내부에 연결하므로 다른 서비스를 계속 실행한 채 한 서비스만 디버깅·재시작·프로파일링할 수 있습니다. New Solution과 New Project는 바로 실행·디버깅할 수 있는 Dockerfile, compose 파일 또는 AppHost를 생성합니다.

Containers 창은 Compose 프로젝트와 서비스, 나머지 컨테이너, 이미지, 볼륨, 네트워크를 로그, 통계, 파일, 세부 정보와 함께 나열합니다. Dockerfile과 compose 파일은 입력 중에 언어 서버, BuildKit 검사, Compose 자체 해석을 지원합니다. Publish는 여러 태그와 플랫폼으로 SDK 컨테이너 이미지를 게시하고, 필요 시 Docker Scout를 통해 알려진 취약점을 표시합니다.

Aspire 오케스트레이터는 AppHost의 각 프로젝트 리소스 시작을 Passenger에 요청합니다. Aspire 창은 리소스 상태·헬스·주소, 콘솔·로그·트레이스, 양방향 참조 및 대기 관계, 리소스별 메트릭 차트, AppHost 그래프를 표시하며 생성된 컨테이너는 실행과 함께 관리됩니다. AppHost가 제공하지 않는 연결 문자열을 읽는 서비스는 `WithReference`를 추가하는 수정 사항과 함께 표시됩니다.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/aspire-light.webp">
  <img src="site/images/aspire-dark.webp" alt="Passenger에서 디버깅 중인 Aspire AppHost: 줄 뒤에 값이 표시된 채 중단점에서 멈춘 API 서비스, 각 서비스의 Debug 탭, 두 서비스의 실행 상태와 API 세부 정보를 보여 주는 Aspire 창">
</picture>

### 웹 앱 및 데이터

Requests 창은 실행 중인 웹 앱이 처리하는 각 요청과 실행한 데이터베이스 명령을 시간 및 행 수와 함께 표시하고 N+1 또는 느린 쿼리를 표시합니다. Run, Debug, Profile 및 compose 실행·AppHost 서비스에서 동작하며, 사용자가 보고 있을 때만 ASP.NET Core와 EF Core 자체 이벤트를 읽습니다. Migrations 창은 각 DbContext의 마이그레이션과 선택한 환경(실행 환경, Staging 또는 직접 입력)의 적용 여부를 나열하고, 실행 전에 `dotnet ef`를 막는 요소(도구, Design 패키지, 오래된 프로바이더)를 수정합니다. Endpoints 창은 `.http` 파일의 요청과 각 웹 프로젝트의 라우트를 빌드 없이 코드에서 읽어 나열하며 OpenAPI 문서에서 요청을 생성합니다. Collect logs and traces를 켜면 실행의 OpenTelemetry 로그와 트레이스가 콘솔 옆에 표시됩니다.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/requests-light.webp">
  <img src="site/images/requests-dark.webp" alt="Aspire 앱의 실행 중인 ASP.NET Core API를 추적하는 Passenger의 Requests 창: plants를 순회하는 minimal API 핸들러 아래 각 GET /plants/thirsty 요청이 N+1로, 반복된 SQL 쿼리가 읽기 수와 시간과 함께 ×6으로 표시된 모습">
</picture>

### DB Deck

DB Deck은 Passenger의 데이터베이스 도구입니다. SQLite, PostgreSQL, SQL Server, MySQL/MariaDB, DuckDB, ClickHouse, Snowflake, Redshift, IBM Netezza, Entra ID를 사용하는 Azure 데이터베이스, IAM 또는 Secrets Manager를 사용하는 AWS 데이터베이스, Cosmos DB, MongoDB, Redis, DynamoDB, Cassandra를 Passenger 내장 드라이버로 지원합니다. 앱, user secrets, Compose/Aspire 실행이 이미 사용하는 연결을 찾아 요청할 때만 연결하며, Passenger 내부에서 동작하는 SQLite와 DuckDB는 열린 폴더 밖의 파일에 접근하지 않습니다. 스키마 탐색, 라이브 데이터베이스 기반 자동 완성 SQL 작성, 그리드 행 편집 및 단일 트랜잭션 제출, 실행 계획 조회, 스키마 비교, 다이어그램 작성, SSL/SSH 터널 연결을 지원합니다. 자세한 내용은 웹사이트의 [DB Deck 페이지](https://passenger-ide.net/databases)에 있습니다.

Azure SQL의 경우 SQL Server를 선택하고 Cloud sign-in에서 Microsoft Entra ID를 선택하세요. Connect와 Test Connection은 로그인이 필요할 때 서버 테넌트에 맞춰 브라우저를 열고 인증이 끝나면 자동으로 계속 진행합니다. 로그인 정보는 파일이 아닌 시스템 자격 증명 저장소에 보관됩니다.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/db-deck-light.webp">
  <img src="site/images/db-deck-dark.webp" alt="Passenger의 DB Deck: appsettings.json 연결 문자열에서 찾은 API의 SQLite 데이터베이스가 오른쪽 트리에 Plants 및 Waterings 테이블과 함께 열려 있고, 편집기 탭의 그리드에 추가·삭제·필터·제출 도구와 함께 Plants 테이블 행이 표시되어 있습니다">
</picture>

### Godot 4

C# 또는 GDScript 단독 Godot 4 게임을 Settings | Languages and Frameworks | Godot에 지정된 Godot 또는 자동 탐지된 Godot으로 실행, 디버깅, 프로파일링, Hot Reload할 수 있습니다. C#이나 GDScript 중단점에서 게임이 멈추고 저장된 스크립트가 게임 내에서 다시 로드됩니다. Run Current Scene은 열린 씬을 실행하고 Run Another Copy는 멀티플레이어용으로 최대 16개 복사본을 실행하며, Windows·macOS·X11 환경의 Linux에서는 코드 옆 창에 게임을 그릴 수 있습니다. New Project로 게임을 만들고 Publish로 프리셋에 따라 내보내며 `project.godot`은 설정 페이지로 열립니다.

게임의 C# 코드는 씬과 대조 검사됩니다. `GetNode<T>` 경로와 타입, `res://` 및 `uid://` 경로, `[Export]` 값, 시그널과 핸들러, Godot이 사용하는 모든 문자열(입력 액션, 그룹, 애니메이션, 오토로드, 셰이더 매개변수, 번역, 레이어, 테마 항목)의 자동 완성·검사·이름 바꾸기를 지원하며, Godot이 로드하지 못할 씬은 수정 사항과 함께 표시됩니다. GDScript는 Godot 파서·분석기의 Passenger 포트로 해석되어, 대부분 Godot을 실행하지 않고도 경고·오류와 수정, 자동 완성, 호버, Find Usages, C#과 씬까지 아우르는 리팩터링, Godot 스타일 가이드 기반 Reformat Code를 제공합니다. 셰이더는 Godot 컴파일러처럼 검사해 모든 오류와 경고를 한 번에 보여 줍니다.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/gdscript-light.webp">
  <img src="site/images/gdscript-dark.webp" alt="Godot 에디터를 실행하지 않은 상태에서 코드 도움말이 열려 있고 Godot 자체 문구로 경고가 표시된 Passenger의 GDScript">
</picture>

게임 실행 중 Live Visual Tree는 씬 트리와 값을 표시하여 플레이 중 조정하고 씬에 유지할 수 있으며 게임 내 클릭으로 노드를 선택할 수 있습니다. 멤버 값은 줄 뒤에 표시되고 오류는 실행 후에도 해당 줄에 고정됩니다. 프로파일은 GDScript 함수와 Godot 프레임 시간을 C#과 함께 단일 호출 트리에 담습니다. GdUnit4, GUT, GoDotTest 테스트는 Unit Tests 창에서 실행·디버깅됩니다. Godot 에디터용 Passenger 애드온은 Godot 자체 Play로 시작한 게임을 Passenger에서 디버깅하며, 한 단계로 Passenger를 Godot의 스크립트 에디터로 설정할 수 있습니다. 자세한 내용은 웹사이트의 [Godot 페이지](https://passenger-ide.net/godot)에 있습니다.

### 편집기와 C#

불변 rope 위에 구축된 자체 텍스트 컨트롤로 다중 커서, 폴딩, 소프트 랩, Extend Selection, 라이브/포스트픽스/서라운드 템플릿, 인레이 힌트, 별도 창 분할 및 탭을 지원하며 키 입력 비용은 파일 크기가 아닌 변경량에 비례합니다. C#은 Roslyn으로 구동되어 진단, 자동 완성, 전구 빠른 수정, 리팩터링(Change Signature, Extract Interface, Move, Pull Members Up, Safe Delete 등), Go to Declaration/Implementation/Base Symbols, Find Usages, 호출·타입 계층, 디컴파일된 라이브러리 소스를 제공하며 Problems는 빌드 없이 전체 솔루션의 문제를 나열합니다. C#, XAML 또는 CSS의 색상 앞에 있는 색상 견본을 클릭하면 다른 색을 고를 수 있습니다. 파일 기반 프로그램(`dotnet run app.cs`)은 별도 프로젝트로 열리고 솔루션 필터(`.slnf`)는 지정된 프로젝트만 로드합니다. Vim 모드는 설정 하나로 켤 수 있습니다.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/editor-light.webp">
  <img src="site/images/editor-dark.webp" alt="Passenger의 C# 편집기: 점 뒤에 열린 자동 완성, 인레이 힌트, 커밋되지 않은 줄의 변경 표시줄">
</picture>

Razor 및 Blazor 파일은 C#과 HTML 지원을 동시에 받으며 `class` 속성은 페이지가 사용하는 모든 스타일시트에서 자동 완성됩니다. 프로젝트 파일은 속성, 항목, 패키지 버전을 평가된 속성 값과 함께 자동 완성하고 Reformat Code가 `.editorconfig`에 따라 `NuGet.config` 등 모든 XML과 함께 정렬합니다. JavaScript, TypeScript, HTML, CSS, JSON, Dockerfile, YAML은 Node.js 또는 Bun 기반 언어 서버를 통해 처리되며 프로젝트 자체의 ESLint, Prettier, Oxlint, Oxfmt, Biome가 검사·수정·포맷을 수행합니다. Passenger에는 13가지 고유 테마가 있으며 세 가지를 제외한 모두가 다크와 라이트를 갖추고, 각 파일 아이콘도 테마 색상에 맞춥니다.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/themes-light.webp">
  <img src="site/images/themes-dark.webp" alt="2초마다 테마가 바뀌는 Passenger 창. 제목 표시줄에 각 테마 이름(Passenger, Cubicle, Harbour, Sorbet, Nocturne, Saffron, Bonbon, Ledger, Slate, Orbit, Nightjar, Moss, Phosphor)이 표시되며, 라이트 페이지가 다크 전용인 Nocturne, Slate, Nightjar를 지나갑니다">
</picture>

### 사용 언어

Passenger는 영어 외에 독일어, 프랑스어, 스페인어, 이탈리아어, 브라질 포르투갈어, 튀르키예어, 중국어 간체, 일본어, 힌디어, 펀자브어를 지원하며 시스템 언어 또는 Settings | General | Language 설정을 따라 재시작 없이 즉시 전환됩니다. 숫자, 날짜, 정렬, 검색도 언어를 따르며 자주 발생하는 .NET 오류도 해당 언어로 표시됩니다. 번역은 기계 번역으로 만들어졌으며, 해당 언어를 구사하는 사람이 검토할 때까지 그렇게 표시됩니다(현재 독일어가 그 과정에 있습니다). 번역을 개선하는 방법은 [docs/translating](docs/translating/README.md)에 안내되어 있습니다.

### 그 외 기능

- **Git:** Commit 창, 브랜치 그래프가 있는 로그, 변경된 단어를 표시하는 나란히 비교(side-by-side diff), blame, 변경을 되돌리는 변경 막대, 파일/폴더/선택 영역 기록, stash, 3방향 병합 충돌 해결, SSH·GPG·X.509 서명 커밋(로그에 각 서명 표시).
- **검색:** Search Everywhere, Go to File, Go to Symbol, Find Action, Find and Replace in Files, Find Usages 및 Show Usages, Recent Files 및 Recent Locations, 북마크, File Structure. 보조 키 클릭이나 전용 마우스 버튼에 원하는 작업을 바인딩 가능.
- **빌드, 실행 및 게시:** MSBuild 평가 결과를 반영한 Solution 뷰, Problems에 표시되는 빌드 오류, 실행 프로필에서 가져온 실행 구성, 스택 프레임이 해당 줄로 연결되는 콘솔, 폴더·컨테이너 이미지·Aspire AppHost 자체 퍼블리셔 및 배포 단계로의 Publish.
- **단위 테스트:** VSTest 또는 Microsoft.Testing.Platform을 통한 xUnit, NUnit, MSTest, TUnit, `.razor` 파일의 bUnit 및 Godot 게임의 GdUnit4, GUT, GoDotTest 테스트를 빌드 전 코드에서 검색하고 모든 테스트를 디버깅하며 마지막 결과를 재시작 후에도 유지. Run with Coverage는 도달한 줄을 표시하고 지속적 테스트는 저장 시 변경 영향 범위의 테스트를 재실행.
- **NuGet:** `nuget.config` 피드, 패키지 설치·업데이트·제거, 중앙 패키지 관리, 취약 버전에 대해 수정 가능한 최소 버전 표시.
- **로컬 기록, 터미널, 테이블 및 미리 보기:** Passenger가 본 모든 파일 버전, 자체 터미널 에뮬레이터, CSV·TSV·Excel·`.resx`·XLIFF 테이블 보기, 이미지·폰트·SVG·HTML 미리 보기.
- **자동 업데이트:** Windows, macOS, Linux에서 스스로 설치된 후 새 기능을 표시.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/git-light.webp">
  <img src="site/images/git-dark.webp" alt="브랜치 그래프와 커밋 세부 정보를 보여 주는 Git 창 로그">
</picture>

## 설치

[passenger-ide.net](https://passenger-ide.net/#download)에서 각 OS용 다운로드를 제공합니다:

- **macOS:** Apple Silicon Mac용 또는 Intel Mac용 디스크 이미지가 있습니다. Passenger를 응용 프로그램으로 드래그하세요. 명령을 등록하려면 Tools | Add the passenger-ide Command…를 선택하세요. 관리자 권한 없이 `~/.local/bin/passenger-ide`를 연결하고, 셸 `PATH`에 `~/.local/bin`이 없으면 어떤 파일인지 먼저 알린 뒤 시작 파일(zsh의 경우 `~/.zshrc`)에 추가합니다. Tools | Remove the passenger-ide Command…로 링크를 제거할 수 있습니다. 또는 Homebrew로 `brew install passenger-ide`를 실행해 설치하면 `passenger-ide` 명령도 `PATH`에 추가됩니다.
- **Windows:** x64 또는 Arm64용 설치 프로그램은 관리자 권한 없이 현재 사용자 전용으로 설치하고 `passenger-ide` 명령을 `Path`에 추가합니다(제거 시 삭제). 설치 후 여는 터미널에서 바로 찾을 수 있으며, 이미 열려 있던 터미널은 이전 `Path`를 유지하므로 새 터미널을 여세요. WinGet(`winget install PassengerIDE.Passenger`)으로도 같은 설치 프로그램을 실행할 수 있습니다.
- **Linux:** x64 또는 Arm64 아카이브의 압축을 풀고 개인용은 그대로, 전체 사용자용은 `--system`을 붙여 `install.sh`를 실행하면 `~/.local/bin`(전체용은 `/usr/local/bin`)에 `passenger-ide` 링크가 생성됩니다. 필요한 라이브러리는 [Linux 페이지](https://passenger-ide.net/linux)에서 확인할 수 있으며, 글꼴이 없으면 `install.sh`가 배포판의 글꼴 패키지 이름을 알려주고 필요 시 fontconfig 캐시를 갱신합니다.
- **포터블:** Windows(x64/Arm64) 또는 macOS(Apple Silicon/Intel) zip, 또는 Linux 아카이브를 USB 드라이브 등 원하는 곳에 압축 해제하고 Passenger 폴더 안에 `data` 폴더를 만드세요. 이 복사본은 설정, 레이아웃, 신뢰하는 폴더, 기록을 개인 폴더가 아닌 그곳에 저장하며, 새 릴리스를 알리되 스스로 덮어쓰지 않습니다.

터미널에서 `passenger-ide [folder, solution or file]`은 Passenger에서 해당 항목을 열고(이미 실행 중이면 기존 창으로 전달), `passenger-ide . --file Program.cs --caret 12:5`는 폴더 내 파일을 지정 줄에서 엽니다. Git 저장소 안에서 `passenger-ide --worktree NAME`을 실행하면 Open Worktree…와 마찬가지로 저장소 창이 표시 중인 솔루션으로 NAME 브랜치나 폴더의 worktree를 엽니다. 명령 이름은 모든 OS에서 동일하며 Phusion Passenger의 이름인 `passenger`가 아닙니다.

설치 프로그램, 디스크 이미지, `install.sh`로 설치된 사본은 자동 업데이트 후 새 기능을 표시합니다. Passenger에는 다음이 필요합니다:

- **열 프로젝트용 .NET SDK**(.NET 8 이상): 빌드 및 실행에 사용합니다. 없으면 어떤 SDK가 빠졌는지 알려주며, Passenger 자체 언어 서버·프로젝트 호스트·디버거는 머신 환경과 무관하게 내장 .NET에서 실행됩니다.
- **Git**: 버전 관리용.
- **Node.js**, 또는 해당 폴더에서 사용하는 경우 **Bun**: JavaScript, TypeScript, HTML, CSS, JSON, Dockerfile, YAML용. C#, XAML, GDScript, 셰이더는 없어도 동작합니다.
- Godot 게임의 경우 **Godot 4**(C#은 .NET 빌드): `GODOT`, `PATH`, 응용 프로그램에서 찾거나 Settings | Languages and Frameworks | Godot에서 지정합니다. Passenger는 Godot 4.7 및 4.8에서 테스트되었습니다.
- Blazor WebAssembly 디버깅의 경우 **Chrome, Edge 또는 다른 Chromium 브라우저**.
- 컨테이너의 경우 **Linux 컨테이너를 실행하는 컨테이너 엔진**(Docker Desktop, Colima, OrbStack, Rancher Desktop, Podman 또는 원격 엔진).


## 나처럼 IDE를 사용하는 코딩 에이전트

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/agent-light.webp">
  <img src="site/images/agent-dark.webp" alt="Passenger 터미널의 에이전트가 MCP를 통해 개발 중인 Avalonia 앱을 다루는 모습: 디버거로 앱을 시작하고 Water 버튼을 찾아 클릭해 식물 수분을 읽으며, Live Visual Tree에는 클릭되어 포커스된 버튼이 표시됩니다">
</picture>

Claude Code, Codex, GitHub Copilot, Antigravity 같은 AI 코딩 에이전트를 Passenger에 연결하면 파일만 만지는 대신 IDE를 통해 작업합니다. 선언과 참조를 찾고 경고를 읽으며 IDE처럼 이름 바꾸기·수정·포맷을 수행합니다. 빌드·실행·테스트하고 중단점을 걸어 단계별 실행하며 변수를 읽고 바꾸고 Hot Reload를 적용하고 실행을 프로파일링합니다. compose 서비스나 Aspire 리소스를 시작·디버깅·중지하고 로그·트레이스·메트릭을 읽으며 웹 앱 라우트와 실시간 요청을 확인하고 EF Core 마이그레이션 실행, 커밋, 충돌 해결, 패키지 추가까지 처리합니다. 대상이 Avalonia 앱, Godot 게임 또는 Windows의 WPF 앱이면 포커스나 마우스 포인터를 빼앗지 않고 사람 테스터처럼 보고 조작하며, Passenger 애드온을 통해 Godot 에디터의 씬도 변경합니다(각 변경은 Godot 실행 취소 1단계). 연결할 때 Passenger가 어떤 도구가 무엇을 하는지 알려 주므로 따로 설명할 필요가 없습니다.

연결 방식은 두 가지이며 각각 Passenger 실행 파일의 플래그로 지정합니다:

- **`--mcp-attach`**는 에이전트가 작업 중인 폴더 또는 그 안의 폴더를 열고 있는 창에 연결됩니다(`--mcp-attach PID`로 특정 창 선택). 중단점과 정지 위치는 편집기에, 실행은 Run 창에 표시되며 창을 앞으로 가져오지 않습니다. 첫 호출은 필요 시 Passenger를 시작해 폴더를 열며, 관련 없는 폴더의 창에는 절대 연결하지 않습니다.

  Settings | Agents | Enable MCP Server를 켜지 않았다면 창이 에이전트 입장 전(Allow, Don't allow, Always for this folder)에 묻습니다. 무언가를 변경하는 도구 호출 전에는 사용자의 언어로 다시 묻습니다: 해당 호출만 허용하는 Allow Once, 창을 닫거나 다른 폴더를 열 때까지 해당 도구를 허용하는 Allow until Close, 이 폴더에서 해당 도구를 항상 허용하는 Allow Always(Settings | Agents에서 되돌릴 수 있음). 여러 변경을 앞둔 에이전트는 모든 도구에 대해 한 번만 요청할 수 있으며, 이때 Allow Once는 연결 해제까지 유지되고 Deny이면 도구별로 계속 묻습니다. 2분 안에 응답하지 않은 질문은 미응답으로 에이전트에 반환됩니다.
- **`--mcp FOLDER`**는 폴더나 솔루션 위에 창 없는 에이전트 전용 Passenger를 띄워 혼자 작업하게 합니다. 아무것도 묻지 않으므로 자리를 비운 동안 맡기는 에이전트에 적합합니다.

한 에이전트의 연결을 공유하는 헬퍼들은 각자 자신의 Git worktree에서 작업할 수 있습니다. 저장소의 다른 worktree에 있는 파일이나 폴더를 지정한 질문은 그 worktree의 코드에 대해 답변되며, 아무도 한동안 요청하지 않으면 종료되는 창 없는 Passenger가 처리하거나 그곳에 열린 사용자의 창이 처리합니다. 사용자 옆에서 작업할 때는 읽기만 하며, 그곳의 변경은 해당 worktree에 열린 사용자의 창에서 승인을 받아야 합니다. 빌드나 테스트 실행은 항상 열려 있는 폴더를 대상으로 하며 그렇게 알립니다.

Passenger는 컴퓨터에 설치된 AI 에이전트를 찾아 한 번에 클릭으로 이 프로젝트 또는 전역 연결을 제안합니다. Settings | Agents에서 각 에이전트의 Connect/Disconnect와 변경 내용을 먼저 확인할 수 있습니다. 수동 설정 시 같은 페이지에 실행 경로가 채워진 설정과 Copy 버튼이 표시되며 웹사이트의 [에이전트 페이지](https://passenger-ide.net/agents#setup)에서도 Claude Code, Claude Desktop, Codex, GitHub Copilot, Antigravity, Grok Build, OpenCode, Pi, T3 Code 설정을 제공합니다. Passenger 경로는 Mac에서 `/Applications/Passenger.app/Contents/MacOS/Passenger`, Windows에서 `%LOCALAPPDATA%\PassengerIDE\current\Passenger.exe`, Linux에서 `~/.local/bin/passenger-ide`(전체 설치 시 `/usr/local/bin/passenger-ide`)입니다. 저장소의 `.mcp.json`으로 Claude Code나 GitHub Copilot을 쓰는 팀원 모두에게 제공할 수 있습니다:

```json
{
  "mcpServers": {
    "passenger": {
      "command": "/Applications/Passenger.app/Contents/MacOS/Passenger",
      "args": ["--mcp-attach"]
    }
  }
}
```

또는 개인용으로 추가하세요:

```sh
# Claude Code
claude mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
# Codex CLI
codex mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
```

오래 걸리는 호출(빌드, 테스트 실행, 정지 대기 중인 디버그 세션)은 에이전트가 진행 상황을 요청한 경우 10초마다 상태를 알립니다. Settings | General | Diagnostics | Trace protocol messages를 켜면 로그 폴더의 `mcp.log`에 각 호출, 대기 대상 및 소요 시간이 기록됩니다.

이 저장소 자체의 [`.mcp.json`](.mcp.json)은 `just mcp`와 마찬가지로 [`tools/mcp.sh`](tools/mcp.sh)를 실행합니다. 최신 Debug 빌드를 이 폴더에 `--mcp`로 실행하되 빌드 복제본에서 실행하므로 Passenger를 다시 빌드해도 에이전트 IDE 아래의 파일이 바뀌지 않습니다.

## 빌드

빌드에는 .NET 11 SDK([`global.json`](global.json)에 지정된 11.0.101 또는 최신 11.0 SDK)와 명령 실행기 `just`가 필요합니다. 테스트에는 추가로 다음이 필요합니다:

- **`.NET 10 SDK`**: 디버거 테스트가 디버깅하는 프로그램([`tests/Debuggees`](tests/Debuggees))과 테스트가 생성하는 대부분의 프로젝트가 .NET 10에서 실행되기 때문입니다.
- **Git**: IDE의 Git 기능 및 테스트에서 사용합니다.
- Linux의 경우 [Passenger Linux 페이지](https://passenger-ide.net/linux)에 명시된 **X11 및 fontconfig 라이브러리**: 헤드리스 테스트 텍스트 렌더링에도 사용합니다.
- **Node.js**: 웹 언어 테스트용(없으면 이유를 알리고 건너뜁니다).
- **Linux 컨테이너를 실행하는 컨테이너 엔진**(Docker Desktop, Docker Engine, Colima, OrbStack): 컨테이너 테스트용(없으면 이유를 알리고 건너뜁니다).

**Python 3**는 `just test`와 생성 파일을 작성·검사하는 레시피(`just icons`, `just file-icons`, `just themes`, `just unicode-widths`, `just notices`, `just test-times`) 및 일부 macOS 레시피(`just app-icon`, `just package-mac`, `just site-shots`)를 실행합니다. 빌드 결과물을 사용하려면 릴리스와 동일한 요구 사항이 필요합니다([설치](#installing)).

```sh
just build                 # Debug build; warnings are errors
just run [PATH]            # run it on a folder or solution (--theme dark|light, --look passenger, cubicle, harbour… or SOURCE::NAME)
just test [FILTER]         # every test, the IDE driven whole on Avalonia's headless platform, or those matching;
                           # the results in artifacts/test-results
just screenshot shell.png  # draw the main window to a PNG off-screen (--size 1600x1000 --scale 2)
just mcp [FOLDER]          # Passenger as an MCP server over a folder, from a clone of the last build
just publish osx-arm64     # a self-contained Release build (osx-x64, win-x64, win-arm64, linux-x64, linux-arm64 too)
just package-mac           # the macOS disk image, Apple Silicon (or osx-x64, Intel); signed with
                           # PASSENGER_SIGN_IDENTITY, else ad hoc
just package-win win-x64   # the Windows installer (or win-arm64), unsigned unless tools/package-win.sh's variables sign it
just package-linux         # the Linux archive with its install.sh (linux-x64, or linux-arm64), as site/linux.html uses it
just container-tools       # the tools Passenger debugs and profiles with inside a Linux container, where a build finds them
just notices               # fail naming any package THIRD_PARTY_NOTICES.md does not name
```

모든 레시피는 `AVALONIA_TELEMETRY_OPTOUT=1`을 설정합니다. 그렇지 않으면 Avalonia 빌드 작업(모든 Avalonia 패키지에 포함된 Avalonia.BuildServices)이 빌드마다 저장된 머신 ID, 머신·사용자·프로젝트 이름 해시, OS, IDE, CI 정보를 AvaloniaUI에 전송합니다. 이 설정은 환경 변수에서만 읽으므로 `just` 외부(`dotnet build`, IDE 등)에서 빌드할 때는 직접 설정해야 합니다.

패키지는 nuget.org(`nuget.config`)에서만 가져오며 각 프로젝트의 `packages.lock.json`에 고정된 버전과 내용을 사용하고, Windows와 Linux에서는 nuget.org 서명이 있는 것만 허용합니다(NuGet은 macOS에서 서명을 검사하지 않습니다). 로컬에서 패키지를 추가·변경한 복원 시 잠금 파일이 업데이트되며, CI는 잠금 파일에 적힌 항목만 복원하므로 변경 사항과 함께 커밋하세요.

웹사이트는 [`site/`](site)에 있으며 `just site`가 [`site-src/`](site-src)(Svelte 컴포넌트로 한 번 작성된 Astro 페이지, 언어별 문구는 `tools/site-words`)에서 생성하는 순수 HTML/CSS입니다. Site 워크플로를 수동 실행하면 [passenger-ide.net](https://passenger-ide.net)에 배포됩니다.

## 기여하기

문제를 보고하는 것이 가장 큰 도움이 됩니다. 보고 방법, 풀 리퀘스트를 환영하는 이슈(`help wanted`), 그리고 Passenger 작업에 필요한 사항은 [`CONTRIBUTING.md`](CONTRIBUTING.md)에서 확인할 수 있습니다.

## 라이선스

MIT(`LICENSE`). 서드파티 코드 및 자산은 `THIRD_PARTY_NOTICES.md`에 나열된 각자의 라이선스를 따릅니다.
