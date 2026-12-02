[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/cs-office-mcp-server/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/cs-office-mcp-server/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/cs-office-mcp-server)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/cs-office-mcp-server)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/cs-office-mcp-server)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/cs-office-mcp-server) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/cs-office-mcp-server)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/cs-office-mcp-server)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/cs-office-mcp-server)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/cs-office-mcp-server)

# Présentation

Le serveur MCP pour manipuler des fichiers Office tels qu'Excel, Word, PowerPoint, Outlook et PDF.

Vous devez installer Office 2016 ou une version ultérieure pour utiliser ce serveur MCP.

# Utilisation

[Téléchargez la dernière version](https://github.com/ecator/cs-office-mcp-server/releases) et extrayez-la à l'emplacement de votre choix.

Ajoutez ensuite la configuration suivante à votre configuration de serveurs MCP.

```json
{
  "mcpServers": {
    "office": {
      "command": "DRIVER:\\PATH\\TO\\cs-office-mcp-server.exe",
      "args": [],
      "env": {}
    }
  }
}
```

Veuillez vous référer à ce qui suit si vous utilisez [Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration).

> `%USERPROFILE%\.codex\config.toml`

```toml
[mcp_servers.office]
command = 'cmd'
args = [
    "/c",
    'DRIVER:\PATH\TO\cs-office-mcp-server.exe',
]
env = { SystemRoot = 'C:\Windows' }
startup_timeout_sec = 300
tool_timeout_sec = 300
enabled = true
```

Notez que cela n'est pris en charge que sous Windows avec Office 2016 (version 64 bits) ou supérieur installé !

# Outils
## Excel

### `excel_run_macro`
Exécute une macro du fichier Excel spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier Excel.
- `macroName*` : Le nom de la macro.
- `macroParameters` : Les paramètres de la macro. Le nombre maximal est de 30.
- `save` : Enregistre le fichier après l'exécution de la macro.
- `password` : Le mot de passe du fichier Excel, s'il y en a un.

### `excel_read_used_range`
Lit la valeur de la plage de cellules utilisée de la feuille de calcul spécifiée. Si une cellule est vide, elle ne sera pas incluse dans l'ensemble de résultats retourné.
#### paramètres
- `fullName*` : Le chemin complet du fichier Excel.
- `sheetName*` : Le nom de la feuille du fichier Excel.
- `password` : Le mot de passe du fichier Excel, s'il y en a un.

### `excel_get_sheets`
Récupère tous les noms de feuilles du fichier Excel spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier Excel.
- `password` : Le mot de passe du fichier Excel, s'il y en a un.

### `excel_write`
Écrit des données dans une cellule ou une plage de cellules de la feuille de calcul spécifiée d'un fichier Excel.
#### paramètres
- `fullName*` : Le chemin complet du fichier Excel. Il sera créé s'il n'existe pas.
- `sheetName` : Le nom de la feuille du fichier Excel. Elle sera créée si elle n'existe pas.
- `data` : Les données à écrire.
- `startColumn` : La première colonne sous forme de lettre où écrire les données (par ex. A).
- `startRow` : Le premier numéro de ligne où écrire les données.
- `password` : Le mot de passe du fichier Excel, s'il y en a un.
- `forceOverwriteFile` : Force l'écrasement pour créer un nouveau fichier lorsque le fichier existe.
- `forceOverwriteSheet` : Force l'écrasement pour créer une nouvelle feuille lorsque la feuille existe.

### `excel_rename_sheet`
Modifie le nom de la feuille du fichier Excel spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier Excel.
- `oldSheetName*` : L'ancien nom de la feuille du fichier Excel.
- `newSheetName*` : Le nouveau nom de la feuille du fichier Excel.
- `password` : Le mot de passe du fichier Excel, s'il y en a un.

### `excel_copy_sheet`
Copie la feuille du fichier Excel spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier Excel.
- `sourceSheetName*` : Le nom de la feuille source du fichier Excel.
- `targetSheetName*` : Le nom de la feuille cible du fichier Excel.
- `deleteTargetIfExists` : Si la feuille cible existe, la supprimer d'abord.
- `beforeSourceSheet` : Déplace la feuille cible à gauche de la feuille source après la copie, sinon à droite de la feuille source.
- `password` : Le mot de passe du fichier Excel, s'il y en a un.

### `excel_get_tables`
Récupère tous les noms de tableaux du fichier Excel spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier Excel.
- `password` : Le mot de passe du fichier Excel, s'il y en a un.

### `excel_delete_sheet`
Supprime la feuille du fichier Excel spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier Excel.
- `sheetName*` : Le nom de la feuille du fichier Excel.
- `password` : Le mot de passe du fichier Excel, s'il y en a un.

### `excel_get_table_content`
Récupère le contenu d'un tableau du fichier Excel spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier Excel.
- `tableName*` : Le nom du tableau du fichier Excel.
- `password` : Le mot de passe du fichier Excel, s'il y en a un.

### `excel_find`
Recherche une valeur dans des fichiers Excel.
#### paramètres
- `fullNameList*` : La liste des chemins complets des fichiers Excel à rechercher.
- `searchValue*` : La valeur à rechercher, pouvant utiliser des caractères génériques comme `?` (n'importe quel caractère unique), `*` (n'importe quel nombre de caractères), `~` suivi de `?`, `*` ou `~` (point d'interrogation, astérisque ou tilde).
- `matchPart` : Correspond à n'importe quelle partie du texte recherché lorsque `true`. Correspond à l'ensemble du texte recherché lorsque `false`.
- `ignoreCase` : Ignore les différences entre minuscules et majuscules lorsque `true`. Sensible à la casse lorsque `false`.
- `password` : Le mot de passe des fichiers Excel, s'il y en a un et qu'il est identique pour tous.

### `excel_read`
Lit la valeur d'une cellule ou d'une plage de cellules de la feuille de calcul spécifiée. Si une cellule est vide, elle ne sera pas incluse dans l'ensemble de résultats retourné.
#### paramètres
- `fullName*` : Le chemin complet du fichier Excel.
- `sheetName*` : Le nom de la feuille du fichier Excel.
- `startColumn` : La première colonne sous forme de lettre (par ex. A).
- `startRow` : Le premier numéro de ligne.
- `endColumn` : La dernière colonne sous forme de lettre (par ex. Z). Si vide, utilise `xlToRight` par rapport à `startColumn`.
- `endRow` : Le dernier numéro de ligne. Si vide, utilise `xlDown` par rapport à `startRow`.
- `password` : Le mot de passe du fichier Excel, s'il y en a un.

### `excel_clear`
Efface la valeur d'une cellule ou d'une plage de cellules de la feuille de calcul spécifiée.
Efface toute la feuille si `startColumn` ou `startRow` est `null`.
#### paramètres
- `fullName*` : Le chemin complet du fichier Excel.
- `sheetName*` : Le nom de la feuille du fichier Excel.
- `startColumn` : La première colonne sous forme de lettre (par ex. A).
- `startRow` : Le premier numéro de ligne.
- `endColumn` : La dernière colonne sous forme de lettre (par ex. Z). Si vide, utilise `xlToRight` par rapport à `startColumn`.
- `endRow` : Le dernier numéro de ligne. Si vide, utilise `xlDown` par rapport à `startRow`.
- `password` : Le mot de passe du fichier Excel, s'il y en a un.


## Word

### `word_run_macro`
Exécute une macro du fichier Word spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier Word.
- `macroName*` : Le nom de la macro.
- `macroParameters` : Les paramètres de la macro. Le nombre maximal est de 30.
- `save` : Enregistre le fichier après l'exécution de la macro.
- `password` : Le mot de passe du fichier Word, s'il y en a un.

### `word_clear`
Efface tout le contenu du fichier Word spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier Word.
- `password` : Le mot de passe du fichier Word, s'il y en a un.

### `word_read`
Récupère le contenu textuel du fichier Word spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier Word.
- `fromPage` : Le numéro de page de départ à lire.
- `toPage` : Le numéro de page de fin à lire. Si vide, lit jusqu'à la dernière page.
- `password` : Le mot de passe du fichier Word, s'il y en a un.

### `word_write`
Écrit des données dans un fichier Word.
#### paramètres
- `fullName*` : Le chemin complet du fichier Word. Il sera créé s'il n'existe pas.
- `data` : Les données à écrire.
- `insertAfter` : Ajoute à la fin du document lorsque `true`. Ajoute au début du document lorsque `false`.
- `insertNewline` : Ajoute un saut de ligne lors de l'écriture dans un fichier existant si l'option est `true`. Lorsque les données sont ajoutées à la fin du document, un saut de ligne est ajouté avant les données. Lorsqu'elles sont ajoutées au début, un saut de ligne est ajouté après les données.
- `password` : Le mot de passe du fichier Word, s'il y en a un.
- `forceOverwriteFile` : Force l'écrasement pour créer un nouveau fichier lorsque le fichier existe.

### `word_find`
Recherche une valeur dans des fichiers Word.
#### paramètres
- `fullNameList*` : La liste des chemins complets des fichiers Word à rechercher.
- `searchValue*` : La valeur à rechercher, pouvant utiliser des caractères génériques comme `?` (n'importe quel caractère unique), `*` (n'importe quel nombre de caractères), `\` suivi de `?`, `*` ou `\` (point d'interrogation, astérisque ou barre oblique inverse).
- `matchPart` : Correspond à n'importe quelle partie d'un mot plus long lorsque `true`. Correspond aux mots entiers du texte recherché lorsque `false`.
- `ignoreCase` : Ignore les différences entre minuscules et majuscules lorsque `true`. Sensible à la casse lorsque `false`.
- `password` : Le mot de passe des fichiers Word, s'il y en a un et qu'il est identique pour tous.

### `word_get_page_count`
Récupère le nombre total de pages du fichier Word spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier Word.
- `password` : Le mot de passe du fichier Word, s'il y en a un.

### `word_replace`
Remplace une valeur dans des fichiers Word.
#### paramètres
- `fullNameList*` : La liste des chemins complets des fichiers Word à rechercher.
- `oldValue*` : La valeur à rechercher, pouvant utiliser des caractères génériques comme `?` (n'importe quel caractère unique), `*` (n'importe quel nombre de caractères), `\` suivi de `?`, `*` ou `\` (point d'interrogation, astérisque ou barre oblique inverse).
- `newValue*` : La nouvelle valeur de remplacement.
- `matchPart` : Correspond à n'importe quelle partie d'un mot plus long lorsque `true`. Correspond aux mots entiers du texte recherché lorsque `false`.
- `ignoreCase` : Ignore les différences entre minuscules et majuscules lorsque `true`. Sensible à la casse lorsque `false`.
- `replaceAll` : Remplace toutes les occurrences correspondantes lorsque `true`. Remplace uniquement la première occurrence lorsque `false`.
- `password` : Le mot de passe des fichiers Word, s'il y en a un et qu'il est identique pour tous.

## PowerPoint

### `powerpoint_run_macro`
Exécute une macro du fichier PowerPoint spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier PowerPoint.
- `macroName*` : Le nom de la macro.
- `macroParameters` : Les paramètres de la macro. Le nombre maximal est de 30.
- `save` : Enregistre le fichier après l'exécution de la macro.
- `password` : Le mot de passe du fichier PowerPoint, s'il y en a un.

### `powerpoint_read`
Récupère le contenu textuel du fichier PowerPoint spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier PowerPoint.
- `fromSlide` : Le numéro de diapositive de départ à lire.
- `toSlide` : Le numéro de diapositive de fin à lire. Si vide, lit jusqu'à la dernière diapositive.
- `password` : Le mot de passe du fichier PowerPoint, s'il y en a un.

### `powerpoint_find`
Recherche une valeur dans des fichiers PowerPoint.
#### paramètres
- `fullNameList*` : La liste des chemins complets des fichiers PowerPoint à rechercher.
- `searchValue*` : La valeur à rechercher.
- `matchPart` : Correspond à n'importe quelle partie d'un mot plus long lorsque `true`. Correspond aux mots entiers du texte recherché lorsque `false`.
- `ignoreCase` : Ignore les différences entre minuscules et majuscules lorsque `true`. Sensible à la casse lorsque `false`.
- `password` : Le mot de passe des fichiers PowerPoint, s'il y en a un et qu'il est identique pour tous.

### `powerpoint_get_slide_count`
Récupère le nombre total de diapositives du fichier PowerPoint spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier PowerPoint.
- `password` : Le mot de passe du fichier PowerPoint, s'il y en a un.


## Outlook

### `outlook_read_appointments`
Lit le contenu des rendez-vous dans le calendrier Outlook.
#### paramètres
- `withinDays` : La plage de jours pour les rendez-vous. Lit les rendez-vous passés si un nombre négatif est utilisé.

### `outlook_send_appointment`
Envoie un rendez-vous via Outlook.
#### paramètres
- `subject*` : L'objet du rendez-vous.
- `participants*` : Un tableau d'adresses e-mail représentant les participants à la réunion.
- `startTime*` : L'heure de début du rendez-vous.
- `duration*` : La durée du rendez-vous en minutes. Doit être supérieure à 0.
- `location` : Le lieu du rendez-vous.
- `body` : Le contenu du corps du rendez-vous.
- `displayBeforeSend` : Affiche le rendez-vous avant l'envoi et l'envoie après confirmation manuelle ; sinon l'envoie directement.

### `outlook_get_inbox_mail_count`
Récupère le nombre total d'e-mails dans la boîte de réception Outlook.
#### paramètres
(Aucun paramètre)

### `outlook_read_inbox_mails`
Lit le contenu des e-mails dans la boîte de réception Outlook.
#### paramètres
- `startItem` : La position de départ de l'élément à lire, à partir de 1.
- `maxItems` : Nombre maximal d'e-mails à lire.
- `newestFirst` : L'ordre de tri des e-mails retournés, en donnant la priorité aux éléments reçus le plus récemment.

### `outlook_send_mail`
Envoie un e-mail via Outlook.
#### paramètres
- `subject*` : L'objet de l'e-mail.
- `sendTo*` : Le ou les destinataires principaux de l'e-mail.
- `body*` : Le contenu du corps de l'e-mail. Peut être du texte brut ou du HTML selon `useHtml`.
- `useHtml` : Une valeur booléenne indiquant si le corps de l'e-mail doit être formaté en HTML.
- `sendCc` : Le ou les destinataires en copie (CC) de l'e-mail.
- `sendBcc` : Le ou les destinataires en copie cachée (BCC) de l'e-mail.
- `displayBeforeSend` : Affiche l'e-mail avant l'envoi et l'envoie après confirmation manuelle ; sinon l'envoie directement.

### `outlook_find_inbox_mails`
Recherche le contenu des e-mails dans la boîte de réception Outlook.
#### paramètres
- `searchValue` : La valeur à rechercher sera cherchée dans l'objet et le corps. Aucun filtrage si vide.
- `senders` : L'e-mail ou le nom des expéditeurs doit être spécifié. Aucun filtrage si vide.
- `maxItems` : Nombre maximal d'e-mails à retourner.
- `newestFirst` : L'ordre de tri des e-mails retournés, en donnant la priorité aux éléments reçus le plus récemment.

## PDF

### `pdf_get_page_count`
Récupère le nombre total de pages du fichier PDF spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier PDF.
- `password` : Le mot de passe du fichier PDF, s'il y en a un.

### `pdf_read`
Récupère le contenu textuel du fichier PDF spécifié.
#### paramètres
- `fullName*` : Le chemin complet du fichier PDF.
- `fromPage` : Le numéro de page de départ à lire.
- `toPage` : Le numéro de page de fin à lire. Si vide, lit jusqu'à la dernière page.
- `password` : Le mot de passe du fichier PDF, s'il y en a un.

### `pdf_find`
Recherche une valeur dans des fichiers PDF.
#### paramètres
- `fullNameList*` : La liste des chemins complets des fichiers PDF à rechercher.
- `searchValue*` : La valeur à rechercher, pouvant utiliser des caractères génériques comme `?` (n'importe quel caractère unique), `*` (n'importe quel nombre de caractères), `\` suivi de `?`, `*` ou `\` (point d'interrogation, astérisque ou barre oblique inverse).
- `matchPart` : Correspond à n'importe quelle partie d'un mot plus long lorsque `true`. Correspond aux mots entiers du texte recherché lorsque `false`.
- `ignoreCase` : Ignore les différences entre minuscules et majuscules lorsque `true`. Sensible à la casse lorsque `false`.
- `password` : Le mot de passe des fichiers PDF, s'il y en a un et qu'il est identique pour tous.

### `pdf_merge`
Fusionne plusieurs fichiers PDF en un seul fichier PDF.
#### paramètres
- `fullNameList*` : La liste des chemins complets des fichiers PDF à fusionner.
- `outputFullName*` : Le chemin complet de sortie du fichier PDF fusionné.

### `pdf_extract`
Extrait des pages d'un fichier PDF vers un nouveau fichier PDF.
#### paramètres
- `fullName*` : Le chemin complet du fichier PDF source.
- `outputFullName*` : Le chemin complet de sortie du fichier PDF extrait.
- `fromPage*` : Le numéro de page de départ à extraire (indexé à partir de 1).
- `toPage*` : Le numéro de page de fin à extraire (indexé à partir de 1).
- `password` : Le mot de passe du fichier PDF, s'il y en a un.
