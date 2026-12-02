# zsh-codex-mode
<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/zsh-codex-mode) | 
[English](https://zdoc.app/en/gaoyifan/zsh-codex-mode) | 
[Español](https://zdoc.app/es/gaoyifan/zsh-codex-mode) | 
[français](https://zdoc.app/fr/gaoyifan/zsh-codex-mode) | 
[日本語](https://zdoc.app/ja/gaoyifan/zsh-codex-mode) | 
[한국어](https://zdoc.app/ko/gaoyifan/zsh-codex-mode) | 
[Português](https://zdoc.app/pt/gaoyifan/zsh-codex-mode) | 
[Русский](https://zdoc.app/ru/gaoyifan/zsh-codex-mode) | 
[中文](https://zdoc.app/zh/gaoyifan/zsh-codex-mode)

Zsh에서 바로 사용하는 Codex.

![Zsh와 Codex 간 원활한 전환](assets/demo.gif)

<kbd>Ctrl</kbd>+<kbd>X</kbd>를 눌러 Codex 모드로 전환하세요. 응답이 터미널에 스트리밍되며, 셸로 다시 돌아가도 메시지 컨텍스트가 유지됩니다.

## 요구 사항

- Zsh
- [jq](https://jqlang.org/)
- [Codex CLI](https://github.com/openai/codex) (`codex login`으로 인증됨)

## 설치

### Oh My Zsh

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode \
  "${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/plugins/zsh-codex-mode"
```

`.zshrc`의 plugins에 `zsh-codex-mode`를 추가하세요:

```zsh
plugins=(... zsh-codex-mode)
```

### 수동 설치

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode ~/.zsh/zsh-codex-mode
```

그런 다음 `.zshrc`에서 플러그인을 불러옵니다:

```zsh
source ~/.zsh/zsh-codex-mode/zsh-codex-mode.plugin.zsh
```

## 설정

플러그인을 로드하기 전에 다음 변수를 설정하세요:

| 변수 | 기본값 | 설명 |
| --- | --- | --- |
| `ZSH_CODEX_MODE_PROMPT` | `✨ ` | 공백을 포함한 프롬프트 |
| `ZSH_CODEX_MODE_INPUT_STYLE` | `fg=green` | ZLE 입력 스타일; 비워 두면 비활성화 |
| `ZSH_CODEX_MODE_KEY` | `^X` | 전환 키; 비워 두면 바인딩 비활성화 |
| `ZSH_CODEX_MODE_ACTIVITY_MAX_LENGTH` | `100` | 명령어 및 경로 미리보기의 양수 최대 길이 |
| `ZSH_CODEX_MODE_SHOW_ACTIVITY` | `1` | 도구 활동 표시 시 `1`, 숨길 시 `0` |
| `ZSH_CODEX_MODE_MODEL` | Codex 설정 | 모델 |
| `ZSH_CODEX_MODE_REASONING_EFFORT` | Codex 설정 | `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max` 또는 `ultra`; 모델에 따라 다름 |
| `ZSH_CODEX_MODE_SANDBOX` | Codex 설정 | `read-only`, `workspace-write` 또는 `danger-full-access` |
| `ZSH_CODEX_MODE_APPROVAL_POLICY` | Codex 설정 | `untrusted`, `on-request` 또는 `never` |
| `ZSH_CODEX_MODE_MCP` | Codex 설정 | `inherit` 또는 `disabled` |

## 사용법

| 키 | 동작 |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>X</kbd> | 컨텍스트를 유지한 채 셸과 Codex 모드 전환 |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Codex 모드를 종료하고 컨텍스트 폐기 |
| <kbd>Enter</kbd> | 메시지 전송 |

도구 호출은 간결한 `›` 힌트로 표시되며, 명령어 출력과 추론 과정은 숨겨집니다. Codex 플러그인은 비활성화됩니다.

Codex 모드에서는 zsh-autosuggestions와 zsh-syntax-highlighting이 일시 중지됩니다. zsh-vi-mode는 계속 지원됩니다.

## 라이선스

MIT
