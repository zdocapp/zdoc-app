<div align="center">
  <img src="images/screenshot.png" alt="Capture d'écran">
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

Une extension VS Code qui ajoute un bouton pour ouvrir votre projet actuel dans l'application de bureau [Codex](https://github.com/openai/codex) en un clic.

> 🌟 **Recommandé** : [OllaMan](https://ollaman.com/) - Gestionnaire de modèles IA Ollama performant.

## Fonctionnalités

- Bouton en un clic dans la barre de titre de l'éditeur
- Active automatiquement la fenêtre Codex (même lorsque l'application n'est pas lancée)
- Fonctionne sous macOS, Windows et Linux
- Aucune configuration requise

## Installation

### Depuis le Marketplace

Recherchez **« Codex Opener »** dans le Marketplace des extensions VS Code, ou cliquez sur :

- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Jaeger.codex-opener)
- [Open VSX Registry](https://open-vsx.org/extension/Jaeger/codex-opener)

### Depuis les Releases

Téléchargez le dernier fichier `.vsix` depuis [Releases](https://github.com/jae-jae/codex-opener/releases) et installez-le :

```bash
code --install-extension codex-opener-*.vsix
```

## Prérequis

- [Codex CLI](https://github.com/openai/codex) installé
- [Codex Desktop](https://github.com/openai/codex) installé

## Utilisation

1. Ouvrez un dossier ou un espace de travail dans VS Code
2. Cliquez sur l'icône Codex dans la barre de titre de l'éditeur (en haut à droite)
3. Votre projet s'ouvre dans Codex Desktop

## Configuration

| Paramètre | Valeur par défaut | Description |
|---------|---------|-------------|
| `codexOpener.codexPath` | `codex` | Chemin vers l'exécutable Codex CLI |

## Licence

MIT
