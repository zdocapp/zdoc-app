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

Codex, diretamente no seu Zsh.

![Alterne perfeitamente entre Zsh e Codex](assets/demo.gif)

Pressione <kbd>Ctrl</kbd>+<kbd>X</kbd> para entrar no modo Codex. As respostas são transmitidas em streaming para o terminal e as mensagens mantêm o contexto quando você volta para o shell.

## Requisitos

- Zsh
- [jq](https://jqlang.org/)
- [Codex CLI](https://github.com/openai/codex), autenticado com `codex login`

## Instalação

### Oh My Zsh

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode \
  "${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/plugins/zsh-codex-mode"
```

Adicione `zsh-codex-mode` aos plugins no `.zshrc`:

```zsh
plugins=(... zsh-codex-mode)
```

### Manualmente

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode ~/.zsh/zsh-codex-mode
```

Em seguida, carregue o plugin no `.zshrc`:

```zsh
source ~/.zsh/zsh-codex-mode/zsh-codex-mode.plugin.zsh
```

## Configuração

Defina estas variáveis antes de carregar o plugin:

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `ZSH_CODEX_MODE_PROMPT` | `✨ ` | Prompt, incluindo espaçamento |
| `ZSH_CODEX_MODE_INPUT_STYLE` | `fg=green` | Estilo de entrada ZLE; vazio desativa |
| `ZSH_CODEX_MODE_KEY` | `^X` | Tecla de alternância; vazio desativa o atalho |
| `ZSH_CODEX_MODE_ACTIVITY_MAX_LENGTH` | `100` | Comprimento máximo positivo de prévia de comandos e caminhos |
| `ZSH_CODEX_MODE_SHOW_ACTIVITY` | `1` | `1` para mostrar atividade de ferramentas, `0` para ocultar |
| `ZSH_CODEX_MODE_MODEL` | Configuração do Codex | Modelo |
| `ZSH_CODEX_MODE_REASONING_EFFORT` | Configuração do Codex | `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max` ou `ultra`; depende do modelo |
| `ZSH_CODEX_MODE_SANDBOX` | Configuração do Codex | `read-only`, `workspace-write` ou `danger-full-access` |
| `ZSH_CODEX_MODE_APPROVAL_POLICY` | Configuração do Codex | `untrusted`, `on-request` ou `never` |
| `ZSH_CODEX_MODE_MCP` | Configuração do Codex | `inherit` ou `disabled` |

## Uso

| Tecla | Ação |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>X</kbd> | Alternar entre o shell e o modo Codex, preservando o contexto |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Sair do modo Codex e descartar seu contexto |
| <kbd>Enter</kbd> | Enviar uma mensagem |

Chamadas de ferramentas aparecem como dicas concisas `›`; a saída de comandos e o raciocínio permanecem ocultos. Plugins do Codex ficam desativados.

zsh-autosuggestions e zsh-syntax-highlighting ficam pausados no modo Codex. zsh-vi-mode continua suportado.

## Licença

MIT
