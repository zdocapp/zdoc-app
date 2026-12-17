<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Icône de l'application Noda" />

# Noda

### Laissez Claude Code et Codex dessiner vos diagrammes d'architecture — puis peaufinez-les nativement sur macOS.

*Chaleur du croquis façon Excalidraw × précision architecturale façon Draw.io · CLI `noda` et Agent Skill intégrés · Pur Swift, zéro Electron*

<p>
  <a href="https://woodui.com/noda/en/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Site officiel" /></a>
  <a href="https://woodui.com/noda/en/templates/"><img src="https://img.shields.io/badge/Templates-10%20Free%20Boards-0EA5E9?style=flat-square" alt="Centre de modèles" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Dernière version" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Pur Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Notarié par Apple" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="Licence MIT" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-Community-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-Community-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Groupe Telegram" /></a>
</p>

<p>
  <b>English</b> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a>
</p>

<p>
  <a href="#use-with-claude-code--codex">Claude Code &amp; Codex</a> ·
  <a href="#two-visual-engines">Styles doubles</a> ·
  <a href="#mind-maps-tables--fluid-editing">Cartes mentales &amp; tableaux</a> ·
  <a href="#why-noda">Comparaison</a> ·
  <a href="#installation">Installation</a> ·
  <a href="https://woodui.com/noda/en/docs/cli-and-agent-skill/">Docs CLI</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Démo du tableau blanc natif Noda pour macOS : styles Croquis et Engineering Blueprint, diagrammes d'architecture, cartes mentales et tableaux interactifs" width="100%" />

</div>

---

> **Ne vous contentez plus d'art ASCII statique ou de blocs Mermaid jetables dans le chat du terminal.**
> **Noda** est une **application macOS de tableau blanc et de diagrammes en pur Swift**, local-first (zéro Electron, zéro dépendance tierce, open source MIT), livrée avec la **CLI `noda`** et un **Agent Skill**. Laissez **Claude Code**, **Codex**, **Cursor** ou **OpenCode** scanner votre base de code et créer ou modifier chirurgicalement de vrais diagrammes `.noda` — pendant que vous déplacez la mise en page, basculez entre les styles Sketchy ↔ Engineering Blueprint et exportez en PNG/SVG Retina 2× à 120 Hz.
>
> 🌐 **Site web** : [woodui.com/noda/en](https://woodui.com/noda/en/) · 🧩 **Modèles gratuits** : [Centre de modèles](https://woodui.com/noda/en/templates/) · 📖 **Guide CLI** : [Docs CLI & Agent Skill](https://woodui.com/noda/en/docs/cli-and-agent-skill/)

---

## Utilisation avec Claude Code & Codex

Faites dessiner vos agents de codage IA directement sur votre canevas natif macOS en 30 secondes :

### 1. Installer Noda et la CLI `noda`

```bash
brew install --cask woodti/tap/noda
```

*(Installé depuis le DMG ? Exposez la CLI incluse avec `ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda`.)*

### 2. Ajouter le plugin officiel ou l'Agent Skill

| Outil | Commande d'installation |
| :--- | :--- |
| **Claude Code** (plugin officiel) | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. Demandez à votre agent de codage de dessiner

- *« Analyse ce dépôt et dessine l'architecture des services dans Noda en utilisant le style blueprint. »*
- *« Lis le tableau `Order Service` dans Noda, ajoute un cache Redis et une DLQ Kafka sans déplacer les nœuds existants, puis ouvre-le. »*
- *« Transforme `docs/rfc-auth.md` en une carte mentale équilibrée et un tableau comparatif des SLA sur une deuxième page. »*
- *« Exporte `Order Service` en PNG 2× vers `./docs/architecture.png` pour la PR. »*

### Rechargement du canevas à chaud + Annulation en une étape `⌘Z`

Lorsqu'un agent exécute `noda patch` ou `noda mermaid` sur un tableau ouvert dans **Noda.app**, le canevas **se recharge à chaud sur place** en préservant votre vue et en enregistrant un point d'annulation — appuyez sur `⌘Z` à tout moment pour annuler une modification de l'agent, ou continuez à affiner la mise en page à la main.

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
noda schema   # Print full CanvasPatchBatch JSON schema for AI agents
```

</details>

---

## Deux moteurs visuels

Basculez exactement le même diagramme entre la **chaleur du dessin à main levée façon Excalidraw** (pour le brainstorming et les RFC) et la **précision architecturale nette façon Draw.io** (pour les documents de conception et les revues) en un clic. Inclut **7 thèmes soignés** (*Warm Paper, Pure White, Sage, Mist, Blueprint, Midnight, Adaptive*) et **5 arrière-plans de grille infinie**.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Style Sketchy de Noda sur Warm Paper" />
      <br />
      <sub><b>Sketchy · Warm Paper</b> — clarté accessible au trait manuel pour l'exploration</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Style Architectural de Noda sur Engineering Blueprint" />
      <br />
      <sub><b>Architectural · Blueprint</b> — vecteurs nets &amp; routage orthogonal prêts pour les revues</sub>
    </td>
  </tr>
</table>

- **Classeurs multipages (`⌘T`)** : Regroupez l'architecture de haut niveau, les flux de requêtes, les cartes mentales et les tableaux de SLA dans un seul document `.noda`.
- **Connecteurs à ancrage intelligent** : Faites glisser depuis n'importe quel port de bordure pour aimanter les connecteurs ; le déplacement des nœuds réachemine automatiquement les flèches courbes, droites ou orthogonales à 90°.

---

## Cartes mentales, tableaux et édition fluide

Au-delà des boîtes et des flèches — Noda réunit les trois visuels d'ingénierie les plus utilisés (**diagrammes d'architecture, cartes mentales et tableaux structurés**) sur un seul canevas natif infini.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Barre typographique flottante Liquid Glass de Noda, Inspecteur et cartes mentales multi-dispositions" width="100%" />
</div>

<br />

- **Cartes mentales interactives natives (`M`)** : Appuyez sur `Tab` pour créer des nœuds enfants et sur `⌘↩` pour des nœuds frères ; basculez entre les dispositions automatiques **Équilibrée / Arbre à droite / Organigramme descendant**, repliez les branches (badge `+N`) et importez/exportez des plans Markdown.
- **Tableaux structurés modifiables (`G`)** : Double-cliquez directement sur les cellules, naviguez avec `Tab` / `⇧Tab`, faites glisser les séparateurs de colonnes, collez n'importe quel **tableau Markdown** (`⌘V`) directement sur le canevas et exportez-le de nouveau en Markdown.
- **Typographie Liquid Glass** : Déplacez les zones de texte directement ou double-cliquez sur n'importe quelle forme ; une barre flottante Liquid Glass de macOS 26 offre un contrôle instantané de la taille, de la graisse, de la police, de l'alignement et de la couleur.

---

## Galerie locale, recherche instantanée et studio IA intégré

Tout est stocké sous forme de fichiers JSON locaux portables et versionnables dans `~/Documents/Noda/` — prêts pour le Finder, Git ou iCloud, sans aucun enfermement dans le cloud.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Galerie visuelle de Noda, vrais dossiers, recherche instantanée, AI & Skills Studio, Mermaid Studio et palette de commandes" width="100%" />
</div>

<br />

- **Galerie visuelle et vrais dossiers (`⇧⌘O`)** : Galerie de vignettes en direct mappée 1:1 sur de vrais dossiers imbriqués sur le disque, avec épinglage, duplication et filtrage instantané par dossier.
- **Recherche plein texte sous la milliseconde (`⌘F`) et macOS Spotlight** : Recherchez dans tous les tableaux et pages par texte, `#tag`, `@role` ou initiales Pinyin chinoises — avec indexation automatique via macOS CoreSpotlight.
- **AI & Skills Studio intégré (`⇧⌘A`)** : Générez des diagrammes, cartes mentales, tableaux ou correctifs chirurgicaux dans l'application avec **DeepSeek**, **Apple Intelligence**, n'importe quel **point de terminaison compatible OpenAI** ou **Ollama** en local, guidés par des prompts `SKILL.md` empilables.
- **Formats ouverts, aucun enfermement** : **Mermaid Studio bidirectionnel (`⇧⌘M`)**, import/export `.excalidraw` natif, **SVG** vectoriel et **PNG Retina 2×** (`⇧⌘C` copie directement dans le presse-papiers).
- **8 langues d'interface natives** : English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Español et Français.

---

## Pourquoi Noda

| Fonctionnalité | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **CLI Claude Code & Codex + Agent Skill** | ✅ Intégré + rechargement à chaud | ❌ | ❌ | JSON manuel | ❌ |
| **macOS natif en pur Swift (sans Electron)** | ✅ Pur Swift | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ Natif |
| **Bascule Sketchy ↔ Architectural en un clic** | ✅ Double moteur | Sketchy uniquement | Architectural uniquement | Cartes de notes | ❌ |
| **Cartes mentales multi-dispositions et tableaux natifs** | ✅ Natifs | ❌ | Partiel | Cartes Markdown | ❌ |
| **Vrais dossiers locaux + Galerie visuelle** | ✅ Local-First | Fichiers manuels | Fichiers manuels | ✅ Coffre local | iCloud uniquement |
| **Aller-retour Mermaid & `.excalidraw`** | ✅ Bidirectionnel | Import uniquement | Partiel | Via des plugins | ❌ |
| **Open source et gratuit pour toujours** | ✅ MIT | ✅ MIT | ✅ Apache-2.0 | Propriétaire | Propriétaire |

> Lisez les guides complets : [Comparatif des tableaux blancs macOS 2026 (Miro & Canva inclus)](https://woodui.com/noda/en/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs Noda](https://woodui.com/noda/en/blog/obsidian-canvas-vs-noda/)

---

## Installation

> **Prérequis** : macOS 26.0+ · Apple Silicon (puces série M) · Signé avec Apple Developer ID et notarié

### Option 1 : Homebrew (Recommandé — installe à la fois `Noda.app` et la CLI `noda`)

```bash
brew install --cask woodti/tap/noda
```

### Option 2 : DMG signé et notarié

Téléchargez `Noda-x.y.z-arm64.dmg` depuis [GitHub Releases](https://github.com/woodti/noda/releases/latest) ou [woodui.com/noda/en/download](https://woodui.com/noda/en/download/). Faites glisser **Noda.app** dans **Applications**. Pour ajouter la CLI au `$PATH` :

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

---

## FAQ et raccourcis clavier

<details>
<summary><b>Foire aux questions</b></summary>

- **Ai-je besoin d'une clé API pour utiliser Noda ou la CLI `noda` avec Claude Code / Codex ?**
  Non. Toutes les fonctionnalités du canevas et toutes les commandes de la CLI `noda` s'exécutent 100 % en local et hors ligne. Votre agent de codage invoque `noda` directement, sans aucune clé API supplémentaire. L'IA intégrée (`⇧⌘A`) est optionnelle et prend en charge DeepSeek, Apple Intelligence, les points de terminaison compatibles OpenAI et Ollama en local.
- **Comment partager des tableaux avec des coéquipiers sous Windows ou Linux ?**
  Exportez en `.excalidraw` standard, SVG, PNG 2× ou Mermaid depuis l'application ou via `noda export`.
- **Noda prend-il en charge le multijoueur en temps réel ?**
  Pas pour l'instant. Noda est conçu pour des flux de travail individuels local-first et basés sur Git. Si le multijoueur en direct dans le navigateur est votre priorité absolue, associez Noda à Excalidraw web (via l'export `.excalidraw`) ou à Miro.

</details>

<details>
<summary><b>Raccourcis clavier complets</b></summary>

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
| | `⇧⌘A` / `⇧⌘M` | AI & Skills Studio / Mermaid Studio |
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

Les issues et pull requests sont les bienvenues. Distribué sous [licence MIT](LICENSE).

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="156" height="156" alt="Rejoindre le groupe Telegram Noda" />
  </a>
  <br />
  <sub>Scannez ou cliquez pour rejoindre le <a href="https://t.me/noda_mac">groupe Telegram Noda (t.me/noda_mac)</a></sub>
  <br /><br />
  <sub>Développé avec Swift pour macOS · Conçu pour les humains et les agents de codage IA</sub>
</div>