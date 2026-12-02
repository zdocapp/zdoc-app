<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ru)

# 번체→간체 (Simplified Chinese Converter)

웹페이지의 중국어 번체자를 원클릭으로 간체자로 변환하며, [https://api.zhconvert.org/convert](https://api.zhconvert.org/convert)를 기반으로 구현되었습니다.

## 기능 소개
- 웹페이지의 모든 표시 가능한 텍스트 노드를 순회하여 번체자를 간체자로 일괄 변환합니다.
- 유저스크립트 메뉴를 통한 원클릭 변환을 지원합니다.
- 웹페이지의 기존 구조를 유지하고 텍스트 내용만 교체합니다.

## 설치 방법
1. [Tampermonkey](https://www.tampermonkey.net/) 또는 [Violentmonkey](https://violentmonkey.github.io/) 등의 유저스크립트 관리자를 설치합니다.
2. 이 저장소의 `simplified-chinese-converter.user.js` 파일을 다운로드합니다.
3. 스크립트 관리자에서 새 스크립트를 만들고 내용을 붙여넣은 뒤 저장합니다.

## 사용 방법
- 스크립트를 설치한 후 브라우저 오른쪽 상단의 스크립트 메뉴를 클릭하고 "简"을 선택하면 현재 웹페이지의 모든 번체자가 간체자로 원클릭 변환됩니다.
- (선택 사항) 플로팅 버튼이 필요하면 `addBtn();`의 주석을 해제하세요.

## 주요 원리
- `TreeWalker`를 사용하여 웹페이지의 모든 표시 가능한 텍스트 노드를 순회하고 `<script>`, `<style>`, `<code>` 등의 태그 내부 콘텐츠를 필터링합니다.
- 모든 텍스트를 연결하여 [ZhConvert API](https://api.zhconvert.org/convert)로 전송해 변환합니다.
- 변환된 간체자 텍스트를 원래 순서대로 페이지에 다시 적용합니다.

## 주의 사항
- 현재 페이지 내용에만 적용되며 웹페이지 원본 파일은 수정하지 않습니다.
- 서드파티 API에 의존하므로 API를 사용할 수 없는 경우 변환할 수 없습니다.

## 라이선스
MIT
