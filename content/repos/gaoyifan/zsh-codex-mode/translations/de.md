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

Codex direkt in Ihrer Zsh.

![Nahtlos zwischen Zsh und Codex wechseln](assets/demo.gif)

Drücken Sie <kbd>Ctrl</kbd>+<kbd>X</kbd>, um in den Codex-Modus zu wechseln. Antworten werden direkt ins Terminal gestreamt, und Nachrichten behalten ihren Kontext bei, wenn Sie wieder zur Shell zurückwechseln.

## Voraussetzungen

- Zsh
- [jq](https://jqlang.org/)
- [Codex CLI](https://github.com/openai/codex), authentifiziert mit `codex login`

## Installation

### Oh My Zsh

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode \
  "${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/plugins/zsh-codex-mode"
```

Fügen Sie `zsh-codex-mode` zu den Plugins in `.zshrc` hinzu:

```zsh
plugins=(... zsh-codex-mode)
```

### Manuell

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode ~/.zsh/zsh-codex-mode
```

Binden Sie das Plugin anschließend in `.zshrc` ein:

```zsh
source ~/.zsh/zsh-codex-mode/zsh-codex-mode.plugin.zsh
```

## Konfiguration

Setzen Sie diese Variablen vor dem Laden des Plugins:

| Variable | Standard | Beschreibung |
| --- | --- | --- |
| `ZSH_CODEX_MODE_PROMPT` | `✨ ` | Eingabeaufforderung einschließlich Leerzeichen |
| `ZSH_CODEX_MODE_INPUT_STYLE` | `fg=green` | ZLE-Eingabestil; leer deaktiviert ihn |
| `ZSH_CODEX_MODE_KEY` | `^X` | Umschalttaste; leer deaktiviert die Tastenzuweisung |
| `ZSH_CODEX_MODE_ACTIVITY_MAX_LENGTH` | `100` | Positive maximale Vorschau-Länge für Befehle und Pfade |
| `ZSH_CODEX_MODE_SHOW_ACTIVITY` | `1` | `1` zum Anzeigen der Tool-Aktivität, `0` zum Ausblenden |
| `ZSH_CODEX_MODE_MODEL` | Codex-Einstellung | Modell |
| `ZSH_CODEX_MODE_REASONING_EFFORT` | Codex-Einstellung | `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max` oder `ultra`; modellabhängig |
| `ZSH_CODEX_MODE_SANDBOX` | Codex-Einstellung | `read-only`, `workspace-write` oder `danger-full-access` |
| `ZSH_CODEX_MODE_APPROVAL_POLICY` | Codex-Einstellung | `untrusted`, `on-request` oder `never` |
| `ZSH_CODEX_MODE_MCP` | Codex-Einstellung | `inherit` oder `disabled` |

## Verwendung

| Taste | Aktion |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>X</kbd> | Zwischen Shell- und Codex-Modus wechseln und Kontext beibehalten |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Codex-Modus verlassen und Kontext verwerfen |
| <kbd>Enter</kbd> | Nachricht senden |

Tool-Aufrufe erscheinen als knappe `›`-Hinweise; Befehlsausgaben und Reasoning bleiben verborgen. Codex-Plugins sind deaktiviert.

zsh-autosuggestions und zsh-syntax-highlighting pausieren im Codex-Modus. zsh-vi-mode wird weiterhin unterstützt.

## Lizenz

MIT
