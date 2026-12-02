<div align="center">
<h3 align="center">ldtop</h3>

[中文](https://www.readme-i18n.com/linfee/ldtop?lang=zh) |
[Español](https://www.readme-i18n.com/linfee/ldtop?lang=es) |
[Deutsch](https://www.readme-i18n.com/linfee/ldtop?lang=de) |
[français](https://www.readme-i18n.com/linfee/ldtop?lang=fr) |
[Português](https://www.readme-i18n.com/linfee/ldtop?lang=pt) |
[Русский](https://www.readme-i18n.com/linfee/ldtop?lang=ru) |
[日本語](https://www.readme-i18n.com/linfee/ldtop?lang=ja) |
[한국어](https://www.readme-i18n.com/linfee/ldtop?lang=ko)

</div>

**ldtop** (произносится «эл-ди-топ») — это терминальный пользовательский интерфейс (TUI) в стиле k9s для управления службами macOS launchd (LaunchAgents и LaunchDaemons). Вдохновлён стилем взаимодействия `htop` и сфокусирован на управлении доменами `launchd`.

## ✨ Возможности

- 🚀 **Обнаружение служб в реальном времени** — автоматическое сканирование всех стандартных каталогов launchd
- 🎯 **Интуитивный TUI-интерфейс** — навигация и управление в стиле k9s/htop
- 🔍 **Мощный поиск и фильтрация** — фильтрация служб по метке, программе или пути
- ⚡ **Быстрое управление службами** — запуск, остановка, включение, отключение и перезапуск служб с помощью горячих клавиш
- 📊 **Мониторинг состояния** — отображение статуса службы, PID и кодов выхода в реальном времени
- 📋 **Предпросмотр Plist** — просмотр и редактирование файлов конфигурации служб
- 📝 **Просмотр журналов** — доступ к журналам служб (stdout/stderr) и системным журналам
- 🎨 **Цветовая индикация статуса** — визуальные индикаторы состояния служб (работает/остановлена/ошибка)
- 🔐 **Поддержка Sudo** — управление системными демонами с корректным повышением привилегий

## 🚀 Быстрый старт

### Установка

#### 🌟 Попробовать из GitHub (рекомендуется на раннем этапе)

Поскольку ldtop находится на раннем этапе разработки, мы рекомендуем попробовать его напрямую из GitHub:

```bash
# Run directly without installation (latest from main branch)
uvx --from git+https://github.com/linfee/ldtop.git ldtop

# Or install the latest development version
uv tool install --from git+https://github.com/linfee/ldtop.git ldtop
ldtop
```

#### С помощью uv (после публикации)

```bash
# Run directly without installation
uvx ldtop

# Or install as a tool
uv tool install ldtop
ldtop
```

#### Из PyPI (после публикации)

```bash
pip install ldtop
ldtop
```

#### Из исходного кода

```bash
git clone https://github.com/linfee/ldtop.git
cd ldtop
uv run ldtop
```

### Базовое использование

Запустите ldtop и начните управлять службами launchd:

```bash
ldtop                    # Start TUI interface
ldtop --help             # Show help
ldtop --log-level DEBUG  # Enable debug logging
```

## 📱 Обзор интерфейса

```
┌─────────────────────────────────────────────────────────────────────────┐
│ Filter: [All]  Search: /…       Help: ?   Reload: R   Quit: q          │
├─────────────────────────────────────────────────────────────────────────┤
│ Label                          T  Scope   Status   PID   Program       │
│ com.example.sync               A  User    running  9321  /usr/bin/rsync│
│ homebrew.mxcl.redis            D  Local   stopped  -     /opt/.../redis│
│ com.apple.mDNSResponder        D  System  running  128   /usr/sbin/... │
│ …                                                                    … │
├─────────────────────────────────────────────────────────────────────────┤
│ [Details / Logs / Prompt Panel]                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## ⌨️ Горячие клавиши

### Навигация
- `↑↓` или `j/k` — переместить курсор вверх/вниз
- `PgUp/PgDn` или `Ctrl+U/Ctrl+D` — прокрутка по страницам
- `/` — начать поиск
- `Esc` — очистить поиск
- `Tab` — переключиться между таблицей и панелью сведений
- `Enter` — просмотреть сведения о службе

### Управление службами
- `s` — запустить службу (`launchctl kickstart`)
- `t` — остановить службу (`launchctl kill`)
- `e` — включить службу (`launchctl bootstrap`)
- `d` — отключить службу (`launchctl bootout`)
- `r` — перезапустить службу

### Операции с файлами
- `o` — открыть plist в `$EDITOR`
- `c` — скопировать путь к plist в буфер обмена

### Управление видом
- `f/n` — следующий фильтр области
- `p` — предыдущий фильтр области
- `1/2/3/4` — фильтр: All/User/Local/System
- `l` — просмотреть журналы службы
- `R/Ctrl+R` — обновить список служб

### Общие
- `?` — показать справку
- `q/Ctrl+C` — выйти

## 📁 Сканируемые каталоги

ldtop автоматически сканирует следующие стандартные каталоги launchd:

- `~/Library/LaunchAgents` — пользовательские агенты (чтение/запись)
- `/Library/LaunchAgents` — локальные агенты (чтение, sudo для записи)
- `/Library/LaunchDaemons` — системные демоны (чтение, sudo для записи)
- `/System/Library/LaunchAgents` — системные агенты (только чтение)
- `/System/Library/LaunchDaemons` — системные демоны (только чтение)

## 🔐 Модель разрешений

- **Пользовательский каталог** (`~/Library/LaunchAgents`): полный доступ на чтение и запись
- **Локальные каталоги** (`/Library/Launch*`): доступ на чтение, для изменений требуется sudo
- **Системные каталоги** (`/System/Library/Launch*`): только чтение (защищено SIP)

## 🛠️ Разработка

### Настройка окружения

```bash
# Clone repository
git clone https://github.com/linfee/ldtop.git
cd ldtop

# Install dependencies
uv sync

# Run in development mode
uv run ldtop
```

### Запуск тестов

```bash
# Run all tests
uv run pytest

# Run with coverage
uv run pytest --cov=ldtop

# Run specific test file
uv run pytest tests/test_scan.py
```

### Качество кода

```bash
# Lint code
uv run ruff check

# Format code
uv run ruff format

# Type checking
uv run pyright
```

## 📋 Требования

- **Операционная система**: macOS 10.15+ (рекомендуется Catalina или новее)
- **Python**: 3.11 или выше
- **Зависимости**:
  - `textual>=0.80.0` — TUI-фреймворк
  - `rich>=13.0.0` — форматированный текст и аккуратный вывод

## 🏗️ Структура проекта

```
ldtop/
├── __init__.py
├── __main__.py          # CLI entry point
├── app.py               # Main Textual application
├── table.py             # Service table component
├── footer.py            # Status footer
├── help.py              # Help screen
├── clipboard.py         # Clipboard utilities
├── plist_utils.py       # Plist formatting utilities
├── core/                # Core functionality
│   ├── model.py         # Service data model
│   ├── scan.py          # Service scanning
│   ├── status.py        # Status parsing
│   ├── launchctl.py     # launchctl command wrapper
│   └── __init__.py
├── panels/              # UI panels
│   └── plist_preview.py # Plist preview screen
└── tests/               # Test suite
    ├── test_scan.py
    ├── test_status.py
    └── ...
```

## 🤝 Участие в разработке

Мы приветствуем вклад в проект! Не стесняйтесь отправлять Pull Request. Для крупных изменений, пожалуйста, сначала создайте issue, чтобы обсудить предлагаемые правки.

### Рабочий процесс разработки

1. Сделайте форк репозитория
2. Создайте ветку для функции (`git checkout -b feature/amazing-feature`)
3. Внесите изменения
4. Запустите тесты и проверьте качество кода (`uv run pytest && uv run ruff check`)
5. Зафиксируйте изменения (`git commit -m 'Add amazing feature'`)
6. Отправьте ветку в удалённый репозиторий (`git push origin feature/amazing-feature`)
7. Откройте Pull Request

## 📄 Лицензия

Этот проект распространяется под лицензией MIT — подробности см. в файле [LICENSE](LICENSE).

## 🙏 Благодарности

- **k9s** — источник вдохновения для модели взаимодействия TUI
- **htop** — источник вдохновения для чистого и эффективного дизайна интерфейса
- **Textual** — замечательный Python TUI-фреймворк, благодаря которому это стало возможным
- **launchctl** — базовый инструмент macOS, обеспечивающий все операции со службами

## 📞 Поддержка

- 📖 [Документация](https://github.com/linfee/ldtop/wiki)
- 🐛 [Трекер задач](https://github.com/linfee/ldtop/issues)
- 💬 [Обсуждения](https://github.com/linfee/ldtop/discussions)
