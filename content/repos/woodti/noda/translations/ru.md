<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Иконка приложения Noda" />

# Noda

### Лёгкая нативная бесконечная доска для macOS на чистом Swift — без зависимостей, без Electron, local-first и с поддержкой AI Agent

*Уют ручного наброска Excalidraw × архитектурная точность Draw.io · ~5 МБ · Встроенный `noda` CLI и Claude Code / Codex Skill*

<p>
  <a href="https://woodui.com/noda/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Официальный сайт" /></a>
  <a href="https://woodui.com/noda/templates/"><img src="https://img.shields.io/badge/Templates-10%E5%A5%97%E5%85%8D%E8%B4%B9%E6%A8%A1%E6%9D%BF-0EA5E9?style=flat-square" alt="Центр шаблонов" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Последний релиз" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Чистый Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Нотаризовано Apple" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="Лицензия MIT" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Группа Telegram" /></a>
  <a href="#community"><img src="https://img.shields.io/badge/WeChat-%E5%BE%AE%E4%BF%A1%E4%BA%A4%E6%B5%81%E7%BE%A4-07C160?style=flat-square&logo=wechat&logoColor=white" alt="Группа WeChat" /></a>
</p>

<p>
  <b>简体中文</b> ·
  <a href="README.en.md">English</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a>
</p>

<p>
  <a href="#接入-claude-code-与-codex">Claude Code &amp; Codex</a> ·
  <a href="#双风格与主题工作室">Двойной стиль</a> ·
  <a href="#丝滑创作思维导图表格与排版">Ментальные карты и таблицы</a> ·
  <a href="#为什么选择诺达画板">Сравнение</a> ·
  <a href="#安装与使用">Установка</a> ·
  <a href="#community">Сообщество WeChat / TG</a> ·
  <a href="https://woodui.com/noda/docs/cli-and-agent-skill/">Документация CLI</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Демонстрация Noda: переключение двух стилей, инженерный чертёж, ментальные карты и интерактивные таблицы" width="100%" />

</div>

---

> **Лёгкая нативная бесконечная доска и инструмент архитектурных диаграмм для macOS на чистом Swift — без сторонних зависимостей, без Electron, local-first (открытый исходный код MIT, бесплатно навсегда).**
> Сочетает **ручную эстетику Excalidraw** и **архитектурную точность Draw.io**, включает ментальные карты с несколькими раскладками, редактируемые таблицы, локальную галерею папок и миллисекундный поиск по пиньиню. Также нативно поддерживает **AI Agents** (встроенные `noda` CLI и Agent Skill позволяют **Claude Code**, **Codex**, **Cursor** и **OpenCode** создавать схемы, вносить точечные патчи и выполнять горячую перезагрузку в реальном времени, а внутри приложения можно подключить DeepSeek, Ollama или Apple Intelligence).
>
> 🌐 **Официальный сайт**: [woodui.com/noda](https://woodui.com/noda/) · 🧩 **Бесплатные шаблоны**: [10 открытых шаблонов](https://woodui.com/noda/templates/) · 📖 **Документация CLI**: [Руководство по CLI и Agent Skill](https://woodui.com/noda/docs/cli-and-agent-skill/)

---

## Интеграция с Claude Code и Codex

За 30 секунд научите вашего ИИ-помощника по разработке рисовать, править и экспортировать схемы прямо в Noda:

### 1. Установите Noda и CLI `noda`

```bash
brew install --cask woodti/tap/noda
```

*(При ручной установке из DMG выполните `ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda`, чтобы добавить встроенный CLI в PATH.)*

### 2. Установите официальный плагин или Agent Skill

| Инструмент | Команда установки |
| :--- | :--- |
| **Claude Code** (официальный плагин) | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. Попросите ИИ нарисовать схему прямо в чате

- «Изучи цепочку вызовов сервисов в этом репозитории, нарисуй системную архитектурную диаграмму в стиле blueprint в Noda и открой её».
- «Прочитай доску „Order Service Architecture“ в Noda, добавь кэш Redis и очередь недоставленных сообщений Kafka, не нарушая текущую раскладку».
- «Преобразуй `docs/rfc-auth.md` в страницу с ментальной картой и вторую страницу со сравнительной таблицей SLA».
- «Экспортируй эту архитектурную схему в PNG высокого разрешения 2× по пути `./docs/architecture.png` для PR».

### Живая горячая перезагрузка + отмена в один шаг (`⌘Z`)

Когда Claude Code или Codex изменяет через `noda patch` доску, открытую в **Noda.app**, холст **автоматически перезагружается на лету**, сохраняя текущую область просмотра и добавляя снимок Undo — нажмите `⌘Z`, чтобы мгновенно откатить правку, или доработайте раскладку вручную.

<details>
<summary><b>Показать основные команды <code>noda</code> CLI</b></summary>

```bash
# 用 Mermaid 直接创建架构图并在 Noda.app 中打开
noda create "订单服务架构" --style architectural --theme blueprint --bg grid --mermaid - --open <<'EOF'
flowchart LR
  Client[Web & iOS] --> GW[API Gateway]
  GW --> Order[订单服务]
  Order --> DB[(PostgreSQL)]
  Order --> Cache[(Redis)]
EOF

# 列出画板 & 读取 Token 优化语义 JSON（含节点引用 n1, n2, e1...）
noda list
noda read "订单服务架构" --format json

# 对已有画板做局部增量补丁（增/改/删节点、连线、分组、换肤，不重画整张图）
noda patch "订单服务架构" --open <<'EOF'
{
  "summary": "补充 Kafka 事件总线",
  "operations": [
    { "op": "createNode", "ref": "mq", "kind": "database", "role": "queue", "text": "Kafka", "near": "n3", "placement": "below", "stroke": "purple", "fill": "fillPurple" },
    { "op": "connect", "from": "n3", "to": "mq", "label": "OrderCreated", "routing": "orthogonal" }
  ]
}
EOF

# 原生思维导图、Markdown 表格、多分页工作簿与无头高清导出
noda mindmap "版本路线图" --outline @roadmap.md --layout balanced --open
noda table "订单服务架构" --new-page "服务 SLA" --markdown @slas.md
noda export "订单服务架构" --to ./docs/architecture.png --scale 2
noda schema   # 查看完整 CanvasPatchBatch JSON 协议定义
```

</details>

---

## Двойной стиль и студия тем

Одна и та же схема подходит как для мозгового штурма, так и для документации технического ревью. Внизу в один клик переключайтесь между **ручным стилем Excalidraw** и **точным архитектурным стилем Draw.io**, сочетая **7 подобранных тем холста** (Тёплая бумага, Чисто-белая, Мягкая мята, Небесно-голубая, Инженерный чертёж, Глубокий космос, Как в системе) и **5 бесконечных фонов** (Точки, Инженерная сетка, Изометрическая сетка 30°, Линии, Сплошной цвет).

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Ручной стиль Excalidraw + точечная сетка Тёплая бумага" />
      <br />
      <sub><b>Ручной стиль · Тёплая бумага</b> — Лёгкая и выразительная подача идей</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Архитектурный стиль Draw.io + тема Инженерный чертёж" />
      <br />
      <sub><b>Архитектура · Инженерный чертёж</b> — Чёткая векторная графика и ортогональные линии, готовые к презентации</sub>
    </td>
  </tr>
</table>

- **Многостраничные книги (`⌘T`)**: Организуйте несколько холстов («Архитектура системы», «Ментальная карта», «План релизов») внутри одной доски.
- **Умные привязки стрелок**: Наведите курсор на край узла, чтобы вытянуть магнитную стрелку, которая автоматически перестраивается при перемещении — доступны изогнутые, прямые и ортогональные линии под 90°.

---

## Плавная работа: ментальные карты, таблицы и типографика

Не просто прямоугольники и стрелки — Noda объединяет три самых востребованных формата инженеров и продакт-менеджеров (**архитектурные диаграммы, ментальные карты и таблицы данных**) на одном бесконечном холсте с полным управлением с клавиатуры.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Демонстрация плавающей панели типографики, инспектора свойств и трёх автоматических раскладок ментальных карт" width="100%" />
</div>

<br />

- **Нативные интерактивные ментальные карты (`M`)**: `Tab` создаёт дочерний узел, `⌘↩` — соседний, а в один клик переключаются три автоматические раскладки (**Сбалансированная / Вправо / Организационная сверху вниз**). Поддерживаются сворачивание веток (значок `+N`) и импорт/экспорт структуры в Markdown.
- **Редактируемые структурированные таблицы (`G`)**: Двойной клик по ячейке открывает прямое редактирование без рамок, `Tab` / `⇧Tab` переключает ячейки, перетаскивание границ меняет ширину столбцов, а вставка любой **Markdown-таблицы** через `⌘V` мгновенно создаёт интерактивную таблицу.
- **Плавающая типографика Liquid Glass**: Рисуйте текстовые блоки перетаскиванием или редактируйте текст в фигурах двойным кликом; при выделении появляется панель форматирования macOS 26 Liquid Glass, а перетаскивание углов текстового блока напрямую масштабирует размер шрифта.

---

## Локальная галерея, мгновенный поиск по пиньиню и встроенная ИИ-студия

Все доски сохраняются в открытом формате JSON с `schemaVersion` в каталоге `~/Documents/Noda/` и легко управляются или резервируются через Finder, Git или iCloud.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Папки галереи, поиск по инициалам пиньиня, студия AI &amp; Skills, двустороннее редактирование Mermaid и палитра команд ⌘K" width="100%" />
</div>

<br />

- **Визуальная галерея и локальные папки (`⇧⌘O`)**: Галерея с живыми миниатюрами 1:1 соответствует реальным вложенным папкам, поддерживая закрепление, перемещение и дублирование.
- **Миллисекундный поиск по пиньиню (`⌘F`) и системный Spotlight**: Поддерживает полный пиньинь и инициалы (`jg` мгновенно находит «架构»), фильтрацию по `#тегам` и `@ролям`, полнотекстовый поиск по всем доскам и автоматическую индексацию CoreSpotlight при сохранении.
- **Встроенная студия AI &amp; Skills (`⇧⌘A`)**: Поддержка DeepSeek (ручной ключ или чтение `~/.env`), локального Apple Intelligence на устройстве, любых OpenAI-совместимых эндпоинтов и локального Ollama с 8 встроенными и пользовательскими `SKILL.md`.
- **Открытые форматы без привязки к платформе**: Двусторонняя **студия Mermaid (`⇧⌘M`)**, нативное чтение и запись `.excalidraw`, векторный **SVG** и **PNG 2× высокого разрешения** (копирование в один клик по `⇧⌘C`).
- **8 нативных языков интерфейса**: Упрощённый китайский, традиционный китайский, английский, японский, корейский, немецкий, испанский и французский.

---

## Почему стоит выбрать Noda

| Возможность | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Claude Code &amp; Codex CLI + Agent Skill** | ✅ Встроен + hot reload | ❌ | ❌ | Ручное редактирование JSON | ❌ |
| **Чисто нативная производительность macOS (без Electron)** | ✅ Чистый нативный Swift | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ Нативное |
| **Переключение в 1 клик: Набросок ↔ Архитектура** | ✅ Двойной движок | Только набросок | Только архитектура | Связи карточек | ❌ |
| **Нативные ментальные карты и интерактивные таблицы** | ✅ Полностью нативно | ❌ | Частично | Карточки Markdown | ❌ |
| **Реальные локальные папки + галерея миниатюр** | ✅ Local-first | Ручное управление | Ручное управление | ✅ Локальный Vault | Только iCloud |
| **Полнотекстовый поиск по пиньиню + Spotlight** | ✅ По всем доскам за мс | ❌ | ❌ | Поиск по Vault | Базовый поиск |
| **Двусторонняя совместимость Mermaid и Excalidraw** | ✅ Поддерживаются оба | Только импорт | Частично | Нужен плагин | ❌ |
| **Открытый код и бесплатно навсегда** | ✅ Открытый код MIT | ✅ MIT | ✅ Apache-2.0 | Бесплатное закрытое | Бесплатное закрытое |

> Полные обзоры: [Сравнение досок и инструментов диаграмм для Mac в 2026 году (включая Miro и Canva)](https://woodui.com/noda/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas против Noda](https://woodui.com/noda/blog/obsidian-canvas-vs-noda/)

---

## Установка и использование

> **Системные требования**: macOS 26.0+ · Apple Silicon (чипы серии M) · Подписано и нотаризовано Apple Developer ID

### Вариант 1: Установка через Homebrew (рекомендуется — устанавливает приложение и CLI `noda`)

```bash
brew install --cask woodti/tap/noda
```

### Вариант 2: Прямая загрузка нотаризованного DMG

Скачайте `Noda-x.y.z-arm64.dmg` на [официальной странице загрузки](https://woodui.com/noda/download/) или в [GitHub Releases](https://github.com/woodti/noda/releases/latest) и перетащите в **Applications**. Приложение запускается из Spotlight по запросу `noda` или `诺达画板`. Чтобы добавить встроенный CLI в PATH:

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

---

## Частые вопросы и горячие клавиши

<details>
<summary><b>Частые вопросы (FAQ)</b></summary>

- **Нужен ли отдельный API-ключ ИИ для вызова `noda` из Claude Code / Codex?**
  Нет. CLI `noda` работает полностью локально и офлайн; ваш кодинг-агент вызывает его напрямую без ключей внутри приложения. Встроенная ИИ-студия (`⇧⌘A`) опциональна.
- **Как поделиться схемами с коллегами на Windows или Linux?**
  Экспортируйте стандартные файлы `.excalidraw`, векторный SVG, PNG 2× или код Mermaid из приложения или командой `noda export`.
- **Поддерживается ли совместное редактирование в реальном времени через браузер?**
  Сейчас фокус сделан на local-first и совместную работу через файлы в Git. Если критично одновременное редактирование в реальном времени, экспортируйте `.excalidraw` в веб-версию или используйте Miro.

</details>

<details>
<summary><b>Полная шпаргалка по горячим клавишам</b></summary>

| Категория | Сочетание клавиш | Действие |
| :--- | :--- | :--- |
| **Навигация по холсту** | `Space + Перетаскивание` / Прокрутка двумя пальцами | Панорамирование бесконечного холста |
| | `⌘0` / `⌘1` | Сбросить масштаб / Вместить всё содержимое |
| | `⌘T` | Создать новую страницу холста |
| **Основные инструменты** | `V` / `H` | Инструмент выбора / Рука для перемещения |
| | `R` / `U` / `O` / `D` / `B` | Прямоугольник / Скруглённая карточка / Эллипс / Ромб / База данных |
| | `A` / `L` / `P` / `T` | Стрелка / Линия / Свободное рисование / Текстовый блок |
| | `N` / `M` / `G` / `F` | Стикер / Ментальная карта / Редактируемая таблица / Рамка группы |
| **Карты и таблицы** | `Tab` / `⌘↩` | Дочерний узел / соседний узел (переход по ячейкам в таблицах) |
| **Поиск и продуктивность** | `⌘F` | Миллисекундный поиск (пиньинь, `#тег`, `@роль`) |
| | `⌘K` | Палитра команд в стиле Spotlight |
| | `⇧⌘O` | Открыть галерею и обзор папок |
| | `⇧⌘A` / `⇧⌘M` | Открыть студию AI &amp; Skills / двустороннюю студию Mermaid |
| **Экспорт и публикация** | `⇧⌘C` | Скопировать PNG 2× высокого разрешения в буфер обмена |
| | `⌘,` | Открыть настройки приложения |

</details>

---

## Благодарности и сообщество

Проект опубликован в [LINUX DO](https://linux.do/) — искреннем, дружелюбном, сплочённом и профессиональном техническом сообществе.

Noda создана нативно на чистом Swift без сторонних зависимостей, вдохновлена и поддержана следующими замечательными проектами с открытым исходным кодом:

- [Excalidraw](https://github.com/excalidraw/excalidraw) и [Rough.js](https://github.com/rough-stuff/rough) — Эстетика ручного штриха и двустороннее чтение/запись `.excalidraw`
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — Точный архитектурный векторный стиль, ортогональные связи и многостраничные книги
- [tldraw](https://github.com/tldraw/tldraw) — Лёгкое и плавное взаимодействие с бесконечным холстом и подход local-first
- [Mermaid](https://github.com/mermaid-js/mermaid) — Двустороннее преобразование текст ↔ холст для блок-схем и ментальных карт
- [Homebrew](https://github.com/Homebrew/brew) — Удобная установка на macOS одной командой

Присоединяйтесь к **сообществу Noda в WeChat** или к [группе в Telegram](https://t.me/noda_mac), а также открывайте [Issue](https://github.com/woodti/noda/issues) и Pull Request. Проект распространяется под [лицензией MIT](LICENSE).

<a id="community"></a>

<div align="center">
  <br />
  <table>
    <tr>
      <td align="center" width="220">
        <img src="docs/assets/wechat-qr.png" width="160" alt="Отсканируйте, чтобы присоединиться к сообществу Noda в WeChat" />
        <br />
        <sub><b>Сообщество Noda в WeChat</b><br />Отсканируйте в WeChat для входа (если QR истёк, откройте Issue)</sub>
      </td>
      <td align="center" width="220">
        <a href="https://t.me/noda_mac">
          <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Отсканируйте, чтобы присоединиться к группе Noda в Telegram" />
        </a>
        <br />
        <sub><b>Группа в Telegram</b><br /><a href="https://t.me/noda_mac">t.me/noda_mac</a></sub>
      </td>
    </tr>
  </table>
  <br />
  <sub>Нативно создано для macOS на Swift · Рисуйте бок о бок с ИИ-инструментами разработки</sub>
</div>
