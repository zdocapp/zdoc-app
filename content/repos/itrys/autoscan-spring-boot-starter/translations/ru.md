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

> Лёгкий Starter, решающий проблему межпакетного сканирования в Spring Boot и делающий разработку инфраструктуры максимально простой.

## 📖 Введение

В корпоративной разработке на Spring Boot структура пакетов технической инфраструктуры и бизнес-инфраструктуры часто фиксирована (например, `org.example.boot`, `org.example.business`), тогда как бизнес-проекты обычно используют собственные доменные пакеты компании (например, `com.company`). Из-за этого традиционный механизм `@ComponentScan` не может одновременно сканировать как инфраструктурные, так и бизнес-пакеты.

**autoscan-spring-boot-starter** идеально решает эту проблему, реализуя интерфейс `ApplicationContextInitializer` для автоматического сканирования настроенных базовых пакетов на раннем этапе запуска контейнера Spring.

## 🎉 Что нового в v1.3.0

### ✨ Новые возможности

- **🌟 Расширенная фильтрация** — фильтрация пакетов на основе регулярных выражений для более гибкого управления сканированием
- **🔄 Условная конфигурация** — настройка сканирования в зависимости от окружения

### 📋 Примеры конфигурации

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

### 🔄 Миграция с v1.2.0

v1.3.0 полностью обратно совместима с v1.2.0. Просто обновите версию:

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

Все существующие конфигурации продолжат работать без каких-либо изменений.

## 🔍 Сравнение с альтернативами

### AutoScan vs @Import vs @ComponentScan

| Функция | AutoScan | @Import | @ComponentScan |
|---------|----------|---------|----------------|
| **Конфигурация** | YAML-конфигурация | На основе аннотаций | На основе аннотаций |
| **Поддержка подстановочных знаков** | ✅ Да (`*`, `**`) | ❌ Нет | ❌ Нет |
| **Поддержка исключений** | ✅ Да | ❌ Нет | ✅ Да |
| **Пользовательская аннотация** | ✅ Да | ❌ Нет | ✅ Да |
| **Совместимость с @Import** | ✅ Да | ✅ Да | ❌ Нет |
| **Ленивая инициализация** | ✅ Да | ❌ Нет | ✅ Да |
| **Переключатель включения** | ✅ Да | ❌ Нет | ❌ Нет |
| **Мультипроекты** | ✅ Отлично | ⚠️ Вручную | ⚠️ Вручную |
| **Сопровождение** | ✅ Низкие затраты | ⚠️ Средние | ⚠️ Средние |
| **Гибкость** | ✅ Высокая | ⚠️ Средняя | ⚠️ Средняя |

### Когда использовать AutoScan?

✅ **Рекомендуемые сценарии**:
- Многомодульные проекты корпоративного уровня
- Сложная инфраструктурная архитектура
- Необходимость сопоставления пакетов по шаблонам
- Частое добавление новых компонентов
- Потребность в централизованном управлении конфигурацией

⚠️ **Альтернативные сценарии**:
- Простые одномодульные проекты → Используйте `@ComponentScan`
- Импорт конкретных конфигурационных классов → Используйте `@Import`
- Проекты небольших команд → Используйте `@ComponentScan`

### Сравнение на примере

**Использование @ComponentScan** (ручная настройка для каждого проекта):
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

**Использование AutoScan** (настройте один раз, работает везде):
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

### 🚀 Планы на будущее

AutoScan развивается, чтобы предоставлять комплексные решения для сканирования компонентов:

#### Ожидается в v1.4.0
- **🔌 Система плагинов** — расширяемые стратегии сканирования
- **📊 Панель мониторинга** — визуальный анализ сканирования

#### Долгосрочное видение
- **🌐 Интеграция со Spring Cloud** — оптимизация для микросервисов
- **🤖 Умное сканирование** — оптимизация сканирования на базе ИИ
- **📱 Инструмент визуализации конфигурации** — графический интерфейс настройки

**Следите за обновлениями!** Подписывайтесь на наш [репозиторий GitHub](https://github.com/itrys/autoscan-spring-boot-starter).

## ✨ Основные возможности

- 🚀 **Автоматическое сканирование базовых пакетов** — настройте один раз в инфраструктурных проектах, действует для всех зависимых проектов
- 🎯 **Нулевая настройка для бизнес-пакетов** — использует стандартный механизм сканирования `@SpringBootApplication`
- 🏗️ **Поддержка многослойной инфраструктуры** — бизнес-проекты также могут служить инфраструктурой для других проектов
- 🔧 **Неинвазивный дизайн** — не изменяет существующую структуру кода
- 📊 **Удобство для разработчиков** — предоставляет подробные логи сканирования для простой отладки
- ⚡ **Лёгкость** — без лишних зависимостей, полная совместимость со Spring Boot
- 🌟 **Поддержка шаблонов пакетов** — поддерживает одноуровневые (`*`) и многоуровневые (`**`) шаблоны путей пакетов
- 🚫 **Исключение из сканирования** — позволяет исключать определённые пакеты и классы из сканирования
- 🎨 **Сканирование пользовательских аннотаций** — поддерживает пользовательские аннотации для сканирования компонентов
- 📦 **Совместимость с @Import** — поддерживает прямой импорт указанных классов в конфигурации
- ⚡ **Ленивая инициализация** — поддерживает ленивую инициализацию бинов для повышения производительности
- 🔧 **Переключатель включения** — позволяет полностью включать или отключать компонент AutoScan
- 🌟 **Расширенная фильтрация** — поддерживает фильтрацию пакетов на основе регулярных выражений для более гибкого контроля
- 🔄 **Условная конфигурация** — поддерживает настройку сканирования на основе окружения

## 🚀 Быстрый старт

### 1. Добавьте зависимость

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

### 2. Настройте базовые пакеты

Настройте базовые пакеты для автоматического сканирования в `application.yml`:

```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
  business-packages:
    - org.example.business    # Business infrastructure
  dev-mode: true             # Development mode, output detailed logs
```

### 3. Запустите приложение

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

После запуска консоль выведет логи сканирования:

```
>>> [AutoScan] Initializing base package scanner...
>>> [AutoScan] Configured base packages: [org.example.boot]
>>> [AutoScan] Configured business packages: [org.example.business]
>>> [AutoScan] Final packages to scan: [org.example.boot, org.example.business]
>>> [AutoScan] Successfully registered 11 bean(s) from base packages.```
```
## 📚 Сценарии использования

### Сценарий 1: Проект технической инфраструктуры

**Назначение**: предоставляет базовые возможности фреймворка, от которых зависят все бизнес-проекты

**Конфигурация**:
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework package
    - org.example.common      # Common components package
    - org.example.security    # Security components package
```

### Сценарий 2: Проект бизнес-инфраструктуры

**Назначение**: строится поверх технической инфраструктуры и инкапсулирует общие бизнес-возможности

**Конфигурация**:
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

### Сценарий 3: Обычный бизнес-проект (наиболее частый)

**Назначение**: разрабатывает конкретную бизнес-логику поверх технической/бизнес-инфраструктуры

**Конфигурация**:
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
    - org.example.business    # Business infrastructure
```

**Примечание**: настраивать `business-packages` не требуется, так как `@SpringBootApplication` автоматически просканирует пакет, в котором находится стартовый класс!

## 🏷️ Поддерживаемые аннотации

### @Component и его стереотипные аннотации

AutoScan автоматически сканирует все встроенные стереотипные аннотации Spring, производные от `@Component`:

| Аннотация | Пакет | Описание |
|------------|---------|-------------|
| `@Component` | `org.springframework.stereotype` | Общая аннотация компонента |
| `@Service` | `org.springframework.stereotype` | Компонент сервисного слоя |
| `@Repository` | `org.springframework.stereotype` | Компонент слоя доступа к данным |
| `@Controller` | `org.springframework.stereotype` | Веб-контроллер |
| `@RestController` | `org.springframework.web.bind.annotation` | RESTful веб-контроллер |
| `@Configuration` | `org.springframework.context.annotation` | Класс конфигурации |
| `@Bean` | `org.springframework.context.annotation` | Метод определения бина |

### Поведение сканирования по умолчанию

По умолчанию AutoScan сканирует:
- ✅ `@Component` и все его стереотипные аннотации
- ✅ Классы `@Configuration` и методы `@Bean`
- ✅ Пользовательские аннотации, производные от `@Component`

### Поддержка пользовательских аннотаций (v1.1.0+)

Вы также можете настроить пользовательские аннотации для сканирования:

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

### Создание пользовательских аннотаций

Чтобы создать пользовательскую аннотацию компонента:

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

**Примечание**: пользовательские аннотации должны быть помечены аннотацией `@Component`, чтобы распознаваться механизмом сканирования компонентов Spring.

## ⚙️ Детали конфигурации

### Параметры конфигурации

| Параметр конфигурации | Тип | Обязательный | Описание |
|--------|------|------|------|
| `auto-scan.base-packages` | List<String> | Да | Список путей базовых пакетов для сканирования технической инфраструктуры, бизнес-инфраструктуры и т. д. Поддерживает шаблоны (`*` для одного уровня, `**` для нескольких уровней) |
| `auto-scan.business-packages` | List<String> | Нет | Список путей бизнес-пакетов; нужен только когда проект служит инфраструктурой для других проектов. Поддерживает шаблоны |
| `auto-scan.dev-mode` | boolean | Нет | Режим разработки; выводит подробные логи сканирования при значении `true`; по умолчанию определяется автоматически на основе `spring.profiles.active` |
| `auto-scan.exclude-packages` | List<String> | Нет | Список путей пакетов для исключения из сканирования |
| `auto-scan.exclude-classes` | List<String> | Нет | Список полных имён классов (FQCN) для исключения из сканирования |
| `auto-scan.exclude-packages-regex` | List<String> | Нет | Список регулярных выражений для пакетов, исключаемых из сканирования |
| `auto-scan.include-packages-regex` | List<String> | Нет | Список регулярных выражений для пакетов, включаемых в сканирование |
| `auto-scan.include-annotations` | List<String> | Нет | Список полных имён аннотаций для включения в сканирование |
| `auto-scan.imports` | List<String> | Нет | Список полных имён классов для прямого импорта (как аннотация `@Import`) |
| `auto-scan.lazy-initialization` | boolean | Нет | Глобальный переключатель ленивой инициализации для всех просканированных бинов |
| `auto-scan.lazy-packages` | List<String> | Нет | Список путей пакетов, бины которых должны инициализироваться лениво |
| `auto-scan.lazy-classes` | List<String> | Нет | Список полных имён классов, бины которых должны инициализироваться лениво |
| `auto-scan.enabled` | boolean | Нет | Полностью включает или отключает компонент AutoScan; по умолчанию `true` |

### Полный пример конфигурации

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

## 🏗️ Проектирование архитектуры

### Основные компоненты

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

### Процесс сканирования

1. **Чтение конфигурации** — считывает `auto-scan.base-packages`, `auto-scan.business-packages`, `auto-scan.exclude-packages`, `auto-scan.exclude-classes`, `auto-scan.include-annotations`, `auto-scan.imports`, `auto-scan.lazy-initialization`, `auto-scan.lazy-packages`, `auto-scan.lazy-classes` и `auto-scan.enabled` из `application.yml`
2. **Проверка статуса включения** — пропускает сканирование, если `auto-scan.enabled` установлено в `false`
3. **Разрешение шаблонов** — преобразует шаблоны с подстановочными знаками в путях пакетов в реальные пути пакетов
4. **Формирование списка сканирования** — объединяет базовые и бизнес-пакеты, удаляет дубликаты
5. **Создание сканера** — использует `ClassPathBeanDefinitionScanner`
6. **Настройка фильтров** — добавляет фильтры для `@Component`, `@Configuration` и пользовательских аннотаций
7. **Настройка фильтров исключения** — добавляет фильтры исключения для указанных пакетов и классов
8. **Выполнение сканирования** — сканирует все настроенные пути пакетов
9. **Регистрация компонентов** — регистрирует найденные компоненты в контейнере Spring
10. **Обработка импортов** — напрямую импортирует указанные классы (как аннотация `@Import`)
11. **Обработка ленивой инициализации** — настраивает ленивую инициализацию для указанных бинов

## 💡 Лучшие практики

### 1. Планирование инфраструктурных проектов

**Техническая инфраструктура** (`org.example.boot`):
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework
    - org.example.common      # Common utilities
    - org.example.security    # Security components
```

**Бизнес-инфраструктура** (`com.company.framework`):
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Include technical infrastructure
    - org.example.core      # Business core
    - org.example.system    # System management
```

### 2. Разработка бизнес-проектов

```yaml
# Just include infrastructure, minimal configuration
auto-scan:
  base-packages:
    - org.example.boot
    - org.example.core
```

### 3. Многослойная инфраструктурная архитектура

```
Technical Infrastructure (org.example.boot)
    ↓
Business Infrastructure A (org.example.framework)
    ↓
Business Infrastructure B (org.example.platform)
    ↓
Specific Business Project (com.project.xxx)
```

Каждый слой инфраструктуры настраивает собственные `base-packages`, а верхние слои наследуют их автоматически.

## 🔍 Часто задаваемые вопросы (FAQ)

### В1: Есть ли конфликт с @ComponentScan?

**О**: Конфликта нет. autoscan выполняется на раннем этапе запуска контейнера Spring, раньше `@ComponentScan`. Оба механизма могут сосуществовать, но для управления сканированием базовых пакетов рекомендуется единообразно использовать autoscan.

### В2: Как исключить определённые пакеты из сканирования?

**О**: Да. Начиная с версии 1.1.0 можно настроить `auto-scan.exclude-packages` для исключения конкретных пакетов и `auto-scan.exclude-classes` для исключения конкретных классов.

### В3: Поддерживается ли Spring Boot 3.x?

**О**: Да. autoscan-spring-boot-starter 1.1.0 разработан на базе Spring Boot 3.2.0 и полностью совместим со Spring Boot 3.x/4.x.

### В4: Что делать, если компоненты не сканируются?

**О**:
1. Проверьте правильность конфигурации `auto-scan.base-packages`
2. Включите `dev-mode: true`, чтобы просмотреть логи сканирования
3. Убедитесь, что компоненты помечены аннотациями `@Component`, `@Configuration` или другими настроенными аннотациями
4. Проверьте, не содержат ли пути пакетов неподдерживаемые шаблоны (v1.1.0+ поддерживает шаблоны `*` и `**`)

### В5: Как использовать шаблоны в путях пакетов?

**О**: Начиная с версии 1.1.0 в путях пакетов можно использовать подстановочные знаки:
- `*` — соответствует одному уровню пакетов (например, `org.example.*` соответствует `org.example.boot`, `org.example.base` и т. д.)
- `**` — соответствует нескольким уровням пакетов (например, `com.company.**` соответствует всем пакетам внутри `com.company`)

### В6: Как настроить пользовательские аннотации для сканирования?

**О**: Начиная с версии 1.1.0 вы можете настроить `auto-scan.include-annotations` для указания пользовательских аннотаций для сканирования, например `com.company.annotation.CustomComponent`.

## 📊 Примечания о производительности

- **Время сканирования**: выполняется на раннем этапе запуска контейнера Spring, не влияет на последующий процесс запуска
- **Область сканирования**: сканирует только настроенные пути пакетов, избегая полного сканирования classpath
- **Использование памяти**: регистрирует только необходимые компоненты, загружает по требованию
- **Механизм кэширования**: Spring кэширует результаты сканирования, избегая повторного сканирования

## 🤝 Участие в разработке

Приветствуются вклад, issues и предложения!

### Отправка issues

- Чётко опишите сценарий проблемы
- Предоставьте шаги для воспроизведения
- Приложите соответствующую конфигурацию и логи

### Отправка PR

1. Сделайте форк репозитория
2. Создайте ветку с функцией (`git checkout -b feature/AmazingFeature`)
3. Зафиксируйте изменения (`git commit -m 'Add some AmazingFeature'`)
4. Отправьте ветку (`git push origin feature/AmazingFeature`)
5. Создайте Pull Request

## 📄 Лицензия

Этот проект распространяется под лицензией [Apache License 2.0](LICENSE).

## 🙏 Благодарности

- [Spring Boot](https://spring.io/projects/spring-boot) — превосходный фреймворк разработки на Java

## 📞 Связаться с нами

- **GitHub**: [https://github.com/itrys/autoscan-spring-boot-starter](https://github.com/itrys/autoscan-spring-boot-starter)
- **Gitee**: [https://gitee.com/itrys/autoscan-spring-boot-starter](https://gitee.com/itrys/autoscan-spring-boot-starter)
- **Email**: contact@itrys.org

---

**Если этот проект оказался вам полезен, пожалуйста, поставьте Star ⭐ в знак поддержки!**
