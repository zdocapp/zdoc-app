<div align="center">

<img src="docs/assets/icon.png" width="108" height="108" alt="Иконка приложения Noda" />

# Noda

**Позвольте Claude Code и Codex рисовать архитектурные диаграммы — а затем дорабатывайте их нативно на macOS.**

*Эскизный стиль Excalidraw × архитектурная точность Draw.io · Встроенный `noda` CLI и Agent Skill · 3,5 МБ на чистом Swift*

<p>
  <a href="https://woodui.com/noda/en/">
    <img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Официальный сайт" />
  </a>
  <a href="https://woodui.com/noda/en/templates/">
    <img src="https://img.shields.io/badge/Templates-Template%20Center-0EA5E9?style=flat-square" alt="Центр шаблонов" />
  </a>
  <a href="https://github.com/woodti/noda/releases/latest">
    <img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Последний релиз" />
  </a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Чистый Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Нотаризовано Apple" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="Лицензия MIT" />
  </a>
  <a href="https://linux.do/">
    <img src="https://img.shields.io/badge/LINUX%20DO-Community-f8c12c?style=flat-square" alt="LINUX DO" />
  </a>
  <a href="https://t.me/noda_mac">
    <img src="https://img.shields.io/badge/Telegram-Community-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Группа в Telegram" />
  </a>
</p>

<p>
  <a href="#use-with-claude-code--codex"><b>Claude Code &amp; Codex</b></a> ·
  <a href="#two-visual-engines"><b>Визуальные стили</b></a> ·
  <a href="#why-noda"><b>Сравнение</b></a> ·
  <a href="#installation"><b>Установка</b></a> ·
  <a href="https://woodui.com/noda/en/templates/"><b>Шаблоны</b></a> ·
  <a href="README.zh-CN.md"><b>简体中文</b></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[简体中文](README.zh-CN.md) |
[Deutsch](https://zdoc.app/de/woodti/noda) | 
[Español](https://zdoc.app/es/woodti/noda) | 
[Français](https://zdoc.app/fr/woodti/noda) | 
[日本語](https://zdoc.app/ja/woodti/noda) | 
[한국어](https://zdoc.app/ko/woodti/noda) | 
[Português](https://zdoc.app/pt/woodti/noda) | 
[Русский](https://zdoc.app/ru/woodti/noda)

<br />

<img src="docs/assets/hero-showcase.gif" alt="Демо Noda: эскизный и чертёжный стили, архитектурные диаграммы, интеллект-карты и интерактивные таблицы" width="100%" />

</div>

---

> **Хватит довольствоваться статическим ASCII или одноразовыми блоками Mermaid в чате.**
> Noda предоставляет **Claude Code**, **Codex** и другим ИИ-агентам для разработки нативный CLI (`noda`) и Agent Skill для создания, инспектирования, точечного редактирования и экспорта настоящих диаграмм — а вы можете перетаскивать элементы, перестраивать связи, менять стиль и доводить их до идеала в **нативном macOS-приложении весом 3,5 МБ на чистом Swift** без Electron, с масштабированием 120 Гц и локальными файлами `.noda`.

---

## Использование с Claude Code и Codex

Настройте прямое рисование ИИ-агентами в Noda за 30 секунд:

### 1. Установите Noda и `noda` CLI

```bash
brew install --cask woodti/tap/noda
```

*(Предпочитаете прямой DMG? Скачайте с [GitHub Releases](https://github.com/woodti/noda/releases/latest) и создайте символическую ссылку `/Applications/Noda.app/Contents/Helpers/noda` в `/opt/homebrew/bin/noda`.)*

### 2. Добавьте Agent Skill

**Claude Code** (официальный маркетплейс плагинов):
```bash
/plugin install noda --marketplace woodti/noda
```

**Codex / Cursor / OpenCode / Claude Code** (через `skills`):
```bash
npx skills add woodti/noda
```

### 3. Попросите вашего ИИ-агента нарисовать схему

- *«Просканируй этот репозиторий и нарисуй архитектуру сервисов в Noda в чертёжном стиле (blueprint).»*
- *«Прочитай доску `Order Service` в Noda, добавь кэш Redis и Kafka DLQ, а затем открой её.»*
- *«Преврати `docs/rfc-auth.md` в сбалансированную интеллект-карту и таблицу сравнения SLA на второй странице.»*
- *«Экспортируй `Order Service` в PNG 2× по пути `./docs/architecture.png` для PR.»*

### Горячая перезагрузка + отмена в один шаг по `⌘Z`

Когда агент выполняет `noda patch` или `noda mermaid` для доски, уже открытой в **Noda.app**, холст **автоматически обновляется на лету** и сохраняет снимок состояния — нажмите `⌘Z` в любой момент, чтобы откатить правку агента, или продолжайте дорабатывать макет вручную.

<details>
<summary><b>Посмотреть команды <code>noda</code> CLI, которые использует ваш агент</b></summary>

```bash
# Create a board from Mermaid and open it immediately in Noda.app
noda create "Order Service" --style architectural --theme blueprint --bg grid --mermaid - --open <<'EOF'
flowchart LR
  Client[Web & iOS] --> GW[API Gateway]
  GW --> Order[Order Service]
  Order --> DB[(PostgreSQL)]
  Order --> Cache[(Redis)]
EOF

# Inspect an existing board as token-efficient semantic JSON (node refs n1, n2, e1...)
noda list
noda read "Order Service" --format json

# Surgically add/update/delete/connect/group nodes without redrawing the whole board
noda patch "Order Service" --open <<'EOF'
{
  "summary": "Add Kafka event bus",
  "operations": [
    { "op": "createNode", "ref": "mq", "kind": "database", "role": "queue", "text": "Kafka", "near": "n3", "placement": "below", "stroke": "purple", "fill": "fillPurple" },
    { "op": "connect", "from": "n3", "to": "mq", "label": "OrderCreated", "routing": "orthogonal" }
  ]
}
EOF

# Generate native mind maps, Markdown tables, multi-page workbooks, and headless exports
noda mindmap "Roadmap" --outline @roadmap.md --layout balanced --open
noda table "Order Service" --new-page "SLAs" --markdown @slas.md
noda export "Order Service" --to ./docs/architecture.png --scale 2
noda schema   # Full CanvasPatchBatch JSON schema for AI agents
```

</details>

---

## Два визуальных движка

Переключайте одну и ту же диаграмму между **живым рукописным стилем в духе Excalidraw** (для мозговых штурмов и RFC) и **строгой архитектурной точностью в стиле Draw.io** (для проектной документации и ревью) одним кликом. Включает **7 подобранных тем** (*Warm Paper, Pure White, Sage, Mist, Blueprint, Midnight, Adaptive*) и **5 бесконечных фоновых сеток**.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Стиль Sketchy на теме Warm Paper" />
      <br />
      <sub><b>Sketchy · Warm Paper</b> — дружелюбная рукописная наглядность для поиска идей</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Стиль Architectural на инженерной теме Blueprint" />
      <br />
      <sub><b>Architectural · Blueprint</b> — чёткие векторы и ортогональные линии, готовые к ревью</sub>
    </td>
  </tr>
</table>

- **Многостраничные рабочие книги (`⌘T`)**: храните высокоуровневую архитектуру, потоки запросов, интеллект-карты и таблицы SLA вместе в одном документе `.noda`.
- **Умные якорные коннекторы**: тяните связи от любого порта на границе фигуры для автоматической привязки; при перемещении узлов плавные, прямые или ортогональные стрелки под 90° перестраиваются сами.

---

## Интеллект-карты, интерактивные таблицы и плавное редактирование

Больше, чем просто прямоугольники и стрелки — Noda объединяет три самых востребованных инженерных формата визуализации (**архитектурные диаграммы, интеллект-карты и структурированные таблицы**) на одном бесконечном нативном холсте.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Плавающая панель типографики Liquid Glass, инспектор и многовариантные раскладки интеллект-карт" width="100%" />
</div>

<br />

- **Нативные интерактивные интеллект-карты (`M`)**: нажимайте `Tab` для дочерних узлов и `⌘↩` для соседних; переключайтесь между авто-раскладками **Сбалансированная / Дерево вправо / Оргструктура сверху вниз**, сворачивайте ветки (значок `+N`) и импортируйте/экспортируйте структуры Markdown.
- **Редактируемые структурированные таблицы (`G`)**: двойной клик для редактирования ячеек прямо на холсте, `Tab` / `⇧Tab` для перехода между ячейками, перетаскивание границ столбцов, вставка любой **Markdown-таблицы** (`⌘V`) напрямую на холст и обратный экспорт в Markdown.
- **Типографика Liquid Glass**: перетаскивайте текстовые блоки напрямую или дважды кликните по любой фигуре — плавающая панель macOS 26 Liquid Glass мгновенно открывает управление размером, начертанием, гарнитурой, выравниванием и цветом шрифта.

---

## Локальная галерея, мгновенный поиск и встроенная ИИ-студия

Всё хранится в виде аккуратных локальных JSON-файлов в `~/Documents/Noda/` — их легко структурировать, версионировать в Git или синхронизировать через iCloud.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Визуальная галерея, папки, мгновенный поиск, AI & Skills Studio, Mermaid Studio и палитра команд" width="100%" />
</div>

<br />

- **Визуальная галерея и настоящие папки (`⇧⌘O`)**: галерея с живыми миниатюрами, сопоставленная 1:1 с реальными вложенными папками на диске, с закреплением, дублированием и мгновенной фильтрацией по папкам.
- **Полнотекстовый поиск быстрее миллисекунды (`⌘F`) и macOS Spotlight**: ищите по всем доскам и страницам по тексту, `#tag`, `@role` или инициалам китайского пиньиня — плюс автоматическая индексация в macOS Spotlight.
- **Встроенная AI & Skills Studio (`⇧⌘A`)**: создавайте диаграммы, интеллект-карты, таблицы или точечные правки прямо в приложении через **DeepSeek**, **Apple Intelligence**, любой **OpenAI-совместимый эндпоинт** или локальную **Ollama**, опираясь на комбинируемые промпты `SKILL.md`.
- **Открытые форматы, никакой привязки к платформе**: двусторонняя **Mermaid Studio (`⇧⌘M`)**, нативный импорт/экспорт `.excalidraw`, векторный **SVG** и **2× Retina PNG** (`⇧⌘C` копирует сразу в буфер обмена).

---

## Почему Noda

| Возможность | Noda | Excalidraw | Draw.io | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: |
| **Claude Code & Codex CLI + Agent Skill** | ✅ Встроено + горячая перезагрузка | ❌ | ❌ | ❌ |
| **Нативный macOS на чистом Swift (без Electron)** | ✅ ~3,5 МБ | ❌ Web / PWA | ❌ Electron / Web | ✅ Нативный |
| **Переключение Sketchy ↔ Architectural в 1 клик** | ✅ Двойной движок | Только Sketchy | Только Architectural | ❌ |
| **Нативные интеллект-карты и таблицы** | ✅ Первоклассная поддержка | ❌ | Частично | ❌ |
| **Настоящие локальные папки + Визуальная галерея** | ✅ Локальный приоритет | Файлы вручную | Файлы вручную | Только iCloud |
| **Двусторонний обмен с Mermaid и `.excalidraw`** | ✅ Двусторонний | Только импорт | Частично | ❌ |
| **Открытый исходный код и бесплатно навсегда** | ✅ MIT | ✅ MIT | ✅ Apache-2.0 | Закрытый |

---

## Установка

> **Требования**: macOS 26.0+ · Apple Silicon (серия M)

### Вариант 1: Homebrew (рекомендуется — устанавливает `Noda.app` и `noda` CLI)

```bash
brew install --cask woodti/tap/noda
```

### Вариант 2: Подписанный и нотаризованный DMG

Скачайте последний `Noda-x.y.z-arm64.dmg` с [GitHub Releases](https://github.com/woodti/noda/releases/latest) или [woodui.com/noda](https://woodui.com/noda/en/download/). Приложение подписано Apple Developer ID и прошло нотаризацию Apple.

Чтобы сделать встроенный CLI доступным в `$PATH`:
```bash
ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda
```

### Вариант 3: Сборка из исходного кода

```bash
git clone https://github.com/woodti/noda.git
cd noda
./scripts/build-app.sh
open dist/Noda.app
```

### Опционально: настройка встроенного ИИ

Все функции холста, CLI, интеллект-карт, таблиц, галереи и экспорта работают на 100 % офлайн без API-ключа. Если вы также хотите использовать встроенную AI Studio (`⇧⌘A`), откройте Настройки (`⌘,`), чтобы ввести ключ DeepSeek, переключиться на **Apple Intelligence**, подключить локальную **Ollama** или указать любой OpenAI-совместимый эндпоинт (либо добавьте `DEEPSEEK_API="sk-..."` в `~/.env`).

---

## Горячие клавиши

<details>
<summary>Развернуть полную шпаргалку по горячим клавишам</summary>

| Категория | Сочетание | Действие |
| :--- | :--- | :--- |
| **Навигация** | `Space + Drag` / Прокрутка двумя пальцами | Перемещение по бесконечному холсту |
| | `⌘0` / `⌘1` | Сбросить масштаб / Поместить всё на экран |
| | `⌘T` | Новая страница в рабочей книге |
| **Инструменты** | `V` / `H` | Выделение / Рука |
| | `R` / `U` / `O` / `D` / `B` | Прямоугольник / Скруглённая карточка / Эллипс / Ромб / База данных |
| | `A` / `L` / `P` / `T` | Стрелка / Линия / Свободное рисование / Текст |
| | `N` / `M` / `G` / `F` | Стикер / Интеллект-карта / Таблица / Фрейм |
| **Интеллект-карта и таблица** | `Tab` / `⌘↩` | Добавить дочерний / соседний узел (или переход по ячейкам таблицы) |
| **Продуктивность** | `⌘F` | Полнотекстовый поиск (`#tag`, `@role`, пиньинь) |
| | `⌘K` | Палитра команд в стиле Spotlight |
| | `⇧⌘O` | Визуальная галерея и папки |
| | `⇧⌘A` / `⇧⌘M` | AI & Skills Studio / Mermaid Studio |
| **Экспорт** | `⇧⌘C` | Копировать 2× Retina PNG в буфер обмена |
| | `⌘,` | Настройки |

</details>

---

## Благодарности и лицензия

Опубликовано в сообществе [LINUX DO](https://linux.do/).

Noda написана на чистом Swift без сторонних зависимостей, вдохновлена следующими замечательными проектами с открытым исходным кодом и совместима с ними:

- [Excalidraw](https://github.com/excalidraw/excalidraw) и [Rough.js](https://github.com/rough-stuff/rough) — рукописная эстетика и двусторонняя поддержка формата `.excalidraw`
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — архитектурная точность, ортогональные коннекторы и многостраничные рабочие книги
- [tldraw](https://github.com/tldraw/tldraw) — плавная работа с бесконечным холстом и философия local-first
- [Mermaid](https://github.com/mermaid-js/mermaid) — двусторонние сценарии «текст ↔ диаграмма»
- [Homebrew](https://github.com/Homebrew/brew) — простая установка на macOS

- Присоединяйтесь к [сообществу в Telegram](https://t.me/noda_mac), чтобы делиться схемами, собственными промптами `SKILL.md` и отзывами.
- Мы рады вашим Issue и Pull Request.
- Распространяется под лицензией [MIT License](LICENSE).

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Присоединиться к группе Noda в Telegram" />
  </a>
  <br />
  <sub>Отсканируйте или нажмите, чтобы присоединиться к <a href="https://t.me/noda_mac">группе Noda в Telegram (t.me/noda_mac)</a></sub>
  <br /><br />
  <sub>Создано на Swift для macOS · Для людей и ИИ-агентов разработки</sub>
</div>
