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

# Lumma: ИИ-нативное приложение для дневника в формате «вопрос-ответ»

<div align="center">
  <strong>Записывай каждый день, размышляй через вопросы; то, что чувствует сердце, само находит ответ.</strong>
</div>

> Я люблю вести записи о жизни и использую Obsidian в качестве базы знаний, но работа с Obsidian на Android не слишком удобна, а ИИ-плагины слишком тяжёлые, поэтому я разработал приложение для дневника Lumma.
> На Android записи сохраняются локально в формате Markdown, их можно синхронизировать с сервером через WebDAV или плагин Obsidian, а затем синхронизировать на ПК.

## Скриншоты функций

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

## Как использовать
Сейчас я использую приложение следующим образом:
1. На телефоне записываю дневниковые заметки в `Lumma` с помощью `голосового ввода WeChat`;
2. Синхронизирую с облаком через плагин `Webdav` или `клиент Obsidian`;
3. Синхронизирую содержимое дневника Lumma на `ПК-версии Obsidian`;
4. В еженедельных итогах собираю статистику записей по тегам

## Ключевые возможности

### Режимы дневника

- **Хронологическое повествование (Q&A)**: записывайте в любое время без зависимости от ИИ
- **ИИ-чат (Chat)**: общайтесь как с другом и свободно делитесь внутренними переживаниями с ИИ

### Возможности ИИ

- Поддержка подключения различных популярных больших языковых моделей (LLM)
- Автоматическая генерация дневников в формате «вопрос-ответ» и кратких сводок
- Интеллектуальное извлечение заголовков и тегов категорий
- Поддержка пользовательских промптов и стилей диалога

### Синхронизация данных
- Все записи дневника сохраняются локально в формате Markdown
- Поддержка облачной синхронизации по WebDAV
- Поддержка запуска автоматической синхронизации Obsidian через Advanced URI
