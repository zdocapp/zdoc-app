# zsh-codex-mode
<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/zsh-codex-mode) | 
[English](https://zdoc.app/en/gaoyifan/zsh-codex-mode) | 
[Español](https://zdoc.app/es/gaoyifan/zsh-codex-mode) | 
[français](https://zdoc.app/fr/gaoyifan/zsh-codex-mode) | 
[日本語](https://zdoc.app/ja/gaoyifan/zsh-codex-mode) | 
[한국어](https://zdoc.app/ko/gaoyifan/zsh-codex-mode) | 
[Português](https://zdoc.app/pt/gaoyifan/zsh-codex-mode) | 
[Русский](https://zdoc.app/ru/gaoyifan/zsh-codex-mode) | 
[中文](https://zdoc.app/zh/gaoyifan/zsh-codex-mode)

Codex прямо в вашем Zsh.

![Плавное переключение между Zsh и Codex](assets/demo.gif)

Нажмите <kbd>Ctrl</kbd>+<kbd>X</kbd>, чтобы войти в режим Codex. Ответы потоково выводятся в терминал, а сообщения сохраняют контекст при возврате в оболочку.

## Требования

- Zsh
- [jq](https://jqlang.org/)
- [Codex CLI](https://github.com/openai/codex), авторизованный с помощью `codex login`

## Установка

### Oh My Zsh

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode \
  "${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/plugins/zsh-codex-mode"
```

Добавьте `zsh-codex-mode` в список плагинов в `.zshrc`:

```zsh
plugins=(... zsh-codex-mode)
```

### Вручную

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode ~/.zsh/zsh-codex-mode
```

Затем подключите плагин в `.zshrc`:

```zsh
source ~/.zsh/zsh-codex-mode/zsh-codex-mode.plugin.zsh
```

## Настройка

Задайте эти переменные перед загрузкой плагина:

| Переменная | По умолчанию | Описание |
| --- | --- | --- |
| `ZSH_CODEX_MODE_PROMPT` | `✨ ` | Приглашение ввода, включая пробелы |
| `ZSH_CODEX_MODE_INPUT_STYLE` | `fg=green` | Стиль ввода ZLE; пустое значение отключает |
| `ZSH_CODEX_MODE_KEY` | `^X` | Клавиша переключения; пустое значение отключает привязку |
| `ZSH_CODEX_MODE_ACTIVITY_MAX_LENGTH` | `100` | Положительная максимальная длина предпросмотра команд и путей |
| `ZSH_CODEX_MODE_SHOW_ACTIVITY` | `1` | `1` — показывать активность инструментов, `0` — скрывать |
| `ZSH_CODEX_MODE_MODEL` | Настройка Codex | Модель |
| `ZSH_CODEX_MODE_REASONING_EFFORT` | Настройка Codex | `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max` или `ultra`; зависит от модели |
| `ZSH_CODEX_MODE_SANDBOX` | Настройка Codex | `read-only`, `workspace-write` или `danger-full-access` |
| `ZSH_CODEX_MODE_APPROVAL_POLICY` | Настройка Codex | `untrusted`, `on-request` или `never` |
| `ZSH_CODEX_MODE_MCP` | Настройка Codex | `inherit` или `disabled` |

## Использование

| Клавиша | Действие |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>X</kbd> | Переключение между оболочкой и режимом Codex с сохранением контекста |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Выход из режима Codex и сброс контекста |
| <kbd>Enter</kbd> | Отправить сообщение |

Вызовы инструментов отображаются как лаконичные подсказки `›`; вывод команд и рассуждения скрыты. Плагины Codex отключены.

zsh-autosuggestions и zsh-syntax-highlighting приостанавливаются в режиме Codex. zsh-vi-mode продолжает поддерживаться.

## Лицензия

MIT
