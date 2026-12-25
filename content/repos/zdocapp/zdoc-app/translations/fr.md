<div align="center">

# zdoc.app

**Traductions gratuites et sans encombrement de fichiers README en 9 langues pour les dépôts GitHub open-source — synchronisées chaque jour.**

[Site web](https://zdoc.app) · [Ajouter votre dépôt (30 s)](https://zdoc.app/en/add) · [GitHub Trending](https://zdoc.app/en/trending) · [Soumettre via une Issue](https://github.com/zdocapp/zdoc-app/issues/new?template=submit-repo.yml)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/zdocapp/zdoc-app) | 
[Español](https://zdoc.app/es/zdocapp/zdoc-app) | 
[Français](https://zdoc.app/fr/zdocapp/zdoc-app) | 
[日本語](https://zdoc.app/ja/zdocapp/zdoc-app) | 
[한국어](https://zdoc.app/ko/zdocapp/zdoc-app) | 
[Português](https://zdoc.app/pt/zdocapp/zdoc-app) | 
[Русский](https://zdoc.app/ru/zdocapp/zdoc-app) | 
[中文](https://zdoc.app/zh/zdocapp/zdoc-app)

</div>

---

## Pourquoi les mainteneurs utilisent zdoc.app

- **Zéro encombrement dans votre dépôt** — Gardez votre dépôt et votre historique git propres. Aucun fichier `README_xx.md` à maintenir, aucune PR de traduction bruyante à relire et aucun secret CI à configurer.
- **Synchronisation incrémentale quotidienne** — Les mises à jour du `README.md` source sont suivies chaque jour via un `git diff` exact, ne mettant à jour que les sections modifiées afin que les traductions existantes restent cohérentes.
- **Statistiques de lecture gratuites en temps réel** — Chaque page de projet inclut un tableau de bord UV/PV multilingue en direct pour voir d'où viennent vos lecteurs internationaux (`简体中文`, `日本語`, `한국어`, `Español`, etc.).
- **Markdown prêt pour les LLM** — Les lecteurs et les outils d'IA peuvent copier un Markdown traduit propre (`Copy page for LLMs`), télécharger directement les fichiers `.md` ou ouvrir les pages dans ChatGPT en un clic.
- **Qualité ouverte et vérifiable** — Chaque fichier traduit, chaque contrôle de validation statique strict et chaque diff de mise à jour résident en toute transparence dans ce dépôt public.

## Fonctionnement et garantie de qualité

```text
Upstream README Commit ──▶ Exact git diff ──▶ Coding Agent Harness ──▶ Strict Static Gate ──▶ Global Edge (zdoc.app)
```

La plupart des bots de traduction de README découpent le Markdown en blocs arbitraires, insèrent des espaces réservés fragiles, appellent des API LLM brutes de manière isolée puis recollent le texte — perdant fréquemment le contexte du document, cassant le HTML ou les tableaux complexes, ou provoquant des dérives terminologiques.

**zdoc.app adopte une approche fondamentalement différente :**

- **Coding Agent Harness plutôt que découpage brut par API** — Au lieu d'un découpage et d'un réassemblage artificiels, zdoc exécute un **Coding Agent** directement sur l'intégralité de votre `README.md`. Avec le contexte complet du fichier et des outils natifs d'édition de fichiers, il réalise une traduction chirurgicale qui préserve le ton, la précision technique et la structure du document bien mieux que des appels API isolés.
- **Mises à jour incrémentales chirurgicales par `git diff`** — Lorsque votre README source évolue, zdoc ne retraduit jamais inutilement tout le document. Il analyse le `git diff` exact et ne met à jour que les paragraphes, titres ou lignes de tableau modifiés, préservant ainsi la stabilité des traductions déjà validées.
- **Préservation stricte de la structure et de la terminologie** — Les blocs de code délimités, le code en ligne, les commandes CLI, les chemins de fichiers, les badges, les mises en page HTML (`<details>`, `<picture>`, `<table>`), les GitHub Callouts (`[!NOTE]`, `[!TIP]`, `[!WARNING]`, etc.) ainsi que les `preserve_terms` propres au dépôt sont strictement préservés. Les liens et images relatifs sont résolus automatiquement lors du build pour que rien ne soit cassé.
- **Contrôle qualité déterministe sans aucun avertissement** — Avant toute mise en ligne, chaque fichier de langue doit passer `validate.mjs --strict` avec **0 erreur et 0 avertissement** : vérification de l'alignement du SHA de commit source, équilibre des délimiteurs de blocs de code, parité 1:1 des URL (aucun lien modifié ni supprimé), nombre exact de GitHub Callouts, intégrité du système d'écriture cible, protection contre les troncatures et absence totale de préambules d'IA ou d'artefacts d'espaces réservés.

## Statistiques de lecture intégrées

Voyez quelles régions et quelles langues lisent réellement votre documentation — inclus automatiquement pour chaque dépôt indexé, sans script de suivi ni création de compte :

<p align="center">
  <img src="./docs/assets/reader-analytics-preview.png" alt="Tableau de bord des statistiques de lecture zdoc.app affichant les lecteurs en ligne en temps réel, les tendances multilingues sur 30 jours et la répartition par langue" width="780" />
</p>

## Langues prises en charge (9)

`English` · `简体中文` · `日本語` · `한국어` · `Español` · `Français` · `Deutsch` · `Português` · `Русский`

## Projets mis en avant propulsés par zdoc.app

| Dépôt | Étoiles | Aperçus en direct (les 8 langues traduites) |
| --- | :---: | --- |
| [`Significant-Gravitas/AutoGPT`](https://github.com/Significant-Gravitas/AutoGPT) | ![Stars](https://img.shields.io/github/stars/Significant-Gravitas/AutoGPT?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Significant-Gravitas/AutoGPT) · [日本語](https://zdoc.app/ja/Significant-Gravitas/AutoGPT) · [한국어](https://zdoc.app/ko/Significant-Gravitas/AutoGPT) · [Español](https://zdoc.app/es/Significant-Gravitas/AutoGPT) · [Français](https://zdoc.app/fr/Significant-Gravitas/AutoGPT) · [Deutsch](https://zdoc.app/de/Significant-Gravitas/AutoGPT) · [Português](https://zdoc.app/pt/Significant-Gravitas/AutoGPT) · [Русский](https://zdoc.app/ru/Significant-Gravitas/AutoGPT) |
| [`Shubhamsaboo/awesome-llm-apps`](https://github.com/Shubhamsaboo/awesome-llm-apps) | ![Stars](https://img.shields.io/github/stars/Shubhamsaboo/awesome-llm-apps?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Shubhamsaboo/awesome-llm-apps) · [日本語](https://zdoc.app/ja/Shubhamsaboo/awesome-llm-apps) · [한국어](https://zdoc.app/ko/Shubhamsaboo/awesome-llm-apps) · [Español](https://zdoc.app/es/Shubhamsaboo/awesome-llm-apps) · [Français](https://zdoc.app/fr/Shubhamsaboo/awesome-llm-apps) · [Deutsch](https://zdoc.app/de/Shubhamsaboo/awesome-llm-apps) · [Português](https://zdoc.app/pt/Shubhamsaboo/awesome-llm-apps) · [Русский](https://zdoc.app/ru/Shubhamsaboo/awesome-llm-apps) |
| [`shiyu-coder/Kronos`](https://github.com/shiyu-coder/Kronos) | ![Stars](https://img.shields.io/github/stars/shiyu-coder/Kronos?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/shiyu-coder/Kronos) · [日本語](https://zdoc.app/ja/shiyu-coder/Kronos) · [한국어](https://zdoc.app/ko/shiyu-coder/Kronos) · [Español](https://zdoc.app/es/shiyu-coder/Kronos) · [Français](https://zdoc.app/fr/shiyu-coder/Kronos) · [Deutsch](https://zdoc.app/de/shiyu-coder/Kronos) · [Português](https://zdoc.app/pt/shiyu-coder/Kronos) · [Русский](https://zdoc.app/ru/shiyu-coder/Kronos) |
| [`lfnovo/open-notebook`](https://github.com/lfnovo/open-notebook) | ![Stars](https://img.shields.io/github/stars/lfnovo/open-notebook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/lfnovo/open-notebook) · [日本語](https://zdoc.app/ja/lfnovo/open-notebook) · [한국어](https://zdoc.app/ko/lfnovo/open-notebook) · [Español](https://zdoc.app/es/lfnovo/open-notebook) · [Français](https://zdoc.app/fr/lfnovo/open-notebook) · [Deutsch](https://zdoc.app/de/lfnovo/open-notebook) · [Português](https://zdoc.app/pt/lfnovo/open-notebook) · [Русский](https://zdoc.app/ru/lfnovo/open-notebook) |
| [`rustfs/rustfs`](https://github.com/rustfs/rustfs) | ![Stars](https://img.shields.io/github/stars/rustfs/rustfs?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/rustfs/rustfs) · [日本語](https://zdoc.app/ja/rustfs/rustfs) · [한국어](https://zdoc.app/ko/rustfs/rustfs) · [Español](https://zdoc.app/es/rustfs/rustfs) · [Français](https://zdoc.app/fr/rustfs/rustfs) · [Deutsch](https://zdoc.app/de/rustfs/rustfs) · [Português](https://zdoc.app/pt/rustfs/rustfs) · [Русский](https://zdoc.app/ru/rustfs/rustfs) |
| [`topoteretes/cognee`](https://github.com/topoteretes/cognee) | ![Stars](https://img.shields.io/github/stars/topoteretes/cognee?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/topoteretes/cognee) · [日本語](https://zdoc.app/ja/topoteretes/cognee) · [한국어](https://zdoc.app/ko/topoteretes/cognee) · [Español](https://zdoc.app/es/topoteretes/cognee) · [Français](https://zdoc.app/fr/topoteretes/cognee) · [Deutsch](https://zdoc.app/de/topoteretes/cognee) · [Português](https://zdoc.app/pt/topoteretes/cognee) · [Русский](https://zdoc.app/ru/topoteretes/cognee) |
| [`onlook-dev/onlook`](https://github.com/onlook-dev/onlook) | ![Stars](https://img.shields.io/github/stars/onlook-dev/onlook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/onlook-dev/onlook) · [日本語](https://zdoc.app/ja/onlook-dev/onlook) · [한국어](https://zdoc.app/ko/onlook-dev/onlook) · [Español](https://zdoc.app/es/onlook-dev/onlook) · [Français](https://zdoc.app/fr/onlook-dev/onlook) · [Deutsch](https://zdoc.app/de/onlook-dev/onlook) · [Português](https://zdoc.app/pt/onlook-dev/onlook) · [Русский](https://zdoc.app/ru/onlook-dev/onlook) |
| [`BuilderIO/gpt-crawler`](https://github.com/BuilderIO/gpt-crawler) | ![Stars](https://img.shields.io/github/stars/BuilderIO/gpt-crawler?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/BuilderIO/gpt-crawler) · [日本語](https://zdoc.app/ja/BuilderIO/gpt-crawler) · [한국어](https://zdoc.app/ko/BuilderIO/gpt-crawler) · [Español](https://zdoc.app/es/BuilderIO/gpt-crawler) · [Français](https://zdoc.app/fr/BuilderIO/gpt-crawler) · [Deutsch](https://zdoc.app/de/BuilderIO/gpt-crawler) · [Português](https://zdoc.app/pt/BuilderIO/gpt-crawler) · [Русский](https://zdoc.app/ru/BuilderIO/gpt-crawler) |
| [`confident-ai/deepeval`](https://github.com/confident-ai/deepeval) | ![Stars](https://img.shields.io/github/stars/confident-ai/deepeval?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/confident-ai/deepeval) · [日本語](https://zdoc.app/ja/confident-ai/deepeval) · [한국어](https://zdoc.app/ko/confident-ai/deepeval) · [Español](https://zdoc.app/es/confident-ai/deepeval) · [Français](https://zdoc.app/fr/confident-ai/deepeval) · [Deutsch](https://zdoc.app/de/confident-ai/deepeval) · [Português](https://zdoc.app/pt/confident-ai/deepeval) · [Русский](https://zdoc.app/ru/confident-ai/deepeval) |
| [`HuLaSpark/HuLa`](https://github.com/HuLaSpark/HuLa) | ![Stars](https://img.shields.io/github/stars/HuLaSpark/HuLa?style=flat-square&label=%E2%98%85) | [English](https://zdoc.app/en/HuLaSpark/HuLa) · [日本語](https://zdoc.app/ja/HuLaSpark/HuLa) · [한국어](https://zdoc.app/ko/HuLaSpark/HuLa) · [Español](https://zdoc.app/es/HuLaSpark/HuLa) · [Français](https://zdoc.app/fr/HuLaSpark/HuLa) · [Deutsch](https://zdoc.app/de/HuLaSpark/HuLa) · [Português](https://zdoc.app/pt/HuLaSpark/HuLa) · [Русский](https://zdoc.app/ru/HuLaSpark/HuLa) |

## Ajouter votre dépôt en 30 secondes

1. Ouvrez **[zdoc.app/en/add](https://zdoc.app/en/add)** (ou **[zdoc.app/zh/add](https://zdoc.app/zh/add)**) et saisissez `owner/repo` — la langue source de votre README est automatiquement exclue de l'extrait, et vous pouvez choisir toutes les langues prises en charge ou un sous-ensemble.
2. Copiez la barre de langues Markdown ou HTML générée en haut de votre `README.md` et poussez sur votre branche par défaut.
3. Cliquez sur **Vérifier le lien et soumettre** (ou cliquez simplement sur l'un des liens zdoc que vous venez d'ajouter) — une fois vérifié, votre dépôt est automatiquement mis en file d'attente sans formulaire d'Issue manuel, et les traductions sont publiées lors du lot quotidien (généralement en ligne sous 24 heures).

## FAQ

**zdoc ouvrira-t-il des PR ou ajoutera-t-il des fichiers à mon dépôt ?**  
Non. zdoc n'écrit jamais dans votre dépôt, n'ouvre jamais de PR de traduction et ne nécessite ni installation d'application GitHub ni jetons. Vous ajoutez simplement une barre de langues pointant vers `zdoc.app` dans votre `README.md`.

**Est-ce vraiment gratuit ?**  
Oui — 100 % gratuit pour les dépôts open-source publics, sans inscription, sans paywall et sans carte bancaire.

**Comment les mises à jour sont-elles synchronisées ? Une modification d'une ligne retraduit-elle tout mon README ?**  
zdoc vérifie quotidiennement les dépôts indexés. Lorsque votre `README.md` change, il calcule le `git diff` exact et applique des modifications incrémentales chirurgicales uniquement aux sections modifiées, laissant intactes les sections inchangées.

**Cela risque-t-il de casser mes blocs de code, chemins d'images relatifs, badges ou HTML complexe ?**  
Non. Les blocs de code, le code en ligne, les attributs HTML, les badges et les GitHub Callouts sont strictement préservés, les liens et images relatifs sont automatiquement résolus vers votre dépôt, et chaque mise à jour doit réussir `validate.mjs --strict` avec 0 erreur et 0 avertissement avant publication.

**Puis-je choisir uniquement certaines langues ou protéger des marques et termes techniques ?**  
Oui. Sur [zdoc.app/en/add](https://zdoc.app/en/add), sélectionnez toutes les langues prises en charge ou seulement le sous-ensemble souhaité — zdoc s'aligne automatiquement sur les langues intégrées dans votre README. Pour garder certains noms de marque ou termes techniques non traduits (`preserve_terms`), mentionnez-les lors de la soumission ou ouvrez une Issue à tout moment.

**Comment consulter les statistiques de lecture de mon projet ?**  
Aucun script de suivi ni compte n'est requis. Ouvrez n'importe quelle page `zdoc.app` de votre projet et cliquez sur **Voir les tendances** en bas de page pour consulter les lecteurs en ligne en direct et le trafic sur 7 ou 30 jours ventilé par langue.

**Comment signaler un problème de traduction ou me désinscrire ?**  
Chaque fichier traduit est hébergé publiquement dans ce dépôt — n'hésitez pas à ouvrir une Issue ou soumettre une PR pour affiner une formulation. Si vous souhaitez un jour vous désinscrire, supprimez simplement les liens zdoc de votre `README.md` ; il n'y a aucun enfermement.
