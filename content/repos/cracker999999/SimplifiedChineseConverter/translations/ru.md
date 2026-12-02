<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ru)

# Традиционный → Упрощённый (Simplified Chinese Converter)

Преобразует традиционные китайские иероглифы на веб-страницах в упрощённый китайский одним нажатием, реализовано на базе [https://api.zhconvert.org/convert](https://api.zhconvert.org/convert).

## Возможности
- Обходит все видимые текстовые узлы веб-страницы и пакетно преобразует традиционные иероглифы в упрощённый китайский.
- Поддерживает запуск преобразования в один клик через меню пользовательских скриптов.
- Сохраняет исходную структуру веб-страницы, заменяя только текстовое содержимое.

## Установка
1. Установите менеджер пользовательских скриптов, например [Tampermonkey](https://www.tampermonkey.net/) или [Violentmonkey](https://violentmonkey.github.io/).
2. Скачайте файл `simplified-chinese-converter.user.js` из этого репозитория.
3. Создайте новый скрипт в менеджере скриптов, вставьте содержимое и сохраните.

## Использование
- После установки скрипта нажмите на меню скриптов в правом верхнем углу браузера и выберите «简», чтобы одним нажатием преобразовать весь традиционный китайский текст на текущей странице в упрощённый.
- (Необязательно) Если нужна плавающая кнопка, раскомментируйте `addBtn();`.

## Принцип работы
- Использует `TreeWalker` для обхода всех видимых текстовых узлов веб-страницы, отфильтровывая содержимое внутри тегов `<script>`, `<style>`, `<code>` и др.
- Объединяет весь текст и отправляет его в [ZhConvert API](https://api.zhconvert.org/convert) для преобразования.
- Подставляет преобразованный упрощённый текст обратно на страницу в исходном порядке.

## Примечания
- Действует только на содержимое текущей страницы и не изменяет исходные файлы веб-страницы.
- Зависит от стороннего API; если сервис недоступен, преобразование невозможно.

## Лицензия
MIT
