[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/filereader-mcp-server/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/filereader-mcp-server/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/filereader-mcp-server)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/filereader-mcp-server)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/filereader-mcp-server)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/filereader-mcp-server) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/filereader-mcp-server)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/filereader-mcp-server)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/filereader-mcp-server)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/filereader-mcp-server)

# Aperçu

Le serveur MCP pour rechercher et lire des fichiers Excel, Word, PowerPoint, PDF et texte.

Vous devez installer Office 2016 ou une version ultérieure pour utiliser ce serveur MCP.

# Utilisation

[Téléchargez la dernière version](https://github.com/ecator/filereader-mcp-server/releases) et extrayez-la à l'emplacement de votre choix.

Ajoutez ensuite la configuration suivante à la configuration de vos serveurs MCP.

```json
{
  "mcpServers": {
    "filereader": {
      "command": "DRIVER:\\PATH\\TO\\filereader-mcp-server.exe",
      "args": ["path1", "path2", "path3", "..."],
      "env": {
        "LANGUAGE": "zh",
        "TIMEOUT": "60",
        "EXCLUDE": "Tools\\.xlsm|SharePoint|OneDrive"
      }
    }
  }
}
```

Veuillez vous référer à ce qui suit si vous utilisez [Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration).

> `%USERPROFILE%\.codex\config.toml`

```toml
[mcp_servers.filereader]
command = 'cmd'
args = [
    "/c",
    'DRIVER:\PATH\TO\filereader-mcp-server.exe',
    'path1','path2','path3', '...',
]
env = { SystemRoot = 'C:\Windows', LANGUAGE = 'zh', TIMEOUT = '60', EXCLUDE = 'Tools\.xlsm|SharePoint|OneDrive' }
startup_timeout_sec = 300
tool_timeout_sec = 300
enabled = true
```

> **Notez que cela n'est pris en charge que sous Windows avec Office 2016 (version 64 bits) ou supérieur installé !**

# Arguments en ligne de commande

Le serveur accepte un ou plusieurs chemins de répertoires comme arguments. Ceux-ci définissent le **périmètre autorisé** pour le serveur.
- **Répertoires autorisés** : Seuls les fichiers situés dans ces répertoires (et leurs sous-répertoires) peuvent être recherchés ou lus. Toute tentative d'accès à des fichiers en dehors de ces chemins entraînera une erreur.
- **Chemins absolus** : Il est fortement recommandé d'utiliser des chemins absolus pour éviter toute ambiguïté.

# Variables d'environnement

- `LANGUAGE` : Définissez sur `en`, `zh` ou `ja` pour spécifier la langue principale de tokenisation de recherche. Par défaut : `en`.
  - **Attention :** Ce paramètre doit être défini en fonction du contenu réel des fichiers dans les **Répertoires autorisés**.
- `TIMEOUT` : Définissez le délai d'attente en secondes pour l'outil `search_files`. Par défaut : `180`.
  - **Remarque :** Si vous avez un grand nombre de fichiers ou des documents très volumineux, vous devrez peut-être augmenter cette valeur.
- `EXCLUDE` : Définissez une expression régulière pour exclure des fichiers de la recherche. Par défaut : `""`. 
  - **Remarque :** L'expression régulière est comparée au **chemin complet** du fichier (insensible à la casse).
  - Exemple : `"Tools\\.xlsm|SharePoint|OneDrive"`.
    - Cela correspondra à « Tools.xlsm », « SharePoint » et « OneDrive » n'importe où dans le chemin complet.

# Cache

Pour améliorer les performances, le serveur met en cache le contenu des fichiers qu'il lit.
- **Mécanisme** : Lorsqu'un fichier est consulté, le serveur vérifie sa date de dernière modification. Si le fichier n'a pas changé depuis sa dernière mise en cache, le serveur lit directement le contenu depuis le cache. Cela accélère considérablement les recherches et lectures ultérieures, en particulier pour les documents Office volumineux et les PDF.
- **Chemin du cache** : `%USERPROFILE%\.filereader-mcp-server\.cache`
- **Gestion** : Vous pouvez supprimer ce dossier en toute sécurité à tout moment pour vider le cache. Le serveur le reconstruira automatiquement au fur et à mesure des accès aux fichiers.

# Outils
> Généré par [list-tools.ps1](scripts/list-tools.ps1)

Le serveur FileReader MCP fournit 21 outils disponibles.

## get_excel_sheets
Obtenir tous les noms de feuilles du fichier Excel spécifié.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Oui | - | Le chemin absolu du fichier Excel. |

## get_pdf_pages
Obtenir le nombre total de pages d'un fichier PDF.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Oui | - | Le chemin absolu du fichier PDF. |

## get_ppt_slides
Obtenir le nombre total de diapositives d'un fichier PowerPoint.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Oui | - | Le chemin absolu du fichier PowerPoint. |

## get_text_lines
Obtenir le nombre total de lignes d'un fichier texte.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Oui | - | Le chemin absolu du fichier texte. |

## get_word_pages
Obtenir le nombre total de pages d'un document Word.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Oui | - | Le chemin absolu du fichier Word. |

## grep_excel_files
Rechercher un motif regex dans les cellules de plusieurs fichiers Excel.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Oui | - | Une liste de chemins absolus vers les fichiers Excel à rechercher. |
| `pattern` | string | Oui | - | L'expression régulière à faire correspondre à chaque cellule. |
| `max` | integer | Non | `1000` | Le nombre maximal de cellules correspondantes à renvoyer sur l'ensemble des fichiers. |

## grep_pdf_files
Rechercher un motif regex dans plusieurs fichiers PDF et renvoyer les pages correspondantes.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Oui | - | Une liste de chemins absolus vers les fichiers PDF à rechercher. |
| `pattern` | string | Oui | - | L'expression régulière à faire correspondre à chaque page. |
| `max` | integer | Non | `100` | Le nombre maximal de pages correspondantes à renvoyer sur l'ensemble des fichiers. |

## grep_ppt_files
Rechercher un motif regex dans plusieurs fichiers PowerPoint et renvoyer les diapositives correspondantes.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Oui | - | Une liste de chemins absolus vers les fichiers PowerPoint à rechercher. |
| `pattern` | string | Oui | - | L'expression régulière à faire correspondre à chaque diapositive. |
| `max` | integer | Non | `100` | Le nombre maximal de diapositives correspondantes à renvoyer sur l'ensemble des fichiers. |

## grep_text_files
Rechercher un motif regex dans les lignes de plusieurs fichiers texte.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Oui | - | Une liste de chemins absolus vers les fichiers texte à rechercher. |
| `pattern` | string | Oui | - | L'expression régulière à faire correspondre à chaque ligne. |
| `max` | integer | Non | `1000` | Le nombre maximal de lignes correspondantes à renvoyer sur l'ensemble des fichiers. |

## grep_word_files
Rechercher un motif regex dans plusieurs documents Word et renvoyer les pages correspondantes.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Oui | - | Une liste de chemins absolus vers les fichiers Word à rechercher. |
| `pattern` | string | Oui | - | L'expression régulière à faire correspondre à chaque page. |
| `max` | integer | Non | `100` | Le nombre maximal de pages correspondantes à renvoyer sur l'ensemble des fichiers. |

## list_allowed_directories
Obtenir tous les répertoires autorisés.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| (aucun) | | | | |

## list_allowed_extensions
Obtenir toutes les extensions de fichiers autorisées.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| (aucun) | | | | |

## list_directory_tree
Lister la structure arborescente du répertoire jusqu'à une profondeur spécifiée.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | Oui | - | Le chemin du répertoire de base à partir duquel commencer le listage. |
| `maxDepth` | integer | Non | `5` | La profondeur maximale de l'arborescence à afficher. |

## list_files
Lister et classer les fichiers d'un répertoire à l'aide de la recherche BM25 sur les noms, avec repli par mots-clés.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | Oui | - | Le chemin du répertoire dont lister les fichiers. |
| `keywords` | array / null | Non | - | Tableau optionnel de mots-clés pour filtrer et classer les fichiers par nom de fichier et de répertoire. S'il n'est pas spécifié, tous les fichiers sont inclus. |
| `extensions` | array / null | Non | - | Tableau optionnel d'extensions de fichiers à inclure (p. ex. 'xlsx', 'txt'). S'il n'est pas spécifié, toutes les extensions autorisées sont incluses. Vous pouvez appeler `list_allowed_extensions` pour voir toutes les extensions autorisées. |
| `recurse` | boolean | Non | `False` | Indique s'il faut rechercher récursivement dans tous les sous-répertoires. |
| `top` | integer | Non | `10` | Le nombre maximal de fichiers à renvoyer. |

## read_excel
Lire la valeur d'une cellule ou d'une plage de cellules de la feuille de calcul spécifiée au format YAML.
Si une cellule est vide, elle ne sera pas incluse dans l'ensemble de résultats renvoyé.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Oui | - | Le chemin absolu du fichier Excel. |
| `sheetName` | string | Oui | - | Le nom de la feuille du fichier Excel. |
| `startColumn` | string | Non | `A` | La lettre de la colonne de départ (p. ex., 'A'). |
| `startRow` | integer | Non | `1` | Le numéro de la première ligne. |
| `endColumn` | string / null | Non | - | La lettre de la colonne de fin (p. ex., 'Z'). Si vide, lit jusqu'à la dernière colonne utilisée sur la ligne. |
| `endRow` | integer / null | Non | - | Le numéro de la dernière ligne à lire. Si vide, lit jusqu'à la dernière ligne utilisée dans la colonne. |

## read_excel_used_range
Lire la valeur de la plage de cellules utilisée de la feuille de calcul spécifiée au format YAML.
Si une cellule est vide, elle ne sera pas incluse dans l'ensemble de résultats renvoyé.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Oui | - | Le chemin absolu du fichier Excel. |
| `sheetName` | string | Oui | - | Le nom de la feuille du fichier Excel. |

## read_pdf
Lire le contenu texte d'un fichier PDF, à partir d'une page spécifique.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Oui | - | Le chemin absolu du fichier PDF. |
| `fromPage` | integer | Non | `1` | Le numéro de page de départ (indexé à partir de 1) à lire. |
| `count` | integer / null | Non | `10` | Le nombre de pages à lire. |

## read_ppt
Lire le contenu texte d'un fichier PowerPoint, à partir d'une diapositive spécifique.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Oui | - | Le chemin absolu du fichier PowerPoint. |
| `fromSlide` | integer | Non | `1` | Le numéro de diapositive de départ à lire. |
| `count` | integer / null | Non | `10` | Le nombre de diapositives à lire. |

## read_text
Lire le contenu d'un fichier texte, éventuellement à partir d'une ligne spécifique et sur un nombre spécifique de lignes.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Oui | - | Le chemin absolu du fichier texte à lire. |
| `startLine` | integer | Non | `1` | Le numéro de ligne de départ (indexé à partir de 1). |
| `count` | integer | Non | `1000` | Le nombre de lignes à lire. |

## read_word
Lire le contenu texte d'un document Word, à partir d'une page spécifique.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Oui | - | Le chemin absolu du fichier Word. |
| `fromPage` | integer | Non | `1` | Le numéro de page de départ (indexé à partir de 1) à lire. |
| `count` | integer / null | Non | `10` | Le nombre de pages à lire. |

## search_files
Recherche plein texte dans les fichiers d'un répertoire à l'aide du classement BM25 avec repli par mots-clés.

### Paramètres

| Nom | Type | Requis | Défaut | Description |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | Oui | - | Le chemin du répertoire dans lequel rechercher des fichiers. |
| `keywords` | array | Oui | - | Mots-clés à faire correspondre au contenu des fichiers. |
| `extensions` | array / null | Non | - | Tableau optionnel d'extensions de fichiers à inclure (p. ex. 'xlsx', 'txt'). S'il n'est pas spécifié, toutes les extensions autorisées sont incluses. |
| `recurse` | boolean | Non | `False` | Indique s'il faut rechercher récursivement dans tous les sous-répertoires. |
| `top` | integer | Non | `10` | Le nombre maximal de documents correspondants à renvoyer. |
