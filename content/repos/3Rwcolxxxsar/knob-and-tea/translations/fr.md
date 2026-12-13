<div align="center">
  
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/knob-tea-header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/knob-tea-header-light.svg">
  <img src="assets/knob-tea-header-light.svg" alt="Knob &amp; Tea — théière et tasse en pixel art sur un plateau en bois" width="760">
</picture>

<img src="https://readme-typing-svg.demolab.com?font=Georgia&size=20&pause=1500&color=8C9A76&center=true&vCenter=true&width=500&lines=A+moment+of+stillness.;Turn.+Pour.+Breathe." alt="Typing SVG">
  
![Platform](https://img.shields.io/badge/Platform-ESP32--S3-656D66?style=flat-square&labelColor=30363D)
![Framework](https://img.shields.io/badge/Framework-ESP--IDF-656D66?style=flat-square&labelColor=30363D)
![Category](https://img.shields.io/badge/Category-Interactive%20Art-656D66?style=flat-square&labelColor=30363D)
![Status](https://img.shields.io/badge/Status-In%20Development-8C9A76?style=flat-square&labelColor=30363D)

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/3Rwcolxxxsar/knob-and-tea">Deutsch</a> | 
<a href="https://zdoc.app/en/3Rwcolxxxsar/knob-and-tea">English</a> | 
<a href="https://zdoc.app/es/3Rwcolxxxsar/knob-and-tea">Español</a> | 
<a href="https://zdoc.app/fr/3Rwcolxxxsar/knob-and-tea">Français</a> | 
<a href="https://zdoc.app/ja/3Rwcolxxxsar/knob-and-tea">日本語</a> | 
<a href="https://zdoc.app/ko/3Rwcolxxxsar/knob-and-tea">한국어</a> | 
<a href="https://zdoc.app/pt/3Rwcolxxxsar/knob-and-tea">Português</a> | 
<a href="https://zdoc.app/ru/3Rwcolxxxsar/knob-and-tea">Русский</a>

<p>
  <strong>Intégrer l'art oriental du thé dans l'interaction numérique.</strong><br>
  Tournez le bouton rotatif pour infuser, servir et verser de haut ; faites glisser votre doigt sur l'écran pour observer la théière et le filet d'eau sous différents angles.
</p>

</div>

## Aperçu
Le matériel de ce projet repose sur la [`carte de démonstration ESP32-S3`](https://github.com/osptek/devboard-esp32s3_demo) d'OSPTEK, associée à une carte adaptatrice AMOLED et un écran [`AMOLED 2,14 pouces 480×480`](https://github.com/osptek/display-tft-3.95inch-480x480), sans aucune soudure supplémentaire. Le firmware se flashe via la plateforme en ligne d'OSPTEK.
L'interaction utilise l'[`encodeur rotatif EC11`](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html) (pression et rotation) intégré à la `ESP32-S3 Demo Board`.

<details>
<summary><b>Capacités d'interaction de l'EC11 et composants officiels</b></summary>

Ce qui suit détaille les capacités matérielles et les interactions extensibles d'un encodeur incrémental biphasé A/B EC11 standard. Pour les commandes effectivement implémentées dans ce projet, voir [Basic Controls](#basic-controls). Les interactions par pression exigent un modèle doté d'un bouton-poussoir indépendant relié à un GPIO ; le nombre d'impulsions par tour, les crans mécaniques et la configuration du bouton varient selon le modèle — voir les [spécifications de la série Alps Alpine EC11E](https://tech.alpsalpine.com/e/products/category/encorders/sub/01/series/ec11e/) à titre de référence.

#### Directement pris en charge : capture d'entrée de base

| Interaction | Signal et limites |
| --- | --- |
| Rotation horaire / antihoraire, incrément ou décrément relatif | Décode le sens et accumule les pas à partir des transitions A/B ; nécessite toujours un anti-rebond et un décodage fiable. La correspondance entre cran mécanique et pas logiciel dépend du modèle et de la méthode de décodage. |
| Pression / relâchement | Lit l'état ouvert/fermé du bouton indépendant ; applicable uniquement aux modèles avec bouton câblé, et nécessite également un anti-rebond. |

#### Nécessite une reconnaissance logicielle combinée

| Interaction | Méthode de reconnaissance |
| --- | --- |
| Clic simple, double clic, multiclic | Compte les séquences pression/relâchement et mesure les intervalles entre clics ; peut utiliser les événements correspondants de `espressif/button`. |
| Appui court, appui long, maintien | Détecté selon la durée d'appui et les seuils ; peut utiliser les événements d'appui long de `espressif/button`. |
| Rotation maintenue, rotation après appui long | Combine l'état du bouton, la durée d'appui et les événements de rotation dans la couche applicative ; nécessite de coordonner les priorités entre clic, appui long et rotation. |
| Rotation rapide / lente, réglage grossier / fin | Estime la vitesse de rotation d'après le nombre de pas par unité de temps ou l'intervalle entre événements consécutifs pour adapter le pas ; la précision dépend de l'échantillonnage et des impulsions manquées. |
| Rotation continue, rotation inverse, arrêt | Déterminé à partir du sens, du delta cumulé et d'un délai sans nouvel événement de rotation ; la détection d'arrêt nécessite un temps d'attente défini par logiciel. |
| Limite haute / basse, remise à zéro relative | Géré par comptage logiciel et vérification de plage ; `knob` fournit des bornes de comptage et des événements de retour à zéro, ce zéro étant un repère logiciel. |

#### Impossible directement avec un simple EC11 seul

| Interaction ou capacité | Matériel ou conditions supplémentaires requis |
| --- | --- |
| Simple toucher sur le bouton, glissement, multi-touch, survol | Nécessite un capteur capacitif, un écran tactile ou d'autres capteurs. |
| Détection de force d'appui, pression légère / forte, profondeur continue | Un bouton standard ne fournit qu'un état binaire ; nécessite un capteur de force ou de déplacement. |
| Poussée latérale, inclinaison type joystick, détection de traction | Nécessite un commutateur multidirectionnel, un mécanisme dédié ou un capteur. |
| Connaître l'angle absolu ou le zéro physique au démarrage, ou suivre les rotations hors tension | Les impulsions incrémentales ne reflètent que des variations relatives ; nécessite un encodeur absolu ou un dispositif de référence supplémentaire. |
| Retour haptique actif, amortissement programmable, rappel actif, butées mécaniques variables | Nécessite un moteur ou un actionneur piloté ; les crans mécaniques fixes de l'EC11 ne peuvent pas être modifiés par logiciel, et les limites logicielles n'empêchent pas physiquement le bouton de tourner. |

Les combinaisons logicielles et extensions matérielles ci-dessus sont fournies à titre indicatif ; les fonctions réellement prises en charge par le firmware actuel figurent dans [Basic Controls](#basic-controls).

#### Composants logiciels officiels d'Espressif

| Composant | Rôle | Liens officiels |
| --- | --- | --- |
| `espressif/knob` | Décodage logiciel biphasé A/B fournissant rotation gauche/droite, limites de comptage et événements de retour à zéro. | [Registre des composants](https://components.espressif.com/components/espressif/knob) · [Code source](https://github.com/espressif/esp-iot-solution/tree/master/components/knob) · [Documentation](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html) |
| `espressif/button` | Gère les boutons indépendants avec appui, relâchement, clic simple/double/multiple et appui long ; les gestes combinés à la rotation sont implémentés au niveau applicatif. | [Registre des composants](https://components.espressif.com/components/espressif/button) · [Code source](https://github.com/espressif/esp-iot-solution/tree/master/components/button) · [Documentation](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/button.html) |

`knob` est une solution de décodage logiciel basse vitesse ; la documentation officielle indique un domaine d'application inférieur à 30 impulsions par seconde et ne garantit pas une précision de comptage de 100 %. Pour un comptage plus rapide ou plus précis, utilisez le [PCNT matériel](https://docs.espressif.com/projects/esp-idf/zh_CN/v5.5.5/esp32s3/api-reference/peripherals/pcnt.html) de l'ESP32-S3 et configurez le filtrage ainsi que le décodage selon le signal réel. Ces composants sont fournis comme références de développement ; choisissez des versions compatibles et vérifiez-les lors de l'intégration.

</details>


## Nouveautés

<h3>v1.5.0&nbsp;
  <img src= 'https://img.shields.io/badge/LATEST-8C9A76?style=flat-square' alt='latest' height='16'>
  <br>
<h6><sub>Nov 30, 2026</sub></h6>
</h3>

- **High Pour · Versement en hauteur**<br>
  Tournez le bouton en continu pour élever progressivement la théière d'une position basse près de la tasse vers un versement en hauteur ; tournez en sens inverse pour ramener la théière.

- **Water & Ripples · Filet d'eau et ondulations**<br>
  Rendu en temps réel de l'écoulement du thé, des gouttes et des ondulations à la surface, l'état du liquide évoluant dynamiquement selon vos gestes.

- **Interactive View · Vue interactive**<br>
  Faites glisser sur l'écran tactile pour modifier l'angle de vue et observer la scène du thé sous différentes perspectives.

- **Water State · Niveau d'eau**<br>
  Conserve le niveau d'eau actuel lors du passage entre la scène de remplissage et la scène de service.

## Basic Controls

| Interaction                                     | Action                                          |
| ----------------------------------------------- | ----------------------------------------------- |
| Tourner le bouton · Rotate                      | Contrôler le remplissage et le service          |
| Continuer à tourner en servant · Continue Rotating | Passer du versement bas au versement en hauteur |
| Tourner en sens inverse · Reverse               | Ramener la théière                              |
| Appui court sur le bouton · Short Press         | Basculer entre remplissage et service           |
| Toucher l'écran · Tap                           | Basculer entre remplissage et service           |
| Glisser sur l'écran · Drag                      | Changer l'angle de vue                          |
| Appui long sur le bouton (~0,8 s) · Long Press  | Réinitialiser la scène actuelle                 |
| Appui prolongé sur l'écran · Touch & Hold       | Réinitialiser la scène actuelle                 |

Par défaut, l'appareil démarre dans la scène de service avec la théière remplie.

## Matériel

### Nomenclature

| Composant             | Modèle                            |
| --------------------- | --------------------------------- |
| Carte de développement | OSPTEK ESP32-S3-Display Demo V2.0 |
| Écran                 | AM214Q480480LK2                   |
| Carte adaptatrice     | ADP-AMOLED-200-QSPI-24P-V2.0      |
| Entrée                | Encodeur rotatif avec bouton      |
| Alimentation          | USB 5V                            |

Il s'agit de la combinaison matérielle utilisée pour ce projet.

### Spécifications matérielles

| Spécification        | Détails                           |
| -------------------- | --------------------------------- |
| MCU                  | ESP32-S3                          |
| Flash                | 16 MiB                            |
| PSRAM                | 8 MiB Octal PSRAM                 |
| Écran                | AMOLED 2,14 pouces                |
| Résolution           | 480 × 480                         |
| Pilote d'affichage   | ST7801N                           |
| Interface d'affichage | QSPI                             |
| Contrôleur tactile   | CST9220                           |
| Entrée               | Encodeur rotatif et écran tactile |

D'autres cartes ESP32-S3 et écrans peuvent nécessiter une adaptation des pilotes et du brochage.

Voir [main/main.c](main/main.c) pour la configuration des broches matérielles.

Le bouton de l'encodeur utilise GPIO45 par défaut et peut être basculé sur GPIO46 via `menuconfig → Tea Ritual hardware` selon votre câblage réel.

## Logiciel

| Dépendance        | Version |
| ----------------- | ------- |
| ESP-IDF           | 5.5.5   |
| LVGL              | 9.4.0   |
| esp_lvgl_adapter  | 0.7.9   |
| CST9220 Component | 0.1.2   |

Consultez [idf_component.yml](main/idf_component.yml) et [dependencies.lock](dependencies.lock) pour la liste complète des dépendances et versions.

### Performances

La fréquence d'images mesurée sur l'appareil pour la version actuelle est d'environ **5,94–8,09 FPS**, variant selon la scène et la complexité du rendu.

## Démarrage rapide

### 1. Cloner le dépôt

Les utilisateurs macOS doivent installer au préalable Git et Python 3.10–3.13.

```bash
git clone https://github.com/3Rwcolxxxsar/knob-and-tea.git
cd knob-and-tea
```

### 2. Compiler le firmware

Exécutez le script de compilation fourni :

```bash
bash build.command
```

La première exécution nécessite une connexion Internet pour télécharger ESP-IDF, la chaîne d'outils et les composants associés.

Une fois la compilation terminée, le fichier suivant est généré à la racine du projet :

```text
tea-ritual-v1.5.0-480x480-0x0.bin
```

Ce script compile uniquement le firmware et ne flashe pas automatiquement l'appareil.

### 3. Flasher le firmware

Connectez la carte de développement à l'ordinateur et flashez l'image fusionnée complète à l'aide d'un outil compatible ESP32-S3.

| Paramètre        | Valeur                            |
| ---------------- | --------------------------------- |
| Target           | ESP32-S3                          |
| Firmware         | tea-ritual-v1.5.0-480x480-0x0.bin |
| Adresse de flash | 0x0                               |

**Important :** Ce fichier `.bin` est une image complète fusionnée et doit être flashé à l'adresse `0x0`, et non `0x10000`.

### 4. Compiler avec ESP-IDF

Si ESP-IDF 5.5.5 est déjà installé et activé, vous pouvez également compiler et flasher directement avec ESP-IDF :

```bash
idf.py -B build-lvgl -DTEA_BENCHMARK=OFF build
```

Remplacez `PORT` par votre port série réel :

```bash
idf.py -B build-lvgl -p PORT flash monitor
```

### 5. Savourez votre thé

Après le flashage, quittez le moniteur série et appuyez sur le bouton RST / RESET de la carte pour démarrer.

En fonctionnement normal, l'appareil n'a besoin que d'une alimentation USB 5V, sans connexion ordinateur ni réseau.

## Structure du projet

```text
knob-and-tea/
├── assets/                  # 项目展示素材
├── components/
│   └── esp_lcd_st7801/      # ST7801 显示驱动
├── main/                    # 主程序与交互动画
├── tests/                   # 电脑端测试
├── tools/                   # 截图、预览与性能测量工具
├── build.command            # macOS 编译脚本
├── capture.command          # 截图相关脚本
├── CMakeLists.txt
├── dependencies.lock
├── partitions.csv
├── sdkconfig
├── sdkconfig.defaults
├── LICENSE-OSPTEK.txt
└── README.md
```

[tests/](tests/) contient 40 tests côté hôte.

[tools/](tools/) fournit des outils de capture du Canvas de l'appareil, de mesure des performances et de prévisualisation sur ordinateur. Le script de capture série dépend de `pyserial` et fonctionne actuellement sur macOS / Linux.

# Feuille de route

<details>
<summary><b>Phase 1 — Prototype · 4/4</b></summary> <br>

- [x] Scène de thé de base et animation de la théière
- [x] Adaptation matérielle ESP32-S3
- [x] Adaptation du pilote d'écran AMOLED
- [x] Compilation du firmware et exécution sur l'appareil

</details>

<details open>
<summary><b>Phase 2 — Interaction · 6/7</b></summary>

- [x] Interaction par bouton rotatif physique
- [x] Interaction tactile à l'écran
- [x] Effets d'écoulement, de gouttes et d'ondulations
- [x] Animation de versement en hauteur
- [x] Gestion du niveau d'eau
- [x] Observation multi-angles et réinitialisation de scène
- [ ] Transition fluide entre les scènes de remplissage et de service

</details>

<details open>
<summary><b>Phase 3 — Refinement · 0/6</b></summary>

- [ ] Optimiser les performances de rendu des animations
- [ ] Améliorer le mouvement et la physique des liquides
- [ ] Explorer d'autres ustensiles et scènes de cérémonie du thé
- [ ] Concevoir un boîtier autonome
- [ ] Explorer les sons d'ambiance et les retours interactifs
- [ ] Explorer un kit DIY et une solution d'appareil complet
</details>

## Retours

N'hésitez pas à partager votre expérience, signaler un bug ou proposer de nouvelles idées d'interaction via [GitHub Issues](https://github.com/3Rwcolxxxsar/knob-and-tea/issues).

Si vous avez réalisé votre propre version DIY non commerciale, nous serions ravis de découvrir votre création.

## Remerciements

- **Zongze Chen** — Inspiration visuelle et interactive de l'œuvre originale Knob and Tea. [Vidéo originale](https://www.instagram.com/reel/DerUQ3QOd0v/) · [Archive du projet](https://memorabl.es/work/knob-and-tea)
- **OSPTEK** — Fourniture des pilotes d'écran AMOLED
- **Espressif & LVGL** — Framework de développement embarqué et bibliothèque graphique.

Ce projet est une implémentation non officielle inspirée de l'œuvre originale et n'a aucun lien de partenariat officiel ni d'approbation de l'auteur original.

</details>

<details open>
<summary><h2>Licence</h2></summary>
Il s'agit d'un projet à code source disponible (source-available) destiné à l'apprentissage personnel, à l'expérimentation et au DIY non commercial.

### Logiciel original<br>
Le code logiciel original dont l'auteur du projet détient les droits de licence est distribué sous [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0).
Sous réserve du respect des termes de la licence, l'apprentissage personnel, l'utilisation non commerciale, la modification et le partage sont les bienvenus.

### Ressources originales<br>
Les images originales, supports de présentation et la documentation dont l'auteur du projet détient les droits sont sous licence [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), sauf mention contraire.

### Éléments tiers<br>
Le code et les composants tiers restent soumis à leurs licences respectives.

- Ressources OSPTEK : [CC BY 4.0](LICENSE-OSPTEK.txt)
- Pilote d'affichage tiers : soumis à la mention de licence Apache-2.0 dans les fichiers correspondants
- Autres dépendances : soumises à leurs licences respectives

Les vidéos, images et autres ressources artistiques tierces issues de l'œuvre originale ne sont pas concernées par la relicence de ce projet.

### Utilisation commerciale<br>
Les droits commerciaux sur les contributions originales de l'auteur sont réservés. Une autorisation distincte est requise pour toute utilisation commerciale non couverte par les licences applicables.

Sans autorisation distincte, les contenus originaux de ce projet soumis à une licence non commerciale ne peuvent pas être utilisés dans des produits commerciaux, une production en série, la vente de firmware ou toute autre activité commerciale sortant du cadre autorisé.
</details>
---


**Made with curiosity, code and a cup of tea.** 🍵
