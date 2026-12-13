<div align="center">

<img src="docs/assets/icon.png" width="108" height="108" alt="Icône de l'application Noda" />

# Noda

**Tableau blanc infini et outil de diagrammes d'architecture natif en pur Swift conçu pour macOS**

*La chaleur du dessin à main levée d'Excalidraw × La précision architecturale de Draw.io × Local-First × IA native*

<p>
  <a href="https://woodui.com/noda/">
    <img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Site officiel" />
  </a>
  <a href="https://woodui.com/noda/docs/">
    <img src="https://img.shields.io/badge/Docs-%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C-0EA5E9?style=flat-square" alt="Guide d'utilisation" />
  </a>
  <a href="https://github.com/woodti/noda/releases/latest">
    <img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Latest Release" />
  </a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Pure Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Apple Notarized" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT License" />
  </a>
  <a href="https://linux.do/">
    <img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" />
  </a>
  <a href="https://t.me/noda_mac">
    <img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Groupe Telegram" />
  </a>
</p>

<p>
  <a href="https://woodui.com/noda/"><b>Site officiel</b></a> ·
  <a href="https://woodui.com/noda/docs/"><b>Guide d'utilisation</b></a> ·
  <a href="https://woodui.com/noda/download/"><b>Téléchargement direct</b></a> ·
  <a href="https://t.me/noda_mac"><b>Groupe Telegram</b></a> ·
  <a href="#双风格与主题工作室">Visuels</a> ·
  <a href="#为什么选择诺达画板">Comparaison</a> ·
  <a href="#安装与使用">Installation</a> ·
  <a href="#常用快捷键">Raccourcis</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/woodti/noda) | 
[English](https://zdoc.app/en/woodti/noda) | 
[Español](https://zdoc.app/es/woodti/noda) | 
[Français](https://zdoc.app/fr/woodti/noda) | 
[日本語](https://zdoc.app/ja/woodti/noda) | 
[한국어](https://zdoc.app/ko/woodti/noda) | 
[Português](https://zdoc.app/pt/woodti/noda) | 
[Русский](https://zdoc.app/ru/woodti/noda)

<br />

<img src="docs/assets/hero-showcase.gif" alt="Démo réelle de Noda : bascule double style, plan technique, cartes mentales et tableaux interactifs" width="100%" />

</div>

---

> **Le tableau blanc dessiné à la main d'Excalidraw + la précision d'architecture de Draw.io, plus des cartes mentales natives, des tableaux Markdown et des AI Skills.**
> Noda est entièrement construit en natif avec **Swift + SwiftUI + AppKit**, sans dépendance tierce, selon le langage de design macOS 26 Liquid Glass. L'installeur ne pèse qu'environ **3,5 Mo**, sans Electron, avec un lancement instantané et un zoom fluide à 120 Hz. Tous les tableaux restent sous forme de fichiers ouverts sur votre Mac, gratuit et open source pour toujours.
>
> 🌐 **Site web** : [woodui.com/noda](https://woodui.com/noda/) ｜ 📖 **Manuel complet** : [woodui.com/noda/docs](https://woodui.com/noda/docs/) ｜ ⬇️ **Téléchargements** : [woodui.com/noda/download](https://woodui.com/noda/download/)

---

## Double style et studio de thèmes

Un même diagramme peut servir aussi bien au brainstorming qu'à intégrer directement vos documents de revue technique. Basculez en un clic en bas de l'écran entre le **style dessiné à la main Excalidraw** et le **style d'architecture de précision Draw.io**, avec **7 thèmes de canevas soignés** (Papier chaud, Blanc pur, Cyan reposant, Ciel clair, Plan d'ingénierie, Nuit spatiale, Suivre le système) et **5 fonds infinis** (Points, Grille d'ingénierie, Grille isométrique 30°, Lignes, Uni).

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Style main levée Excalidraw + Papier chaud à points" />
      <br />
      <sub><b>Main levée · Papier chaud</b> — Esquissez vos idées librement avec un rendu chaleureux</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Architecture précise Draw.io + Thème Plan d'ingénierie" />
      <br />
      <sub><b>Architecture précise · Plan technique</b> — Vecteurs nets et routage orthogonal prêts pour vos présentations</sub>
    </td>
  </tr>
</table>

- **Classeurs multi-pages (`⌘T`)** : Organisez librement « Architecture système », « Carte mentale », « Feuille de route » et d'autres canevas dans un seul fichier.
- **Connecteurs intelligents à points d'ancrage** : Survolez le bord d'un nœud pour tirer des flèches magnétiques ; le déplacement des nœuds réachemine automatiquement les liens (courbes, lignes droites et tracés orthogonaux à 90°).

---

## Création fluide : cartes mentales, tableaux et typographie

Bien plus que des boîtes et des flèches : Noda réunit les outils les plus utilisés par les ingénieurs et chefs de produit (**diagrammes d'architecture, cartes mentales et tableaux de données**) sur un unique canevas infini, entièrement pilotable au clavier.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Barre flottante de mise en forme du texte, inspecteur de propriétés et trois dispositions automatiques de carte mentale" width="100%" />
</div>

<br />

- **Cartes mentales interactives natives (`M`)**
  - `Tab` ajoute un nœud enfant et `⌘↩` ajoute un nœud frère sans casser votre élan.
  - Basculez en un clic entre trois dispositions automatiques : **Équilibrée gauche-droite / Déploiement à droite / Organigramme descendant**, avec pliage des branches en un clic (badge `+N`) et export en plan Markdown.
- **Tableaux structurés éditables (`G`)**
  - Double-cliquez sur une cellule pour éditer sans bordure, utilisez `Tab` / `⇧Tab` pour passer d'une cellule à l'autre (ajout automatique d'une ligne en fin de tableau) et faites glisser les séparateurs verticaux pour ajuster les largeurs.
  - Copiez n'importe quel **tableau Markdown** et collez-le avec `⌘V` sur le canevas pour obtenir instantanément un tableau interactif éditable, ou exportez-le de nouveau en Markdown en un clic.
- **Texte intuitif et barre de mise en forme flottante**
  - Tracez directement une zone de texte ou double-cliquez sur n'importe quelle forme pour l'éditer ; la sélection fait apparaître la **barre flottante Liquid Glass** (taille `A- / A+`, gras, police, alignement, couleur), et le redimensionnement des coins d'un bloc texte adapte directement la taille de police.

---

## IA native, galerie et recherche Pinyin à la milliseconde

De l'étincelle au diagramme final, de quelques brouillons à des centaines de documents d'architecture : tout répond localement en quelques millisecondes.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Dossiers de la galerie, recherche par initiales Pinyin, Studio AI & Skills, éditeur Mermaid bidirectionnel et palette ⌘K" width="100%" />
</div>

<br />

- **Studio d'architecture AI & Skills (`⇧⌘A`)**
  - **Quatre modes** : Générez des **diagrammes d'architecture**, **cartes mentales** et **tableaux de données** en une phrase, et effectuez des **retouches partielles de précision** pour ajouter, modifier ou supprimer des éléments sur un canevas existant (chaque modification est annulable d'un seul `⌘Z`).
  - **Système modulaire `SKILL.md`** : 8 compétences intégrées (Architecte Cloud-Native, AI Agent & RAG Blueprint, Flux produit, Modèle ER base de données, Architecture native Apple, Diagnostic d'incidents, etc.) avec possibilité de créer ou importer vos propres Markdown Skills à tout moment.
  - **Prise en charge flexible des modèles** : compatible avec DeepSeek, les modèles Apple Intelligence sur l'appareil, toute API compatible OpenAI (ajout automatique de `/v1`) et **Ollama** local sans clé, avec un « Tester la connexion » en un clic dans les réglages.
- **Galerie visuelle et dossiers locaux (`⇧⌘O`)**
  - Galerie de miniatures WYSIWYG en temps réel directement reliée aux véritables dossiers imbriqués sous `~/Documents/Noda/`, avec épinglage, classement et duplication — sauvegardez librement via Finder, Git ou iCloud.
- **Recherche Pinyin plein texte instantanée (`⌘F`) & Spotlight**
  - Prend en charge le **Pinyin complet et les initiales Pinyin** (tapez `jg` pour trouver « 架构 », `swdt` pour « 思维导图 »), la recherche multi-mots, les filtres `#标签` et `@角色`, ainsi que la recherche plein texte multi-tableaux depuis la galerie.
  - Chaque sauvegarde se synchronise automatiquement avec **Spotlight** sur macOS pour retrouver vos tableaux via `⌘Space`.
- **Formats ouverts, sans enfermement**
  - **Studio Mermaid bidirectionnel (`⇧⌘M`)** intégré pour passer librement du code au canevas.
  - Import/export natif **Excalidraw (`.excalidraw`)**, **SVG** vectoriel et **PNG HD 2×** (avec `⇧⌘C` pour copier directement dans le presse-papiers).

---

## Pourquoi choisir Noda

| Fonctionnalité | Noda | Excalidraw | Draw.io | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: |
| **Performance macOS 100 % native (zéro Electron)** | ✅ Swift natif | ❌ Web / PWA | ❌ Electron / Web | ✅ Natif |
| **Main levée ↔ Architecture précise en un clic** | ✅ Double moteur | Main levée seule | Architecture seule | ❌ |
| **Cartes mentales natives (multi-vues) & tableaux interactifs** | ✅ Natif avancé | ❌ | Partiel | ❌ |
| **Vrais dossiers locaux + galerie de miniatures** | ✅ Local-First | Gestion manuelle | Gestion manuelle | iCloud uniquement |
| **Recherche plein texte Pinyin + Spotlight** | ✅ ms multi-tableaux | ❌ | ❌ | Recherche basique |
| **Génération AI Skills + retouche partielle précise** | ✅ Natif intégré | Texte-vers-schéma basique | ❌ | ❌ |
| **Interopérabilité bidirectionnelle Mermaid & Excalidraw** | ✅ Les deux supportés | Import seul | Partiel | ❌ |
| **Open source et gratuit pour toujours** | ✅ Licence MIT | ✅ MIT | ✅ Apache-2.0 | Gratuit, code fermé |

---

## Installation et utilisation

> **Configuration requise** : macOS 26.0+ · Apple Silicon (puces série M)

### Méthode 1 : Installation via Homebrew (recommandée)

```bash
brew install --cask woodti/tap/noda
```

### Méthode 2 : Téléchargement direct

Rendez-vous sur la [page de téléchargement officielle](https://woodui.com/noda/download/) ou sur [GitHub Releases](https://github.com/woodti/noda/releases/latest) pour télécharger le dernier `Noda-x.y.z-arm64.dmg` (signé et notarié avec Apple Developer ID, sans avertissement Gatekeeper), ouvrez-le et glissez **Noda.app** (affiché **诺达画板** sur les systèmes en chinois) dans **Applications** ; Spotlight le trouve avec `noda` ou `诺达画板`, et le Finder ouvre directement les fichiers `.noda` / `.excalidraw`.

### Méthode 3 : Compiler depuis les sources

```bash
git clone https://github.com/woodti/noda.git
cd noda
swift run Noda
```

Pour générer un paquet `.app` ou `.dmg` distribuable :

```bash
./scripts/build-app.sh
open dist/Noda.app
```

### Configurer l'IA (optionnel)

Toutes les fonctionnalités de canevas, cartes mentales, tableaux, galerie et recherche fonctionnent hors ligne sans aucune clé API. Pour activer la génération d'architecture par IA dans le cloud :

1. Ajoutez votre clé dans `~/.env` (lue uniquement en local à l'exécution, aucune donnée superflue envoyée) :
   ```bash
   DEEPSEEK_API="sk-your-key"
   ```
2. Ou appuyez sur `⌘,` pour ouvrir les réglages et passer à **Apple Intelligence sur l'appareil**, à tout **point de terminaison compatible OpenAI** ou à **Ollama** local sans clé ; cliquez sur « Tester la connexion » pour vérifier.

> Pour plus de tutoriels illustrés, consultez le manuel en ligne : [https://woodui.com/noda/docs/](https://woodui.com/noda/docs/)

---

## Raccourcis courants

<details>
<summary>Cliquez pour afficher l'aide-mémoire complet des raccourcis clavier</summary>

| Catégorie | Raccourci | Action |
| :--- | :--- | :--- |
| **Navigation du canevas** | `Space + 拖拽` / Balayage à deux doigts | Déplacer le canevas infini |
| | `⌘0` / `⌘1` | Réinitialiser le zoom / Ajuster à tout le contenu |
| | `⌘T` | Créer une nouvelle page de canevas |
| **Outils principaux** | `V` / `H` | Outil de sélection / Main de déplacement |
| | `R` / `U` / `O` / `D` / `B` | Rectangle / Carte arrondie / Ellipse / Losange / Base de données |
| | `A` / `L` / `P` / `T` | Flèche de connexion / Ligne / Crayon libre / Zone de texte |
| | `N` / `M` / `G` / `F` | Note adhésive / Carte mentale / Tableau éditable / Cadre de groupe |
| **Carte mentale & tableau** | `Tab` / `⌘↩` | Ajouter un nœud enfant / nœud frère (cellule suivante dans un tableau) |
| **Recherche & productivité** | `⌘F` | Recherche instantanée (Pinyin, `#标签`, `@角色`) |
| | `⌘K` | Palette de commandes |
| | `⇧⌘O` | Ouvrir la galerie et les dossiers |
| | `⇧⌘A` / `⇧⌘M` | Ouvrir le Studio AI & Skills / Studio Mermaid bidirectionnel |
| **Partage & export** | `⇧⌘C` | Copier un PNG HD 2× dans le presse-papiers |
| | `⌘,` | Ouvrir les réglages de l'application |

</details>

---

## Remerciements

Ce projet est partagé sur [LINUX DO](https://linux.do/) — une communauté technique sincère, bienveillante, solidaire et professionnelle.

Noda est développé nativement en pur Swift sans dépendance tierce, et s'inspire profondément des excellents projets open source suivants pour son ergonomie, son rendu et l'interopérabilité de ses formats ouverts :

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — Inspiration pour le rendu à main levée et la compatibilité bidirectionnelle des fichiers `.excalidraw`
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — Inspiration pour le style vectoriel d'architecture précise, le routage orthogonal et les classeurs multi-pages
- [tldraw](https://github.com/tldraw/tldraw) — Inspiration pour la fluidité légère du canevas infini et l'approche local-first
- [Mermaid](https://github.com/mermaid-js/mermaid) — Inspiration pour la conversion bidirectionnelle texte ↔ canevas des organigrammes et cartes mentales
- [Homebrew](https://github.com/Homebrew/brew) — Pour une installation et une distribution en une commande sur macOS

## Contribuer & Licence

- Rejoignez le [groupe Telegram](https://t.me/noda_mac) pour échanger des astuces d’utilisation, donner votre retour ou partager vos modèles `SKILL.md`.
- N’hésitez pas à ouvrir une [Issue](https://github.com/woodti/noda/issues) ou à soumettre une Pull Request pour améliorer Noda ensemble.
- Pour découvrir l'architecture interne et les formats de données, consultez la [documentation d'architecture](docs/ARCHITECTURE.md).
- Ce projet est publié sous licence [MIT License](LICENSE).

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Scannez pour rejoindre le groupe Telegram de Noda" />
  </a>
  <br />
  <sub>Scannez ou cliquez pour rejoindre le <a href="https://t.me/noda_mac">groupe Telegram (t.me/noda_mac)</a></sub>
  <br /><br />
  <sub>Si Noda vous a aidé à dessiner un beau diagramme d'architecture ou une carte mentale, pensez à laisser une <b>⭐ Star</b> pour soutenir le logiciel open source natif macOS !</sub>
</div>
