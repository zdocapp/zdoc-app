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

> Ein leichtgewichtiger Starter, der das Problem des paketübergreifenden Scannens in Spring Boot löst und die Infrastrukturentwicklung ganz einfach macht.

## 📖 Einführung

In der Spring-Boot-Entwicklung auf Unternehmensebene ist die Paketstruktur der technischen Infrastruktur und der Geschäftsinfrastruktur oft festgelegt (z. B. `org.example.boot`, `org.example.business`), während Geschäftsprojekte typischerweise die eigenen Domain-Pakete des Unternehmens verwenden (z. B. `com.company`). Dadurch kann der herkömmliche `@ComponentScan`-Mechanismus nicht gleichzeitig Infrastrukturpakete und Geschäftspakete scannen.

**autoscan-spring-boot-starter** löst dieses Problem perfekt durch die Implementierung der Schnittstelle `ApplicationContextInitializer`, um konfigurierte Basispakete in der frühen Startphase des Spring-Containers automatisch zu scannen.

## 🎉 Neuigkeiten in v1.3.0

### ✨ Neue Funktionen

- **🌟 Erweiterte Filterung** – Regex-basierte Paketfilterung für eine flexiblere Scan-Steuerung
- **🔄 Bedingte Konfiguration** – Umgebungsbasierte Scan-Konfiguration

### 📋 Konfigurationsbeispiele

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

### 🔄 Migration von v1.2.0

v1.3.0 ist vollständig abwärtskompatibel zu v1.2.0. Aktualisieren Sie einfach die Version:

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

Alle bestehenden Konfigurationen funktionieren ohne Änderungen weiter.

## 🔍 Vergleich mit Alternativen

### AutoScan vs. @Import vs. @ComponentScan

| Funktion | AutoScan | @Import | @ComponentScan |
|---------|----------|---------|----------------|
| **Konfiguration** | YAML-Konfiguration | Annotationsbasiert | Annotationsbasiert |
| **Wildcard-Unterstützung** | ✅ Ja (`*`, `**`) | ❌ Nein | ❌ Nein |
| **Ausschluss-Unterstützung** | ✅ Ja | ❌ Nein | ✅ Ja |
| **Benutzerdefinierte Annotation** | ✅ Ja | ❌ Nein | ✅ Ja |
| **@Import-Kompatibilität** | ✅ Ja | ✅ Ja | ❌ Nein |
| **Lazy Initialization** | ✅ Ja | ❌ Nein | ✅ Ja |
| **Aktivierungs-Schalter** | ✅ Ja | ❌ Nein | ❌ Nein |
| **Multi-Projekt** | ✅ Hervorragend | ⚠️ Manuell | ⚠️ Manuell |
| **Wartung** | ✅ Gering | ⚠️ Mittel | ⚠️ Mittel |
| **Flexibilität** | ✅ Hoch | ⚠️ Mittel | ⚠️ Mittel |

### Wann sollte man AutoScan verwenden?

✅ **Empfohlene Szenarien**:
- Multi-Modul-Projekte auf Unternehmensebene
- Komplexe Infrastrukturarchitekturen
- Bedarf an Wildcard-Paketabgleich
- Häufiges Hinzufügen neuer Komponenten
- Wunsch nach zentraler Konfigurationsverwaltung

⚠️ **Alternative Szenarien**:
- Einfache Einzelmodul-Projekte → `@ComponentScan` verwenden
- Import bestimmter Konfigurationsklassen → `@Import` verwenden
- Kleine Teamprojekte → `@ComponentScan` verwenden

### Beispielvergleich

**Mit @ComponentScan** (manuelle Konfiguration für jedes Projekt):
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

**Mit AutoScan** (einmal konfigurieren, überall verwenden):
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

### 🚀 Zukünftige Roadmap

AutoScan wird kontinuierlich weiterentwickelt, um umfassende Lösungen für das Komponentenscanning bereitzustellen:

#### Geplant für v1.4.0
- **🔌 Plugin-System** – Erweiterbare Scan-Strategien
- **📊 Monitoring-Dashboard** – Visuelle Scan-Analyse

#### Langfristige Vision
- **🌐 Spring-Cloud-Integration** – Optimierung für Microservices
- **🤖 Intelligentes Scannen** – KI-gestützte Scan-Optimierung
- **📱 Tool zur Konfigurationsvisualisierung** – Grafische Konfigurationsoberfläche

**Bleiben Sie dran!** Folgen Sie unserem [GitHub-Repository](https://github.com/itrys/autoscan-spring-boot-starter) für Updates.

## ✨ Kernfunktionen

- 🚀 **Automatisches Basispaket-Scannen** – Einmal in Infrastrukturprojekten konfigurieren, wirksam für alle abhängigen Projekte
- 🎯 **Keine Konfiguration für Geschäftspakete** – Nutzt den Standard-Scan-Mechanismus von `@SpringBootApplication`
- 🏗️ **Unterstützung mehrschichtiger Infrastruktur** – Geschäftsprojekte können ebenfalls als Infrastruktur für andere Projekte dienen
- 🔧 **Nicht-invasives Design** – Verändert die bestehende Codestruktur nicht
- 📊 **Entwicklerfreundlich** – Bietet detaillierte Scan-Logs für einfaches Debugging
- ⚡ **Leichtgewichtig** – Keine zusätzlichen Abhängigkeiten, perfekt kompatibel mit Spring Boot
- 🌟 **Wildcard-Paketunterstützung** – Unterstützt einstufige (`*`) und mehrstufige (`**`) Wildcards für Paketpfade
- 🚫 **Scan-Ausschluss** – Unterstützt das Ausschließen bestimmter Pakete und Klassen vom Scan
- 🎨 **Scannen benutzerdefinierter Annotationen** – Unterstützt benutzerdefinierte Annotationen für das Komponentenscanning
- 📦 **@Import-Kompatibilität** – Unterstützt den direkten Import bestimmter Klassen in der Konfiguration
- ⚡ **Lazy Initialization** – Unterstützt Lazy Initialization von Beans für bessere Performance
- 🔧 **Aktivierungs-Schalter** – Unterstützt das vollständige Aktivieren oder Deaktivieren der AutoScan-Komponente
- 🌟 **Erweiterte Filterung** – Unterstützt Regex-basierte Paketfilterung für eine flexiblere Scan-Steuerung
- 🔄 **Bedingte Konfiguration** – Unterstützt umgebungsbasierte Scan-Konfiguration

## 🚀 Schnellstart

### 1. Abhängigkeit hinzufügen

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

### 2. Basispakete konfigurieren

Konfigurieren Sie die automatisch zu scannenden Basispakete in `application.yml`:

```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
  business-packages:
    - org.example.business    # Business infrastructure
  dev-mode: true             # Development mode, output detailed logs
```

### 3. Anwendung starten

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

Nach dem Start gibt die Konsole Scan-Logs aus:

```
>>> [AutoScan] Initializing base package scanner...
>>> [AutoScan] Configured base packages: [org.example.boot]
>>> [AutoScan] Configured business packages: [org.example.business]
>>> [AutoScan] Final packages to scan: [org.example.boot, org.example.business]
>>> [AutoScan] Successfully registered 11 bean(s) from base packages.```
```
## 📚 Anwendungsfälle

### Fall 1: Technisches Infrastrukturprojekt

**Positionierung**: Stellt Kern-Framework-Funktionen bereit, von denen alle Geschäftsprojekte abhängen

**Konfiguration**:
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework package
    - org.example.common      # Common components package
    - org.example.security    # Security components package
```

### Fall 2: Geschäftsinfrastrukturprojekt

**Positionierung**: Baut auf der technischen Infrastruktur auf und kapselt gemeinsame Geschäftsfunktionen

**Konfiguration**:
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

### Fall 3: Reguläres Geschäftsprojekt (am häufigsten)

**Positionierung**: Entwickelt spezifische Geschäftslogik auf Basis der technischen/geschäftlichen Infrastruktur

**Konfiguration**:
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
    - org.example.business    # Business infrastructure
```

**Hinweis**: Es ist nicht nötig, `business-packages` zu konfigurieren, da `@SpringBootApplication` automatisch das Paket scannt, in dem sich die Startklasse befindet!

## 🏷️ Unterstützte Annotationen

### @Component und zugehörige Stereotyp-Annotationen

AutoScan scannt automatisch alle integrierten Stereotyp-Annotationen von Spring, die von `@Component` abgeleitet sind:

| Annotation | Paket | Beschreibung |
|------------|---------|-------------|
| `@Component` | `org.springframework.stereotype` | Generische Komponenten-Annotation |
| `@Service` | `org.springframework.stereotype` | Komponente der Serviceschicht |
| `@Repository` | `org.springframework.stereotype` | Komponente der Datenzugriffsschicht |
| `@Controller` | `org.springframework.stereotype` | Web-Controller-Komponente |
| `@RestController` | `org.springframework.web.bind.annotation` | RESTful-Web-Controller |
| `@Configuration` | `org.springframework.context.annotation` | Konfigurationsklasse |
| `@Bean` | `org.springframework.context.annotation` | Methode zur Bean-Definition |

### Standard-Scanverhalten

Standardmäßig scannt AutoScan:
- ✅ `@Component` und alle zugehörigen Stereotyp-Annotationen
- ✅ `@Configuration`-Klassen und `@Bean`-Methoden
- ✅ Benutzerdefinierte Annotationen, die von `@Component` abgeleitet sind

### Unterstützung für benutzerdefinierte Annotationen (v1.1.0+)

Sie können auch benutzerdefinierte Annotationen für das Scannen konfigurieren:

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

### Benutzerdefinierte Annotationen erstellen

So erstellen Sie eine benutzerdefinierte Komponenten-Annotation:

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

**Hinweis**: Benutzerdefinierte Annotationen müssen mit `@Component` annotiert sein, damit sie vom Component-Scanning-Mechanismus von Spring erkannt werden.

## ⚙️ Konfigurationsdetails

### Konfigurationselemente

| Konfigurationselement | Typ | Erforderlich | Beschreibung |
|--------|------|------|------|
| `auto-scan.base-packages` | List<String> | Ja | Liste der Basispaketpfade zum Scannen technischer Infrastruktur, Geschäftsinfrastruktur usw. Unterstützt Wildcards (`*` für eine Ebene, `**` für mehrere Ebenen) |
| `auto-scan.business-packages` | List<String> | Nein | Liste der Geschäftspaketpfade; nur erforderlich, wenn dieses Projekt als Infrastruktur für andere Projekte dient. Unterstützt Wildcards |
| `auto-scan.dev-mode` | boolean | Nein | Entwicklungsmodus; gibt bei `true` detaillierte Scan-Logs aus; Standardwert wird automatisch anhand von `spring.profiles.active` erkannt |
| `auto-scan.exclude-packages` | List<String> | Nein | Liste der Paketpfade, die vom Scan ausgeschlossen werden sollen |
| `auto-scan.exclude-classes` | List<String> | Nein | Liste vollqualifizierter Klassennamen, die vom Scan ausgeschlossen werden sollen |
| `auto-scan.exclude-packages-regex` | List<String> | Nein | Liste von Regex-Mustern für Pakete, die vom Scan ausgeschlossen werden sollen |
| `auto-scan.include-packages-regex` | List<String> | Nein | Liste von Regex-Mustern für Pakete, die in den Scan einbezogen werden sollen |
| `auto-scan.include-annotations` | List<String> | Nein | Liste vollqualifizierter Annotationsnamen, die in den Scan einbezogen werden sollen |
| `auto-scan.imports` | List<String> | Nein | Liste vollqualifizierter Klassennamen für den direkten Import (wie die `@Import`-Annotation) |
| `auto-scan.lazy-initialization` | boolean | Nein | Globaler Schalter für Lazy Initialization aller gescannten Beans |
| `auto-scan.lazy-packages` | List<String> | Nein | Liste der Paketpfade, deren Beans lazy initialisiert werden sollen |
| `auto-scan.lazy-classes` | List<String> | Nein | Liste vollqualifizierter Klassennamen, deren Beans lazy initialisiert werden sollen |
| `auto-scan.enabled` | boolean | Nein | Aktiviert oder deaktiviert die AutoScan-Komponente vollständig; Standard ist `true` |

### Vollständiges Konfigurationsbeispiel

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

## 🏗️ Architekturdesign

### Kernkomponenten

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

### Scan-Prozess

1. **Konfiguration lesen** – Liest `auto-scan.base-packages`, `auto-scan.business-packages`, `auto-scan.exclude-packages`, `auto-scan.exclude-classes`, `auto-scan.include-annotations`, `auto-scan.imports`, `auto-scan.lazy-initialization`, `auto-scan.lazy-packages`, `auto-scan.lazy-classes` und `auto-scan.enabled` aus `application.yml`
2. **Aktivierungsstatus prüfen** – Überspringt das Scannen, wenn `auto-scan.enabled` auf `false` gesetzt ist
3. **Wildcards auflösen** – Löst Wildcard-Muster in Paketpfaden in tatsächliche Paketpfade auf
4. **Scan-Liste erstellen** – Führt Basispakete und Geschäftspakete zusammen und entfernt Duplikate
5. **Scanner erstellen** – Verwendet `ClassPathBeanDefinitionScanner`
6. **Filter setzen** – Fügt Filter für `@Component`, `@Configuration` und benutzerdefinierte Annotationen hinzu
7. **Ausschlussfilter setzen** – Fügt Ausschlussfilter für angegebene Pakete und Klassen hinzu
8. **Scan ausführen** – Scannt alle konfigurierten Paketpfade
9. **Komponenten registrieren** – Registriert gescannte Komponenten im Spring-Container
10. **Imports verarbeiten** – Importiert angegebene Klassen direkt (wie die `@Import`-Annotation)
11. **Lazy Initialization anwenden** – Aktiviert Lazy Initialization für angegebene Beans

## 💡 Best Practices

### 1. Planung von Infrastrukturprojekten

**Technische Infrastruktur** (`org.example.boot`):
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework
    - org.example.common      # Common utilities
    - org.example.security    # Security components
```

**Geschäftsinfrastruktur** (`com.company.framework`):
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Include technical infrastructure
    - org.example.core      # Business core
    - org.example.system    # System management
```

### 2. Entwicklung von Geschäftsprojekten

```yaml
# Just include infrastructure, minimal configuration
auto-scan:
  base-packages:
    - org.example.boot
    - org.example.core
```

### 3. Mehrschichtige Infrastrukturarchitektur

```
Technical Infrastructure (org.example.boot)
    ↓
Business Infrastructure A (org.example.framework)
    ↓
Business Infrastructure B (org.example.platform)
    ↓
Specific Business Project (com.project.xxx)
```

Jede Infrastrukturebene konfiguriert ihre eigenen `base-packages`, höhere Ebenen erben automatisch.

## 🔍 Häufig gestellte Fragen (FAQ)

### F1: Steht es im Konflikt mit @ComponentScan?

**A**: Kein Konflikt. autoscan wird in der frühen Startphase des Spring-Containers ausgeführt, also vor `@ComponentScan`. Beide können koexistieren, es wird jedoch empfohlen, autoscan einheitlich für die Verwaltung des Basispaket-Scannings zu verwenden.

### F2: Wie schließt man bestimmte Pakete vom Scannen aus?

**A**: Ja. Ab Version 1.1.0 können Sie `auto-scan.exclude-packages` konfigurieren, um bestimmte Pakete auszuschließen, und `auto-scan.exclude-classes`, um bestimmte Klassen auszuschließen.

### F3: Wird Spring Boot 3.x unterstützt?

**A**: Ja. autoscan-spring-boot-starter 1.1.0 basiert auf Spring Boot 3.2.0 und ist vollständig kompatibel mit Spring Boot 3.x/4.x.

### F4: Was tun, wenn Komponenten nicht gescannt werden?

**A**:
1. Prüfen Sie, ob die Konfiguration von `auto-scan.base-packages` korrekt ist
2. Aktivieren Sie `dev-mode: true`, um die Scan-Logs anzuzeigen
3. Stellen Sie sicher, dass die Komponenten mit `@Component`, `@Configuration` oder anderen konfigurierten Annotationen versehen sind
4. Prüfen Sie, ob Paketpfade nicht unterstützte Wildcard-Muster enthalten (v1.1.0+ unterstützt die Wildcards `*` und `**`)

### F5: Wie verwendet man Wildcards in Paketpfaden?

**A**: Ab Version 1.1.0 können Sie Wildcards in Paketpfaden verwenden:
- `*` – Passt auf eine einzelne Paketebene (z. B. passt `org.example.*` auf `org.example.boot`, `org.example.base` usw.)
- `**` – Passt auf mehrere Paketebenen (z. B. passt `com.company.**` auf alle Pakete unter `com.company`)

### F6: Wie konfiguriert man benutzerdefinierte Annotationen für das Scannen?

**A**: Ab Version 1.1.0 können Sie `auto-scan.include-annotations` konfigurieren, um benutzerdefinierte Annotationen zum Scannen anzugeben, z. B. `com.company.annotation.CustomComponent`.

## 📊 Performance-Hinweise

- **Scan-Zeitpunkt**: Wird in der frühen Startphase des Spring-Containers ausgeführt und beeinträchtigt den weiteren Startvorgang nicht
- **Scan-Umfang**: Scannt nur konfigurierte Paketpfade und vermeidet ein vollständiges Classpath-Scanning
- **Speicherverbrauch**: Registriert nur benötigte Komponenten und lädt bei Bedarf
- **Caching-Mechanismus**: Spring cached Scan-Ergebnisse und vermeidet wiederholtes Scannen

## 🤝 Mitwirken

Beiträge, Issues und Vorschläge sind willkommen!

### Issues melden

- Beschreiben Sie das Problemszenario klar
- Geben Sie Schritte zur Reproduktion an
- Fügen Sie relevante Konfigurationen und Logs bei

### Pull Requests einreichen

1. Forken Sie dieses Repository
2. Erstellen Sie einen Feature-Branch (`git checkout -b feature/AmazingFeature`)
3. Committen Sie Ihre Änderungen (`git commit -m 'Add some AmazingFeature'`)
4. Pushen Sie den Branch (`git push origin feature/AmazingFeature`)
5. Erstellen Sie einen Pull Request

## 📄 Lizenz

Dieses Projekt steht unter der [Apache License 2.0](LICENSE).

## 🙏 Danksagungen

- [Spring Boot](https://spring.io/projects/spring-boot) – Hervorragendes Java-Entwicklungsframework

## 📞 Kontakt

- **GitHub**: [https://github.com/itrys/autoscan-spring-boot-starter](https://github.com/itrys/autoscan-spring-boot-starter)
- **Gitee**: [https://gitee.com/itrys/autoscan-spring-boot-starter](https://gitee.com/itrys/autoscan-spring-boot-starter)
- **E-Mail**: contact@itrys.org

---

**Wenn Ihnen dieses Projekt hilft, geben Sie uns bitte einen Star ⭐, um Ihre Unterstützung zu zeigen!**
