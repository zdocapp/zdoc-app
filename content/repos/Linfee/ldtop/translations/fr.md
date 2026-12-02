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

**ldtop** (prononcé « el-dee-top ») est une interface utilisateur en terminal (TUI) inspirée de k9s pour gérer les services launchd de macOS (LaunchAgents et LaunchDaemons). Elle s'inspire du style d'interaction de `htop` et se concentre sur la gestion des domaines `launchd`.

## ✨ Fonctionnalités

- 🚀 **Découverte de services en temps réel** - Analyse automatiquement tous les répertoires launchd standard
- 🎯 **Interface TUI intuitive** - Navigation et commandes dans le style de k9s/htop
- 🔍 **Recherche et filtrage puissants** - Filtrez les services par étiquette, programme ou chemin
- ⚡ **Gestion rapide des services** - Démarrez, arrêtez, activez, désactivez et redémarrez les services via des raccourcis clavier
- 📊 **Suivi de l'état** - Consultez l'état du service, le PID et les codes de sortie en temps réel
- 📋 **Aperçu Plist** - Prévisualisez et modifiez les fichiers de configuration des services
- 📝 **Consultation des journaux** - Accédez aux journaux des services (stdout/stderr) et aux journaux système
- 🎨 **État avec code couleur** - Indicateurs visuels pour l'état des services (en cours d'exécution/arrêté/erreur)
- 🔐 **Prise en charge de Sudo** - Gérez les daemons au niveau système avec une élévation de privilèges appropriée

## 🚀 Démarrage rapide

### Installation

#### 🌟 Essayer depuis GitHub (recommandé en phase initiale)

ldtop étant en début de développement, nous vous recommandons de l'essayer directement depuis GitHub :

```bash
# Run directly without installation (latest from main branch)
uvx --from git+https://github.com/linfee/ldtop.git ldtop

# Or install the latest development version
uv tool install --from git+https://github.com/linfee/ldtop.git ldtop
ldtop
```

#### Avec uv (une fois publié)

```bash
# Run directly without installation
uvx ldtop

# Or install as a tool
uv tool install ldtop
ldtop
```

#### Depuis PyPI (une fois publié)

```bash
pip install ldtop
ldtop
```

#### Depuis les sources

```bash
git clone https://github.com/linfee/ldtop.git
cd ldtop
uv run ldtop
```

### Utilisation de base

Lancez ldtop et commencez à gérer vos services launchd :

```bash
ldtop                    # Start TUI interface
ldtop --help             # Show help
ldtop --log-level DEBUG  # Enable debug logging
```

## 📱 Aperçu de l'interface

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

## ⌨️ Raccourcis clavier

### Navigation
- `↑↓` ou `j/k` - Déplacer le curseur vers le haut/bas
- `PgUp/PgDn` ou `Ctrl+U/Ctrl+D` - Faire défiler par page
- `/` - Lancer la recherche
- `Esc` - Effacer la recherche
- `Tab` - Basculer entre le tableau et le panneau de détails
- `Enter` - Afficher les détails du service

### Gestion des services
- `s` - Démarrer le service (`launchctl kickstart`)
- `t` - Arrêter le service (`launchctl kill`)
- `e` - Activer le service (`launchctl bootstrap`)
- `d` - Désactiver le service (`launchctl bootout`)
- `r` - Redémarrer le service

### Opérations sur les fichiers
- `o` - Ouvrir le fichier plist dans `$EDITOR`
- `c` - Copier le chemin du fichier plist dans le presse-papiers

### Contrôles d'affichage
- `f/n` - Filtre de portée suivant
- `p` - Filtre de portée précédent
- `1/2/3/4` - Filtrer : Tous/Utilisateur/Local/Système
- `l` - Afficher les journaux du service
- `R/Ctrl+R` - Actualiser la liste des services

### Général
- `?` - Afficher l'aide
- `q/Ctrl+C` - Quitter

## 📁 Répertoires analysés

ldtop analyse automatiquement ces répertoires launchd standard :

- `~/Library/LaunchAgents` - Agents utilisateur (lecture/écriture)
- `/Library/LaunchAgents` - Agents locaux (lecture, sudo pour l'écriture)
- `/Library/LaunchDaemons` - Daemons système (lecture, sudo pour l'écriture)
- `/System/Library/LaunchAgents` - Agents système (lecture seule)
- `/System/Library/LaunchDaemons` - Daemons système (lecture seule)

## 🔐 Modèle de permissions

- **Répertoire utilisateur** (`~/Library/LaunchAgents`) : Accès complet en lecture/écriture
- **Répertoires locaux** (`/Library/Launch*`) : Accès en lecture, sudo requis pour les modifications
- **Répertoires système** (`/System/Library/Launch*`) : Lecture seule (protégé par SIP)

## 🛠️ Développement

### Configuration de l'environnement

```bash
# Clone repository
git clone https://github.com/linfee/ldtop.git
cd ldtop

# Install dependencies
uv sync

# Run in development mode
uv run ldtop
```

### Exécution des tests

```bash
# Run all tests
uv run pytest

# Run with coverage
uv run pytest --cov=ldtop

# Run specific test file
uv run pytest tests/test_scan.py
```

### Qualité du code

```bash
# Lint code
uv run ruff check

# Format code
uv run ruff format

# Type checking
uv run pyright
```

## 📋 Prérequis

- **Système d'exploitation** : macOS 10.15+ (Catalina ou version ultérieure recommandée)
- **Python** : 3.11 ou supérieur
- **Dépendances** :
  - `textual>=0.80.0` - Framework TUI
  - `rich>=13.0.0` - Texte enrichi et mise en forme soignée

## 🏗️ Structure du projet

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

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à soumettre une Pull Request. Pour les changements majeurs, veuillez d'abord ouvrir une issue afin de discuter de ce que vous souhaitez modifier.

### Flux de travail de développement

1. Forkez le dépôt
2. Créez une branche de fonctionnalité (`git checkout -b feature/amazing-feature`)
3. Effectuez vos modifications
4. Exécutez les tests et vérifiez la qualité du code (`uv run pytest && uv run ruff check`)
5. Commitez vos modifications (`git commit -m 'Add amazing feature'`)
6. Poussez vers la branche (`git push origin feature/amazing-feature`)
7. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT - voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 🙏 Remerciements

- **k9s** - Inspiration pour le modèle d'interaction TUI
- **htop** - Inspiration pour la conception d'une interface claire et efficace
- **Textual** - L'incroyable framework TUI Python qui rend cela possible
- **launchctl** - L'outil macOS sous-jacent qui alimente toutes les opérations sur les services

## 📞 Support

- 📖 [Documentation](https://github.com/linfee/ldtop/wiki)
- 🐛 [Suivi des problèmes](https://github.com/linfee/ldtop/issues)
- 💬 [Discussions](https://github.com/linfee/ldtop/discussions)
