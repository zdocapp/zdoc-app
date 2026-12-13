# autoscan-spring-boot-starter

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
![Maven Central](https://img.shields.io/maven-central/v/org.itrys/autoscan-spring-boot-starter.svg?label=Maven)
[![GitHub release](https://img.shields.io/github/v/release/itrys/autoscan-spring-boot-starter?sort=semver)](https://github.com/itrys/autoscan-spring-boot-starter)
[![License](https://img.shields.io/badge/JDK-17+-4EB1BA.svg)](https://docs.oracle.com/javase/17/docs/index.html)
[![License](https://img.shields.io/badge/SpringBoot-3.2.0+-green.svg)](https://docs.spring.io/spring-boot/docs/2.1.5.RELEASE/reference/htmlsingle/)
[![GitHub forks](https://img.shields.io/github/forks/itrys/autoscan-spring-boot-starter)](https://github.com/itrys/autoscan-spring-boot-starter/network)
[![GitHub stars](https://img.shields.io/github/stars/itrys/autoscan-spring-boot-starter)](https://github.com/itrys/autoscan-spring-boot-starter/stargazers)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/itrys/autoscan-spring-boot-starter) | 
[English](https://zdoc.app/en/itrys/autoscan-spring-boot-starter) | 
[Español](https://zdoc.app/es/itrys/autoscan-spring-boot-starter) | 
[français](https://zdoc.app/fr/itrys/autoscan-spring-boot-starter) | 
[日本語](https://zdoc.app/ja/itrys/autoscan-spring-boot-starter) | 
[한국어](https://zdoc.app/ko/itrys/autoscan-spring-boot-starter) | 
[Português](https://zdoc.app/pt/itrys/autoscan-spring-boot-starter) | 
[Русский](https://zdoc.app/ru/itrys/autoscan-spring-boot-starter) | 
[中文](https://zdoc.app/zh/itrys/autoscan-spring-boot-starter)

> Un Starter léger qui résout le problème du scan inter-packages dans Spring Boot, rendant le développement d'infrastructure très simple.

## 📖 Introduction

Dans le développement Spring Boot en entreprise, la structure de packages de l'infrastructure technique et de l'infrastructure métier est souvent fixe (par exemple `org.example.boot`, `org.example.business`), mais les projets métier utilisent généralement les propres packages de domaine de l'entreprise (par exemple `com.company`). Cela empêche le mécanisme traditionnel `@ComponentScan` de scanner simultanément les packages d'infrastructure et les packages métier.

**autoscan-spring-boot-starter** résout parfaitement ce problème en implémentant l'interface `ApplicationContextInitializer` pour scanner automatiquement les packages de base configurés dès le début du démarrage du conteneur Spring.

## 🎉 Nouveautés de la v1.3.0

### ✨ Nouvelles fonctionnalités

- **🌟 Filtrage avancé** - Filtrage de packages basé sur des expressions régulières pour un contrôle de scan plus flexible
- **🔄 Configuration conditionnelle** - Configuration de scan basée sur l'environnement

### 📋 Exemples de configuration

```yaml
# Regex-based package filtering
auto-scan:
  base-packages:
    - org.example
  
  # Regex patterns for excluding packages
  exclude-packages-regex:
    - org\.example\.test\..*
    - org\.example\.example\..*
    - .*\.temp\..*
  
  # Regex patterns for including packages
  include-packages-regex:
    - org\.example\.boot\..*
    - org\.example\.business\..*
    - org\.example\.controller\..*

# Environment-based conditional scanning
# Development environment
spring:
  config:
    activate:
      on-profile: dev

auto-scan:
  base-packages:
    - org.example.*
  dev-mode: true
  include-annotations:
    - org.springframework.stereotype.Component
    - org.springframework.stereotype.Service
    - org.springframework.stereotype.Controller
    - org.springframework.stereotype.Repository

# Production environment
spring:
  config:
    activate:
      on-profile: prod

auto-scan:
  base-packages:
    - org.example.boot
    - org.example.business
  dev-mode: false
  exclude-packages-regex:
    - org\.example\.test\..*
    - org\.example\.example\..*
```

### 🔄 Migration depuis la v1.2.0

La v1.3.0 est entièrement rétrocompatible avec la v1.2.0. Mettez simplement à jour la version :

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

Toutes les configurations existantes continueront de fonctionner sans aucune modification.

## 🔍 Comparaison avec les alternatives

### AutoScan vs @Import vs @ComponentScan

| Fonctionnalité | AutoScan | @Import | @ComponentScan |
|---------|----------|---------|----------------|
| **Configuration** | Configuration YAML | Basé sur les annotations | Basé sur les annotations |
| **Prise en charge des jokers** | ✅ Oui (`*`, `**`) | ❌ Non | ❌ Non |
| **Prise en charge des exclusions** | ✅ Oui | ❌ Non | ✅ Oui |
| **Annotation personnalisée** | ✅ Oui | ❌ Non | ✅ Oui |
| **Compatibilité @Import** | ✅ Oui | ✅ Oui | ❌ Non |
| **Initialisation paresseuse** | ✅ Oui | ❌ Non | ✅ Oui |
| **Interrupteur d'activation** | ✅ Oui | ❌ Non | ❌ Non |
| **Multi-projets** | ✅ Excellent | ⚠️ Manuel | ⚠️ Manuel |
| **Maintenance** | ✅ Faible | ⚠️ Moyenne | ⚠️ Moyenne |
| **Flexibilité** | ✅ Élevée | ⚠️ Moyenne | ⚠️ Moyenne |

### Quand utiliser AutoScan ?

✅ **Scénarios recommandés** :
- Projets multi-modules en entreprise
- Architecture d'infrastructure complexe
- Besoin de correspondance de packages par jokers
- Ajout fréquent de nouveaux composants
- Volonté de centraliser la gestion de configuration

⚠️ **Scénarios alternatifs** :
- Projets simples à module unique → Utilisez `@ComponentScan`
- Importation de classes de configuration spécifiques → Utilisez `@Import`
- Projets en petite équipe → Utilisez `@ComponentScan`

### Comparaison par l'exemple

**Avec @ComponentScan** (Configuration manuelle pour chaque projet) :
```java
@SpringBootApplication
@ComponentScan({
    "org.example.boot",
    "org.example.business",
    "com.company.project"
})
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
```

**Avec AutoScan** (Configurez une fois, fonctionne partout) :
```yaml
# application.yml
auto-scan:
  base-packages:
    - org.example.*
    - com.company.**
```

```java
@SpringBootApplication  // That's it!
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
```

### 🚀 Feuille de route future

AutoScan évolue pour fournir des solutions complètes de scan de composants :

#### À venir dans la v1.4.0
- **🔌 Système de plugins** - Stratégies de scan extensibles
- **📊 Tableau de bord de surveillance** - Analyse visuelle du scan

#### Vision à long terme
- **🌐 Intégration Spring Cloud** - Optimisation pour les microservices
- **🤖 Scan intelligent** - Optimisation du scan propulsée par l'IA
- **📱 Outil de visualisation de configuration** - Interface graphique de configuration

**Restez à l'écoute !** Suivez notre [dépôt GitHub](https://github.com/itrys/autoscan-spring-boot-starter) pour les mises à jour.

## ✨ Fonctionnalités principales

- 🚀 **Scan automatique des packages de base** - Configurez une fois dans les projets d'infrastructure, effectif pour tous les projets dépendants
- 🎯 **Zéro configuration pour les packages métier** - Exploite le mécanisme de scan par défaut de `@SpringBootApplication`
- 🏗️ **Prise en charge d'infrastructure multicouche** - Les projets métier peuvent aussi servir d'infrastructure pour d'autres projets
- 🔧 **Conception non invasive** - Ne modifie pas la structure du code existant
- 📊 **Adapté aux développeurs** - Fournit des journaux de scan détaillés pour faciliter le débogage
- ⚡ **Léger** - Aucune dépendance supplémentaire, parfaitement compatible avec Spring Boot
- 🌟 **Prise en charge des jokers de packages** - Prend en charge les jokers à un niveau (`*`) et multiniveaux (`**`) pour les chemins de packages
- 🚫 **Exclusion du scan** - Permet d'exclure des packages et classes spécifiques du scan
- 🎨 **Scan d'annotations personnalisées** - Prend en charge les annotations personnalisées pour le scan de composants
- 📦 **Compatibilité @Import** - Prend en charge l'importation directe de classes spécifiques dans la configuration
- ⚡ **Initialisation paresseuse** - Prend en charge l'initialisation paresseuse des beans pour de meilleures performances
- 🔧 **Interrupteur d'activation** - Permet d'activer ou de désactiver entièrement le composant AutoScan
- 🌟 **Filtrage avancé** - Prend en charge le filtrage de packages par regex pour un contrôle de scan plus flexible
- 🔄 **Configuration conditionnelle** - Prend en charge la configuration de scan basée sur l'environnement

## 🚀 Démarrage rapide

### 1. Ajouter la dépendance

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

### 2. Configurer les packages de base

Configurez les packages de base à scanner automatiquement dans `application.yml` :

```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
  business-packages:
    - org.example.business    # Business infrastructure
  dev-mode: true             # Development mode, output detailed logs
```

### 3. Démarrer l'application

```java
package com.company;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication  // Automatically scans com.company package and its sub-packages
public class ProjectApplication {
    public static void main(String[] args) {
        SpringApplication.run(ProjectApplication.class, args);
    }
}
```

Après le démarrage, la console affichera les journaux de scan :

```
>>> [AutoScan] Initializing base package scanner...
>>> [AutoScan] Configured base packages: [org.example.boot]
>>> [AutoScan] Configured business packages: [org.example.business]
>>> [AutoScan] Final packages to scan: [org.example.boot, org.example.business]
>>> [AutoScan] Successfully registered 11 bean(s) from base packages.```
```
## 📚 Cas d'utilisation

### Cas 1 : Projet d'infrastructure technique

**Positionnement** : Fournit les capacités centrales du framework dont dépendent tous les projets métier

**Configuration** :
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework package
    - org.example.common      # Common components package
    - org.example.security    # Security components package
```

### Cas 2 : Projet d'infrastructure métier

**Positionnement** : Basé sur l'infrastructure technique, encapsule les capacités métier communes

**Configuration** :
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Include technical infrastructure
    - org.example.framework   # Business framework package
    - org.example.security    # Security components package
  # business-packages is optional, only configure when serving as infrastructure for other projects
  business-packages:
    - org.example.business    # Common business package
```

### Cas 3 : Projet métier classique (le plus courant)

**Positionnement** : Développe une logique métier spécifique sur l'infrastructure technique/métier

**Configuration** :
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
    - org.example.business    # Business infrastructure
```

**Remarque** : Il n'est pas nécessaire de configurer `business-packages`, car `@SpringBootApplication` scannera automatiquement le package où se trouve la classe de démarrage !

## 🏷️ Annotations prises en charge

### @Component et ses annotations stéréotypes

AutoScan scanne automatiquement toutes les annotations stéréotypes intégrées de Spring dérivées de `@Component` :

| Annotation | Package | Description |
|------------|---------|-------------|
| `@Component` | `org.springframework.stereotype` | Annotation de composant générique |
| `@Service` | `org.springframework.stereotype` | Composant de couche service |
| `@Repository` | `org.springframework.stereotype` | Composant de couche d'accès aux données |
| `@Controller` | `org.springframework.stereotype` | Composant contrôleur web |
| `@RestController` | `org.springframework.web.bind.annotation` | Contrôleur web RESTful |
| `@Configuration` | `org.springframework.context.annotation` | Classe de configuration |
| `@Bean` | `org.springframework.context.annotation` | Méthode de définition de bean |

### Comportement de scan par défaut

Par défaut, AutoScan scanne :
- ✅ `@Component` et toutes ses annotations stéréotypes
- ✅ Les classes `@Configuration` et les méthodes `@Bean`
- ✅ Les annotations personnalisées dérivées de `@Component`

### Prise en charge des annotations personnalisées (v1.1.0+)

Vous pouvez également configurer des annotations personnalisées pour le scan :

```yaml
auto-scan:
  base-packages:
    - org.example
  
  # Add custom annotations to scan
  include-annotations:
    - org.springframework.stereotype.Service
    - org.springframework.stereotype.Controller
    - com.company.annotation.CustomComponent  # Your custom annotation
```

### Créer des annotations personnalisées

Pour créer une annotation de composant personnalisée :

```java
package com.company.annotation;

import org.springframework.stereotype.Component;
import java.lang.annotation.*;

@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Component  // Important: Must be annotated with @Component
public @interface CustomComponent {
    String value() default "";
}
```

**Remarque** : Les annotations personnalisées doivent être annotées avec `@Component` pour être reconnues par le mécanisme de scan de composants de Spring.

## ⚙️ Détails de configuration

### Éléments de configuration

| Élément de configuration | Type | Requis | Description |
|--------|------|------|------|
| `auto-scan.base-packages` | List<String> | Oui | Liste des chemins de packages de base pour scanner l'infrastructure technique, l'infrastructure métier, etc. Prend en charge les jokers (`*` pour un niveau, `**` pour multiniveaux) |
| `auto-scan.business-packages` | List<String> | Non | Liste des chemins de packages métier, uniquement nécessaire lorsque ce projet sert d'infrastructure pour d'autres projets. Prend en charge les jokers |
| `auto-scan.dev-mode` | boolean | Non | Mode développement, affiche des journaux de scan détaillés si `true`, détecté automatiquement par défaut selon `spring.profiles.active` |
| `auto-scan.exclude-packages` | List<String> | Non | Liste des chemins de packages à exclure du scan |
| `auto-scan.exclude-classes` | List<String> | Non | Liste des noms qualifiés complets de classes à exclure du scan |
| `auto-scan.exclude-packages-regex` | List<String> | Non | Liste de motifs regex pour les packages à exclure du scan |
| `auto-scan.include-packages-regex` | List<String> | Non | Liste de motifs regex pour les packages à inclure dans le scan |
| `auto-scan.include-annotations` | List<String> | Non | Liste des noms qualifiés complets d'annotations à inclure dans le scan |
| `auto-scan.imports` | List<String> | Non | Liste des noms qualifiés complets de classes à importer directement (comme l'annotation `@Import`) |
| `auto-scan.lazy-initialization` | boolean | Non | Interrupteur global d'initialisation paresseuse pour tous les beans scannés |
| `auto-scan.lazy-packages` | List<String> | Non | Liste des chemins de packages dont les beans doivent être initialisés paresseusement |
| `auto-scan.lazy-classes` | List<String> | Non | Liste des noms qualifiés complets de classes dont les beans doivent être initialisés paresseusement |
| `auto-scan.enabled` | boolean | Non | Active ou désactive entièrement le composant AutoScan, `true` par défaut |

### Exemple de configuration complet

```yaml
auto-scan:
  # Enable or disable AutoScan component
  enabled: true  # Default is true
  
  # Base package paths (required)
  # Supports wildcards: * for single level, ** for multi-level
  base-packages:
    - org.example.*        # Match all first-level packages under org.example
    - com.company.**     # Match all packages under com.company
  
  # Business package paths (optional)
  # Only needed when this project serves as infrastructure for other projects
  business-packages:
    - org.example.business
  
  # Exclude packages (optional)
  exclude-packages:
    - org.example.boot.test  # Exclude test packages
    - org.example.boot.example  # Exclude example packages
  
  # Exclude classes (optional)
  exclude-classes:
    - org.example.boot.example.DemoClass  # Exclude specific class
  
  # Include annotations (optional)
  include-annotations:
    - org.springframework.stereotype.Service
    - org.springframework.stereotype.Controller
    - org.example.annotation.CustomComponent  # Custom annotation
  
  # Direct imports (optional) - v1.2.0+
  imports:
    - org.example.config.AppConfig
    - org.example.config.WebConfig
  
  # Lazy initialization (optional) - v1.2.0+
  # Global lazy initialization
  lazy-initialization: true
  # Package-specific lazy initialization
  lazy-packages:
    - org.example.service
    - org.example.repository
  # Class-specific lazy initialization
  lazy-classes:
    - org.example.controller.UserController
  
  # Regex-based package filtering (optional) - v1.3.0+
  # Exclude packages using regex patterns
  exclude-packages-regex:
    - org\.example\.test\..*
    - org\.example\.example\..*
    - .*\.temp\..*
  # Include packages using regex patterns
  include-packages-regex:
    - org\.example\.boot\..*
    - org\.example\.business\..*
    - org\.example\.controller\..*
  
  # Development mode
  # true: Output detailed scanning logs
  # false: Silent mode
  # Default is auto-detected based on spring.profiles.active (dev/local/test = true)
  dev-mode: true
```

## 🏗️ Conception de l'architecture

### Composants principaux

```
autoscan-spring-boot-starter
├── AutoScanApplicationContextInitializer
│   └── Implements ApplicationContextInitializer interface
│   └── Executes scanning during early Spring container startup
│   └── Supports wildcard resolution, exclude filtering, and custom annotations
│   └── Supports @Import compatibility and lazy initialization
│
├── AutoScanProperties
│   └── Configuration properties class
│   └── Supports base-packages, business-packages, dev-mode
│   └── Supports exclude-packages, exclude-classes, include-annotations
│   └── Supports imports, lazy-initialization, lazy-packages, lazy-classes, enabled
│
└── spring.factories
    └── Registers AutoScanApplicationContextInitializer
```

### Processus de scan

1. **Lire la configuration** - Lit `auto-scan.base-packages`, `auto-scan.business-packages`, `auto-scan.exclude-packages`, `auto-scan.exclude-classes`, `auto-scan.include-annotations`, `auto-scan.imports`, `auto-scan.lazy-initialization`, `auto-scan.lazy-packages`, `auto-scan.lazy-classes` et `auto-scan.enabled` depuis `application.yml`
2. **Vérifier l'état d'activation** - Ignore le scan si `auto-scan.enabled` est défini sur `false`
3. **Résoudre les jokers** - Résout les motifs avec jokers dans les chemins de packages vers les chemins réels
4. **Construire la liste de scan** - Fusionne les packages de base et les packages métier, supprime les doublons
5. **Créer le scanner** - Utilise `ClassPathBeanDefinitionScanner`
6. **Définir les filtres** - Ajoute des filtres pour `@Component`, `@Configuration` et les annotations personnalisées
7. **Définir les filtres d'exclusion** - Ajoute des filtres d'exclusion pour les packages et classes spécifiés
8. **Exécuter le scan** - Scanne tous les chemins de packages configurés
9. **Enregistrer les composants** - Enregistre les composants scannés dans le conteneur Spring
10. **Traiter les importations** - Importe directement les classes spécifiées (comme l'annotation `@Import`)
11. **Gérer l'initialisation paresseuse** - Configure l'initialisation paresseuse pour les beans spécifiés

## 💡 Bonnes pratiques

### 1. Planification de projet d'infrastructure

**Infrastructure technique** (`org.example.boot`) :
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework
    - org.example.common      # Common utilities
    - org.example.security    # Security components
```

**Infrastructure métier** (`com.company.framework`) :
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Include technical infrastructure
    - org.example.core      # Business core
    - org.example.system    # System management
```

### 2. Développement de projet métier

```yaml
# Just include infrastructure, minimal configuration
auto-scan:
  base-packages:
    - org.example.boot
    - org.example.core
```

### 3. Architecture d'infrastructure multicouche

```
Technical Infrastructure (org.example.boot)
    ↓
Business Infrastructure A (org.example.framework)
    ↓
Business Infrastructure B (org.example.platform)
    ↓
Specific Business Project (com.project.xxx)
```

Chaque couche d'infrastructure configure ses propres `base-packages`, les couches supérieures héritent automatiquement.

## 🔍 FAQ

### Q1 : Y a-t-il un conflit avec @ComponentScan ?

**R** : Aucun conflit. autoscan s'exécute au début du démarrage du conteneur Spring, avant `@ComponentScan`. Les deux peuvent coexister, mais il est recommandé d'utiliser autoscan de manière uniforme pour la gestion du scan des packages de base.

### Q2 : Comment exclure certains packages du scan ?

**R** : Oui. À partir de la version 1.1.0, vous pouvez configurer `auto-scan.exclude-packages` pour exclure des packages spécifiques et `auto-scan.exclude-classes` pour exclure des classes spécifiques.

### Q3 : Prend-il en charge Spring Boot 3.x ?

**R** : Oui. autoscan-spring-boot-starter 1.1.0 est développé sur Spring Boot 3.2.0, entièrement compatible avec Spring Boot 3.x/4.x.

### Q4 : Que faire si des composants ne peuvent pas être scannés ?

**R** :
1. Vérifiez si la configuration `auto-scan.base-packages` est correcte
2. Activez `dev-mode: true` pour consulter les journaux de scan
3. Confirmez si les composants sont annotés avec `@Component`, `@Configuration` ou d'autres annotations configurées
4. Vérifiez si les chemins de packages contiennent des motifs avec jokers non pris en charge (la v1.1.0+ prend en charge les jokers `*` et `**`)

### Q5 : Comment utiliser les jokers dans les chemins de packages ?

**R** : À partir de la version 1.1.0, vous pouvez utiliser des jokers dans les chemins de packages :
- `*` - Correspond à un seul niveau de packages (par ex., `org.example.*` correspond à `org.example.boot`, `org.example.base`, etc.)
- `**` - Correspond à plusieurs niveaux de packages (par ex., `com.company.**` correspond à tous les packages sous `com.company`)

### Q6 : Comment configurer des annotations personnalisées pour le scan ?

**R** : À partir de la version 1.1.0, vous pouvez configurer `auto-scan.include-annotations` pour spécifier des annotations personnalisées à scanner, telles que `com.company.annotation.CustomComponent`.

## 📊 Notes sur les performances

- **Moment du scan** : S'exécute au tout début du démarrage du conteneur Spring, n'affecte pas la suite du processus de démarrage
- **Portée du scan** : Scanne uniquement les chemins de packages configurés, évite le scan complet du classpath
- **Utilisation de la mémoire** : Enregistre uniquement les composants nécessaires, charge à la demande
- **Mécanisme de cache** : Spring met en cache les résultats du scan, évitant les scans répétés

## 🤝 Contribuer

Les contributions, issues et suggestions sont les bienvenues !

### Soumettre des issues

- Décrivez clairement le scénario du problème
- Fournissez les étapes de reproduction
- Joignez la configuration et les journaux pertinents

### Soumettre des PRs

1. Forkez ce dépôt
2. Créez une branche de fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Commitez vos modifications (`git commit -m 'Add some AmazingFeature'`)
4. Poussez la branche (`git push origin feature/AmazingFeature`)
5. Créez une Pull Request

## 📄 Licence

Ce projet est sous licence [Apache License 2.0](LICENSE).

## 🙏 Remerciements

- [Spring Boot](https://spring.io/projects/spring-boot) - Excellent framework de développement Java

## 📞 Nous contacter

- **GitHub** : [https://github.com/itrys/autoscan-spring-boot-starter](https://github.com/itrys/autoscan-spring-boot-starter)
- **Gitee** : [https://gitee.com/itrys/autoscan-spring-boot-starter](https://gitee.com/itrys/autoscan-spring-boot-starter)
- **E-mail** : contact@itrys.org

---

**Si ce projet vous aide, merci de lui donner une Star ⭐ pour montrer votre soutien !**
