# Simulateur de cache (CacheSim)

[![Build and Release](https://github.com/jiangxincode/CacheSim/actions/workflows/BuildAndRelease.yml/badge.svg)](https://github.com/jiangxincode/CacheSim/actions/workflows/BuildAndRelease.yml)

[Deutsch](https://zdoc.app/de/jiangxincode/CacheSim) | 
[English](https://zdoc.app/en/jiangxincode/CacheSim) | 
[Español](https://zdoc.app/es/jiangxincode/CacheSim) | 
[français](https://zdoc.app/fr/jiangxincode/CacheSim) | 
[日本語](https://zdoc.app/ja/jiangxincode/CacheSim) | 
[한국어](https://zdoc.app/ko/jiangxincode/CacheSim) | 
[Português](https://zdoc.app/pt/jiangxincode/CacheSim) | 
[Русский](https://zdoc.app/ru/jiangxincode/CacheSim) | 
[中文](https://zdoc.app/zh/jiangxincode/CacheSim)

Ce programme était un projet de TP universitaire pour le cours « Organisation des ordinateurs et architecture système ». Bien que j'aie obtenu mon diplôme il y a de nombreuses années, je reçois encore beaucoup d'e-mails à ce sujet, voici donc une brève description.

Le programme simule le fonctionnement du cache et calcule le taux de succès correspondant en lisant des fichiers trace. Il prend en charge trois modes de correspondance : directe (direct-mapped), totalement associative et associative par ensembles, avec deux politiques de remplacement (aléatoire et LRU) pour les modes totalement associatif et associatif par ensembles. Actuellement, les trois modes utilisent la politique write-back, mais des interfaces pour d'autres politiques d'écriture sont déjà définies, ce qui facilite l'extension. Le programme est assez robuste, tolère une certaine plage d'entrées erronées et affiche des instructions relativement claires à l'utilisateur.

J'ai essayé de réduire au maximum le code superflu pour rester sous la barre des 1000 lignes. Comme il s'agit purement de simuler le fonctionnement d'un cache, les performances n'ont pas été la priorité — par exemple, la lecture de 300 000 lignes d'adresses mémoire en mode totalement associatif prend tout de même pas mal de temps. N'hésitez pas à aider à l'optimiser.

Le programme est écrit en C++ standard, sans bibliothèques tierces, et prend en charge Windows/Linux/MacOS. Il utilise certaines classes du standard C++11, telles que `bitset<T>`, il doit donc être compilé avec un compilateur compatible C++11, ce que les compilateurs courants comme GCC et VS prennent déjà en charge. L'encodage de ce programme est UTF-8.

Si vous souhaitez uniquement voir les résultats finaux et que vous ne vous souciez pas du statut de succès de chaque entrée, veuillez conserver `#define NDEBUG // For NDEBUG pattern` dans base.h ; sinon, le programme mettra très longtemps à s'exécuter.

Pour plus de contexte et d'explications sur ce programme, veuillez consulter le dossier `Materials`, et pour les données de test, le dossier `TestData`.

Si vous avez des questions sur le contenu du programme, par exemple s'il ne compile pas ou ne s'exécute pas correctement sur votre machine, vous pouvez ouvrir directement une issue sur GitHub en joignant votre environnement de compilation et les journaux d'erreurs.

Si vous estimez que ce programme ne répond pas à vos besoins, vous pouvez jeter un œil à un autre programme : <http://pages.cs.wisc.edu/~markhill/DineroIV/>

## Comment compiler

* `cmake -B build`
* `cmake --build build`

## Comment obtenir des fichiers Trace

* cse240a Project 1: Cache Simulator: <http://cseweb.ucsd.edu/classes/fa07/cse240a/project1.html>
* Bases d'Intel Pin : <https://www.cnblogs.com/long123king/p/3635408.html>
* Téléchargement de Pin : <http://software.intel.com/en-us/articles/pintool-downloads>

## Licence

* The MIT License (MIT) <http://mit-license.org/>

## Historique des versions

* Version 0.01-0.11 : Structure de base terminée, permettant la simulation de cache à correspondance directe et write-back.
* Version 0.12 : Structure du programme optimisée ; toutes les variables de données globales, définitions/déclarations de structures, etc. ont été placées dans base.cpp/base.h ; toutes les définitions et déclarations de fonctions ont été placées dans functions.cpp/functions.h.
* Version 0.13 : Programme largement optimisé, structure améliorée, nombreux bugs cachés corrigés, et toutes les parties contenant potentiellement des bugs cachés connus mais non encore résolus ont été marquées ; messages d'invite améliorés pour faciliter le débogage.
* Version 0.14 : ※ Implémente correctement l'association totale, la politique de remplacement aléatoire et le write-back.
* Version 0.15 : Programme largement optimisé et structure améliorée, en particulier concernant la compilation conditionnelle.
* Version 0.16 : Renommage de certaines variables pour améliorer la lisibilité. Suppression de certains fichiers inutiles.
* Version 0.17 : ※ Implémente correctement l'association par ensembles, la politique de remplacement aléatoire et le write-back.
* Version 0.18 : Programme optimisé et exécution accélérée.
* Version 0.19 : Implémentation du cadre de base pour LRU, mais découverte d'un bug grave pouvant nécessiter un retour en arrière.
* Version 0.20 : Correction du bug grave de la Version 0.19 et suppression d'une partie du code redondant.
* Version 0.21 : Encodage entièrement défini en UTF-8.
* Version 0.22 : Suppression d'informations inutiles telles que les informations sur l'auteur et les messages de sortie ; reformatage du code ; suppression de `using namespace std;` inutile.
* Version 0.23 : Fusion de certains fichiers.
* Version 0.30 : Optimisation.
