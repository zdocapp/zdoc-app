<div align="center">

# zdoc.app

**Бесплатный перевод README на 9 языков для open-source репозиториев GitHub без лишних файлов в репозитории — с ежедневной синхронизацией.**

[Сайт](https://zdoc.app) · [Добавить репозиторий (30 сек)](https://zdoc.app/en/add) · [GitHub Trending](https://zdoc.app/en/trending) · [Отправить через Issue](https://github.com/zdocapp/zdoc-app/issues/new?template=submit-repo.yml)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/zdocapp/zdoc-app) | 
[Español](https://zdoc.app/es/zdocapp/zdoc-app) | 
[Français](https://zdoc.app/fr/zdocapp/zdoc-app) | 
[日本語](https://zdoc.app/ja/zdocapp/zdoc-app) | 
[한국어](https://zdoc.app/ko/zdocapp/zdoc-app) | 
[Português](https://zdoc.app/pt/zdocapp/zdoc-app) | 
[Русский](https://zdoc.app/ru/zdocapp/zdoc-app) | 
[中文](https://zdoc.app/zh/zdocapp/zdoc-app)

</div>

---

## Почему мейнтейнеры выбирают zdoc.app

- **Никакого мусора в репозитории** — Ваш репозиторий и история git остаются чистыми. Не нужно поддерживать файлы `README_xx.md`, ревьюить шумные PR с переводами и настраивать секреты CI.
- **Ежедневная инкрементальная синхронизация** — Изменения в исходном `README.md` ежедневно отслеживаются по точному `git diff`, при этом обновляются только изменённые разделы, чтобы существующие переводы оставались согласованными.
- **Бесплатная аналитика читателей в реальном времени** — Каждая страница проекта включает живую мультиязычную панель UV/PV, позволяющую видеть, на каких языках вас читают по всему миру (`简体中文`, `日本語`, `한국어`, `Español` и др.).
- **Markdown, готовый для LLM** — Читатели и AI-инструменты могут копировать чистый переведённый Markdown (`Copy page for LLMs`), напрямую скачивать файлы `.md` или открывать страницы в ChatGPT в один клик.
- **Открытое и проверяемое качество** — Каждый переведённый файл, строгие статические проверки и diff обновлений прозрачно хранятся в этом публичном репозитории.

## Как это работает и гарантия качества

```text
Upstream README Commit ──▶ Exact git diff ──▶ Coding Agent Harness ──▶ Strict Static Gate ──▶ Global Edge (zdoc.app)
```

Большинство ботов для перевода README нарезают Markdown на произвольные фрагменты, вставляют хрупкие плейсхолдеры, изолированно вызывают «сырые» API LLM и склеивают текст обратно — из-за чего часто теряется контекст документа, ломаются сложный HTML и таблицы, а терминология начинает «плавать».

**zdoc.app использует принципиально иной подход:**

- **Coding Agent Harness вместо фрагментации через сырой API** — Вместо искусственной нарезки и склейки текста zdoc запускает **Coding Agent** напрямую для работы с полным `README.md`. Имея контекст всего файла и нативные инструменты редактирования, агент выполняет точечный перевод, сохраняя стиль, техническую точность и структуру документа значительно лучше изолированных вызовов API.
- **Точечные инкрементальные обновления по `git diff`** — При изменении исходного README zdoc никогда не переводит весь документ заново без необходимости. Он анализирует точный `git diff` и обновляет только изменённые абзацы, заголовки или строки таблиц, сохраняя проверенные переводы стабильными.
- **Строгое сохранение структуры и терминологии** — Блоки кода, встроенный код, CLI-команды, пути к файлам, бейджи, HTML-разметка (`<details>`, `<picture>`, `<table>`), GitHub Callouts (`[!NOTE]`, `[!TIP]`, `[!WARNING]` и т. д.) и заданные для репозитория `preserve_terms` строго сохраняются. Относительные ссылки и изображения автоматически разрешаются на этапе сборки, поэтому ничего не ломается.
- **Детерминированный шлюз качества без предупреждений** — Перед публикацией любого обновления каждый языковой файл обязан пройти `validate.mjs --strict` с **0 ошибок и 0 предупреждений**: проверяются соответствие SHA исходного коммита, сбалансированность маркеров блоков кода, точное соответствие URL 1:1 (ни одной изменённой или потерянной ссылки), количество GitHub Callouts, целостность целевой письменности, защита от обрезания текста и отсутствие вступлений ИИ или артефактов плейсхолдеров.

## Встроенная аналитика читателей

Узнайте, в каких регионах и на каких языках действительно читают вашу документацию — функция автоматически включена для каждого проиндексированного репозитория без скриптов отслеживания и создания аккаунта:

<p align="center">
  <img src="./docs/assets/reader-analytics-preview.png" alt="Панель аналитики читателей в zdoc.app с отображением читателей онлайн в реальном времени, 30-дневной мультиязычной динамики и разбивки по языкам" width="780" />
</p>

## Поддерживаемые языки (9)

`English` · `简体中文` · `日本語` · `한국어` · `Español` · `Français` · `Deutsch` · `Português` · `Русский`

## Избранные проекты на базе zdoc.app

| Репозиторий | Stars | Живые предпросмотры (все 8 языков перевода) |
| --- | :---: | --- |
| [`Significant-Gravitas/AutoGPT`](https://github.com/Significant-Gravitas/AutoGPT) | ![Stars](https://img.shields.io/github/stars/Significant-Gravitas/AutoGPT?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Significant-Gravitas/AutoGPT) · [日本語](https://zdoc.app/ja/Significant-Gravitas/AutoGPT) · [한국어](https://zdoc.app/ko/Significant-Gravitas/AutoGPT) · [Español](https://zdoc.app/es/Significant-Gravitas/AutoGPT) · [Français](https://zdoc.app/fr/Significant-Gravitas/AutoGPT) · [Deutsch](https://zdoc.app/de/Significant-Gravitas/AutoGPT) · [Português](https://zdoc.app/pt/Significant-Gravitas/AutoGPT) · [Русский](https://zdoc.app/ru/Significant-Gravitas/AutoGPT) |
| [`Shubhamsaboo/awesome-llm-apps`](https://github.com/Shubhamsaboo/awesome-llm-apps) | ![Stars](https://img.shields.io/github/stars/Shubhamsaboo/awesome-llm-apps?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Shubhamsaboo/awesome-llm-apps) · [日本語](https://zdoc.app/ja/Shubhamsaboo/awesome-llm-apps) · [한국어](https://zdoc.app/ko/Shubhamsaboo/awesome-llm-apps) · [Español](https://zdoc.app/es/Shubhamsaboo/awesome-llm-apps) · [Français](https://zdoc.app/fr/Shubhamsaboo/awesome-llm-apps) · [Deutsch](https://zdoc.app/de/Shubhamsaboo/awesome-llm-apps) · [Português](https://zdoc.app/pt/Shubhamsaboo/awesome-llm-apps) · [Русский](https://zdoc.app/ru/Shubhamsaboo/awesome-llm-apps) |
| [`shiyu-coder/Kronos`](https://github.com/shiyu-coder/Kronos) | ![Stars](https://img.shields.io/github/stars/shiyu-coder/Kronos?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/shiyu-coder/Kronos) · [日本語](https://zdoc.app/ja/shiyu-coder/Kronos) · [한국어](https://zdoc.app/ko/shiyu-coder/Kronos) · [Español](https://zdoc.app/es/shiyu-coder/Kronos) · [Français](https://zdoc.app/fr/shiyu-coder/Kronos) · [Deutsch](https://zdoc.app/de/shiyu-coder/Kronos) · [Português](https://zdoc.app/pt/shiyu-coder/Kronos) · [Русский](https://zdoc.app/ru/shiyu-coder/Kronos) |
| [`lfnovo/open-notebook`](https://github.com/lfnovo/open-notebook) | ![Stars](https://img.shields.io/github/stars/lfnovo/open-notebook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/lfnovo/open-notebook) · [日本語](https://zdoc.app/ja/lfnovo/open-notebook) · [한국어](https://zdoc.app/ko/lfnovo/open-notebook) · [Español](https://zdoc.app/es/lfnovo/open-notebook) · [Français](https://zdoc.app/fr/lfnovo/open-notebook) · [Deutsch](https://zdoc.app/de/lfnovo/open-notebook) · [Português](https://zdoc.app/pt/lfnovo/open-notebook) · [Русский](https://zdoc.app/ru/lfnovo/open-notebook) |
| [`rustfs/rustfs`](https://github.com/rustfs/rustfs) | ![Stars](https://img.shields.io/github/stars/rustfs/rustfs?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/rustfs/rustfs) · [日本語](https://zdoc.app/ja/rustfs/rustfs) · [한국어](https://zdoc.app/ko/rustfs/rustfs) · [Español](https://zdoc.app/es/rustfs/rustfs) · [Français](https://zdoc.app/fr/rustfs/rustfs) · [Deutsch](https://zdoc.app/de/rustfs/rustfs) · [Português](https://zdoc.app/pt/rustfs/rustfs) · [Русский](https://zdoc.app/ru/rustfs/rustfs) |
| [`topoteretes/cognee`](https://github.com/topoteretes/cognee) | ![Stars](https://img.shields.io/github/stars/topoteretes/cognee?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/topoteretes/cognee) · [日本語](https://zdoc.app/ja/topoteretes/cognee) · [한국어](https://zdoc.app/ko/topoteretes/cognee) · [Español](https://zdoc.app/es/topoteretes/cognee) · [Français](https://zdoc.app/fr/topoteretes/cognee) · [Deutsch](https://zdoc.app/de/topoteretes/cognee) · [Português](https://zdoc.app/pt/topoteretes/cognee) · [Русский](https://zdoc.app/ru/topoteretes/cognee) |
| [`onlook-dev/onlook`](https://github.com/onlook-dev/onlook) | ![Stars](https://img.shields.io/github/stars/onlook-dev/onlook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/onlook-dev/onlook) · [日本語](https://zdoc.app/ja/onlook-dev/onlook) · [한국어](https://zdoc.app/ko/onlook-dev/onlook) · [Español](https://zdoc.app/es/onlook-dev/onlook) · [Français](https://zdoc.app/fr/onlook-dev/onlook) · [Deutsch](https://zdoc.app/de/onlook-dev/onlook) · [Português](https://zdoc.app/pt/onlook-dev/onlook) · [Русский](https://zdoc.app/ru/onlook-dev/onlook) |
| [`BuilderIO/gpt-crawler`](https://github.com/BuilderIO/gpt-crawler) | ![Stars](https://img.shields.io/github/stars/BuilderIO/gpt-crawler?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/BuilderIO/gpt-crawler) · [日本語](https://zdoc.app/ja/BuilderIO/gpt-crawler) · [한국어](https://zdoc.app/ko/BuilderIO/gpt-crawler) · [Español](https://zdoc.app/es/BuilderIO/gpt-crawler) · [Français](https://zdoc.app/fr/BuilderIO/gpt-crawler) · [Deutsch](https://zdoc.app/de/BuilderIO/gpt-crawler) · [Português](https://zdoc.app/pt/BuilderIO/gpt-crawler) · [Русский](https://zdoc.app/ru/BuilderIO/gpt-crawler) |
| [`confident-ai/deepeval`](https://github.com/confident-ai/deepeval) | ![Stars](https://img.shields.io/github/stars/confident-ai/deepeval?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/confident-ai/deepeval) · [日本語](https://zdoc.app/ja/confident-ai/deepeval) · [한국어](https://zdoc.app/ko/confident-ai/deepeval) · [Español](https://zdoc.app/es/confident-ai/deepeval) · [Français](https://zdoc.app/fr/confident-ai/deepeval) · [Deutsch](https://zdoc.app/de/confident-ai/deepeval) · [Português](https://zdoc.app/pt/confident-ai/deepeval) · [Русский](https://zdoc.app/ru/confident-ai/deepeval) |
| [`HuLaSpark/HuLa`](https://github.com/HuLaSpark/HuLa) | ![Stars](https://img.shields.io/github/stars/HuLaSpark/HuLa?style=flat-square&label=%E2%98%85) | [English](https://zdoc.app/en/HuLaSpark/HuLa) · [日本語](https://zdoc.app/ja/HuLaSpark/HuLa) · [한국어](https://zdoc.app/ko/HuLaSpark/HuLa) · [Español](https://zdoc.app/es/HuLaSpark/HuLa) · [Français](https://zdoc.app/fr/HuLaSpark/HuLa) · [Deutsch](https://zdoc.app/de/HuLaSpark/HuLa) · [Português](https://zdoc.app/pt/HuLaSpark/HuLa) · [Русский](https://zdoc.app/ru/HuLaSpark/HuLa) |

## Добавьте свой репозиторий за 30 секунд

1. Откройте **[zdoc.app/en/add](https://zdoc.app/en/add)** (или **[zdoc.app/zh/add](https://zdoc.app/zh/add)**) и введите `owner/repo` — исходный язык вашего README автоматически исключается из сниппета, а вы можете выбрать все поддерживаемые языки или только нужное подмножество.
2. Скопируйте сгенерированную языковую панель в формате Markdown или HTML в начало вашего `README.md` и отправьте изменения в ветку по умолчанию.
3. Нажмите **Проверить ссылку и отправить** (или просто перейдите по любой только что добавленной ссылке zdoc) — после проверки ваш репозиторий автоматически встанет в очередь без заполнения Issue вручную, а переводы будут опубликованы в ежедневном пакете (обычно появляются в течение 24 часов).

## Часто задаваемые вопросы (FAQ)

**Будет ли zdoc открывать PR или добавлять файлы в мой репозиторий?**  
Нет. zdoc никогда не записывает данные в ваш репозиторий, не открывает PR с переводами и не требует установки GitHub App или предоставления токенов. Вы просто добавляете в свой `README.md` языковую панель со ссылками на `zdoc.app`.

**Это действительно бесплатно?**  
Да — на 100% бесплатно для публичных open-source репозиториев, без регистрации, платных тарифов и привязки банковской карты.

**Как синхронизируются обновления? Изменение одной строки вызовет повторный перевод всего README?**  
zdoc ежедневно проверяет проиндексированные репозитории. При изменении `README.md` он вычисляет точный `git diff` и применяет точечные инкрементальные правки только к изменённым разделам, оставляя остальные части нетронутыми.

**Не сломаются ли блоки кода, относительные пути к изображениям, бейджи или сложный HTML?**  
Нет. Блоки кода, встроенный код, HTML-атрибуты, бейджи и GitHub Callouts строго сохраняются, относительные ссылки и изображения автоматически разрешаются относительно вашего репозитория, а каждое обновление перед публикацией обязано пройти `validate.mjs --strict` с 0 ошибок и 0 предупреждений.

**Можно ли выбрать только определённые языки или защитить названия брендов и технические термины?**  
Да. На странице [zdoc.app/en/add](https://zdoc.app/en/add) можно выбрать либо все поддерживаемые языки, либо только нужное подмножество — zdoc автоматически подстраивается под языки, указанные в вашем README. Чтобы оставить определённые названия брендов или технические термины без перевода (`preserve_terms`), укажите их при отправке или откройте Issue в любое время.

**Как посмотреть аналитику читателей для моего проекта?**  
Никаких скриптов отслеживания и учётных записей не требуется. Откройте любую страницу вашего проекта на `zdoc.app` и нажмите **Тренды по языкам** внизу, чтобы увидеть число читателей онлайн в реальном времени и трафик за 7/30 дней с разбивкой по языкам.

**Как сообщить об ошибке в переводе или отказаться от участия?**  
Каждый переведённый файл публично размещён в этом репозитории — вы всегда можете открыть Issue или отправить PR, чтобы улучшить формулировку. Если вы захотите отказаться от сервиса, просто удалите ссылки zdoc из своего `README.md` — никакой привязки (lock-in) нет.
