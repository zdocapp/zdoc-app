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

Codex, directement dans votre Zsh.

![Basculer de manière fluide entre Zsh et Codex](assets/demo.gif)

Appuyez sur <kbd>Ctrl</kbd>+<kbd>X</kbd> pour entrer en mode Codex. Les réponses s'affichent en streaming dans le terminal et les messages conservent leur contexte lorsque vous revenez au shell.

## Prérequis

- Zsh
- [jq](https://jqlang.org/)
- [Codex CLI](https://github.com/openai/codex), authentifié avec `codex login`

## Installation

### Oh My Zsh

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode \
  "${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/plugins/zsh-codex-mode"
```

Ajoutez `zsh-codex-mode` aux plugins dans `.zshrc` :

```zsh
plugins=(... zsh-codex-mode)
```

### Manuellement

```sh
git clone --depth 1 https://github.com/gaoyifan/zsh-codex-mode ~/.zsh/zsh-codex-mode
```

Chargez ensuite le plugin depuis `.zshrc` :

```zsh
source ~/.zsh/zsh-codex-mode/zsh-codex-mode.plugin.zsh
```

## Configuration

Définissez ces variables avant de charger le plugin :

| Variable | Par défaut | Description |
| --- | --- | --- |
| `ZSH_CODEX_MODE_PROMPT` | `✨ ` | Invite, espaces inclus |
| `ZSH_CODEX_MODE_INPUT_STYLE` | `fg=green` | Style de saisie ZLE ; vide pour désactiver |
| `ZSH_CODEX_MODE_KEY` | `^X` | Touche de bascule ; vide pour désactiver le raccourci |
| `ZSH_CODEX_MODE_ACTIVITY_MAX_LENGTH` | `100` | Longueur maximale positive d'aperçu des commandes et chemins |
| `ZSH_CODEX_MODE_SHOW_ACTIVITY` | `1` | `1` pour afficher l'activité des outils, `0` pour la masquer |
| `ZSH_CODEX_MODE_MODEL` | Paramètre Codex | Modèle |
| `ZSH_CODEX_MODE_REASONING_EFFORT` | Paramètre Codex | `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max` ou `ultra` ; dépend du modèle |
| `ZSH_CODEX_MODE_SANDBOX` | Paramètre Codex | `read-only`, `workspace-write` ou `danger-full-access` |
| `ZSH_CODEX_MODE_APPROVAL_POLICY` | Paramètre Codex | `untrusted`, `on-request` ou `never` |
| `ZSH_CODEX_MODE_MCP` | Paramètre Codex | `inherit` ou `disabled` |

## Utilisation

| Touche | Action |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>X</kbd> | Basculer entre le shell et le mode Codex en conservant le contexte |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Quitter le mode Codex et supprimer son contexte |
| <kbd>Enter</kbd> | Envoyer un message |

Les appels d'outils apparaissent sous forme d'indications concises `›` ; la sortie des commandes et le raisonnement restent masqués. Les plugins Codex sont désactivés.

zsh-autosuggestions et zsh-syntax-highlighting se mettent en pause en mode Codex. zsh-vi-mode reste pris en charge.

## Licence

MIT
