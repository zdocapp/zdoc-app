<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/rootsli/claude-quickstart-cn) | 
[English](https://zdoc.app/en/rootsli/claude-quickstart-cn) | 
[Deutsch](https://zdoc.app/de/rootsli/claude-quickstart-cn) | 
[Español](https://zdoc.app/es/rootsli/claude-quickstart-cn) | 
[français](https://zdoc.app/fr/rootsli/claude-quickstart-cn) | 
[日本語](https://zdoc.app/ja/rootsli/claude-quickstart-cn) | 
[한국어](https://zdoc.app/ko/rootsli/claude-quickstart-cn) | 
[Português](https://zdoc.app/pt/rootsli/claude-quickstart-cn) | 
[Русский](https://zdoc.app/ru/rootsli/claude-quickstart-cn)

# Kit de démarrage rapide Claude (Édition chinoise)

Kit de configuration de démarrage Claude en chinois, comprenant des modèles de configuration globale Claude, des modèles de configuration au niveau du projet et des modèles de configuration `.claude` (hooks, rules, skills, etc.), vous permettant de configurer rapidement à partir de zéro les règles Claude de votre projet.

## Installation

1. **Règles globales** : Copiez le contenu de `global-CLAUDE.md` dans le répertoire de configuration global et renommez-le en `~/.claude/CLAUDE.md` [Optionnel]
2. **Règles du projet** : Copiez l'intégralité du dossier `.claude/` à la racine du projet
3. **Règles du projet** : Copiez `CLAUDE.md` à la racine du projet
4. [**Installer Superpowers**](https://github.com/obra/superpowers) : Superpowers regroupe un ensemble de skills et d'instructions (par exemple : brainstorming, revue de code, TDD, débogage, etc.) qui améliorent considérablement les capacités et l'efficacité de Claude Code [Recommandé]
5. [**Installer planning-with-files**](https://github.com/OthmanAdi/planning-with-files) : planning-with-files est un outil de planification de projet basé sur des fichiers qui vous aide à gérer vos plans de projet plus facilement [Recommandé]
> Cet outil s'appuie sur les technologies clés de Manus et mérite d'être essayé
6. Installation terminée

```
项目根目录/
├── global-CLAUDE.md                   <- 全局配置
├── CLAUDE.md                          <- 项目级配置
├── .claude/                           <- 完整复制此文件夹
│   ├── settings.json                  <- 钩子配置（自动PRD检测）
│   ├── hooks/
│   │   └── prd-detector.py            <- PRD关键字检测钩子
│   ├── skills/
│   │   └── debug-helper/
│   │   │   └── SKILL.md               <- /debug-helper 技能
│   │   └── git-commit/
│   │   │   └── SKILL.md               <- /git-commit 技能
│   │   └── prd-create/
│   │       └── SKILL.md               <- /prd-create 技能
│   └── rules/
│       ├── coding-style.md            <- 编码风格规范
│       ├── date-rules.md              <- 日期计算规则
│       ├── execution-rules.md         <- 执行完整性规则
│       ├── prd-guide.md               <- PRD编写参考指南
│       ├── project-rules.md           <- 开发流程规范
│       └── security-rules.md          <- 安全规则
├── src/
└── ...
```

6. Modifiez chaque fichier de configuration selon votre projet, en particulier la section « Stack technique » dans `CLAUDE.md`
7. Une fois Claude Code lancé, les règles s'appliquent automatiquement

## Rôle de chaque fichier

| Fichier | Rôle | Description |
|------|------|------|
| `global-CLAUDE.md` | Configuration globale | Contient les règles globales : nom du projet, description, stack technique, etc. |
| `CLAUDE.md` | Configuration au niveau du projet | Contient 8 grands volets de règles : langage du projet, stack technique, qualité, sécurité, architecture, etc. |
| `settings.json` | Configuration des hooks | Configure la détection automatique des mots-clés PRD |
| `prd-detector.py` | Hook de détection PRD | Identifie les mots-clés liés aux PRD dans les messages utilisateur et fournit des indications d'utilisation |
| `SKILL.md` | Skill de génération de PRD | Saisir `/prd-create` déclenche le processus de rédaction de PRD en cinq étapes |
| `coding-style.md` | Normes d'écriture du code | 8 règles couvrant le nommage, la définition des constantes, les contraintes de types, la gestion des erreurs, etc. |
| `project-rules.md` | Normes du processus de développement | 10 règles couvrant le TDD, la vérification préalable des risques, les conventions de commit, la gestion des erreurs, etc. |
| `date-rules.md` | Règles de calcul de dates | Les calculs de dates doivent être implémentés par code ; l'estimation mentale par le LLM est interdite (4 règles au total) |
| `execution-rules.md` | Règles d'intégrité d'exécution | 4 normes d'exécution : vérification après modification, recherche globale, recherche de variantes, etc. |
| `security-rules.md` | Règles de sécurité | 6 grands volets : authentification et autorisation, OWASP Top 10, gestion des secrets, etc. |
| `prd-guide.md` | Référence de rédaction PRD | Guide de référence en cinq étapes pour transformer une idée produit en document PRD standard |

## Utilisation de la fonctionnalité PRD (Document d'exigences produit)

Saisissez directement des phrases telles que « Je veux créer une application comme celle-ci », et le système vous guidera automatiquement dans le processus de rédaction du PRD.

### Méthode 1 : Détection automatique (déclenchée par hook)

Écrivez simplement comme dans une conversation normale :
- « Aide-moi à créer une application de recommandation sportive »
- « Aide-moi à rédiger un document d'exigences »
- « Génère-moi une proposition de service »

Dès que des mots-clés liés aux PRD sont détectés, le système vous invite automatiquement à utiliser la commande `/prd-create`.

### Méthode 2 : Appel manuel (commande de skill)

Saisissez directement `/prd-create` dans Claude Code pour lancer immédiatement le processus standard de rédaction de PRD en cinq étapes.

### Processus en cinq étapes

| Étape | Thème | Rôle concret |
|------|------|--------|
| Étape 1 | Concrétisation de l'idée | Transforme une idée floue en exigences claires via 4 questions clés |
| Étape 2 | Évaluation de faisabilité commerciale | Évaluation en 5 critères pour décider du lancement + analyse de 3 concurrents |
| Étape 3 | Recherche technique | Déterminer la stack technique + collecter références et solutions d'implémentation |
| Étape 4 | Générer le document PRD | Génère automatiquement un document PRD complet selon 10 sections standard |
| Étape 5 | Actions suivantes | Choisir d'enregistrer dans `docs/PRD.md`, modifier le document ou démarrer directement le développement |

## Présentation du système de hooks

### Qu'est-ce qu'un hook ?
Un hook est un script exécuté automatiquement lorsqu'un événement spécifique est déclenché dans Claude Code.
Ce projet inclut un hook qui détecte automatiquement les mots-clés liés aux PRD **lorsque l'utilisateur envoie un message**.

### Fonctionnement
1. Vous envoyez un message à Claude Code
2. `prd-detector.py` recherche les mots-clés PRD dans le message
3. En cas de correspondance, il affiche automatiquement : utilisation recommandée de `/prd-create`
4. Sans correspondance, il reste silencieux et n'interfère pas avec la conversation normale

### Personnaliser les mots-clés
Ouvrez le fichier `.claude/hooks/prd-detector.py` et modifiez `POSITIVE_KEYWORDS` et `NEGATIVE_KEYWORDS` selon vos besoins.

## Les 5 grands points de douleur résolus par cette configuration

| Problème | Cause | Solution de configuration | Piste d'optimisation avancée |
|------|------|----------------|---------------|
| Modifier un endroit casse ailleurs | Même configuration dispersée à plusieurs endroits | Suit le principe SSOT (source unique de vérité), définie à un seul endroit | Validation automatique pour éviter tout oubli de modification |
| Le style de code de l'IA change à chaque fois | Pas de règles unifiées, l'IA improvise | `CLAUDE.md` fournit des normes unifiées obligatoires | Règles fines personnalisables par projet |
| Les mêmes erreurs réapparaissent | L'IA oublie ses erreurs passées | Prévenues en amont par les règles de gestion d'erreurs et de sécurité | Constitution automatique d'une base de connaissances d'erreurs |
| Le code devient de plus en plus lourd et confus | Fichiers trop volumineux, responsabilités mêlées | Applique le principe SRP (responsabilité unique) + limite de lignes par fichier | Support d'outils automatiques de refactoring et de découpage du code |
| Ne pas savoir par où commencer les modifications | Manque de visibilité sur la structure globale du projet | Impose la vérification avant modification et le processus TDD | Analyse automatique de structure de projet par IA + workflows avancés |

## Vérifier que la configuration est bien active
1. Saisissez dans Claude Code : `告诉我这个项目的所有规则`
2. Vérifiez que la réponse est en chinois simplifié
3. Vérifiez qu'il identifie correctement la stack technique du projet (Next.js, TypeScript, etc.)
4. Saisissez : `写代码需要遵守哪些规范？` ; s'il mentionne des principes tels que SSOT et SRP, la configuration est bien active

## Foire aux questions (FAQ)

**Q : Comment modifier la stack technique ?**
R : Modifiez la section « 技术栈 » de `CLAUDE.md` selon votre projet. Vous pouvez utiliser React, Vue, Python ou toute autre technologie.

**Q : Peut-on l'utiliser avec l'éditeur Cursor ?**
R : Cursor utilise le fichier `.cursorrules`. Copier le contenu de `CLAUDE.md` dans `.cursorrules` donne un résultat similaire.

**Q : Aucun changement apparent après la configuration ?**
R : Redémarrez Claude Code puis saisissez à nouveau « 告诉我项目规则 ». Si rien n'est reconnu, vérifiez que les chemins des dossiers sont correctement placés.

**Q : La commande `/prd-create` ne réagit pas ?**
R : Vérifiez que le fichier `.claude/skills/prd-create/SKILL.md` existe. Redémarrez Claude Code pour charger le skill. Les skills fonctionnent uniquement dans Claude Code (non pris en charge dans d'autres éditeurs comme Cursor).

**Q : Que faire si le hook ne fonctionne pas ?**
R : Vérifiez dans l'ordre suivant :
1. Vérifiez que `.claude/settings.json` existe
2. Vérifiez que Python 3 est installé (`python3 --version`)
3. Exécutez la commande de test : `echo '{"prompt":"想做应用"}' | python3 .claude/hooks/prd-detector.py`
4. Une sortie indique un fonctionnement normal ; aucune sortie indique qu'aucun mot-clé n'a correspondu

**Q : Comment désactiver le hook ?**
R : Supprimez simplement la section `"hooks"` de `.claude/settings.json`. Les fichiers de règles (`rules/`) et le skill (`/prd-create`) fonctionnent indépendamment sans le hook.

**Q : Les tests passent mais des bugs apparaissent quand même**
R : Les tests ne couvrent que les scénarios que vous avez écrits ; il faut ajouter des cas limites tels que valeurs nulles, coupures réseau et gros volumes de données. Les règles de vérification préalable des risques dans `project-rules.md` sont justement là pour éviter ces oublis.

## Limites de ce kit

Ce kit constitue une **configuration de base de règles statiques** et n'inclut pas les capacités avancées suivantes :

- **Aucun avertissement contextuel en cas de violation des règles** — Si l'IA ignore les règles en écrivant du code, cela n'est ni détecté ni annulé automatiquement
- **Les opérations dangereuses générées par l'IA (suppression de fichiers, force push, etc.) ne peuvent être bloquées ou annulées automatiquement** — Aucun mécanisme n'empêche automatiquement les commandes dangereuses avant leur exécution
- **Pas d'automatisation en une ligne de tâches répétitives complexes** — Aucun workflow n'automatise des tâches répétitives comme la création de composants ou la configuration de pages
- **Impossible d'orchestrer une collaboration multi-IA** — Impossible de constituer une équipe d'IA chargées séparément de la conception, du développement et de la validation
