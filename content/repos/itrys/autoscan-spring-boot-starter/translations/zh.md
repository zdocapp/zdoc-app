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

> 一个解决 Spring Boot 跨包扫描痛点的轻量级 Starter，让基础设施开发如此简单。

## 📖 简介

在企业级 Spring Boot 开发中，技术基础设施和业务基础设施的包结构通常是固定的（例如 `org.example.boot`、`org.example.business`），但业务项目通常使用公司自己的域包名（例如 `com.company`）。这导致传统的 `@ComponentScan` 机制无法同时扫描基础设施包和业务包。

**autoscan-spring-boot-starter** 通过实现 `ApplicationContextInitializer` 接口，在 Spring 容器启动早期自动扫描配置的基础包，完美解决了这一痛点。

## 🎉 v1.3.0 新特性

### ✨ 新增功能

- **🌟 高级过滤** - 基于正则表达式的包过滤，提供更灵活的扫描控制
- **🔄 条件配置** - 基于环境的扫描配置

### 📋 配置示例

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

### 🔄 从 v1.2.0 迁移

v1.3.0 完全向后兼容 v1.2.0。只需更新版本号即可：

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

所有现有配置无需任何修改即可继续工作。

## 🔍 与替代方案对比

### AutoScan vs @Import vs @ComponentScan

| 特性 | AutoScan | @Import | @ComponentScan |
|---------|----------|---------|----------------|
| **配置方式** | YAML 配置 | 基于注解 | 基于注解 |
| **通配符支持** | ✅ 是 (`*`, `**`) | ❌ 否 | ❌ 否 |
| **排除支持** | ✅ 是 | ❌ 否 | ✅ 是 |
| **自定义注解** | ✅ 是 | ❌ 否 | ✅ 是 |
| **@Import 兼容性** | ✅ 是 | ✅ 是 | ❌ 否 |
| **延迟初始化** | ✅ 是 | ❌ 否 | ✅ 是 |
| **启用开关** | ✅ 是 | ❌ 否 | ❌ 否 |
| **多项目支持** | ✅ 优秀 | ⚠️ 手动 | ⚠️ 手动 |
| **维护成本** | ✅ 低 | ⚠️ 中等 | ⚠️ 中等 |
| **灵活性** | ✅ 高 | ⚠️ 中等 | ⚠️ 中等 |

### 何时使用 AutoScan？

✅ **推荐场景**：
- 企业级多模块项目
- 复杂的基础设施架构
- 需要包路径通配符匹配
- 频繁新增组件
- 希望集中管理配置

⚠️ **替代场景**：
- 简单的单模块项目 → 使用 `@ComponentScan`
- 导入特定配置类 → 使用 `@Import`
- 小团队项目 → 使用 `@ComponentScan`

### 示例对比

**使用 @ComponentScan**（每个项目手动配置）：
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

**使用 AutoScan**（一次配置，到处生效）：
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

### 🚀 未来路线图

AutoScan 正在不断演进，以提供全面的组件扫描解决方案：

#### v1.4.0 即将推出
- **🔌 插件系统** - 可扩展的扫描策略
- **📊 监控仪表板** - 可视化扫描分析

#### 长期愿景
- **🌐 Spring Cloud 集成** - 微服务优化
- **🤖 智能扫描** - AI 驱动的扫描优化
- **📱 配置可视化工具** - 图形化配置界面

**敬请期待！** 关注我们的 [GitHub 仓库](https://github.com/itrys/autoscan-spring-boot-starter) 获取最新动态。

## ✨ 核心特性

- 🚀 **自动基础包扫描** - 在基础设施项目中配置一次，对所有依赖项目生效
- 🎯 **业务包零配置** - 借助 `@SpringBootApplication` 的默认扫描机制
- 🏗️ **多层基础设施支持** - 业务项目也可以作为其他项目的基础设施
- 🔧 **非侵入式设计** - 不改变现有代码结构
- 📊 **开发者友好** - 提供详细的扫描日志便于调试
- ⚡ **轻量级** - 无额外依赖，完美兼容 Spring Boot
- 🌟 **通配符包支持** - 支持包路径单层 (`*`) 和多层 (`**`) 通配符
- 🚫 **排除扫描** - 支持从扫描中排除特定包和类
- 🎨 **自定义注解扫描** - 支持自定义组件扫描注解
- 📦 **@Import 兼容** - 支持在配置中直接导入特定类
- ⚡ **延迟初始化** - 支持 Bean 延迟初始化以提升性能
- 🔧 **启用开关** - 支持完全启用或禁用 AutoScan 组件
- 🌟 **高级过滤** - 支持基于正则表达式的包过滤，实现更灵活的扫描控制
- 🔄 **条件配置** - 支持基于环境的扫描配置

## 🚀 快速开始

### 1. 添加依赖

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

### 2. 配置基础包

在 `application.yml` 中配置需要自动扫描的基础包：

```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
  business-packages:
    - org.example.business    # Business infrastructure
  dev-mode: true             # Development mode, output detailed logs
```

### 3. 启动应用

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

启动后，控制台将输出扫描日志：

```
>>> [AutoScan] Initializing base package scanner...
>>> [AutoScan] Configured base packages: [org.example.boot]
>>> [AutoScan] Configured business packages: [org.example.business]
>>> [AutoScan] Final packages to scan: [org.example.boot, org.example.business]
>>> [AutoScan] Successfully registered 11 bean(s) from base packages.```
```
## 📚 使用场景

### 场景 1：技术基础设施项目

**定位**：提供所有业务项目依赖的核心框架能力

**配置**：
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework package
    - org.example.common      # Common components package
    - org.example.security    # Security components package
```

### 场景 2：业务基础设施项目

**定位**：基于技术基础设施，封装通用业务能力

**配置**：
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

### 场景 3：普通业务项目（最常见）

**定位**：基于技术/业务基础设施开发具体业务逻辑

**配置**：
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
    - org.example.business    # Business infrastructure
```

**注意**：无需配置 `business-packages`，因为 `@SpringBootApplication` 会自动扫描启动类所在的包！

## 🏷️ 支持的注解

### @Component 及其衍生注解

AutoScan 自动扫描 Spring 所有基于 `@Component` 派生的内置注解：

| 注解 | 包 | 说明 |
|------------|---------|-------------|
| `@Component` | `org.springframework.stereotype` | 通用组件注解 |
| `@Service` | `org.springframework.stereotype` | 服务层组件 |
| `@Repository` | `org.springframework.stereotype` | 数据访问层组件 |
| `@Controller` | `org.springframework.stereotype` | Web 控制器组件 |
| `@RestController` | `org.springframework.web.bind.annotation` | RESTful Web 控制器 |
| `@Configuration` | `org.springframework.context.annotation` | 配置类 |
| `@Bean` | `org.springframework.context.annotation` | Bean 定义方法 |

### 默认扫描行为

默认情况下，AutoScan 扫描：
- ✅ `@Component` 及其所有衍生注解
- ✅ `@Configuration` 类和 `@Bean` 方法
- ✅ 派生自 `@Component` 的自定义注解

### 自定义注解支持（v1.1.0+）

你也可以配置自定义注解进行扫描：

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

### 创建自定义注解

要创建自定义组件注解：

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

**注意**：自定义注解必须标注 `@Component`，才能被 Spring 的组件扫描机制识别。

## ⚙️ 配置详情

### 配置项说明

| 配置项 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| `auto-scan.base-packages` | List<String> | 是 | 用于扫描技术基础设施、业务基础设施等的基础包路径列表。支持通配符（`*` 单层，`**` 多层） |
| `auto-scan.business-packages` | List<String> | 否 | 业务包路径列表，仅当本项目作为其他项目的基础设施时需要。支持通配符 |
| `auto-scan.dev-mode` | boolean | 否 | 开发模式，设为 `true` 时输出详细扫描日志，默认根据 `spring.profiles.active` 自动检测 |
| `auto-scan.exclude-packages` | List<String> | 否 | 从扫描中排除的包路径列表 |
| `auto-scan.exclude-classes` | List<String> | 否 | 从扫描中排除的类全限定名列表 |
| `auto-scan.exclude-packages-regex` | List<String> | 否 | 从扫描中排除的包正则表达式列表 |
| `auto-scan.include-packages-regex` | List<String> | 否 | 包含在扫描中的包正则表达式列表 |
| `auto-scan.include-annotations` | List<String> | 否 | 包含在扫描中的注解全限定名列表 |
| `auto-scan.imports` | List<String> | 否 | 直接导入的类全限定名列表（类似 `@Import` 注解） |
| `auto-scan.lazy-initialization` | boolean | 否 | 所有扫描 Bean 的全局延迟初始化开关 |
| `auto-scan.lazy-packages` | List<String> | 否 | 需要延迟初始化 Bean 的包路径列表 |
| `auto-scan.lazy-classes` | List<String> | 否 | 需要延迟初始化 Bean 的类全限定名列表 |
| `auto-scan.enabled` | boolean | 否 | 完全启用或禁用 AutoScan 组件，默认为 `true` |

### 完整配置示例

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

## 🏗️ 架构设计

### 核心组件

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

### 扫描流程

1. **读取配置** - 从 `application.yml` 读取 `auto-scan.base-packages`、`auto-scan.business-packages`、`auto-scan.exclude-packages`、`auto-scan.exclude-classes`、`auto-scan.include-annotations`、`auto-scan.imports`、`auto-scan.lazy-initialization`、`auto-scan.lazy-packages`、`auto-scan.lazy-classes` 和 `auto-scan.enabled`
2. **检查启用状态** - 若 `auto-scan.enabled` 为 `false` 则跳过扫描
3. **解析通配符** - 将包路径中的通配符模式解析为实际包路径
4. **构建扫描列表** - 合并基础包和业务包并去重
5. **创建扫描器** - 使用 `ClassPathBeanDefinitionScanner`
6. **设置过滤器** - 添加针对 `@Component`、`@Configuration` 和自定义注解的过滤器
7. **设置排除过滤器** - 为指定的包和类添加排除过滤器
8. **执行扫描** - 扫描所有配置的包路径
9. **注册组件** - 将扫描到的组件注册到 Spring 容器
10. **处理导入** - 直接导入指定的类（类似 `@Import` 注解）
11. **处理延迟初始化** - 为指定的 Bean 设置延迟初始化

## 💡 最佳实践

### 1. 基础设施项目规划

**技术基础设施** (`org.example.boot`)：
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework
    - org.example.common      # Common utilities
    - org.example.security    # Security components
```

**业务基础设施** (`com.company.framework`)：
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Include technical infrastructure
    - org.example.core      # Business core
    - org.example.system    # System management
```

### 2. 业务项目开发

```yaml
# Just include infrastructure, minimal configuration
auto-scan:
  base-packages:
    - org.example.boot
    - org.example.core
```

### 3. 多层基础设施架构

```
Technical Infrastructure (org.example.boot)
    ↓
Business Infrastructure A (org.example.framework)
    ↓
Business Infrastructure B (org.example.platform)
    ↓
Specific Business Project (com.project.xxx)
```

每层基础设施配置自身的 `base-packages`，上层自动继承。

## 🔍 常见问题 (FAQ)

### Q1：是否会与 @ComponentScan 冲突？

**A**：不会冲突。autoscan 在 Spring 容器启动早期执行，早于 `@ComponentScan`。两者可以共存，但建议统一使用 autoscan 管理基础包扫描。

### Q2：如何排除特定包不被扫描？

**A**：支持。从 1.1.0 版本起，你可以配置 `auto-scan.exclude-packages` 来排除特定包，配置 `auto-scan.exclude-classes` 来排除特定类。

### Q3：是否支持 Spring Boot 3.x？

**A**：支持。autoscan-spring-boot-starter 1.1.0 基于 Spring Boot 3.2.0 开发，完全兼容 Spring Boot 3.x/4.x。

### Q4：如果组件无法被扫描到怎么办？

**A**：
1. 检查 `auto-scan.base-packages` 配置是否正确
2. 开启 `dev-mode: true` 查看扫描日志
3. 确认组件是否标注了 `@Component`、`@Configuration` 或其他已配置的注解
4. 检查包路径是否包含不支持的通配符模式（v1.1.0+ 支持 `*` 和 `**` 通配符）

### Q5：如何在包路径中使用通配符？

**A**：从 1.1.0 版本起，你可以在包路径中使用通配符：
- `*` - 匹配单层包（例如 `org.example.*` 匹配 `org.example.boot`、`org.example.base` 等）
- `**` - 匹配多层包（例如 `com.company.**` 匹配 `com.company` 下的所有包）

### Q6：如何配置自定义注解进行扫描？

**A**：从 1.1.0 版本起，你可以配置 `auto-scan.include-annotations` 来指定要扫描的自定义注解，例如 `com.company.annotation.CustomComponent`。

## 📊 性能说明

- **扫描时机**：在 Spring 容器启动早期执行，不影响后续启动流程
- **扫描范围**：仅扫描配置的包路径，避免全类路径扫描
- **内存占用**：仅注册所需组件，按需加载
- **缓存机制**：Spring 会缓存扫描结果，避免重复扫描

## 🤝 参与贡献

欢迎贡献代码、提交 Issue 和建议！

### 提交 Issue

- 清晰描述问题场景
- 提供复现步骤
- 附上相关配置和日志

### 提交 PR

1. Fork 本仓库
2. 创建特性分支（`git checkout -b feature/AmazingFeature`）
3. 提交更改（`git commit -m 'Add some AmazingFeature'`）
4. 推送到分支（`git push origin feature/AmazingFeature`）
5. 创建 Pull Request

## 📄 开源协议

本项目基于 [Apache License 2.0](LICENSE) 开源。

## 🙏 致谢

- [Spring Boot](https://spring.io/projects/spring-boot) - 优秀的 Java 开发框架

## 📞 联系我们

- **GitHub**: [https://github.com/itrys/autoscan-spring-boot-starter](https://github.com/itrys/autoscan-spring-boot-starter)
- **Gitee**: [https://gitee.com/itrys/autoscan-spring-boot-starter](https://gitee.com/itrys/autoscan-spring-boot-starter)
- **邮箱**: contact@itrys.org

---

**如果这个项目对你有帮助，请点个 Star ⭐ 表示支持！**
