<div align="center">
<p align="center">
  <img src="assets/icon/icon.svg" style="width: 50%; height: auto;">
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[English](https://www.readme-i18n.com/geosmart/lumma?lang=en) |
[中文](https://www.readme-i18n.com/geosmart/lumma?lang=zh) |
[Español](https://www.readme-i18n.com/geosmart/lumma?lang=es) |
[Deutsch](https://www.readme-i18n.com/geosmart/lumma?lang=de) |
[français](https://www.readme-i18n.com/geosmart/lumma?lang=fr) |
[Português](https://www.readme-i18n.com/geosmart/lumma?lang=pt) |
[Русский](https://www.readme-i18n.com/geosmart/lumma?lang=ru) |
[日本語](https://www.readme-i18n.com/geosmart/lumma?lang=ja) |
[한국어](https://www.readme-i18n.com/geosmart/lumma?lang=ko)

</div>

---

# Lumma : Application de journal intime par questions-réponses native de l'IA

<div align="center">
  <strong>Noter chaque jour, réfléchir par la question ; ce que ressent le cœur trouve sa propre réponse.</strong>
</div>

> J'aime consigner ma vie et j'utilise Obsidian comme base de connaissances, mais l'expérience Obsidian sur Android n'est pas idéale et les plugins d'IA sont tous trop lourds. J'ai donc développé Lumma, cette application de journal, pour prendre mes notes.
> Sur Android, les entrées sont stockées localement au format Markdown, peuvent être synchronisées vers un serveur via WebDAV ou un plugin Obsidian, puis synchronisées sur PC.

## Captures d'écran

<div align="center">
  <img src="docs/screenshots/v1.0.0/home.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/chat.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/summary.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/diary_detail.jpg" width="200">
</div>
<div align="center">
  <img src="docs/screenshots/v1.0.0/diary_list.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/diary_mode.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/setting_llm.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/setting_prompt.jpg" width="200">
</div>
<div align="center">
  <img src="docs/screenshots/v1.0.0/summary_prompt.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/setting_qa.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/sync.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/theme.jpg" width="200">
</div>

## Mode d'utilisation
Voici comment je l'utilise actuellement :
1. Sur mobile, enregistrer les entrées de journal dans `Lumma` via la `saisie vocale WeChat` ;
2. Synchroniser vers le cloud à l'aide du plugin `Webdav` ou du `client Obsidian` ;
3. Synchroniser le contenu du journal Lumma sur `Obsidian pour ordinateur` ;
4. Résumer et compiler des statistiques hebdomadaires par étiquettes

## Fonctionnalités principales

### Modes de journal

- **Récit chronologique (Q&A)** : Écrivez à tout moment sans dépendre de l'IA
- **Discussion IA (Chat)** : Échangez comme avec un ami et exprimez librement vos sentiments avec l'IA

### Capacités d'IA

- Prise en charge de plusieurs grands modèles de langage (LLM) majeurs
- Génération automatique de journaux sous forme de questions-réponses et de résumés
- Extraction intelligente des titres et des étiquettes de catégorie
- Prise en charge des prompts personnalisés et des styles de conversation

### Synchronisation des données
- Tous les journaux sont conservés localement au format Markdown
- Prise en charge de la synchronisation cloud WebDAV
- Prise en charge de la synchronisation automatique Obsidian via Advanced URI
