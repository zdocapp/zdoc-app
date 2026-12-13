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

> Un Starter ligero que resuelve el problema del escaneo entre paquetes en Spring Boot, haciendo que el desarrollo de infraestructura sea muy sencillo.

## 📖 Introducción

En el desarrollo empresarial con Spring Boot, la estructura de paquetes de la infraestructura técnica y la infraestructura de negocio suele ser fija (por ejemplo, `org.example.boot`, `org.example.business`), pero los proyectos de negocio normalmente usan los paquetes de dominio propios de la empresa (por ejemplo, `com.company`). Esto hace que el mecanismo tradicional `@ComponentScan` no pueda escanear simultáneamente tanto los paquetes de infraestructura como los paquetes de negocio.

**autoscan-spring-boot-starter** resuelve este problema a la perfección implementando la interfaz `ApplicationContextInitializer` para escanear automáticamente los paquetes base configurados durante la etapa temprana del arranque del contenedor de Spring.

## 🎉 Novedades en v1.3.0

### ✨ Nuevas funciones

- **🌟 Filtrado avanzado** - Filtrado de paquetes basado en expresiones regulares para un control de escaneo más flexible
- **🔄 Configuración condicional** - Configuración de escaneo basada en el entorno

### 📋 Ejemplos de configuración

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

### 🔄 Migración desde v1.2.0

v1.3.0 es totalmente compatible hacia atrás con v1.2.0. Simplemente actualiza la versión:

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

Todas las configuraciones existentes seguirán funcionando sin ningún cambio.

## 🔍 Comparación con alternativas

### AutoScan vs @Import vs @ComponentScan

| Característica | AutoScan | @Import | @ComponentScan |
|---------|----------|---------|----------------|
| **Configuración** | Configuración YAML | Basado en anotaciones | Basado en anotaciones |
| **Soporte de comodines** | ✅ Sí (`*`, `**`) | ❌ No | ❌ No |
| **Soporte de exclusión** | ✅ Sí | ❌ No | ✅ Sí |
| **Anotación personalizada** | ✅ Sí | ❌ No | ✅ Sí |
| **Compatibilidad con @Import** | ✅ Sí | ✅ Sí | ❌ No |
| **Inicialización diferida** | ✅ Sí | ❌ No | ✅ Sí |
| **Interruptor de habilitación** | ✅ Sí | ❌ No | ❌ No |
| **Multiproyecto** | ✅ Excelente | ⚠️ Manual | ⚠️ Manual |
| **Mantenimiento** | ✅ Bajo | ⚠️ Medio | ⚠️ Medio |
| **Flexibilidad** | ✅ Alta | ⚠️ Media | ⚠️ Media |

### ¿Cuándo usar AutoScan?

✅ **Escenarios recomendados**:
- Proyectos multimódulo a nivel empresarial
- Arquitectura de infraestructura compleja
- Necesidad de coincidencia de paquetes con comodines
- Adición frecuente de nuevos componentes
- Deseo de gestión centralizada de la configuración

⚠️ **Escenarios alternativos**:
- Proyectos simples de un solo módulo → Usa `@ComponentScan`
- Importar clases de configuración específicas → Usa `@Import`
- Proyectos de equipos pequeños → Usa `@ComponentScan`

### Comparación de ejemplos

**Usando @ComponentScan** (Configuración manual para cada proyecto):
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

**Usando AutoScan** (Configura una vez, funciona en todas partes):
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

### 🚀 Hoja de ruta futura

AutoScan está evolucionando para ofrecer soluciones integrales de escaneo de componentes:

#### Próximamente en v1.4.0
- **🔌 Sistema de plugins** - Estrategias de escaneo extensibles
- **📊 Panel de monitoreo** - Análisis visual del escaneo

#### Visión a largo plazo
- **🌐 Integración con Spring Cloud** - Optimización para microservicios
- **🤖 Escaneo inteligente** - Optimización de escaneo impulsada por IA
- **📱 Herramienta de visualización de configuración** - Interfaz gráfica de configuración

**¡Mantente al tanto!** Sigue nuestro [repositorio de GitHub](https://github.com/itrys/autoscan-spring-boot-starter) para recibir actualizaciones.

## ✨ Características principales

- 🚀 **Escaneo automático de paquetes base** - Configura una vez en proyectos de infraestructura y surte efecto en todos los proyectos dependientes
- 🎯 **Cero configuración para paquetes de negocio** - Aprovecha el mecanismo de escaneo predeterminado de `@SpringBootApplication`
- 🏗️ **Soporte de infraestructura multicapa** - Los proyectos de negocio también pueden servir como infraestructura para otros proyectos
- 🔧 **Diseño no invasivo** - No altera la estructura del código existente
- 📊 **Amigable para desarrolladores** - Proporciona registros de escaneo detallados para facilitar la depuración
- ⚡ **Ligero** - Sin dependencias adicionales, perfectamente compatible con Spring Boot
- 🌟 **Soporte de paquetes con comodines** - Admite comodines de un nivel (`*`) y multinivel (`**`) para rutas de paquetes
- 🚫 **Exclusión de escaneo** - Permite excluir paquetes y clases específicos del escaneo
- 🎨 **Escaneo de anotaciones personalizadas** - Admite anotaciones personalizadas para el escaneo de componentes
- 📦 **Compatibilidad con @Import** - Admite la importación directa de clases específicas en la configuración
- ⚡ **Inicialización diferida** - Admite la inicialización diferida de beans para un mejor rendimiento
- 🔧 **Interruptor de habilitación** - Permite habilitar o deshabilitar por completo el componente AutoScan
- 🌟 **Filtrado avanzado** - Admite filtrado de paquetes basado en regex para un control de escaneo más flexible
- 🔄 **Configuración condicional** - Admite configuración de escaneo basada en el entorno

## 🚀 Inicio rápido

### 1. Agregar dependencia

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

### 2. Configurar paquetes base

Configura los paquetes base que se escanearán automáticamente en `application.yml`:

```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
  business-packages:
    - org.example.business    # Business infrastructure
  dev-mode: true             # Development mode, output detailed logs
```

### 3. Iniciar la aplicación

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

Tras el arranque, la consola mostrará los registros del escaneo:

```
>>> [AutoScan] Initializing base package scanner...
>>> [AutoScan] Configured base packages: [org.example.boot]
>>> [AutoScan] Configured business packages: [org.example.business]
>>> [AutoScan] Final packages to scan: [org.example.boot, org.example.business]
>>> [AutoScan] Successfully registered 11 bean(s) from base packages.```
```
## 📚 Casos de uso

### Caso 1: Proyecto de infraestructura técnica

**Posicionamiento**: Proporciona capacidades centrales del framework de las que dependen todos los proyectos de negocio

**Configuración**:
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework package
    - org.example.common      # Common components package
    - org.example.security    # Security components package
```

### Caso 2: Proyecto de infraestructura de negocio

**Posicionamiento**: Basado en la infraestructura técnica, encapsula capacidades comunes de negocio

**Configuración**:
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

### Caso 3: Proyecto de negocio habitual (el más común)

**Posicionamiento**: Desarrolla lógica de negocio específica sobre la infraestructura técnica/de negocio

**Configuración**:
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
    - org.example.business    # Business infrastructure
```

**Nota**: No es necesario configurar `business-packages`, porque `@SpringBootApplication` escaneará automáticamente el paquete donde se encuentra la clase de arranque.

## 🏷️ Anotaciones compatibles

### @Component y sus anotaciones estereotipo

AutoScan escanea automáticamente todas las anotaciones estereotipo integradas de Spring derivadas de `@Component`:

| Anotación | Paquete | Descripción |
|------------|---------|-------------|
| `@Component` | `org.springframework.stereotype` | Anotación genérica de componente |
| `@Service` | `org.springframework.stereotype` | Componente de la capa de servicio |
| `@Repository` | `org.springframework.stereotype` | Componente de la capa de acceso a datos |
| `@Controller` | `org.springframework.stereotype` | Componente controlador web |
| `@RestController` | `org.springframework.web.bind.annotation` | Controlador web RESTful |
| `@Configuration` | `org.springframework.context.annotation` | Clase de configuración |
| `@Bean` | `org.springframework.context.annotation` | Método de definición de bean |

### Comportamiento de escaneo predeterminado

Por defecto, AutoScan escanea:
- ✅ `@Component` y todas sus anotaciones estereotipo
- ✅ Clases `@Configuration` y métodos `@Bean`
- ✅ Anotaciones personalizadas derivadas de `@Component`

### Soporte de anotaciones personalizadas (v1.1.0+)

También puedes configurar anotaciones personalizadas para el escaneo:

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

### Creación de anotaciones personalizadas

Para crear una anotación de componente personalizada:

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

**Nota**: Las anotaciones personalizadas deben estar anotadas con `@Component` para ser reconocidas por el mecanismo de escaneo de componentes de Spring.

## ⚙️ Detalles de configuración

### Elementos de configuración

| Elemento de configuración | Tipo | Requerido | Descripción |
|--------|------|------|------|
| `auto-scan.base-packages` | List<String> | Sí | Lista de rutas de paquetes base para escanear infraestructura técnica, infraestructura de negocio, etc. Admite comodines (`*` para un nivel, `**` para multinivel) |
| `auto-scan.business-packages` | List<String> | No | Lista de rutas de paquetes de negocio, solo necesaria cuando este proyecto sirve como infraestructura para otros proyectos. Admite comodines |
| `auto-scan.dev-mode` | boolean | No | Modo de desarrollo; muestra registros de escaneo detallados cuando se establece en `true`; por defecto se detecta automáticamente según `spring.profiles.active` |
| `auto-scan.exclude-packages` | List<String> | No | Lista de rutas de paquetes a excluir del escaneo |
| `auto-scan.exclude-classes` | List<String> | No | Lista de nombres completos de clases a excluir del escaneo |
| `auto-scan.exclude-packages-regex` | List<String> | No | Lista de patrones regex para paquetes a excluir del escaneo |
| `auto-scan.include-packages-regex` | List<String> | No | Lista de patrones regex para paquetes a incluir en el escaneo |
| `auto-scan.include-annotations` | List<String> | No | Lista de nombres completos de anotaciones a incluir en el escaneo |
| `auto-scan.imports` | List<String> | No | Lista de nombres completos de clases para importar directamente (como la anotación `@Import`) |
| `auto-scan.lazy-initialization` | boolean | No | Interruptor global de inicialización diferida para todos los beans escaneados |
| `auto-scan.lazy-packages` | List<String> | No | Lista de rutas de paquetes cuyos beans deben inicializarse de forma diferida |
| `auto-scan.lazy-classes` | List<String> | No | Lista de nombres completos de clases cuyos beans deben inicializarse de forma diferida |
| `auto-scan.enabled` | boolean | No | Habilita o deshabilita por completo el componente AutoScan; por defecto es `true` |

### Ejemplo de configuración completo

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

## 🏗️ Diseño de arquitectura

### Componentes principales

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

### Proceso de escaneo

1. **Leer configuración** - Lee `auto-scan.base-packages`, `auto-scan.business-packages`, `auto-scan.exclude-packages`, `auto-scan.exclude-classes`, `auto-scan.include-annotations`, `auto-scan.imports`, `auto-scan.lazy-initialization`, `auto-scan.lazy-packages`, `auto-scan.lazy-classes` y `auto-scan.enabled` desde `application.yml`
2. **Comprobar estado habilitado** - Omite el escaneo si `auto-scan.enabled` está establecido en `false`
3. **Resolver comodines** - Resuelve los patrones con comodines en las rutas de paquetes a rutas reales
4. **Construir lista de escaneo** - Combina paquetes base y paquetes de negocio, y elimina duplicados
5. **Crear escáner** - Usa `ClassPathBeanDefinitionScanner`
6. **Establecer filtros** - Añade filtros para `@Component`, `@Configuration` y anotaciones personalizadas
7. **Establecer filtros de exclusión** - Añade filtros de exclusión para los paquetes y clases especificados
8. **Ejecutar escaneo** - Escanea todas las rutas de paquetes configuradas
9. **Registrar componentes** - Registra los componentes escaneados en el contenedor de Spring
10. **Procesar importaciones** - Importa directamente las clases especificadas (como la anotación `@Import`)
11. **Aplicar inicialización diferida** - Configura la inicialización diferida para los beans especificados

## 💡 Mejores prácticas

### 1. Planificación de proyectos de infraestructura

**Infraestructura técnica** (`org.example.boot`):
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework
    - org.example.common      # Common utilities
    - org.example.security    # Security components
```

**Infraestructura de negocio** (`com.company.framework`):
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Include technical infrastructure
    - org.example.core      # Business core
    - org.example.system    # System management
```

### 2. Desarrollo de proyectos de negocio

```yaml
# Just include infrastructure, minimal configuration
auto-scan:
  base-packages:
    - org.example.boot
    - org.example.core
```

### 3. Arquitectura de infraestructura multicapa

```
Technical Infrastructure (org.example.boot)
    ↓
Business Infrastructure A (org.example.framework)
    ↓
Business Infrastructure B (org.example.platform)
    ↓
Specific Business Project (com.project.xxx)
```

Cada capa de infraestructura configura sus propios `base-packages`, y las capas superiores heredan automáticamente.

## 🔍 Preguntas frecuentes (FAQ)

### P1: ¿Entra en conflicto con @ComponentScan?

**R**: No hay conflicto. autoscan se ejecuta durante la etapa temprana del arranque del contenedor de Spring, antes que `@ComponentScan`. Ambos pueden coexistir, pero se recomienda usar autoscan de manera uniforme para gestionar el escaneo de paquetes base.

### P2: ¿Cómo excluir ciertos paquetes del escaneo?

**R**: Sí. A partir de la versión 1.1.0, puedes configurar `auto-scan.exclude-packages` para excluir paquetes específicos y `auto-scan.exclude-classes` para excluir clases específicas.

### P3: ¿Es compatible con Spring Boot 3.x?

**R**: Sí. autoscan-spring-boot-starter 1.1.0 está desarrollado sobre Spring Boot 3.2.0, totalmente compatible con Spring Boot 3.x/4.x.

### P4: ¿Qué pasa si no se pueden escanear los componentes?

**R**:
1. Comprueba si la configuración de `auto-scan.base-packages` es correcta
2. Habilita `dev-mode: true` para ver los registros de escaneo
3. Confirma si los componentes están anotados con `@Component`, `@Configuration` u otras anotaciones configuradas
4. Comprueba si las rutas de paquetes contienen patrones de comodín no compatibles (v1.1.0+ admite comodines `*` y `**`)

### P5: ¿Cómo usar comodines en las rutas de paquetes?

**R**: A partir de la versión 1.1.0, puedes usar comodines en las rutas de paquetes:
- `*` - Coincide con un solo nivel de paquetes (p. ej., `org.example.*` coincide con `org.example.boot`, `org.example.base`, etc.)
- `**` - Coincide con múltiples niveles de paquetes (p. ej., `com.company.**` coincide con todos los paquetes bajo `com.company`)

### P6: ¿Cómo configurar anotaciones personalizadas para el escaneo?

**R**: A partir de la versión 1.1.0, puedes configurar `auto-scan.include-annotations` para especificar anotaciones personalizadas para el escaneo, como `com.company.annotation.CustomComponent`.

## 📊 Notas de rendimiento

- **Momento del escaneo**: Se ejecuta durante la etapa temprana del arranque del contenedor de Spring; no afecta al proceso de arranque posterior
- **Alcance del escaneo**: Solo escanea las rutas de paquetes configuradas, evitando el escaneo completo del classpath
- **Uso de memoria**: Solo registra los componentes necesarios, cargando bajo demanda
- **Mecanismo de caché**: Spring almacena en caché los resultados del escaneo, evitando escaneos repetidos

## 🤝 Contribuir

¡Las contribuciones, issues y sugerencias son bienvenidas!

### Enviar issues

- Describe claramente el escenario del problema
- Proporciona pasos para reproducirlo
- Adjunta la configuración y los registros relevantes

### Enviar PRs

1. Haz un fork de este repositorio
2. Crea una rama de funcionalidad (`git checkout -b feature/AmazingFeature`)
3. Haz commit de los cambios (`git commit -m 'Add some AmazingFeature'`)
4. Sube la rama (`git push origin feature/AmazingFeature`)
5. Crea un Pull Request

## 📄 Licencia

Este proyecto está licenciado bajo la [Apache License 2.0](LICENSE).

## 🙏 Agradecimientos

- [Spring Boot](https://spring.io/projects/spring-boot) - Excelente framework de desarrollo Java

## 📞 Contáctanos

- **GitHub**: [https://github.com/itrys/autoscan-spring-boot-starter](https://github.com/itrys/autoscan-spring-boot-starter)
- **Gitee**: [https://gitee.com/itrys/autoscan-spring-boot-starter](https://gitee.com/itrys/autoscan-spring-boot-starter)
- **Correo electrónico**: contact@itrys.org

---

**Si este proyecto te ayuda, ¡por favor danos una Star ⭐ para mostrar tu apoyo!**
