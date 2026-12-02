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

Zsh の中でそのまま使える Codex。

![Zsh と Codex をシームレスに切り替え](assets/demo.gif)

<kbd>Ctrl</kbd>+<kbd>X</kbd> を押して Codex モードに入ります。応答はターミナルにストリーミングされ、シェルに戻ってもメッセージのコンテキストは保持されます。

## 動作要件

- Zsh
- [jq](https://jqlang.org/)
- [Codex CLI](https://github.com/openai/codex)（`codex login` で認証済み）

## インストール

### Oh My Zsh

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode \
  "${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/plugins/zsh-codex-mode"
```

`.zshrc` の plugins に `zsh-codex-mode` を追加します：

```zsh
plugins=(... zsh-codex-mode)
```

### 手動インストール

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode ~/.zsh/zsh-codex-mode
```

その後、`.zshrc` からプラグインを読み込みます：

```zsh
source ~/.zsh/zsh-codex-mode/zsh-codex-mode.plugin.zsh
```

## 設定

プラグインを読み込む前に以下の変数を設定してください：

| 変数 | デフォルト | 説明 |
| --- | --- | --- |
| `ZSH_CODEX_MODE_PROMPT` | `✨ ` | スペースを含むプロンプト |
| `ZSH_CODEX_MODE_INPUT_STYLE` | `fg=green` | ZLE 入力スタイル（空で無効化） |
| `ZSH_CODEX_MODE_KEY` | `^X` | 切り替えキー（空でバインド無効化） |
| `ZSH_CODEX_MODE_ACTIVITY_MAX_LENGTH` | `100` | コマンドとパスのプレビュー最大長（正の整数） |
| `ZSH_CODEX_MODE_SHOW_ACTIVITY` | `1` | ツールアクティビティを表示する場合は `1`、非表示にする場合は `0` |
| `ZSH_CODEX_MODE_MODEL` | Codex 設定 | モデル |
| `ZSH_CODEX_MODE_REASONING_EFFORT` | Codex 設定 | `none`、`minimal`、`low`、`medium`、`high`、`xhigh`、`max`、または `ultra`（モデル依存） |
| `ZSH_CODEX_MODE_SANDBOX` | Codex 設定 | `read-only`、`workspace-write`、または `danger-full-access` |
| `ZSH_CODEX_MODE_APPROVAL_POLICY` | Codex 設定 | `untrusted`、`on-request`、または `never` |
| `ZSH_CODEX_MODE_MCP` | Codex 設定 | `inherit` または `disabled` |

## 使い方

| キー | 操作 |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>X</kbd> | コンテキストを保持したままシェルと Codex モードを切り替え |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Codex モードを終了し、コンテキストを破棄 |
| <kbd>Enter</kbd> | メッセージを送信 |

ツール呼び出しは簡潔な `›` のヒントとして表示され、コマンド出力と推論内容は非表示になります。Codex プラグインは無効化されます。

Codex モード中は zsh-autosuggestions と zsh-syntax-highlighting が一時停止します。zsh-vi-mode は引き続きサポートされます。

## ライセンス

MIT
