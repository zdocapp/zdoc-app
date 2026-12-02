<div align="center">
  <img src="images/screenshot.png" alt="스크린샷">
</div>

[中文](https://zdoc.app/zh/jae-jae/codex-opener) | 
[Deutsch](https://zdoc.app/de/jae-jae/codex-opener) | 
[English](https://zdoc.app/en/jae-jae/codex-opener) | 
[Español](https://zdoc.app/es/jae-jae/codex-opener) | 
[français](https://zdoc.app/fr/jae-jae/codex-opener) | 
[日本語](https://zdoc.app/ja/jae-jae/codex-opener) | 
[한국어](https://zdoc.app/ko/jae-jae/codex-opener) | 
[Português](https://zdoc.app/pt/jae-jae/codex-opener) | 
[Русский](https://zdoc.app/ru/jae-jae/codex-opener) | 


# Codex Opener

현재 프로젝트를 클릭 한 번으로 [Codex](https://github.com/openai/codex) 데스크톱 앱에서 열 수 있는 버튼을 추가하는 VS Code 확장 프로그램입니다.

> 🌟 **추천**: [OllaMan](https://ollaman.com/) - 강력한 Ollama AI 모델 관리자.

## 주요 기능

- 에디터 제목 표시줄의 원클릭 버튼
- Codex 창 자동 활성화(앱이 실행 중이 아닐 때도 동작)
- macOS, Windows 및 Linux 지원
- 별도 설정 불필요

## 설치

### Marketplace에서 설치

VS Code 확장 마켓플레이스에서 **"Codex Opener"**를 검색하거나 아래 링크를 클릭하세요:

- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Jaeger.codex-opener)
- [Open VSX Registry](https://open-vsx.org/extension/Jaeger/codex-opener)

### Releases에서 설치

[Releases](https://github.com/jae-jae/codex-opener/releases)에서 최신 `.vsix` 파일을 다운로드하여 설치하세요:

```bash
code --install-extension codex-opener-*.vsix
```

## 요구 사항

- [Codex CLI](https://github.com/openai/codex) 설치됨
- [Codex Desktop](https://github.com/openai/codex) 설치됨

## 사용 방법

1. VS Code에서 폴더 또는 작업 영역을 엽니다
2. 에디터 제목 표시줄(오른쪽 상단)의 Codex 아이콘을 클릭합니다
3. 프로젝트가 Codex Desktop에서 열립니다

## 설정

| 설정 | 기본값 | 설명 |
|---------|---------|-------------|
| `codexOpener.codexPath` | `codex` | codex CLI 실행 파일 경로 |

## 라이선스

MIT
