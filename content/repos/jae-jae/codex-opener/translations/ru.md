<div align="center">
  <img src="images/screenshot.png" alt="Скриншот">
</div>

[中文](https://zdoc.app/zh/jae-jae/codex-opener) | 
[Deutsch](https://zdoc.app/de/jae-jae/codex-opener) | 
[English](https://zdoc.app/en/jae-jae/codex-opener) | 
[Español](https://zdoc.app/es/jae-jae/codex-opener) | 
[français](https://zdoc.app/fr/jae-jae/codex-opener) | 
[日本語](https://zdoc.app/ja/jae-jae/codex-opener) | 
[한국어](https://zdoc.app/ko/jae-jae/codex-opener) | 
[Português](https://zdoc.app/pt/jae-jae/codex-opener) | 
[Русский](https://zdoc.app/ru/jae-jae/codex-opener) | 


# Codex Opener

Расширение для VS Code, добавляющее кнопку для открытия текущего проекта в десктопном приложении [Codex](https://github.com/openai/codex) в один клик.

> 🌟 **Рекомендуем**: [OllaMan](https://ollaman.com/) — мощный менеджер AI-моделей Ollama.

## Возможности

- Кнопка для открытия в один клик в строке заголовка редактора
- Автоматически активирует окно Codex (даже если приложение не запущено)
- Работает на macOS, Windows и Linux
- Не требует настройки

## Установка

### Из Marketplace

Найдите **«Codex Opener»** в магазине расширений VS Code или перейдите по ссылке:

- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Jaeger.codex-opener)
- [Open VSX Registry](https://open-vsx.org/extension/Jaeger/codex-opener)

### Из Releases

Скачайте последний файл `.vsix` со страницы [Releases](https://github.com/jae-jae/codex-opener/releases) и установите его:

```bash
code --install-extension codex-opener-*.vsix
```

## Требования

- Установленный [Codex CLI](https://github.com/openai/codex)
- Установленный [Codex Desktop](https://github.com/openai/codex)

## Использование

1. Откройте папку или рабочую область в VS Code
2. Нажмите на значок Codex в строке заголовка редактора (в правом верхнем углу)
3. Ваш проект откроется в Codex Desktop

## Конфигурация

| Параметр | По умолчанию | Описание |
|---------|---------|-------------|
| `codexOpener.codexPath` | `codex` | Путь к исполняемому файлу codex CLI |

## Лицензия

MIT
