<div align="center">
<p align="center">
  <img src="assets/icon/icon.svg" style="width: 50%; height: auto;">
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[English](https://www.readme-i18n.com/geosmart/lumma?lang=en) |
[中文](https://www.readme-i18n.com/geosmart/lumma?lang=zh) |
[Español](https://www.readme-i18n.com/geosmart/lumma?lang=es) |
[Deutsch](https://www.readme-i18n.com/geosmart/lumma?lang=de) |
[français](https://www.readme-i18n.com/geosmart/lumma?lang=fr) |
[Português](https://www.readme-i18n.com/geosmart/lumma?lang=pt) |
[Русский](https://www.readme-i18n.com/geosmart/lumma?lang=ru) |
[日本語](https://www.readme-i18n.com/geosmart/lumma?lang=ja) |
[한국어](https://www.readme-i18n.com/geosmart/lumma?lang=ko)

</div>

---

# Lumma: AI 네이티브 질의응답형 일기 앱

<div align="center">
  <strong>매일 기록하고 질문으로 사유하며, 마음이 느끼는 바에서 스스로 해답을 얻습니다.</strong>
</div>

> 일상을 기록하는 것을 좋아하고 지식 베이스로 Obsidian을 사용하고 있지만, Android용 Obsidian의 사용 경험이 좋지 않고 AI 플러그인도 너무 무거워서 기록용으로 Lumma라는 일기 앱을 개발했습니다.
> Android에서는 Markdown 형식으로 로컬에 저장되며, WebDAV 또는 Obsidian 플러그인을 통해 서버로 동기화한 뒤 PC에서 다시 동기화할 수 있습니다.

## 기능 스크린샷

<div align="center">
  <img src="docs/screenshots/v1.0.0/home.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/chat.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/summary.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/diary_detail.jpg" width="200">
</div>
<div align="center">
  <img src="docs/screenshots/v1.0.0/diary_list.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/diary_mode.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/setting_llm.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/setting_prompt.jpg" width="200">
</div>
<div align="center">
  <img src="docs/screenshots/v1.0.0/summary_prompt.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/setting_qa.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/sync.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/theme.jpg" width="200">
</div>

## 사용 방법
제가 현재 사용하는 방식은 다음과 같습니다:
1. 모바일에서 `Lumma` 의 `WeChat 음성 입력` 으로 일기 내용을 기록합니다;
2. `Webdav` 플러그인이나 `Obsidian 클라이언트` 를 기반으로 클라우드에 동기화합니다;
3. `PC용 Obsidian` 에서 Lumma의 일기 내용을 동기화합니다;
4. 주간 요약에서 태그별로 일기 내용을 집계 및 통계합니다

## 핵심 기능

### 일기 모드

- **타임라인 서술(Q&A)**: AI에 의존하지 않고 언제든 기록
- **AI 채팅(Chat)**: 친구처럼 대화하며 AI와 내면의 감정을 자유롭게 교류

### AI 역량

- 다양한 주류 대형 언어 모델(LLM) 연동 지원
- 질의응답형 일기 및 요약 자동 생성
- 제목과 분류 태그 지능형 추출
- 사용자 지정 프롬프트 및 대화 스타일 지원

### 데이터 동기화
- 모든 일기를 로컬에 Markdown 형식으로 영구 저장
- WebDAV 클라우드 동기화 지원
- Advanced URI를 통한 Obsidian 자동 동기화 트리거 지원
