<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ru)

# Traditionnel → Simplifié (Simplified Chinese Converter)

Convertit en un clic les caractères chinois traditionnels des pages web en chinois simplifié, basé sur [https://api.zhconvert.org/convert](https://api.zhconvert.org/convert).

## Fonctionnalités
- Parcourt tous les nœuds de texte visibles de la page web et convertit par lots les caractères traditionnels en chinois simplifié.
- Prend en charge le déclenchement de la conversion en un clic via le menu du script utilisateur.
- Préserve la structure d'origine de la page web en ne remplaçant que le contenu textuel.

## Installation
1. Installez un gestionnaire de scripts utilisateur tel que [Tampermonkey](https://www.tampermonkey.net/) ou [Violentmonkey](https://violentmonkey.github.io/).
2. Téléchargez le fichier `simplified-chinese-converter.user.js` depuis ce dépôt.
3. Créez un nouveau script dans votre gestionnaire, collez-y le contenu et enregistrez.

## Utilisation
- Une fois le script installé, cliquez sur le menu du script en haut à droite du navigateur et sélectionnez « 简 » pour convertir en un clic tout le chinois traditionnel de la page actuelle en chinois simplifié.
- (Facultatif) Si vous souhaitez un bouton flottant, décommentez `addBtn();`.

## Principe de fonctionnement
- Utilise `TreeWalker` pour parcourir tous les nœuds de texte visibles de la page web, en filtrant le contenu à l'intérieur des balises telles que `<script>`, `<style>` et `<code>`.
- Concatène tout le texte et l'envoie à l'[API ZhConvert](https://api.zhconvert.org/convert) pour conversion.
- Réinjecte le texte simplifié converti dans la page selon l'ordre d'origine.

## Remarques
- S'applique uniquement au contenu de la page actuelle et ne modifie pas les fichiers sources du site web.
- Dépend d'une API tierce ; si le service est indisponible, la conversion ne pourra pas s'effectuer.

## Licence
MIT
