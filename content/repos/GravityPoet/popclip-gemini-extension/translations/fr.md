<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/GravityPoet/popclip-gemini-extension) | 
[English](https://zdoc.app/en/GravityPoet/popclip-gemini-extension) | 
[Español](https://zdoc.app/es/GravityPoet/popclip-gemini-extension) | 
[français](https://zdoc.app/fr/GravityPoet/popclip-gemini-extension) | 
[日本語](https://zdoc.app/ja/GravityPoet/popclip-gemini-extension) | 
[한국어](https://zdoc.app/ko/GravityPoet/popclip-gemini-extension) | 
[Português](https://zdoc.app/pt/GravityPoet/popclip-gemini-extension) | 
[Русский](https://zdoc.app/ru/GravityPoet/popclip-gemini-extension) | 
[中文](https://zdoc.app/zh/GravityPoet/popclip-gemini-extension)


# Gemini PopClip Extension

Cette version a été vérifiée avec succès : sélectionnez du texte, cliquez sur l'icône, Gemini s'ouvre automatiquement et colle le modèle.

## Explication technique (pourquoi ne pas préremplir via l'URL)

Ce n'est pas de votre faute : la version grand public de Gemini (`gemini.google.com`) bloque actuellement nativement le préremplissage de prompts via des paramètres d'URL (tels que `?q=` ou `?prompt=`). Pour obtenir une « redirection et saisie en un clic », il faut soit passer directement à Google AI Studio — qui prend officiellement en charge cette fonctionnalité en natif —, soit utiliser un script local du système d'exploitation ou une extension de navigateur pour injecter les données de force.

### Faits clés / Critères

- Mécanisme de défense côté grand public : Pour prévenir les attaques par script intersite (XSS) et les abus sur la plateforme, Google a supprimé la logique de `gemini.google.com` permettant d'écrire des paramètres d'URL externes directement dans le champ de saisie. En présence de paramètres de requête inconnus, la page peut les tronquer ou les ignorer automatiquement après le chargement.
- Ouvert côté développeurs : Google AI Studio conserve la capacité de préremplissage par URL pour les développeurs et prend en charge la redirection avec préremplissage via `?prompt=`.

## Utilisation

1. Téléchargez et installez `Gemini.popclipextz`.
2. Sélectionnez du texte dans n'importe quelle application et cliquez sur l'icône Gemini.
3. `https://gemini.google.com/u/1/app` s'ouvre automatiquement.
4. Le modèle suivant est automatiquement collé dans le champ de saisie :

```text
【原文】
<选中文本>

【问题】
```

5. Saisissez votre question sous `【问题】` et envoyez-la.

## Comportement

- Aucune fenêtre de saisie n'apparaît.
- Pas d'envoi automatique.
- Le collage automatique dépend des autorisations d'accessibilité de macOS (PopClip).
- Si le collage automatique échoue, le modèle se trouve déjà dans le presse-papiers et peut être collé manuellement avec `Command+V`.
- Désactivez le déclenchement dans la fenêtre des réglages de PopClip (`excludedApps`).

## Téléchargement

- Releases : <https://github.com/GravityPoet/popclip-gemini-extension/releases>

## PR dans le répertoire officiel

- <https://github.com/pilotmoon/PopClip-Extensions/pull/1322>
