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

> Spring Boot의 패키지 간 스캔 문제를 해결하여 인프라 개발을 간편하게 만들어 주는 경량 Starter입니다.

## 📖 소개

엔터프라이즈급 Spring Boot 개발에서는 기술 인프라와 비즈니스 인프라의 패키지 구조가 고정되어 있는 경우가 많습니다(예: `org.example.boot`, `org.example.business`). 반면 비즈니스 프로젝트는 일반적으로 회사 고유의 도메인 패키지(예: `com.company`)를 사용합니다. 이로 인해 기존의 `@ComponentScan` 메커니즘으로는 인프라 패키지와 비즈니스 패키지를 동시에 스캔할 수 없습니다.

**autoscan-spring-boot-starter**는 `ApplicationContextInitializer` 인터페이스를 구현하여 Spring 컨테이너 시작 초기 단계에서 설정된 베이스 패키지를 자동으로 스캔함으로써 이 문제를 완벽하게 해결합니다.

## 🎉 v1.3.0의 새로운 기능

### ✨ 주요 신규 기능

- **🌟 고급 필터링** - 더욱 유연한 스캔 제어를 위한 정규표현식 기반 패키지 필터링
- **🔄 조건부 설정** - 환경 기반 스캔 설정

### 📋 설정 예시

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

### 🔄 v1.2.0에서 마이그레이션

v1.3.0은 v1.2.0과 완벽하게 하위 호환됩니다. 버전만 업데이트하면 됩니다:

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

기존의 모든 설정은 변경 없이 계속 정상 작동합니다.

## 🔍 대안과 비교

### AutoScan vs @Import vs @ComponentScan

| 기능 | AutoScan | @Import | @ComponentScan |
|---------|----------|---------|----------------|
| **설정 방식** | YAML 설정 | 어노테이션 기반 | 어노테이션 기반 |
| **와일드카드 지원** | ✅ 예 (`*`, `**`) | ❌ 아니오 | ❌ 아니오 |
| **제외 지원** | ✅ 예 | ❌ 아니오 | ✅ 예 |
| **사용자 지정 어노테이션** | ✅ 예 | ❌ 아니오 | ✅ 예 |
| **@Import 호환성** | ✅ 예 | ✅ 예 | ❌ 아니오 |
| **지연 초기화** | ✅ 예 | ❌ 아니오 | ✅ 예 |
| **활성화 스위치** | ✅ 예 | ❌ 아니오 | ❌ 아니오 |
| **멀티 프로젝트** | ✅ 우수 | ⚠️ 수동 | ⚠️ 수동 |
| **유지보수성** | ✅ 낮음 | ⚠️ 보통 | ⚠️ 보통 |
| **유연성** | ✅ 높음 | ⚠️ 보통 | ⚠️ 보통 |

### 언제 AutoScan을 사용해야 할까요?

✅ **권장 시나리오**:
- 엔터프라이즈급 멀티 모듈 프로젝트
- 복잡한 인프라 아키텍처
- 와일드카드 패키지 매칭이 필요한 경우
- 새로운 컴포넌트가 자주 추가되는 경우
- 중앙 집중식 설정 관리를 원하는 경우

⚠️ **대안 시나리오**:
- 단순한 단일 모듈 프로젝트 → `@ComponentScan` 사용
- 특정 설정 클래스 임포트 → `@Import` 사용
- 소규모 팀 프로젝트 → `@ComponentScan` 사용

### 코드 예시 비교

**@ComponentScan 사용 시** (프로젝트마다 수동 설정):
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

**AutoScan 사용 시** (한 번 설정하면 어디서나 동작):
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

### 🚀 향후 로드맵

AutoScan은 포괄적인 컴포넌트 스캔 솔루션을 제공하기 위해 계속 발전하고 있습니다:

#### v1.4.0 예정
- **🔌 플러그인 시스템** - 확장 가능한 스캔 전략
- **📊 모니터링 대시보드** - 시각적 스캔 분석

#### 장기 비전
- **🌐 Spring Cloud 통합** - 마이크로서비스 최적화
- **🤖 스마트 스캔** - AI 기반 스캔 최적화
- **📱 설정 시각화 도구** - 그래픽 설정 인터페이스

**기대해 주세요!** 업데이트 소식은 [GitHub 저장소](https://github.com/itrys/autoscan-spring-boot-starter)를 팔로우하여 확인하세요.

## ✨ 핵심 기능

- 🚀 **자동 베이스 패키지 스캔** - 인프라 프로젝트에서 한 번 설정하면 모든 종속 프로젝트에 적용
- 🎯 **비즈니스 패키지 무설정** - `@SpringBootApplication`의 기본 스캔 메커니즘 활용
- 🏗️ **다계층 인프라 지원** - 비즈니스 프로젝트도 다른 프로젝트의 인프라로 활용 가능
- 🔧 **비침투적 설계** - 기존 코드 구조를 변경하지 않음
- 📊 **개발자 친화적** - 손쉬운 디버깅을 위한 상세 스캔 로그 제공
- ⚡ **경량** - 추가 종속성이 없으며 Spring Boot와 완벽하게 호환
- 🌟 **와일드카드 패키지 지원** - 패키지 경로에 단일 레벨(`*`) 및 다중 레벨(`**`) 와일드카드 지원
- 🚫 **스캔 제외** - 특정 패키지와 클래스를 스캔에서 제외 가능
- 🎨 **사용자 지정 어노테이션 스캔** - 컴포넌트 스캔을 위한 사용자 지정 어노테이션 지원
- 📦 **@Import 호환성** - 설정에서 특정 클래스를 직접 임포트 가능
- ⚡ **지연 초기화** - 성능 향상을 위한 빈 지연 초기화 지원
- 🔧 **활성화 스위치** - AutoScan 컴포넌트 전체의 활성화/비활성화 지원
- 🌟 **고급 필터링** - 더욱 유연한 스캔 제어를 위한 정규표현식 기반 패키지 필터링 지원
- 🔄 **조건부 설정** - 환경 기반 스캔 설정 지원

## 🚀 빠른 시작

### 1. 의존성 추가

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

### 2. 베이스 패키지 설정

`application.yml`에 자동으로 스캔할 베이스 패키지를 설정합니다:

```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
  business-packages:
    - org.example.business    # Business infrastructure
  dev-mode: true             # Development mode, output detailed logs
```

### 3. 애플리케이션 시작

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

시작 후 콘솔에 스캔 로그가 출력됩니다:

```
>>> [AutoScan] Initializing base package scanner...
>>> [AutoScan] Configured base packages: [org.example.boot]
>>> [AutoScan] Configured business packages: [org.example.business]
>>> [AutoScan] Final packages to scan: [org.example.boot, org.example.business]
>>> [AutoScan] Successfully registered 11 bean(s) from base packages.```
```
## 📚 사용 사례

### 사례 1: 기술 인프라 프로젝트

**역할**: 모든 비즈니스 프로젝트가 의존하는 핵심 프레임워크 기능 제공

**설정**:
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework package
    - org.example.common      # Common components package
    - org.example.security    # Security components package
```

### 사례 2: 비즈니스 인프라 프로젝트

**역할**: 기술 인프라를 기반으로 공통 비즈니스 기능을 캡슐화

**설정**:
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

### 사례 3: 일반 비즈니스 프로젝트 (가장 일반적)

**역할**: 기술/비즈니스 인프라를 바탕으로 구체적인 비즈니스 로직 개발

**설정**:
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
    - org.example.business    # Business infrastructure
```

**참고**: `@SpringBootApplication`이 시작 클래스가 위치한 패키지를 자동으로 스캔하므로 `business-packages`를 설정할 필요가 없습니다!

## 🏷️ 지원되는 어노테이션

### @Component 및 스테레오타입 어노테이션

AutoScan은 `@Component`에서 파생된 Spring의 모든 내장 스테레오타입 어노테이션을 자동으로 스캔합니다:

| 어노테이션 | 패키지 | 설명 |
|------------|---------|-------------|
| `@Component` | `org.springframework.stereotype` | 일반 컴포넌트 어노테이션 |
| `@Service` | `org.springframework.stereotype` | 서비스 계층 컴포넌트 |
| `@Repository` | `org.springframework.stereotype` | 데이터 접근 계층 컴포넌트 |
| `@Controller` | `org.springframework.stereotype` | 웹 컨트롤러 컴포넌트 |
| `@RestController` | `org.springframework.web.bind.annotation` | RESTful 웹 컨트롤러 |
| `@Configuration` | `org.springframework.context.annotation` | 설정 클래스 |
| `@Bean` | `org.springframework.context.annotation` | 빈 정의 메서드 |

### 기본 스캔 동작

기본적으로 AutoScan은 다음을 스캔합니다:
- ✅ `@Component` 및 모든 스테레오타입 어노테이션
- ✅ `@Configuration` 클래스 및 `@Bean` 메서드
- ✅ `@Component`에서 파생된 사용자 지정 어노테이션

### 사용자 지정 어노테이션 지원 (v1.1.0+)

스캔할 사용자 지정 어노테이션을 설정할 수도 있습니다:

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

### 사용자 지정 어노테이션 만들기

사용자 지정 컴포넌트 어노테이션을 만들려면:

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

**참고**: 사용자 지정 어노테이션이 Spring의 컴포넌트 스캔 메커니즘에 의해 인식되려면 `@Component`가 반드시 붙어 있어야 합니다.

## ⚙️ 설정 세부 정보

### 설정 항목

| 설정 항목 | 타입 | 필수 | 설명 |
|--------|------|------|------|
| `auto-scan.base-packages` | List<String> | 예 | 기술 인프라, 비즈니스 인프라 등을 스캔하기 위한 베이스 패키지 경로 목록. 와일드카드 지원(`*` 단일 레벨, `**` 다중 레벨) |
| `auto-scan.business-packages` | List<String> | 아니오 | 비즈니스 패키지 경로 목록. 이 프로젝트가 다른 프로젝트의 인프라 역할을 할 때만 필요. 와일드카드 지원 |
| `auto-scan.dev-mode` | boolean | 아니오 | 개발 모드. `true`로 설정 시 상세 스캔 로그 출력. 기본값은 `spring.profiles.active` 기반 자동 감지 |
| `auto-scan.exclude-packages` | List<String> | 아니오 | 스캔에서 제외할 패키지 경로 목록 |
| `auto-scan.exclude-classes` | List<String> | 아니오 | 스캔에서 제외할 클래스 전체 이름(FQCN) 목록 |
| `auto-scan.exclude-packages-regex` | List<String> | 아니오 | 스캔에서 제외할 패키지의 정규표현식 패턴 목록 |
| `auto-scan.include-packages-regex` | List<String> | 아니오 | 스캔에 포함할 패키지의 정규표현식 패턴 목록 |
| `auto-scan.include-annotations` | List<String> | 아니오 | 스캔에 포함할 어노테이션 전체 이름(FQCN) 목록 |
| `auto-scan.imports` | List<String> | 아니오 | 직접 임포트할 클래스 전체 이름(FQCN) 목록(`@Import` 어노테이션과 유사) |
| `auto-scan.lazy-initialization` | boolean | 아니오 | 스캔된 모든 빈에 대한 전역 지연 초기화 스위치 |
| `auto-scan.lazy-packages` | List<String> | 아니오 | 빈을 지연 초기화할 패키지 경로 목록 |
| `auto-scan.lazy-classes` | List<String> | 아니오 | 빈을 지연 초기화할 클래스 전체 이름(FQCN) 목록 |
| `auto-scan.enabled` | boolean | 아니오 | AutoScan 컴포넌트 전체 활성화/비활성화. 기본값은 `true` |

### 전체 설정 예시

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

## 🏗️ 아키텍처 설계

### 핵심 컴포넌트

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

### 스캔 프로세스

1. **설정 읽기** - `application.yml`에서 `auto-scan.base-packages`, `auto-scan.business-packages`, `auto-scan.exclude-packages`, `auto-scan.exclude-classes`, `auto-scan.include-annotations`, `auto-scan.imports`, `auto-scan.lazy-initialization`, `auto-scan.lazy-packages`, `auto-scan.lazy-classes`, `auto-scan.enabled`를 읽음
2. **활성화 상태 확인** - `auto-scan.enabled`가 `false`이면 스캔을 건너뜀
3. **와일드카드 해석** - 패키지 경로의 와일드카드 패턴을 실제 패키지 경로로 해석
4. **스캔 목록 구성** - 베이스 패키지와 비즈니스 패키지를 병합하고 중복 제거
5. **스캐너 생성** - `ClassPathBeanDefinitionScanner` 사용
6. **필터 설정** - `@Component`, `@Configuration`, 사용자 지정 어노테이션용 필터 추가
7. **제외 필터 설정** - 지정된 패키지 및 클래스에 대한 제외 필터 추가
8. **스캔 실행** - 설정된 모든 패키지 경로 스캔
9. **컴포넌트 등록** - 스캔된 컴포넌트를 Spring 컨테이너에 등록
10. **임포트 처리** - 지정된 클래스를 직접 임포트(`@Import` 어노테이션과 동일)
11. **지연 초기화 처리** - 지정된 빈에 지연 초기화 설정

## 💡 모범 사례

### 1. 인프라 프로젝트 계획

**기술 인프라** (`org.example.boot`):
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework
    - org.example.common      # Common utilities
    - org.example.security    # Security components
```

**비즈니스 인프라** (`com.company.framework`):
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Include technical infrastructure
    - org.example.core      # Business core
    - org.example.system    # System management
```

### 2. 비즈니스 프로젝트 개발

```yaml
# Just include infrastructure, minimal configuration
auto-scan:
  base-packages:
    - org.example.boot
    - org.example.core
```

### 3. 다계층 인프라 아키텍처

```
Technical Infrastructure (org.example.boot)
    ↓
Business Infrastructure A (org.example.framework)
    ↓
Business Infrastructure B (org.example.platform)
    ↓
Specific Business Project (com.project.xxx)
```

각 인프라 계층이 자체 `base-packages`를 설정하면 상위 계층이 자동으로 상속합니다.

## 🔍 자주 묻는 질문 (FAQ)

### Q1: @ComponentScan과 충돌하나요?

**A**: 충돌하지 않습니다. autoscan은 Spring 컨테이너 시작 초기 단계, 즉 `@ComponentScan`보다 먼저 실행됩니다. 두 방식은 공존할 수 있지만, 베이스 패키지 스캔 관리를 위해 autoscan을 일관되게 사용하는 것을 권장합니다.

### Q2: 특정 패키지를 스캔에서 제외하려면 어떻게 하나요?

**A**: 가능합니다. 버전 1.1.0부터 `auto-scan.exclude-packages`를 설정해 특정 패키지를 제외하고, `auto-scan.exclude-classes`를 설정해 특정 클래스를 제외할 수 있습니다.

### Q3: Spring Boot 3.x를 지원하나요?

**A**: 네. autoscan-spring-boot-starter 1.1.0은 Spring Boot 3.2.0을 기반으로 개발되었으며 Spring Boot 3.x/4.x와 완벽하게 호환됩니다.

### Q4: 컴포넌트가 스캔되지 않을 때는 어떻게 하나요?

**A**:
1. `auto-scan.base-packages` 설정이 올바른지 확인하세요
2. `dev-mode: true`를 활성화해 스캔 로그를 확인하세요
3. 컴포넌트에 `@Component`, `@Configuration` 또는 설정된 다른 어노테이션이 붙어 있는지 확인하세요
4. 패키지 경로에 지원되지 않는 와일드카드 패턴이 포함되어 있는지 확인하세요(v1.1.0+에서 `*` 및 `**` 와일드카드 지원)

### Q5: 패키지 경로에서 와일드카드는 어떻게 사용하나요?

**A**: 버전 1.1.0부터 패키지 경로에서 와일드카드를 사용할 수 있습니다:
- `*` - 단일 레벨 패키지와 일치 (예: `org.example.*`는 `org.example.boot`, `org.example.base` 등과 일치)
- `**` - 다중 레벨 패키지와 일치 (예: `com.company.**`는 `com.company` 하위의 모든 패키지와 일치)

### Q6: 스캔할 사용자 지정 어노테이션은 어떻게 설정하나요?

**A**: 버전 1.1.0부터 `auto-scan.include-annotations`를 설정해 `com.company.annotation.CustomComponent`와 같은 사용자 지정 어노테이션을 스캔 대상으로 지정할 수 있습니다.

## 📊 성능 참고 사항

- **스캔 시점**: Spring 컨테이너 시작 초기 단계에서 실행되므로 이후 시작 프로세스에 영향을 주지 않습니다
- **스캔 범위**: 설정된 패키지 경로만 스캔하여 전체 클래스패스 스캔을 방지합니다
- **메모리 사용량**: 필요한 컴포넌트만 등록하고 온디맨드로 로드합니다
- **캐싱 메커니즘**: Spring이 스캔 결과를 캐싱하여 중복 스캔을 방지합니다

## 🤝 기여하기

기여, 이슈 및 제안을 환영합니다!

### 이슈 제출

- 문제 시나리오를 명확히 설명해 주세요
- 재현 단계를 제공해 주세요
- 관련 설정과 로그를 첨부해 주세요

### PR 제출

1. 이 저장소를 포크하세요
2. 기능 브랜치를 생성하세요 (`git checkout -b feature/AmazingFeature`)
3. 변경 사항을 커밋하세요 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치를 푸시하세요 (`git push origin feature/AmazingFeature`)
5. Pull Request를 생성하세요

## 📄 라이선스

이 프로젝트는 [Apache License 2.0](LICENSE)에 따라 라이선스가 부여됩니다.

## 🙏 감사의 글

- [Spring Boot](https://spring.io/projects/spring-boot) - 훌륭한 Java 개발 프레임워크

## 📞 문의하기

- **GitHub**: [https://github.com/itrys/autoscan-spring-boot-starter](https://github.com/itrys/autoscan-spring-boot-starter)
- **Gitee**: [https://gitee.com/itrys/autoscan-spring-boot-starter](https://gitee.com/itrys/autoscan-spring-boot-starter)
- **이메일**: contact@itrys.org

---

**이 프로젝트가 도움이 되었다면 Star ⭐를 눌러 응원을 보여주세요!**
