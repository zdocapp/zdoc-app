<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Icône de l'application Noda" />

# Noda

### Tableau blanc infini natif macOS en pur Swift, sans dépendance, sans Electron, local-first et compatible AI Agent

*Chaleur du dessin à main levée d'Excalidraw × précision architecturale de Draw.io · ~5 Mo ultra-léger · CLI `noda` et Claude Code / Codex Skill intégrés*

<p>
  <a href="https://woodui.com/noda/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Site officiel" /></a>
  <a href="https://woodui.com/noda/templates/"><img src="https://img.shields.io/badge/Templates-10%E5%A5%97%E5%85%8D%E8%B4%B9%E6%A8%A1%E6%9D%BF-0EA5E9?style=flat-square" alt="Centre de modèles" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Dernière version" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Pur Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Notarisé par Apple" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="Licence MIT" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Groupe Telegram" /></a>
  <a href="#community"><img src="https://img.shields.io/badge/WeChat-%E5%BE%AE%E4%BF%A1%E4%BA%A4%E6%B5%81%E7%BE%A4-07C160?style=flat-square&logo=wechat&logoColor=white" alt="Groupe WeChat" /></a>
</p>

<p>
  <b>简体中文</b> ·
  <a href="README.en.md">English</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a>
</p>

<p>
  <a href="#接入-claude-code-与-codex">Claude Code &amp; Codex</a> ·
  <a href="#双风格与主题工作室">Moteur double style</a> ·
  <a href="#丝滑创作思维导图表格与排版">Cartes mentales &amp; tableaux</a> ·
  <a href="#为什么选择诺达画板">Comparatif</a> ·
  <a href="#安装与使用">Installation</a> ·
  <a href="#community">Communauté WeChat / TG</a> ·
  <a href="https://woodui.com/noda/docs/cli-and-agent-skill/">Documentation CLI</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Démo en direct de Noda : bascule double style, plan d'ingénierie, cartes mentales et tableaux interactifs" width="100%" />

</div>

---

> **Un tableau blanc infini et outil de diagrammes d'architecture natif macOS en pur Swift, sans dépendance tierce, sans Electron, local-first et ultraléger (open source MIT, gratuit pour toujours).**
> Associe **l'esthétique dessinée à la main d'Excalidraw** à la **précision architecturale de Draw.io**, avec cartes mentales multi-dispositions, tableaux éditables, galerie de dossiers locaux et recherche Pinyin en quelques millisecondes. Prend également en charge nativement les **AI Agents** (CLI `noda` et Agent Skill intégrés permettant à **Claude Code**, **Codex**, **Cursor** et **OpenCode** de créer des schémas, appliquer des patchs ciblés et recharger à chaud, tout en permettant d'utiliser DeepSeek, Ollama ou Apple Intelligence directement dans l'application).
>
> 🌐 **Site web** : [woodui.com/noda](https://woodui.com/noda/) · 🧩 **Modèles gratuits** : [10 modèles open source](https://woodui.com/noda/templates/) · 📖 **Docs CLI** : [Guide CLI & Agent Skill](https://woodui.com/noda/docs/cli-and-agent-skill/)

---

## Utilisation avec Claude Code et Codex

En 30 secondes, laissez votre assistant de code IA dessiner, modifier et exporter des schémas directement dans Noda :

### 1. Installer Noda et la CLI `noda`

```bash
brew install --cask woodti/tap/noda
```

*(En cas d'installation manuelle par DMG, exécutez `ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda` pour ajouter la CLI intégrée à votre PATH.)*

### 2. Installer le plugin officiel ou l'Agent Skill

| Outil | Commande d'installation |
| :--- | :--- |
| **Claude Code** (Plugin officiel) | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. Demandez directement à l'IA de dessiner dans le chat

- « Analyse la chaîne d'appels de services de ce dépôt, dessine un diagramme d'architecture système en style blueprint dans Noda et ouvre-le. »
- « Lis le tableau « Order Service Architecture » dans Noda, ajoute un cache Redis et une file de lettres mortes Kafka sans perturber la mise en page existante. »
- « Transforme `docs/rfc-auth.md` en une page de carte mentale et une seconde page de tableau comparatif des SLA. »
- « Exporte ce schéma d'architecture en PNG haute résolution 2× vers `./docs/architecture.png` pour la PR. »

### Rechargement à chaud + Annulation en une étape (`⌘Z`)

Lorsque Claude Code ou Codex modifie un tableau ouvert dans **Noda.app** via `noda patch`, le canevas **se recharge automatiquement à chaud** tout en conservant votre cadrage et en empilant un instantané Undo : appuyez sur `⌘Z` pour annuler instantanément si le résultat ne convient pas, ou ajustez librement la disposition à la souris.

<details>
<summary><b>Afficher les commandes courantes de la CLI <code>noda</code></b></summary>

```bash
# 用 Mermaid 直接创建架构图并在 Noda.app 中打开
noda create "订单服务架构" --style architectural --theme blueprint --bg grid --mermaid - --open <<'EOF'
flowchart LR
  Client[Web & iOS] --> GW[API Gateway]
  GW --> Order[订单服务]
  Order --> DB[(PostgreSQL)]
  Order --> Cache[(Redis)]
EOF

# 列出画板 & 读取 Token 优化语义 JSON（含节点引用 n1, n2, e1...）
noda list
noda read "订单服务架构" --format json

# 对已有画板做局部增量补丁（增/改/删节点、连线、分组、换肤，不重画整张图）
noda patch "订单服务架构" --open <<'EOF'
{
  "summary": "补充 Kafka 事件总线",
  "operations": [
    { "op": "createNode", "ref": "mq", "kind": "database", "role": "queue", "text": "Kafka", "near": "n3", "placement": "below", "stroke": "purple", "fill": "fillPurple" },
    { "op": "connect", "from": "n3", "to": "mq", "label": "OrderCreated", "routing": "orthogonal" }
  ]
}
EOF

# 原生思维导图、Markdown 表格、多分页工作簿与无头高清导出
noda mindmap "版本路线图" --outline @roadmap.md --layout balanced --open
noda table "订单服务架构" --new-page "服务 SLA" --markdown @slas.md
noda export "订单服务架构" --to ./docs/architecture.png --scale 2
noda schema   # 查看完整 CanvasPatchBatch JSON 协议定义
```

</details>

---

## Double style et studio de thèmes

Un même diagramme sert aussi bien au brainstorming qu'aux revues techniques. Basculez en un clic depuis la barre inférieure entre le **style dessiné à la main d'Excalidraw** et le **style architectural précis de Draw.io**, avec **7 thèmes soignés** (Papier chaud, Blanc pur, Menthe reposante, Bleu ciel, Plan d'ingénierie, Espace sombre, Suivre le système) et **5 fonds infinis** (Points, Grille d'ingénierie, Grille isométrique à 30°, Lignes, Uni).

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Style dessiné à la main Excalidraw + grille à points Papier chaud" />
      <br />
      <sub><b>Dessiné à la main · Papier chaud</b> — Esquissez vos idées avec naturel et chaleur</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Style architectural précis Draw.io + thème Plan d'ingénierie" />
      <br />
      <sub><b>Architecture · Plan d'ingénierie</b> — Vecteurs nets et routage orthogonal prêts à présenter</sub>
    </td>
  </tr>
</table>

- **Classeurs multipages (`⌘T`)** : Organisez plusieurs canevas (« Architecture système », « Carte mentale », « Feuille de route ») au sein d'un même tableau.
- **Connecteurs à ancrage intelligent** : Survolez le bord d'un nœud pour tirer des flèches aimantées qui se reroutent automatiquement lors des déplacements, en courbe, ligne droite ou orthogonale à 90°.

---

## Création fluide : cartes mentales, tableaux et typographie

Bien plus que des boîtes et des flèches : Noda réunit les trois outils essentiels des ingénieurs et chefs de produit (**diagrammes d'architecture, cartes mentales et tableaux de données**) sur un canevas infini entièrement pilotable au clavier.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Démo de la barre typographique flottante, de l'inspecteur de propriétés et des trois dispositions automatiques de cartes mentales" width="100%" />
</div>

<br />

- **Cartes mentales interactives natives (`M`)** : `Tab` pour un nœud enfant, `⌘↩` pour un nœud frère, bascule en un clic entre **Équilibré / Déplié à droite / Organigramme descendant**, avec pliage des branches (badge `+N`) et import/export de plans Markdown.
- **Tableaux structurés éditables (`G`)** : Double-cliquez sur une cellule pour éditer sans bordure, naviguez avec `Tab` / `⇧Tab`, faites glisser les séparateurs pour ajuster la largeur des colonnes ou collez n'importe quel **tableau Markdown** (`⌘V`) pour le convertir instantanément en tableau interactif.
- **Typographie flottante Liquid Glass** : Tracez directement un bloc texte ou double-cliquez sur une forme pour saisir du texte ; la sélection affiche une barre de mise en forme macOS 26 Liquid Glass, et le glissement des coins d'un bloc texte adapte directement la taille de police.

---

## Galerie locale, recherche Pinyin instantanée et studio IA intégré

Tous les tableaux sont enregistrés en JSON ouvert avec `schemaVersion` dans `~/Documents/Noda/`, prêts à être gérés ou sauvegardés via Finder, Git ou iCloud.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Dossiers de galerie, recherche par initiales Pinyin, studio AI & Skills, édition bidirectionnelle Mermaid et palette de commandes ⌘K" width="100%" />
</div>

<br />

- **Galerie visuelle et dossiers locaux (`⇧⌘O`)** : Galerie à vignettes en temps réel mappée 1:1 sur de vrais dossiers imbriqués, avec épinglage, déplacement et duplication.
- **Recherche Pinyin en millisecondes (`⌘F`) & Spotlight système** : Prend en charge le Pinyin complet et les initiales (`jg` trouve instantanément « 架构 »), le filtrage par `#tag` et `@rôle`, la recherche plein texte multi-tableaux et la synchronisation automatique avec CoreSpotlight à l'enregistrement.
- **Studio AI & Skills intégré (`⇧⌘A`)** : Compatible avec DeepSeek (clé API manuelle ou lecture depuis `~/.env`), Apple Intelligence sur l'appareil, tout endpoint compatible OpenAI et Ollama en local, avec 8 `SKILL.md` intégrés et la possibilité d'en ajouter.
- **Formats ouverts, sans enfermement** : **Studio Mermaid bidirectionnel (`⇧⌘M`)**, lecture/écriture native `.excalidraw`, **SVG** vectoriel et **PNG haute résolution 2×** (copie en un clic via `⇧⌘C`).
- **8 langues d'interface natives** : Chinois simplifié, chinois traditionnel, anglais, japonais, coréen, allemand, espagnol et français.

---

## Pourquoi choisir Noda

| Fonctionnalité | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Claude Code & Codex CLI + Agent Skill** | ✅ Intégré + rechargement à chaud | ❌ | ❌ | Édition JSON manuelle | ❌ |
| **Performance macOS 100 % native (sans Electron)** | ✅ Pur Swift natif | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ Natif |
| **Bascule Main levée ↔ Architecture en un clic** | ✅ Double moteur | Croquis seul | Architecture seule | Liens de cartes | ❌ |
| **Cartes mentales natives et tableaux interactifs** | ✅ Profondément natif | ❌ | Partiel | Cartes Markdown | ❌ |
| **Vrais dossiers locaux + galerie de vignettes** | ✅ Local-first | Gestion manuelle | Gestion manuelle | ✅ Coffre local | iCloud uniquement |
| **Recherche plein texte Pinyin + Spotlight** | ✅ Multi-tableaux en ms | ❌ | ❌ | Recherche dans le coffre | Recherche basique |
| **Interopérabilité bidirectionnelle Mermaid & Excalidraw** | ✅ Les deux pris en charge | Import unidirectionnel | Partiel | Plugin requis | ❌ |
| **Open source et gratuit pour toujours** | ✅ Open source MIT | ✅ MIT | ✅ Apache-2.0 | Gratuit propriétaire | Gratuit propriétaire |

> Consulter les comparatifs complets : [Comparatif 2026 des outils de tableau blanc et diagrammes sur Mac (avec Miro / Canva)](https://woodui.com/noda/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs Noda](https://woodui.com/noda/blog/obsidian-canvas-vs-noda/)

---

## Installation et utilisation

> **Configuration requise** : macOS 26.0+ · Apple Silicon (puces série M) · Signé et notarisé avec Apple Developer ID

### Option 1 : Installation via Homebrew (recommandé — installe l'app et la CLI `noda`)

```bash
brew install --cask woodti/tap/noda
```

### Option 2 : Télécharger directement le DMG notarisé

Téléchargez `Noda-x.y.z-arm64.dmg` depuis la [page de téléchargement officielle](https://woodui.com/noda/download/) ou [GitHub Releases](https://github.com/woodti/noda/releases/latest), puis glissez l'application dans **Applications**. Vous pouvez la lancer via Spotlight en cherchant `noda` ou `诺达画板`. Pour ajouter la CLI intégrée au PATH :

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
<summary><b>Foire aux questions (FAQ)</b></summary>

- **Faut-il une clé API IA supplémentaire pour que Claude Code / Codex appelle `noda` ?**
  Non. La CLI `noda` fonctionne entièrement en local et hors ligne ; elle est invoquée directement par votre agent de code sans dépendre des clés API de l'application. Le studio IA intégré (`⇧⌘A`) est facultatif.
- **Comment partager mes diagrammes avec des collègues sous Windows ou Linux ?**
  Exportez des fichiers `.excalidraw` standard, du SVG vectoriel, du PNG 2× ou du code Mermaid depuis l'application ou via `noda export`.
- **La collaboration temps réel multi-utilisateurs dans le navigateur est-elle prise en charge ?**
  Noda privilégie actuellement les flux local-first et la collaboration par fichiers Git. Si la co-édition temps réel est indispensable, exportez en `.excalidraw` vers la version web ou utilisez Miro.

</details>

<details>
<summary><b>Aide-mémoire complet des raccourcis clavier</b></summary>

| Catégorie | Raccourci | Action |
| :--- | :--- | :--- |
| **Navigation sur le canevas** | `Space + Glisser` / Défilement à deux doigts | Déplacer le canevas infini |
| | `⌘0` / `⌘1` | Réinitialiser le zoom / Ajuster tout le contenu |
| | `⌘T` | Nouvelle page de canevas |
| **Outils principaux** | `V` / `H` | Outil de sélection / Main de déplacement |
| | `R` / `U` / `O` / `D` / `B` | Rectangle / Carte arrondie / Ellipse / Losange / Base de données |
| | `A` / `L` / `P` / `T` | Flèche / Ligne / Dessin libre / Zone de texte |
| | `N` / `M` / `G` / `F` | Note adhésive / Carte mentale / Tableau éditable / Cadre de groupe |
| **Cartes mentales et tableaux** | `Tab` / `⌘↩` | Nœud enfant / nœud frère (navigation entre cellules dans un tableau) |
| **Recherche et productivité** | `⌘F` | Recherche complète en millisecondes (Pinyin, `#tag`, `@rôle`) |
| | `⌘K` | Palette de commandes façon Spotlight |
| | `⇧⌘O` | Ouvrir la galerie et la vue des dossiers |
| | `⇧⌘A` / `⇧⌘M` | Ouvrir le studio AI & Skills / Studio Mermaid bidirectionnel |
| **Partage et export** | `⇧⌘C` | Copier en PNG haute résolution 2× dans le presse-papiers |
| | `⌘,` | Ouvrir les réglages de l'application |

</details>

---

## Remerciements et communauté

Projet partagé sur [LINUX DO](https://linux.do/) — une communauté technologique sincère, bienveillante, solidaire et professionnelle.

Noda est conçu nativement en pur Swift sans aucune dépendance tierce, inspiré et soutenu par ces remarquables projets open source :

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — Esthétique du tracé à main levée et lecture/écriture bidirectionnelle `.excalidraw`
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — Style vectoriel architectural précis, liaisons orthogonales et classeurs multipages
- [tldraw](https://github.com/tldraw/tldraw) — Interaction fluide sur canevas infini et philosophie local-first
- [Mermaid](https://github.com/mermaid-js/mermaid) — Conversion bidirectionnelle texte ↔ canevas pour organigrammes et cartes mentales
- [Homebrew](https://github.com/Homebrew/brew) — Installation macOS fluide en une seule commande

Rejoignez la **communauté WeChat Noda** ou le [groupe Telegram](https://t.me/noda_mac), et n'hésitez pas à ouvrir une [Issue](https://github.com/woodti/noda/issues) ou une Pull Request. Distribué sous [licence MIT](LICENSE).

<a id="community"></a>

<div align="center">
  <br />
  <table>
    <tr>
      <td align="center" width="220">
        <img src="docs/assets/wechat-qr.png" width="160" alt="Scannez pour rejoindre la communauté WeChat Noda" />
        <br />
        <sub><b>Communauté WeChat Noda</b><br />Scannez avec WeChat pour rejoindre (ouvrez une Issue si le QR est expiré)</sub>
      </td>
      <td align="center" width="220">
        <a href="https://t.me/noda_mac">
          <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Scannez pour rejoindre le groupe Telegram Noda" />
        </a>
        <br />
        <sub><b>Groupe Telegram</b><br /><a href="https://t.me/noda_mac">t.me/noda_mac</a></sub>
      </td>
    </tr>
  </table>
  <br />
  <sub>Conçu nativement pour macOS en Swift · Dessinez côte à côte avec vos outils de code IA</sub>
</div>
