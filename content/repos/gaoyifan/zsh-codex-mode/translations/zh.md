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

直接在你的 Zsh 中使用 Codex。

![在 Zsh 与 Codex 之间无缝切换](assets/demo.gif)

按下 <kbd>Ctrl</kbd>+<kbd>X</kbd> 进入 Codex 模式。回复会实时流式输出到终端，切回 Shell 时消息仍会保留上下文。

## 环境要求

- Zsh
- [jq](https://jqlang.org/)
- [Codex CLI](https://github.com/openai/codex)，已通过 `codex login` 完成认证

## 安装

### Oh My Zsh

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode \
  "${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/plugins/zsh-codex-mode"
```

在 `.zshrc` 的 plugins 中添加 `zsh-codex-mode`：

```zsh
plugins=(... zsh-codex-mode)
```

### 手动安装

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode ~/.zsh/zsh-codex-mode
```

然后在 `.zshrc` 中加载该插件：

```zsh
source ~/.zsh/zsh-codex-mode/zsh-codex-mode.plugin.zsh
```

## 配置

在加载插件之前设置以下变量：

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `ZSH_CODEX_MODE_PROMPT` | `✨ ` | 提示符（包含空格） |
| `ZSH_CODEX_MODE_INPUT_STYLE` | `fg=green` | ZLE 输入样式；留空则禁用 |
| `ZSH_CODEX_MODE_KEY` | `^X` | 切换快捷键；留空则禁用绑定 |
| `ZSH_CODEX_MODE_ACTIVITY_MAX_LENGTH` | `100` | 命令与路径预览的最大正数长度 |
| `ZSH_CODEX_MODE_SHOW_ACTIVITY` | `1` | 设为 `1` 显示工具活动，设为 `0` 隐藏 |
| `ZSH_CODEX_MODE_MODEL` | Codex 设置 | 模型 |
| `ZSH_CODEX_MODE_REASONING_EFFORT` | Codex 设置 | `none`、`minimal`、`low`、`medium`、`high`、`xhigh`、`max` 或 `ultra`；取决于模型 |
| `ZSH_CODEX_MODE_SANDBOX` | Codex 设置 | `read-only`、`workspace-write` 或 `danger-full-access` |
| `ZSH_CODEX_MODE_APPROVAL_POLICY` | Codex 设置 | `untrusted`、`on-request` 或 `never` |
| `ZSH_CODEX_MODE_MCP` | Codex 设置 | `inherit` 或 `disabled` |

## 使用方法

| 按键 | 操作 |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>X</kbd> | 在 Shell 与 Codex 模式之间切换，并保留上下文 |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | 退出 Codex 模式并丢弃其上下文 |
| <kbd>Enter</kbd> | 发送消息 |

工具调用会以简洁的 `›` 提示显示；命令输出与推理过程保持隐藏。Codex 插件处于禁用状态。

在 Codex 模式下会暂停 zsh-autosuggestions 和 zsh-syntax-highlighting。zsh-vi-mode 仍受支持。

## 许可证

MIT
