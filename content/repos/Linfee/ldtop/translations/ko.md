<div align="center">
<h3 align="center">ldtop</h3>

[中文](https://www.readme-i18n.com/linfee/ldtop?lang=zh) |
[Español](https://www.readme-i18n.com/linfee/ldtop?lang=es) |
[Deutsch](https://www.readme-i18n.com/linfee/ldtop?lang=de) |
[français](https://www.readme-i18n.com/linfee/ldtop?lang=fr) |
[Português](https://www.readme-i18n.com/linfee/ldtop?lang=pt) |
[Русский](https://www.readme-i18n.com/linfee/ldtop?lang=ru) |
[日本語](https://www.readme-i18n.com/linfee/ldtop?lang=ja) |
[한국어](https://www.readme-i18n.com/linfee/ldtop?lang=ko)

</div>

**ldtop**("el-dee-top"으로 발음)은 macOS launchd 서비스(LaunchAgents 및 LaunchDaemons)를 관리하기 위한 k9s 스타일의 터미널 사용자 인터페이스(TUI)입니다. `htop`의 인터랙션 스타일에서 영감을 받았으며 `launchd` 도메인 관리에 초점을 맞추고 있습니다.

## ✨ 주요 기능

- 🚀 **실시간 서비스 검색** - 모든 표준 launchd 디렉터리를 자동으로 스캔
- 🎯 **직관적인 TUI 인터페이스** - k9s/htop 스타일의 탐색 및 제어
- 🔍 **강력한 검색 및 필터링** - 레이블, 프로그램 또는 경로별로 서비스 필터링
- ⚡ **빠른 서비스 관리** - 키보드 단축키로 서비스 시작, 중지, 활성화, 비활성화, 재시작
- 📊 **상태 모니터링** - 서비스 상태, PID 및 종료 코드를 실시간으로 확인
- 📋 **Plist 미리보기** - 서비스 구성 파일 미리보기 및 편집
- 📝 **로그 보기** - 서비스 로그(stdout/stderr) 및 시스템 로그 접근
- 🎨 **색상 구분 상태** - 서비스 상태(실행 중/중지됨/오류)에 대한 시각적 표시
- 🔐 **Sudo 지원** - 적절한 권한 상승을 통해 시스템 수준 데몬 처리

## 🚀 빠른 시작

### 설치

#### 🌟 GitHub에서 사용해 보기 (초기 단계 권장)

ldtop은 아직 초기 개발 단계이므로 GitHub에서 직접 사용해 보시는 것을 권장합니다:

```bash
# Run directly without installation (latest from main branch)
uvx --from git+https://github.com/linfee/ldtop.git ldtop

# Or install the latest development version
uv tool install --from git+https://github.com/linfee/ldtop.git ldtop
ldtop
```

#### uv 사용 (배포 후)

```bash
# Run directly without installation
uvx ldtop

# Or install as a tool
uv tool install ldtop
ldtop
```

#### PyPI에서 설치 (배포 후)

```bash
pip install ldtop
ldtop
```

#### 소스에서 빌드

```bash
git clone https://github.com/linfee/ldtop.git
cd ldtop
uv run ldtop
```

### 기본 사용법

ldtop을 실행하고 launchd 서비스 관리를 시작하세요:

```bash
ldtop                    # Start TUI interface
ldtop --help             # Show help
ldtop --log-level DEBUG  # Enable debug logging
```

## 📱 인터페이스 개요

```
┌─────────────────────────────────────────────────────────────────────────┐
│ Filter: [All]  Search: /…       Help: ?   Reload: R   Quit: q          │
├─────────────────────────────────────────────────────────────────────────┤
│ Label                          T  Scope   Status   PID   Program       │
│ com.example.sync               A  User    running  9321  /usr/bin/rsync│
│ homebrew.mxcl.redis            D  Local   stopped  -     /opt/.../redis│
│ com.apple.mDNSResponder        D  System  running  128   /usr/sbin/... │
│ …                                                                    … │
├─────────────────────────────────────────────────────────────────────────┤
│ [Details / Logs / Prompt Panel]                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## ⌨️ 키보드 단축키

### 탐색
- `↑↓` 또는 `j/k` - 커서 위/아래 이동
- `PgUp/PgDn` 또는 `Ctrl+U/Ctrl+D` - 페이지 스크롤
- `/` - 검색 시작
- `Esc` - 검색 지우기
- `Tab` - 테이블과 세부 정보 패널 간 전환
- `Enter` - 서비스 세부 정보 보기

### 서비스 관리
- `s` - 서비스 시작 (`launchctl kickstart`)
- `t` - 서비스 중지 (`launchctl kill`)
- `e` - 서비스 활성화 (`launchctl bootstrap`)
- `d` - 서비스 비활성화 (`launchctl bootout`)
- `r` - 서비스 재시작

### 파일 작업
- `o` - `$EDITOR`에서 plist 열기
- `c` - 클립보드에 plist 경로 복사

### 보기 제어
- `f/n` - 다음 범위 필터
- `p` - 이전 범위 필터
- `1/2/3/4` - 필터: 전체/사용자/로컬/시스템
- `l` - 서비스 로그 보기
- `R/Ctrl+R` - 서비스 목록 새로 고침

### 일반
- `?` - 도움말 표시
- `q/Ctrl+C` - 종료

## 📁 스캔 대상 디렉터리

ldtop은 다음 표준 launchd 디렉터리를 자동으로 스캔합니다:

- `~/Library/LaunchAgents` - 사용자 에이전트 (읽기/쓰기)
- `/Library/LaunchAgents` - 로컬 에이전트 (읽기, 쓰기는 sudo 필요)
- `/Library/LaunchDaemons` - 시스템 데몬 (읽기, 쓰기는 sudo 필요)
- `/System/Library/LaunchAgents` - 시스템 에이전트 (읽기 전용)
- `/System/Library/LaunchDaemons` - 시스템 데몬 (읽기 전용)

## 🔐 권한 모델

- **사용자 디렉터리** (`~/Library/LaunchAgents`): 전체 읽기/쓰기 액세스
- **로컬 디렉터리** (`/Library/Launch*`): 읽기 액세스, 수정 시 sudo 필요
- **시스템 디렉터리** (`/System/Library/Launch*`): 읽기 전용 (SIP로 보호됨)

## 🛠️ 개발

### 환경 설정

```bash
# Clone repository
git clone https://github.com/linfee/ldtop.git
cd ldtop

# Install dependencies
uv sync

# Run in development mode
uv run ldtop
```

### 테스트 실행

```bash
# Run all tests
uv run pytest

# Run with coverage
uv run pytest --cov=ldtop

# Run specific test file
uv run pytest tests/test_scan.py
```

### 코드 품질

```bash
# Lint code
uv run ruff check

# Format code
uv run ruff format

# Type checking
uv run pyright
```

## 📋 요구 사항

- **운영 체제**: macOS 10.15+ (Catalina 이상 권장)
- **Python**: 3.11 이상
- **의존성**:
  - `textual>=0.80.0` - TUI 프레임워크
  - `rich>=13.0.0` - 리치 텍스트 및 깔끔한 포맷팅

## 🏗️ 프로젝트 구조

```
ldtop/
├── __init__.py
├── __main__.py          # CLI entry point
├── app.py               # Main Textual application
├── table.py             # Service table component
├── footer.py            # Status footer
├── help.py              # Help screen
├── clipboard.py         # Clipboard utilities
├── plist_utils.py       # Plist formatting utilities
├── core/                # Core functionality
│   ├── model.py         # Service data model
│   ├── scan.py          # Service scanning
│   ├── status.py        # Status parsing
│   ├── launchctl.py     # launchctl command wrapper
│   └── __init__.py
├── panels/              # UI panels
│   └── plist_preview.py # Plist preview screen
└── tests/               # Test suite
    ├── test_scan.py
    ├── test_status.py
    └── ...
```

## 🤝 기여하기

기여를 환영합니다! Pull Request를 자유롭게 제출해 주세요. 주요 변경 사항의 경우, 먼저 이슈를 열어 변경하고자 하는 내용을 논의해 주시기 바랍니다.

### 개발 워크플로

1. 저장소 포크
2. 기능 브랜치 생성 (`git checkout -b feature/amazing-feature`)
3. 변경 사항 작성
4. 테스트 실행 및 코드 품질 확인 (`uv run pytest && uv run ruff check`)
5. 변경 사항 커밋 (`git commit -m 'Add amazing feature'`)
6. 브랜치에 푸시 (`git push origin feature/amazing-feature`)
7. Pull Request 열기

## 📄 라이선스

이 프로젝트는 MIT 라이선스에 따라 라이선스가 부여됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 🙏 감사의 말

- **k9s** - TUI 인터랙션 모델의 영감
- **htop** - 깔끔하고 효율적인 인터페이스 디자인의 영감
- **Textual** - 이를 가능하게 한 훌륭한 Python TUI 프레임워크
- **launchctl** - 모든 서비스 작업을 구동하는 기본 macOS 도구

## 📞 지원

- 📖 [문서](https://github.com/linfee/ldtop/wiki)
- 🐛 [이슈 트래커](https://github.com/linfee/ldtop/issues)
- 💬 [토론](https://github.com/linfee/ldtop/discussions)
