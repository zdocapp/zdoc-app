<div align="center">

<img src="docs/assets/icon.png" width="108" height="108" alt="Icône de l'application Noda" />

# Noda

**Laissez Claude Code et Codex dessiner vos diagrammes d'architecture — puis peaufinez-les nativement sur macOS.**

*Style croquis Excalidraw × précision architecturale Draw.io · CLI `noda` et Agent Skill intégrés · 3,5 Mo en pur Swift*

<p>
  <a href="https://woodui.com/noda/en/">
    <img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Site officiel" />
  </a>
  <a href="https://woodui.com/noda/en/templates/">
    <img src="https://img.shields.io/badge/Templates-Template%20Center-0EA5E9?style=flat-square" alt="Centre de modèles" />
  </a>
  <a href="https://github.com/woodti/noda/releases/latest">
    <img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Dernière version" />
  </a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Pur Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Notarié par Apple" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="Licence MIT" />
  </a>
  <a href="https://linux.do/">
    <img src="https://img.shields.io/badge/LINUX%20DO-Community-f8c12c?style=flat-square" alt="LINUX DO" />
  </a>
  <a href="https://t.me/noda_mac">
    <img src="https://img.shields.io/badge/Telegram-Community-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Groupe Telegram" />
  </a>
</p>

<p>
  <a href="#use-with-claude-code--codex"><b>Claude Code &amp; Codex</b></a> ·
  <a href="#two-visual-engines"><b>Styles visuels</b></a> ·
  <a href="#why-noda"><b>Comparaison</b></a> ·
  <a href="#installation"><b>Installation</b></a> ·
  <a href="https://woodui.com/noda/en/templates/"><b>Modèles</b></a> ·
  <a href="README.zh-CN.md"><b>简体中文</b></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[简体中文](README.zh-CN.md) |
[Deutsch](https://zdoc.app/de/woodti/noda) | 
[Español](https://zdoc.app/es/woodti/noda) | 
[Français](https://zdoc.app/fr/woodti/noda) | 
[日本語](https://zdoc.app/ja/woodti/noda) | 
[한국어](https://zdoc.app/ko/woodti/noda) | 
[Português](https://zdoc.app/pt/woodti/noda) | 
[Русский](https://zdoc.app/ru/woodti/noda)

<br />

<img src="docs/assets/hero-showcase.gif" alt="Démo Noda : styles Croquis et Blueprint, diagrammes d'architecture, cartes mentales et tableaux interactifs" width="100%" />

</div>

---

> **Ne vous contentez plus de schémas ASCII statiques ou de blocs Mermaid jetables dans le chat.**
> Noda fournit à **Claude Code**, **Codex** et aux autres agents de codage une CLI native (`noda`) ainsi qu'un Agent Skill pour créer, inspecter, modifier chirurgicalement et exporter de vrais diagrammes — tandis que vous les déplacez, ajustez les connexions, les restylez et les peaufinez dans une **application macOS en pur Swift de 3,5 Mo**, sans Electron, avec zoom 120 Hz et fichiers `.noda` local-first.

---

## Utilisation avec Claude Code & Codex

Faites dessiner vos agents de codage IA directement dans Noda en 30 secondes :

### 1. Installer Noda et la CLI `noda`

```bash
brew install --cask woodti/tap/noda
```

*(Vous préférez un fichier DMG direct ? Téléchargez-le depuis [GitHub Releases](https://github.com/woodti/noda/releases/latest) et créez un lien symbolique de `/Applications/Noda.app/Contents/Helpers/noda` vers `/opt/homebrew/bin/noda`.)*

### 2. Ajouter l'Agent Skill

**Claude Code** (place de marché officielle de plugins) :
```bash
/plugin install noda --marketplace woodti/noda
```

**Codex / Cursor / OpenCode / Claude Code** (via `skills`) :
```bash
npx skills add woodti/noda
```

### 3. Demandez à votre agent de codage de dessiner

- *« Analyse ce dépôt et dessine l'architecture des services dans Noda en utilisant le style blueprint. »*
- *« Lis le tableau `Order Service` dans Noda, ajoute un cache Redis et une DLQ Kafka, puis ouvre-le. »*
- *« Transforme `docs/rfc-auth.md` en une carte mentale équilibrée et un tableau comparatif des SLA sur une deuxième page. »*
- *« Exporte `Order Service` en PNG 2× vers `./docs/architecture.png` pour la PR. »*

### Rechargement à chaud + Annulation en une étape `⌘Z`

Lorsqu'un agent exécute `noda patch` ou `noda mermaid` sur un tableau déjà ouvert dans **Noda.app**, le canevas **se recharge automatiquement à chaud** et enregistre un point d'annulation — appuyez sur `⌘Z` à tout moment pour annuler une modification de l'agent, ou continuez à affiner la mise en page à la main.

<details>
<summary><b>Aperçu des commandes CLI <code>noda</code> utilisées par votre agent</b></summary>

```bash
# Create a board from Mermaid and open it immediately in Noda.app
noda create "Order Service" --style architectural --theme blueprint --bg grid --mermaid - --open <<'EOF'
flowchart LR
  Client[Web & iOS] --> GW[API Gateway]
  GW --> Order[Order Service]
  Order --> DB[(PostgreSQL)]
  Order --> Cache[(Redis)]
EOF

# Inspect an existing board as token-efficient semantic JSON (node refs n1, n2, e1...)
noda list
noda read "Order Service" --format json

# Surgically add/update/delete/connect/group nodes without redrawing the whole board
noda patch "Order Service" --open <<'EOF'
{
  "summary": "Add Kafka event bus",
  "operations": [
    { "op": "createNode", "ref": "mq", "kind": "database", "role": "queue", "text": "Kafka", "near": "n3", "placement": "below", "stroke": "purple", "fill": "fillPurple" },
    { "op": "connect", "from": "n3", "to": "mq", "label": "OrderCreated", "routing": "orthogonal" }
  ]
}
EOF

# Generate native mind maps, Markdown tables, multi-page workbooks, and headless exports
noda mindmap "Roadmap" --outline @roadmap.md --layout balanced --open
noda table "Order Service" --new-page "SLAs" --markdown @slas.md
noda export "Order Service" --to ./docs/architecture.png --scale 2
noda schema   # Full CanvasPatchBatch JSON schema for AI agents
```

</details>

---

## Deux moteurs visuels

Basculez exactement le même diagramme entre la **chaleur du dessin à main levée façon Excalidraw** (pour le brainstorming et les RFC) et la **précision architecturale nette façon Draw.io** (pour les documents de conception et les revues) en un seul clic. Inclut **7 thèmes soignés** (*Warm Paper, Pure White, Sage, Mist, Blueprint, Midnight, Adaptive*) et **5 arrière-plans de grille infinie**.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Style Sketchy sur Warm Paper" />
      <br />
      <sub><b>Sketchy · Warm Paper</b> — clarté accessible au trait manuel pour l'exploration</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Style Architectural sur Engineering Blueprint" />
      <br />
      <sub><b>Architectural · Blueprint</b> — vecteurs nets et routage orthogonal prêts pour les revues</sub>
    </td>
  </tr>
</table>

- **Classeurs multipages (`⌘T`)** : Regroupez l'architecture de haut niveau, les flux de requêtes, les cartes mentales et les tableaux de SLA dans un seul document `.noda`.
- **Connecteurs à ancrage intelligent** : Faites glisser depuis n'importe quel port de bordure pour aimanter les connecteurs ; le déplacement des nœuds réachemine automatiquement les flèches courbes, droites ou orthogonales à 90°.

---

## Cartes mentales, tableaux interactifs et édition fluide

Au-delà des boîtes et des flèches — Noda réunit les trois visuels d'ingénierie les plus utilisés (**diagrammes d'architecture, cartes mentales et tableaux structurés**) sur un seul canevas natif infini.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Barre typographique flottante Liquid Glass, Inspecteur et cartes mentales multi-dispositions" width="100%" />
</div>

<br />

- **Cartes mentales interactives natives (`M`)** : Appuyez sur `Tab` pour créer des nœuds enfants et sur `⌘↩` pour des nœuds frères ; basculez entre les dispositions automatiques **Équilibrée / Arbre à droite / Organigramme descendant**, repliez les branches (badge `+N`) et importez/exportez des plans Markdown.
- **Tableaux structurés modifiables (`G`)** : Double-cliquez directement sur les cellules, naviguez avec `Tab` / `⇧Tab`, faites glisser les séparateurs de colonnes, collez n'importe quel **tableau Markdown** (`⌘V`) directement sur le canevas et exportez-le de nouveau en Markdown.
- **Typographie Liquid Glass** : Déplacez les zones de texte directement ou double-cliquez sur n'importe quelle forme ; une barre flottante Liquid Glass de macOS 26 offre un contrôle instantané de la taille, graisse, police, alignement et couleur.

---

## Galerie locale, recherche instantanée et studio IA intégré

Tout est stocké sous forme de fichiers JSON locaux propres dans `~/Documents/Noda/` — faciles à organiser, versionner avec Git ou synchroniser via iCloud.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Galerie visuelle, dossiers, recherche instantanée, Studio IA & Skills, Studio Mermaid et palette de commandes" width="100%" />
</div>

<br />

- **Galerie visuelle et vrais dossiers (`⇧⌘O`)** : Galerie de vignettes en direct mappée 1:1 sur de vrais dossiers imbriqués sur le disque, avec épinglage, duplication et filtrage instantané par dossier.
- **Recherche plein texte sous la milliseconde (`⌘F`) et macOS Spotlight** : Recherchez dans tous les tableaux et pages par texte, `#tag`, `@role` ou initiales Pinyin chinoises — avec indexation automatique dans macOS Spotlight.
- **Studio IA & Skills intégré (`⇧⌘A`)** : Générez des diagrammes, cartes mentales, tableaux ou correctifs chirurgicaux directement dans l'application avec **DeepSeek**, **Apple Intelligence**, n'importe quel **point de terminaison compatible OpenAI** ou **Ollama** en local, guidés par des prompts `SKILL.md` empilables.
- **Formats ouverts, aucun enfermement** : **Mermaid Studio bidirectionnel (`⇧⌘M`)**, import/export `.excalidraw` natif, **SVG** vectoriel et **PNG Retina 2×** (`⇧⌘C` copie directement dans le presse-papiers).

---

## Pourquoi Noda

| Fonctionnalité | Noda | Excalidraw | Draw.io | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: |
| **CLI Claude Code & Codex + Agent Skill** | ✅ Intégré + rechargement à chaud | ❌ | ❌ | ❌ |
| **macOS natif en pur Swift (sans Electron)** | ✅ ~3,5 Mo | ❌ Web / PWA | ❌ Electron / Web | ✅ Natif |
| **Bascule Sketchy ↔ Architectural en un clic** | ✅ Double moteur | Sketchy uniquement | Architectural uniquement | ❌ |
| **Cartes mentales multi-dispositions et tableaux natifs** | ✅ Natifs | ❌ | Partiel | ❌ |
| **Vrais dossiers locaux + Galerie visuelle** | ✅ Local-First | Fichiers manuels | Fichiers manuels | iCloud uniquement |
| **Aller-retour Mermaid & `.excalidraw`** | ✅ Bidirectionnel | Import uniquement | Partiel | ❌ |
| **Open source et gratuit pour toujours** | ✅ MIT | ✅ MIT | ✅ Apache-2.0 | Propriétaire |

---

## Installation

> **Prérequis** : macOS 26.0+ · Apple Silicon (puces série M)

### Option 1 : Homebrew (Recommandé — installe à la fois `Noda.app` et la CLI `noda`)

```bash
brew install --cask woodti/tap/noda
```

### Option 2 : DMG signé et notarié

Téléchargez le dernier fichier `Noda-x.y.z-arm64.dmg` depuis [GitHub Releases](https://github.com/woodti/noda/releases/latest) ou [woodui.com/noda](https://woodui.com/noda/en/download/). Signé avec un identifiant Apple Developer ID et notarié par Apple.

Pour exposer la CLI incluse dans `$PATH` :
```bash
ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda
```

### Option 3 : Compiler depuis les sources

```bash
git clone https://github.com/woodti/noda.git
cd noda
./scripts/build-app.sh
open dist/Noda.app
```

### Optionnel : Configuration de l'IA intégrée

Toutes les fonctionnalités de canevas, CLI, carte mentale, tableau, galerie et export fonctionnent 100 % hors ligne sans aucune clé API. Si vous souhaitez également utiliser le Studio IA intégré (`⇧⌘A`), ouvrez les Réglages (`⌘,`) pour saisir une clé DeepSeek, basculer sur **Apple Intelligence**, connecter un serveur **Ollama** local ou pointer vers n'importe quel point de terminaison compatible OpenAI (ou ajoutez `DEEPSEEK_API="sk-..."` dans `~/.env`).

---

## Raccourcis clavier

<details>
<summary>Afficher l'aide-mémoire complet des raccourcis clavier</summary>

| Catégorie | Raccourci | Action |
| :--- | :--- | :--- |
| **Navigation** | `Space + Drag` / Défilement à deux doigts | Déplacer le canevas infini |
| | `⌘0` / `⌘1` | Réinitialiser le zoom / Ajuster à l'écran |
| | `⌘T` | Nouvelle page dans le classeur |
| **Outils** | `V` / `H` | Outil Sélection / Main |
| | `R` / `U` / `O` / `D` / `B` | Rectangle / Carte arrondie / Ellipse / Losange / Base de données |
| | `A` / `L` / `P` / `T` | Flèche / Ligne / Main levée / Texte |
| | `N` / `M` / `G` / `F` | Note adhésive / Carte mentale / Tableau / Cadre |
| **Carte mentale & Tableau** | `Tab` / `⌘↩` | Ajouter un nœud enfant / frère (ou naviguer dans les cellules du tableau) |
| **Productivité** | `⌘F` | Recherche plein texte (`#tag`, `@role`, Pinyin) |
| | `⌘K` | Palette de commandes façon Spotlight |
| | `⇧⌘O` | Galerie visuelle et dossiers |
| | `⇧⌘A` / `⇧⌘M` | Studio IA & Skills / Studio Mermaid |
| **Export** | `⇧⌘C` | Copier en PNG Retina 2× dans le presse-papiers |
| | `⌘,` | Réglages |

</details>

---

## Remerciements et licence

Partagé avec la communauté [LINUX DO](https://linux.do/).

Noda est développé en pur Swift sans aucune dépendance tierce, inspiré par ces excellents projets open source et interopérable avec eux :

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — esthétique dessinée à main levée et prise en charge bidirectionnelle du format `.excalidraw`
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — précision architecturale, connecteurs orthogonaux et classeurs multipages
- [tldraw](https://github.com/tldraw/tldraw) — interaction fluide sur canevas infini et philosophie local-first
- [Mermaid](https://github.com/mermaid-js/mermaid) — flux de travail texte-vers-diagramme et diagramme-vers-texte
- [Homebrew](https://github.com/Homebrew/brew) — installation sans effort sur macOS

- Rejoignez la [communauté Telegram](https://t.me/noda_mac) pour partager des diagrammes, des prompts `SKILL.md` personnalisés ou vos retours.
- Les issues et pull requests sont les bienvenues.
- Distribué sous [licence MIT](LICENSE).

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Rejoindre le groupe Telegram Noda" />
  </a>
  <br />
  <sub>Scannez ou cliquez pour rejoindre le <a href="https://t.me/noda_mac">groupe Telegram Noda (t.me/noda_mac)</a></sub>
  <br /><br />
  <sub>Développé avec Swift pour macOS · Conçu pour les humains et les agents de codage IA</sub>
</div>
