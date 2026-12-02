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

Codex, directamente en tu Zsh.

![Cambia sin problemas entre Zsh y Codex](assets/demo.gif)

Pulsa <kbd>Ctrl</kbd>+<kbd>X</kbd> para entrar en el modo Codex. Las respuestas se transmiten en tiempo real en la terminal y los mensajes conservan su contexto cuando vuelves a la shell.

## Requisitos

- Zsh
- [jq](https://jqlang.org/)
- [Codex CLI](https://github.com/openai/codex), autenticado con `codex login`

## Instalación

### Oh My Zsh

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode \
  "${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/plugins/zsh-codex-mode"
```

Añade `zsh-codex-mode` a los plugins en `.zshrc`:

```zsh
plugins=(... zsh-codex-mode)
```

### Manualmente

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode ~/.zsh/zsh-codex-mode
```

Luego carga el plugin desde `.zshrc`:

```zsh
source ~/.zsh/zsh-codex-mode/zsh-codex-mode.plugin.zsh
```

## Configuración

Establece estas variables antes de cargar el plugin:

| Variable | Predeterminado | Descripción |
| --- | --- | --- |
| `ZSH_CODEX_MODE_PROMPT` | `✨ ` | Prompt, incluyendo espaciado |
| `ZSH_CODEX_MODE_INPUT_STYLE` | `fg=green` | Estilo de entrada ZLE; vacío lo desactiva |
| `ZSH_CODEX_MODE_KEY` | `^X` | Tecla de cambio; vacío desactiva el atajo |
| `ZSH_CODEX_MODE_ACTIVITY_MAX_LENGTH` | `100` | Longitud máxima positiva de vista previa de comandos y rutas |
| `ZSH_CODEX_MODE_SHOW_ACTIVITY` | `1` | `1` para mostrar la actividad de herramientas, `0` para ocultarla |
| `ZSH_CODEX_MODE_MODEL` | Ajuste de Codex | Modelo |
| `ZSH_CODEX_MODE_REASONING_EFFORT` | Ajuste de Codex | `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max` o `ultra`; depende del modelo |
| `ZSH_CODEX_MODE_SANDBOX` | Ajuste de Codex | `read-only`, `workspace-write` o `danger-full-access` |
| `ZSH_CODEX_MODE_APPROVAL_POLICY` | Ajuste de Codex | `untrusted`, `on-request` o `never` |
| `ZSH_CODEX_MODE_MCP` | Ajuste de Codex | `inherit` o `disabled` |

## Uso

| Tecla | Acción |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>X</kbd> | Cambiar entre el modo shell y Codex, conservando el contexto |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Salir del modo Codex y descartar su contexto |
| <kbd>Enter</kbd> | Enviar un mensaje |

Las llamadas a herramientas aparecen como indicaciones concisas con `›`; la salida de comandos y el razonamiento permanecen ocultos. Los plugins de Codex están desactivados.

zsh-autosuggestions y zsh-syntax-highlighting se pausan en el modo Codex. zsh-vi-mode sigue siendo compatible.

## Licencia

MIT
