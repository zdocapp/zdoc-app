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

Эта версия успешно проверена: выделите текст, нажмите на значок — Gemini откроется автоматически и вставит шаблон.

## Техническое примечание (почему не используется предзаполнение через URL)

Дело не в вас: сейчас пользовательская версия Gemini (`gemini.google.com`) нативно блокирует предзаполнение промптов через параметры URL (такие как `?q=` или `?prompt=`). Чтобы реализовать «переход и заполнение в один клик», нужно либо перейти на Google AI Studio, который официально поддерживает эту возможность из коробки, либо использовать локальный скрипт ОС или расширение браузера для принудительной вставки данных.

### Ключевые факты / Критерии

- Механизм защиты на стороне потребителя: Для предотвращения атак межсайтового скриптинга (XSS) и злоупотреблений платформой Google удалил логику на `gemini.google.com`, позволявшую записывать внешние URL-параметры напрямую в поле ввода. При наличии неизвестных query-параметров страница может автоматически обрезать или игнорировать их после загрузки.
- Открыто для разработчиков: Google AI Studio сохраняет возможность предзаполнения через URL для разработчиков и поддерживает переход с предзаполнением по `?prompt=`.

## Использование

1. Скачайте и установите `Gemini.popclipextz`.
2. Выделите текст в любом приложении и нажмите на значок Gemini.
3. Автоматически откроется `https://gemini.google.com/u/1/app`.
4. В поле ввода автоматически вставится следующий шаблон:

```text
【原文】
<选中文本>

【问题】
```

5. Введите свой вопрос под `【问题】` и отправьте.

## Особенности поведения

- Диалоговое окно ввода не появляется.
- Автоматическая отправка не выполняется.
- Автовставка зависит от разрешений универсального доступа macOS (PopClip).
- Если автовставка не сработает, шаблон уже находится в буфере обмена — его можно вставить вручную с помощью `Command+V`.
- Отключить срабатывание можно в окне настроек PopClip (`excludedApps`).

## Загрузка

- Releases: <https://github.com/GravityPoet/popclip-gemini-extension/releases>

## PR в официальный каталог

- <https://github.com/pilotmoon/PopClip-Extensions/pull/1322>
