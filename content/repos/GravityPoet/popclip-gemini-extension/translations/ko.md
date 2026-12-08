<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/GravityPoet/popclip-gemini-extension) | 
[English](https://zdoc.app/en/GravityPoet/popclip-gemini-extension) | 
[Español](https://zdoc.app/es/GravityPoet/popclip-gemini-extension) | 
[français](https://zdoc.app/fr/GravityPoet/popclip-gemini-extension) | 
[日本語](https://zdoc.app/ja/GravityPoet/popclip-gemini-extension) | 
[한국어](https://zdoc.app/ko/GravityPoet/popclip-gemini-extension) | 
[Português](https://zdoc.app/pt/GravityPoet/popclip-gemini-extension) | 
[Русский](https://zdoc.app/ru/GravityPoet/popclip-gemini-extension) | 
[中文](https://zdoc.app/zh/GravityPoet/popclip-gemini-extension)


# Gemini PopClip Extension

이 버전은 정상 작동이 검증되었습니다: 텍스트를 선택한 후 아이콘을 클릭하면 자동으로 Gemini가 열리고 템플릿이 붙여넣어집니다.

## 기술적 배경 (URL 사전 채우기를 사용하지 않는 이유)

사용자 측 문제가 아닙니다. 현재 일반 사용자용 Gemini(`gemini.google.com`)는 URL 매개변수(`?q=` 또는 `?prompt=` 등)를 통해 프롬프트를 미리 채우는 경로를 기본적으로 차단하고 있습니다. "이동 후 원클릭 입력"을 구현하려면 이 기능을 공식적으로 기본 지원하는 Google AI Studio로 직접 전환하거나, 로컬 OS 스크립트 또는 브라우저 확장 프로그램을 사용해 데이터를 강제로 주입해야 합니다.

### 핵심 사실 / 판단 기준

- 일반 사용자 측 방어 메커니즘: 크로스 사이트 스크립팅(XSS) 공격 방지 및 플랫폼 악용 방지를 위해 Google은 `gemini.google.com`에서 외부 URL 매개변수를 입력창에 직접 기록하는 로직을 제거했습니다. 알 수 없는 쿼리 매개변수가 포함된 경우 페이지 로드 후 자동으로 잘리거나 무시될 수 있습니다.
- 개발자 측 개방: Google AI Studio는 개발자 측에 URL 사전 채우기 기능을 유지하고 있으며, `?prompt=`를 통한 이동 및 사전 채우기를 지원합니다.

## 사용 방법

1. `Gemini.popclipextz`를 다운로드하여 설치합니다.
2. 아무 앱에서나 텍스트를 선택한 뒤 Gemini 아이콘을 클릭합니다.
3. `https://gemini.google.com/u/1/app`이 자동으로 열립니다.
4. 입력창에 다음 템플릿이 자동으로 붙여넣어집니다:

```text
【原文】
<选中文本>

【问题】
```

5. `【问题】` 아래에 질문을 입력하고 전송합니다.

## 동작 설명

- 입력 팝업창이 뜨지 않습니다.
- 자동으로 전송되지 않습니다.
- 자동 붙여넣기는 macOS 손쉬운 사용 권한(PopClip)에 의존합니다.
- 자동 붙여넣기에 실패한 경우에도 템플릿은 클립보드에 복사되어 있으므로 `Command+V`로 수동 붙여넣기할 수 있습니다.
- PopClip 설정 창에서 실행을 비활성화할 수 있습니다(`excludedApps`).

## 다운로드

- Releases: <https://github.com/GravityPoet/popclip-gemini-extension/releases>

## 공식 디렉터리 PR

- <https://github.com/pilotmoon/PopClip-Extensions/pull/1322>
