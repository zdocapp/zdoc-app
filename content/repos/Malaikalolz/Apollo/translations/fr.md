#  <p align="center"> Apollo </p>

<p align="center"> Un animal de compagnie numérique que vous nourrissez en terminant vos puzzles ou séries quotidiens, avec une meilleure gestion web. Ajoutez des séries comme Wordle, Connections ou Krillion avec un lien et une heure de parution, marquez-les comme terminées et gardez Apollo heureux. </p>

<div align="center">
<a href="https://apollostreak.netlify.app"> 
<img src="https://img.shields.io/badge/%F0%9F%9A%80-Website-orange" alt="Site web"> 
</a> 
<a href="https://github.com/Malaikalolz/Apollo/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/Malaikalolz/Apollo?color=orange" alt="Dernier commit"> 
</a> 
 <a href="https://github.com/stars/Malaikalolz/Apollo/"> 
<img src="https://img.shields.io/github/stars/Malaikalolz/Apollo?color=orange" alt="Étoiles GitHub"> 
</a> 
<a href="https://github.com/Malaikalolz/Apollo/network/members"> 
<img src="https://img.shields.io/github/forks/Malaikalolz/Apollo?color=orange" alt="Forks GitHub"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/Malaikalolz/HISOL?color=yellow" alt="Licence"> 
</a>
</div>
<div align="center">
<a href="https://zdoc.app/de/Malaikalolz/Apollo">Deutsch</a> | 
  <a href="https://zdoc.app/es/Malaikalolz/Apollo">Español</a> | 
  <a href="https://zdoc.app/fr/Malaikalolz/Apollo">Français</a> | 
  <a href="https://zdoc.app/ja/Malaikalolz/Apollo">日本語</a> | 
  <a href="https://zdoc.app/ko/Malaikalolz/Apollo">한국어</a> | 
  <a href="https://zdoc.app/pt/Malaikalolz/Apollo">Português</a> | 
  <a href="https://zdoc.app/ru/Malaikalolz/Apollo">Русский</a> | 
  <a href="https://zdoc.app/zh/Malaikalolz/Apollo">中文</a>
</div>
<p align="center">
  <img src="https://github.com/user-attachments/assets/c63d6eb3-db8f-47d7-8122-483fe5992056" width="250" alt="Logo">
</p>
</div>
</div>

</div>


## 📜 Introduction

Apollo est votre gestionnaire de séries quotidiennes qui fonctionne comme un animal de compagnie web dédié aux séries, facilement accessible. Vous pouvez ajouter n'importe quel lien vers n'importe quelle série, et Apollo vous le rappellera chaque jour : plus besoin d'ouvrir plusieurs navigateurs ni de garder un dossier de favoris avec toutes vos séries. Apollo change les matinées des étudiants et des élèves en se faisant nourrir chaque jour. Une section d'activité dédiée montre combien de séries vous avez terminées.

1. S'adapte au fuseau horaire de l'utilisateur et à l'heure de réinitialisation
2. Suit vos séries
3. Un adorable animal de feu, sympathique comme un voisin

</div>
</div>

## 🔎 Philosophie
Nous pensons que vous ne devriez pas avoir 20 onglets ouverts ou en favoris chaque jour juste pour savoir où sont vos séries ; Apollo est un gestionnaire efficace de tâches/séries qui fait l'essentiel du travail en regroupant vos séries en un seul endroit, sans jamais avoir besoin de ces sites qui recensent « tous les jeux quotidiens » mais ne sont pas personnalisables selon vos envies.
</div>
</div>
</div>

## 🎚️ Fonctionnalités
- Ajoutez n'importe quelle série avec un lien, plus un compte à rebours en direct jusqu'à la parution du prochain puzzle
- Barre de bonheur et humeurs : Apollo a faim, devient triste ou se fâche quand des séries ne sont pas faites, et dort ou se détend quand tout est terminé
- Personnage SVG articulé : il cligne des yeux, bâille, se gratte la tête, utilise son téléphone, se promène sur la page, raconte des blagues et affiche des bulles de rêve
- Records de meilleures séries et grille d'activité orange façon GitHub (avec mois et jours de la semaine)
- Bouton « Pick a Streak », Apollo déplaçable par glisser-déposer, pluie de feu avec parapluie quand tout est terminé
- Interrupteur mural pour le mode clair/sombre auquel Apollo réagit
- Les liens et noms en double sont bloqués ; tout est sauvegardé dans le navigateur (localStorage)
</div>
</div>
</div>


</div>

## 🔥 Accéder à Apollo

Accédez à Apollo via le lien ci-dessous 👉 <a href="https://apollostreak.netlify.app/">Accéder au site en ligne ici</a>
</div>

## 🗺️ Feuille de route
>Gardez à l'esprit que rien de tout cela n'est officiel, ce ne sont que des possibilités
</div>

Si Apollo devient populaire, il recevra de nouvelles fonctionnalités, comme des changements de couleur selon la durée de la série. Apollo aura des vêtements et accessoires personnalisables. Des réactions adaptées à la météo sont également prévues pour l'avenir, ainsi que davantage de blagues. De nouvelles versions du logo d'Apollo sont aussi à l'étude.

## 🧶 Mascotte (Apollo)
<div>
<img src="https://github.com/user-attachments/assets/b9e3b7d1-1d4c-4b0d-944a-fe6c8ba774ff" width="250">
</div>

>Nous avons choisi Apollo car c'est lui qui incarne le mieux une série sous les traits d'un animal de feu ; Apollo possède plus de 400 animations d'inactivité et des animations cachées si vous restez assez longtemps.



</div>

## Fichiers
| Fichier | Langage | Contenu |
| --- | --- | --- |
| `index.html` | HTML + SVG inline | Structure de la page et dessin d'Apollo |
| `style.css` | CSS | Mise en page, mode sombre, animations |
| `app.js` | JavaScript | Logique des séries, humeurs, dialogues, déambulation, sauvegarde |
| `images/` | WebP | Logos pour les modes clair et sombre |
| `tests/run.js` | Node.js | Tests en navigateur simulé (jsdom) |


</div>
</div>
</div>

## 🧪 Tests
```
npm install
npm test
```
La suite charge la page dans un navigateur simulé avec une horloge factice et vérifie le blocage des doublons, le comptage des séries sur plusieurs jours, l'humeur selon l'heure de la journée, l'état de nuit blanche, la pluie de feu, Pick a Streak, le glisser-déposer, le réveil d'Apollo, le mode sombre et les longues périodes d'inactivité. Elle vérifie la logique, pas l'apparence : ouvrez donc quand même la page dans un vrai navigateur.



</div>

## 📝 Licence 

Ce projet est distribué sous licence [MIT](https://choosealicense.com/licenses/mit/).