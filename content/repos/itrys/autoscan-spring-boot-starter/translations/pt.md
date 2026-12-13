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

> Um Starter leve que resolve o problema de varredura entre pacotes no Spring Boot, tornando o desenvolvimento de infraestrutura muito simples.

## 📖 Introdução

No desenvolvimento corporativo com Spring Boot, a estrutura de pacotes da infraestrutura técnica e da infraestrutura de negócios costuma ser fixa (por exemplo, `org.example.boot`, `org.example.business`), mas os projetos de negócios normalmente usam os pacotes de domínio próprios da empresa (por exemplo, `com.company`). Isso faz com que o mecanismo tradicional `@ComponentScan` não consiga escanear simultaneamente pacotes de infraestrutura e pacotes de negócios.

O **autoscan-spring-boot-starter** resolve esse problema perfeitamente implementando a interface `ApplicationContextInitializer` para escanear automaticamente os pacotes base configurados durante o estágio inicial de inicialização do contêiner Spring.

## 🎉 Novidades na v1.3.0

### ✨ Novos recursos

- **🌟 Filtragem avançada** - Filtragem de pacotes baseada em regex para um controle de varredura mais flexível
- **🔄 Configuração condicional** - Configuração de varredura baseada no ambiente

### 📋 Exemplos de configuração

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

### 🔄 Migração da v1.2.0

A v1.3.0 é totalmente compatível com versões anteriores da v1.2.0. Basta atualizar a versão:

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

Todas as configurações existentes continuarão funcionando sem nenhuma alteração.

## 🔍 Comparação com alternativas

### AutoScan vs @Import vs @ComponentScan

| Recurso | AutoScan | @Import | @ComponentScan |
|---------|----------|---------|----------------|
| **Configuração** | Configuração YAML | Baseado em anotações | Baseado em anotações |
| **Suporte a curingas** | ✅ Sim (`*`, `**`) | ❌ Não | ❌ Não |
| **Suporte a exclusão** | ✅ Sim | ❌ Não | ✅ Sim |
| **Anotação personalizada** | ✅ Sim | ❌ Não | ✅ Sim |
| **Compatibilidade com @Import** | ✅ Sim | ✅ Sim | ❌ Não |
| **Inicialização preguiçosa** | ✅ Sim | ❌ Não | ✅ Sim |
| **Interruptor de habilitação** | ✅ Sim | ❌ Não | ❌ Não |
| **Multipronto/Multiprojeto** | ✅ Excelente | ⚠️ Manual | ⚠️ Manual |
| **Manutenção** | ✅ Baixa | ⚠️ Média | ⚠️ Média |
| **Flexibilidade** | ✅ Alta | ⚠️ Média | ⚠️ Média |

### Quando usar o AutoScan?

✅ **Cenários recomendados**:
- Projetos multimódulo de nível corporativo
- Arquitetura de infraestrutura complexa
- Necessidade de correspondência de pacotes com curingas
- Adição frequente de novos componentes
- Desejo de gerenciamento centralizado de configuração

⚠️ **Cenários alternativos**:
- Projetos simples de módulo único → Use `@ComponentScan`
- Importar classes de configuração específicas → Use `@Import`
- Projetos de equipes pequenas → Use `@ComponentScan`

### Comparação de exemplos

**Usando @ComponentScan** (Configuração manual para cada projeto):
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

**Usando AutoScan** (Configure uma vez, funciona em qualquer lugar):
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

### 🚀 Roadmap futuro

O AutoScan está evoluindo para fornecer soluções abrangentes de varredura de componentes:

#### Em breve na v1.4.0
- **🔌 Sistema de plugins** - Estratégias de varredura extensíveis
- **📊 Painel de monitoramento** - Análise visual da varredura

#### Visão de longo prazo
- **🌐 Integração com Spring Cloud** - Otimização para microsserviços
- **🤖 Varredura inteligente** - Otimização de varredura com IA
- **📱 Ferramenta de visualização de configuração** - Interface gráfica de configuração

**Fique ligado!** Acompanhe nosso [repositório no GitHub](https://github.com/itrys/autoscan-spring-boot-starter) para atualizações.

## ✨ Recursos principais

- 🚀 **Varredura automática de pacotes base** - Configure uma vez em projetos de infraestrutura, válido para todos os projetos dependentes
- 🎯 **Zero configuração para pacotes de negócios** - Aproveita o mecanismo padrão de varredura de `@SpringBootApplication`
- 🏗️ **Suporte a infraestrutura multicamada** - Projetos de negócios também podem servir como infraestrutura para outros projetos
- 🔧 **Design não invasivo** - Não altera a estrutura de código existente
- 📊 **Amigável para desenvolvedores** - Fornece logs detalhados de varredura para facilitar a depuração
- ⚡ **Leve** - Sem dependências extras, perfeitamente compatível com Spring Boot
- 🌟 **Suporte a curingas de pacotes** - Suporta curingas de nível único (`*`) e multinível (`**`) para caminhos de pacotes
- 🚫 **Exclusão de varredura** - Permite excluir pacotes e classes específicos da varredura
- 🎨 **Varredura de anotações personalizadas** - Suporta anotações personalizadas para varredura de componentes
- 📦 **Compatibilidade com @Import** - Suporta importação direta de classes específicas na configuração
- ⚡ **Inicialização preguiçosa** - Suporta inicialização preguiçosa (lazy) de beans para melhor desempenho
- 🔧 **Interruptor de habilitação** - Permite ativar ou desativar completamente o componente AutoScan
- 🌟 **Filtragem avançada** - Suporta filtragem de pacotes baseada em regex para um controle de varredura mais flexível
- 🔄 **Configuração condicional** - Suporta configuração de varredura baseada no ambiente

## 🚀 Início rápido

### 1. Adicionar dependência

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

### 2. Configurar pacotes base

Configure os pacotes base a serem escaneados automaticamente em `application.yml`:

```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
  business-packages:
    - org.example.business    # Business infrastructure
  dev-mode: true             # Development mode, output detailed logs
```

### 3. Iniciar a aplicação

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

Após a inicialização, o console exibirá os logs de varredura:

```
>>> [AutoScan] Initializing base package scanner...
>>> [AutoScan] Configured base packages: [org.example.boot]
>>> [AutoScan] Configured business packages: [org.example.business]
>>> [AutoScan] Final packages to scan: [org.example.boot, org.example.business]
>>> [AutoScan] Successfully registered 11 bean(s) from base packages.```
```
## 📚 Casos de uso

### Caso 1: Projeto de infraestrutura técnica

**Posicionamento**: Fornece recursos centrais de framework dos quais todos os projetos de negócios dependem

**Configuração**:
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework package
    - org.example.common      # Common components package
    - org.example.security    # Security components package
```

### Caso 2: Projeto de infraestrutura de negócios

**Posicionamento**: Baseado na infraestrutura técnica, encapsula recursos comuns de negócios

**Configuração**:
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

### Caso 3: Projeto de negócios regular (mais comum)

**Posicionamento**: Desenvolve lógica de negócios específica sobre a infraestrutura técnica/de negócios

**Configuração**:
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
    - org.example.business    # Business infrastructure
```

**Nota**: Não é necessário configurar `business-packages`, pois `@SpringBootApplication` escaneará automaticamente o pacote onde a classe de inicialização está localizada!

## 🏷️ Anotações suportadas

### @Component e suas anotações estereótipo

O AutoScan escaneia automaticamente todas as anotações estereótipo integradas do Spring derivadas de `@Component`:

| Anotação | Pacote | Descrição |
|------------|---------|-------------|
| `@Component` | `org.springframework.stereotype` | Anotação genérica de componente |
| `@Service` | `org.springframework.stereotype` | Componente da camada de serviço |
| `@Repository` | `org.springframework.stereotype` | Componente da camada de acesso a dados |
| `@Controller` | `org.springframework.stereotype` | Componente controlador web |
| `@RestController` | `org.springframework.web.bind.annotation` | Controlador web RESTful |
| `@Configuration` | `org.springframework.context.annotation` | Classe de configuração |
| `@Bean` | `org.springframework.context.annotation` | Método de definição de bean |

### Comportamento padrão de varredura

Por padrão, o AutoScan escaneia:
- ✅ `@Component` e todas as suas anotações estereótipo
- ✅ Classes `@Configuration` e métodos `@Bean`
- ✅ Anotações personalizadas derivadas de `@Component`

### Suporte a anotações personalizadas (v1.1.0+)

Você também pode configurar anotações personalizadas para varredura:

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

### Criando anotações personalizadas

Para criar uma anotação de componente personalizada:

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

**Nota**: Anotações personalizadas devem ser anotadas com `@Component` para serem reconhecidas pelo mecanismo de varredura de componentes do Spring.

## ⚙️ Detalhes de configuração

### Itens de configuração

| Item de configuração | Tipo | Obrigatório | Descrição |
|--------|------|------|------|
| `auto-scan.base-packages` | List<String> | Sim | Lista de caminhos de pacotes base para escanear infraestrutura técnica, infraestrutura de negócios etc. Suporta curingas (`*` para nível único, `**` para multinível) |
| `auto-scan.business-packages` | List<String> | Não | Lista de caminhos de pacotes de negócios, necessária apenas quando este projeto serve como infraestrutura para outros projetos. Suporta curingas |
| `auto-scan.dev-mode` | boolean | Não | Modo de desenvolvimento; exibe logs detalhados de varredura quando definido como `true`; o padrão é detecção automática com base em `spring.profiles.active` |
| `auto-scan.exclude-packages` | List<String> | Não | Lista de caminhos de pacotes a excluir da varredura |
| `auto-scan.exclude-classes` | List<String> | Não | Lista de nomes totalmente qualificados de classes a excluir da varredura |
| `auto-scan.exclude-packages-regex` | List<String> | Não | Lista de padrões regex para pacotes a excluir da varredura |
| `auto-scan.include-packages-regex` | List<String> | Não | Lista de padrões regex para pacotes a incluir na varredura |
| `auto-scan.include-annotations` | List<String> | Não | Lista de nomes totalmente qualificados de anotações a incluir na varredura |
| `auto-scan.imports` | List<String> | Não | Lista de nomes totalmente qualificados de classes para importar diretamente (como a anotação `@Import`) |
| `auto-scan.lazy-initialization` | boolean | Não | Interruptor global de inicialização preguiçosa para todos os beans escaneados |
| `auto-scan.lazy-packages` | List<String> | Não | Lista de caminhos de pacotes cujos beans devem ser inicializados de forma preguiçosa |
| `auto-scan.lazy-classes` | List<String> | Não | Lista de nomes totalmente qualificados de classes cujos beans devem ser inicializados de forma preguiçosa |
| `auto-scan.enabled` | boolean | Não | Ativa ou desativa completamente o componente AutoScan; o padrão é `true` |

### Exemplo completo de configuração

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

## 🏗️ Design da arquitetura

### Componentes principais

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

### Processo de varredura

1. **Ler configuração** - Lê `auto-scan.base-packages`, `auto-scan.business-packages`, `auto-scan.exclude-packages`, `auto-scan.exclude-classes`, `auto-scan.include-annotations`, `auto-scan.imports`, `auto-scan.lazy-initialization`, `auto-scan.lazy-packages`, `auto-scan.lazy-classes` e `auto-scan.enabled` de `application.yml`
2. **Verificar status de habilitação** - Ignora a varredura se `auto-scan.enabled` estiver definido como `false`
3. **Resolver curingas** - Resolve padrões com curingas nos caminhos de pacotes para caminhos reais
4. **Construir lista de varredura** - Mescla pacotes base e pacotes de negócios, removendo duplicatas
5. **Criar scanner** - Usa `ClassPathBeanDefinitionScanner`
6. **Definir filtros** - Adiciona filtros para `@Component`, `@Configuration` e anotações personalizadas
7. **Definir filtros de exclusão** - Adiciona filtros de exclusão para pacotes e classes especificados
8. **Executar varredura** - Escaneia todos os caminhos de pacotes configurados
9. **Registrar componentes** - Registra os componentes escaneados no contêiner Spring
10. **Processar importações** - Importa diretamente as classes especificadas (como a anotação `@Import`)
11. **Tratar inicialização preguiçosa** - Configura inicialização preguiçosa para os beans especificados

## 💡 Boas práticas

### 1. Planejamento de projeto de infraestrutura

**Infraestrutura técnica** (`org.example.boot`):
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework
    - org.example.common      # Common utilities
    - org.example.security    # Security components
```

**Infraestrutura de negócios** (`com.company.framework`):
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Include technical infrastructure
    - org.example.core      # Business core
    - org.example.system    # System management
```

### 2. Desenvolvimento de projeto de negócios

```yaml
# Just include infrastructure, minimal configuration
auto-scan:
  base-packages:
    - org.example.boot
    - org.example.core
```

### 3. Arquitetura de infraestrutura multicamada

```
Technical Infrastructure (org.example.boot)
    ↓
Business Infrastructure A (org.example.framework)
    ↓
Business Infrastructure B (org.example.platform)
    ↓
Specific Business Project (com.project.xxx)
```

Cada camada de infraestrutura configura seus próprios `base-packages`, e as camadas superiores herdam automaticamente.

## 🔍 Perguntas frequentes (FAQ)

### P1: Há conflito com @ComponentScan?

**R**: Sem conflito. O autoscan é executado durante o estágio inicial de inicialização do contêiner Spring, antes do `@ComponentScan`. Ambos podem coexistir, mas recomenda-se usar o autoscan de forma uniforme para o gerenciamento da varredura de pacotes base.

### P2: Como excluir determinados pacotes da varredura?

**R**: Sim. A partir da versão 1.1.0, você pode configurar `auto-scan.exclude-packages` para excluir pacotes específicos e `auto-scan.exclude-classes` para excluir classes específicas.

### P3: Suporta Spring Boot 3.x?

**R**: Sim. O autoscan-spring-boot-starter 1.1.0 é desenvolvido com base no Spring Boot 3.2.0, totalmente compatível com Spring Boot 3.x/4.x.

### P4: E se os componentes não puderem ser escaneados?

**R**:
1. Verifique se a configuração `auto-scan.base-packages` está correta
2. Ative `dev-mode: true` para visualizar os logs de varredura
3. Confirme se os componentes estão anotados com `@Component`, `@Configuration` ou outras anotações configuradas
4. Verifique se os caminhos de pacotes contêm padrões de curinga não suportados (v1.1.0+ suporta curingas `*` e `**`)

### P5: Como usar curingas em caminhos de pacotes?

**R**: A partir da versão 1.1.0, você pode usar curingas em caminhos de pacotes:
- `*` - Corresponde a um único nível de pacotes (por exemplo, `org.example.*` corresponde a `org.example.boot`, `org.example.base`, etc.)
- `**` - Corresponde a múltiplos níveis de pacotes (por exemplo, `com.company.**` corresponde a todos os pacotes sob `com.company`)

### P6: Como configurar anotações personalizadas para varredura?

**R**: A partir da versão 1.1.0, você pode configurar `auto-scan.include-annotations` para especificar anotações personalizadas para varredura, como `com.company.annotation.CustomComponent`.

## 📊 Notas de desempenho

- **Momento da varredura**: Executa durante o estágio inicial de inicialização do contêiner Spring, não afeta o processo de inicialização subsequente
- **Escopo da varredura**: Escaneia apenas os caminhos de pacotes configurados, evita varredura completa do classpath
- **Uso de memória**: Registra apenas os componentes necessários, carrega sob demanda
- **Mecanismo de cache**: O Spring armazena em cache os resultados da varredura, evitando varreduras repetidas

## 🤝 Contribuir

Contribuições, issues e sugestões são bem-vindas!

### Enviando issues

- Descreva claramente o cenário do problema
- Forneça os passos para reprodução
- Anexe a configuração e os logs relevantes

### Enviando PRs

1. Faça um fork deste repositório
2. Crie uma branch de funcionalidade (`git checkout -b feature/AmazingFeature`)
3. Faça commit das alterações (`git commit -m 'Add some AmazingFeature'`)
4. Faça push da branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a [Apache License 2.0](LICENSE).

## 🙏 Agradecimentos

- [Spring Boot](https://spring.io/projects/spring-boot) - Excelente framework de desenvolvimento Java

## 📞 Fale conosco

- **GitHub**: [https://github.com/itrys/autoscan-spring-boot-starter](https://github.com/itrys/autoscan-spring-boot-starter)
- **Gitee**: [https://gitee.com/itrys/autoscan-spring-boot-starter](https://gitee.com/itrys/autoscan-spring-boot-starter)
- **E-mail**: contact@itrys.org

---

**Se este projeto ajudar você, dê uma Star ⭐ para mostrar seu apoio!**
