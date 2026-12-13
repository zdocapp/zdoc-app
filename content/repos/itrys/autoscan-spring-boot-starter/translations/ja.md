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

> Spring Boot におけるパッケージ横断スキャンの課題を解決し、インフラ開発をシンプルにする軽量 Starter。

## 📖 概要

エンタープライズレベルの Spring Boot 開発では、技術インフラやビジネスインフラのパッケージ構造が固定されていることが多く（例：`org.example.boot`、`org.example.business`）、一方でビジネスプロジェクトは通常、企業独自のドメインパッケージ（例：`com.company`）を使用します。そのため、従来の `@ComponentScan` メカニズムではインフラパッケージとビジネスパッケージを同時にスキャンすることができません。

**autoscan-spring-boot-starter** は、`ApplicationContextInitializer` インターフェースを実装して Spring コンテナ起動の初期段階で設定されたベースパッケージを自動スキャンすることで、この課題を完璧に解決します。

## 🎉 v1.3.0 の新機能

### ✨ 新機能

- **🌟 高度なフィルタリング** - 正規表現ベースのパッケージフィルタリングによる、より柔軟なスキャン制御
- **🔄 条件付き設定** - 環境ベースのスキャン設定

### 📋 設定例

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

### 🔄 v1.2.0 からの移行

v1.3.0 は v1.2.0 と完全に後方互換性があります。バージョンを更新するだけで完了です：

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

既存の設定はすべて変更なしでそのまま動作し続けます。

## 🔍 代替手段との比較

### AutoScan vs @Import vs @ComponentScan

| 機能 | AutoScan | @Import | @ComponentScan |
|---------|----------|---------|----------------|
| **設定方法** | YAML 設定 | アノテーションベース | アノテーションベース |
| **ワイルドカード対応** | ✅ あり（`*`, `**`） | ❌ なし | ❌ なし |
| **除外対応** | ✅ あり | ❌ なし | ✅ あり |
| **カスタムアノテーション** | ✅ あり | ❌ なし | ✅ あり |
| **@Import 互換性** | ✅ あり | ✅ あり | ❌ なし |
| **遅延初期化** | ✅ あり | ❌ なし | ✅ あり |
| **有効化スイッチ** | ✅ あり | ❌ なし | ❌ なし |
| **マルチプロジェクト** | ✅ 優秀 | ⚠️ 手動 | ⚠️ 手動 |
| **メンテナンス性** | ✅ 低い負担 | ⚠️ 中程度 | ⚠️ 中程度 |
| **柔軟性** | ✅ 高い | ⚠️ 中程度 | ⚠️ 中程度 |

### AutoScan を使うべき場面

✅ **推奨シナリオ**：
- エンタープライズレベルのマルチモジュールプロジェクト
- 複雑なインフラストラクチャ構成
- ワイルドカードによるパッケージ一致が必要
- 新しいコンポーネントが頻繁に追加される
- 設定の一元管理を行いたい

⚠️ **代替シナリオ**：
- シンプルな単一モジュールプロジェクト → `@ComponentScan` を使用
- 特定の設定クラスをインポート → `@Import` を使用
- 小規模チームプロジェクト → `@ComponentScan` を使用

### コード例の比較

**@ComponentScan を使用する場合**（プロジェクトごとに手動設定）：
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

**AutoScan を使用する場合**（一度設定すればどこでも動作）：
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

### 🚀 今後のロードマップ

AutoScan は包括的なコンポーネントスキャンソリューションを提供するために進化を続けています：

#### v1.4.0 で登場予定
- **🔌 プラグインシステム** - 拡張可能なスキャン戦略
- **📊 モニタリングダッシュボード** - スキャン状況の可視化分析

#### 長期ビジョン
- **🌐 Spring Cloud 連携** - マイクロサービス向けの最適化
- **🤖 スマートスキャン** - AI によるスキャン最適化
- **📱 設定可視化ツール** - グラフィカルな設定インターフェース

**お楽しみに！** 最新情報は [GitHub リポジトリ](https://github.com/itrys/autoscan-spring-boot-starter) をフォローしてください。

## ✨ コア機能

- 🚀 **自動ベースパッケージスキャン** - インフラプロジェクトで一度設定すれば、すべての依存プロジェクトに適用
- 🎯 **ビジネスパッケージの設定不要** - `@SpringBootApplication` のデフォルトスキャン機構を活用
- 🏗️ **多層インフラサポート** - ビジネスプロジェクト自体も他プロジェクトのインフラとして機能可能
- 🔧 **非侵襲的設計** - 既存のコード構造を変更しない
- 📊 **開発者フレンドリー** - デバッグしやすい詳細なスキャンログを出力
- ⚡ **軽量** - 追加の依存関係がなく、Spring Boot と完全に互換
- 🌟 **ワイルドカードパッケージ対応** - パッケージパスに対して単一階層（`*`）および複数階層（`**`）のワイルドカードをサポート
- 🚫 **スキャン除外** - 特定のパッケージやクラスをスキャンから除外可能
- 🎨 **カスタムアノテーションスキャン** - コンポーネントスキャン用のカスタムアノテーションに対応
- 📦 **@Import 互換性** - 設定内で特定クラスを直接インポート可能
- ⚡ **遅延初期化** - パフォーマンス向上のための Bean 遅延初期化に対応
- 🔧 **有効化スイッチ** - AutoScan コンポーネント全体の有効/無効切り替えに対応
- 🌟 **高度なフィルタリング** - 正規表現ベースのパッケージフィルタリングによる柔軟なスキャン制御に対応
- 🔄 **条件付き設定** - 環境に応じたスキャン設定に対応

## 🚀 クイックスタート

### 1. 依存関係を追加

```xml
<dependency>
    <groupId>org.itrys</groupId>
    <artifactId>autoscan-spring-boot-starter</artifactId>
    <version>1.3.0</version>
</dependency>
```

### 2. ベースパッケージを設定

`application.yml` に自動スキャン対象のベースパッケージを設定します：

```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
  business-packages:
    - org.example.business    # Business infrastructure
  dev-mode: true             # Development mode, output detailed logs
```

### 3. アプリケーションを起動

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

起動後、コンソールにスキャンログが出力されます：

```
>>> [AutoScan] Initializing base package scanner...
>>> [AutoScan] Configured base packages: [org.example.boot]
>>> [AutoScan] Configured business packages: [org.example.business]
>>> [AutoScan] Final packages to scan: [org.example.boot, org.example.business]
>>> [AutoScan] Successfully registered 11 bean(s) from base packages.```
```
## 📚 ユースケース

### ケース 1：技術インフラプロジェクト

**位置づけ**：すべてのビジネスプロジェクトが依存するコアフレームワーク機能を提供

**設定**：
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework package
    - org.example.common      # Common components package
    - org.example.security    # Security components package
```

### ケース 2：ビジネスインフラプロジェクト

**位置づけ**：技術インフラを基盤とし、共通のビジネス機能をカプセル化

**設定**：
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

### ケース 3：通常のビジネスプロジェクト（最も一般的）

**位置づけ**：技術/ビジネスインフラ上で特定のビジネスロジックを開発

**設定**：
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Technical infrastructure
    - org.example.business    # Business infrastructure
```

**注**：`@SpringBootApplication` が起動クラスの存在するパッケージを自動的にスキャンするため、`business-packages` を設定する必要はありません！

## 🏷️ サポートされているアノテーション

### @Component とそのステレオタイプアノテーション

AutoScan は `@Component` から派生した Spring 組み込みのすべてのステレオタイプアノテーションを自動スキャンします：

| アノテーション | パッケージ | 説明 |
|------------|---------|-------------|
| `@Component` | `org.springframework.stereotype` | 汎用コンポーネントアノテーション |
| `@Service` | `org.springframework.stereotype` | サービス層コンポーネント |
| `@Repository` | `org.springframework.stereotype` | データアクセス層コンポーネント |
| `@Controller` | `org.springframework.stereotype` | Web コントローラーコンポーネント |
| `@RestController` | `org.springframework.web.bind.annotation` | RESTful Web コントローラー |
| `@Configuration` | `org.springframework.context.annotation` | 設定クラス |
| `@Bean` | `org.springframework.context.annotation` | Bean 定義メソッド |

### デフォルトのスキャン動作

デフォルトでは、AutoScan は以下をスキャンします：
- ✅ `@Component` およびそのすべてのステレオタイプアノテーション
- ✅ `@Configuration` クラスおよび `@Bean` メソッド
- ✅ `@Component` から派生したカスタムアノテーション

### カスタムアノテーションのサポート（v1.1.0+）

スキャン対象のカスタムアノテーションを設定することもできます：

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

### カスタムアノテーションの作成

カスタムコンポーネントアノテーションを作成するには：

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

**注**：カスタムアノテーションが Spring のコンポーネントスキャン機構に認識されるためには、`@Component` を付与する必要があります。

## ⚙️ 設定詳細

### 設定項目

| 設定項目 | 型 | 必須 | 説明 |
|--------|------|------|------|
| `auto-scan.base-packages` | List<String> | はい | 技術インフラやビジネスインフラなどをスキャンするためのベースパッケージパスのリスト。ワイルドカード対応（`*` は単一階層、`**` は複数階層） |
| `auto-scan.business-packages` | List<String> | いいえ | ビジネスパッケージパスのリスト。このプロジェクトが他プロジェクトのインフラとして機能する場合のみ必要。ワイルドカード対応 |
| `auto-scan.dev-mode` | boolean | いいえ | 開発モード。`true` の場合詳細なスキャンログを出力。デフォルトは `spring.profiles.active` に基づく自動判定 |
| `auto-scan.exclude-packages` | List<String> | いいえ | スキャンから除外するパッケージパスのリスト |
| `auto-scan.exclude-classes` | List<String> | いいえ | スキャンから除外する完全修飾クラス名のリスト |
| `auto-scan.exclude-packages-regex` | List<String> | いいえ | スキャンから除外するパッケージの正規表現パターンリスト |
| `auto-scan.include-packages-regex` | List<String> | いいえ | スキャンに含めるパッケージの正規表現パターンリスト |
| `auto-scan.include-annotations` | List<String> | いいえ | スキャンに含める完全修飾アノテーション名のリスト |
| `auto-scan.imports` | List<String> | いいえ | 直接インポートする完全修飾クラス名のリスト（`@Import` アノテーションと同様） |
| `auto-scan.lazy-initialization` | boolean | いいえ | スキャンされたすべての Bean に対するグローバル遅延初期化スイッチ |
| `auto-scan.lazy-packages` | List<String> | いいえ | Bean を遅延初期化すべきパッケージパスのリスト |
| `auto-scan.lazy-classes` | List<String> | いいえ | Bean を遅延初期化すべき完全修飾クラス名のリスト |
| `auto-scan.enabled` | boolean | いいえ | AutoScan コンポーネント全体を有効または無効にする。デフォルトは `true` |

### 完全な設定例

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

## 🏗️ アーキテクチャ設計

### コアコンポーネント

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

### スキャン処理フロー

1. **設定の読み込み** - `application.yml` から `auto-scan.base-packages`、`auto-scan.business-packages`、`auto-scan.exclude-packages`、`auto-scan.exclude-classes`、`auto-scan.include-annotations`、`auto-scan.imports`、`auto-scan.lazy-initialization`、`auto-scan.lazy-packages`、`auto-scan.lazy-classes`、`auto-scan.enabled` を読み込む
2. **有効状態の確認** - `auto-scan.enabled` が `false` の場合はスキャンをスキップ
3. **ワイルドカードの解決** - パッケージパス内のワイルドカードパターンを実際のパッケージパスに解決
4. **スキャンリストの構築** - ベースパッケージとビジネスパッケージを統合し、重複を除去
5. **スキャナーの作成** - `ClassPathBeanDefinitionScanner` を使用
6. **フィルターの設定** - `@Component`、`@Configuration`、およびカスタムアノテーション用のフィルターを追加
7. **除外フィルターの設定** - 指定されたパッケージおよびクラスの除外フィルターを追加
8. **スキャンの実行** - 設定されたすべてのパッケージパスをスキャン
9. **コンポーネントの登録** - スキャンされたコンポーネントを Spring コンテナに登録
10. **インポートの処理** - 指定されたクラスを直接インポート（`@Import` アノテーションと同様）
11. **遅延初期化の処理** - 指定された Bean に遅延初期化を設定

## 💡 ベストプラクティス

### 1. インフラプロジェクトの設計

**技術インフラ**（`org.example.boot`）：
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Core framework
    - org.example.common      # Common utilities
    - org.example.security    # Security components
```

**ビジネスインフラ**（`com.company.framework`）：
```yaml
auto-scan:
  base-packages:
    - org.example.boot        # Include technical infrastructure
    - org.example.core      # Business core
    - org.example.system    # System management
```

### 2. ビジネスプロジェクトの開発

```yaml
# Just include infrastructure, minimal configuration
auto-scan:
  base-packages:
    - org.example.boot
    - org.example.core
```

### 3. 多層インフラアーキテクチャ

```
Technical Infrastructure (org.example.boot)
    ↓
Business Infrastructure A (org.example.framework)
    ↓
Business Infrastructure B (org.example.platform)
    ↓
Specific Business Project (com.project.xxx)
```

各インフラ層が独自の `base-packages` を設定すると、上位層が自動的に継承します。

## 🔍 よくある質問（FAQ）

### Q1：@ComponentScan と競合しますか？

**A**：競合しません。autoscan は Spring コンテナ起動の初期段階、つまり `@ComponentScan` より先に実行されます。両者は共存可能ですが、ベースパッケージのスキャン管理には autoscan を統一的に使用することを推奨します。

### Q2：特定のパッケージをスキャンから除外するにはどうすればよいですか？

**A**：はい、可能です。バージョン 1.1.0 以降では、`auto-scan.exclude-packages` を設定して特定パッケージを除外し、`auto-scan.exclude-classes` を設定して特定クラスを除外できます。

### Q3：Spring Boot 3.x に対応していますか？

**A**：はい。autoscan-spring-boot-starter 1.1.0 は Spring Boot 3.2.0 をベースに開発されており、Spring Boot 3.x/4.x と完全に互換性があります。

### Q4：コンポーネントがスキャンされない場合はどうすればよいですか？

**A**：
1. `auto-scan.base-packages` の設定が正しいか確認する
2. `dev-mode: true` を有効にしてスキャンログを確認する
3. コンポーネントに `@Component`、`@Configuration`、または設定したその他のアノテーションが付与されているか確認する
4. パッケージパスに未対応のワイルドカードパターンが含まれていないか確認する（v1.1.0+ は `*` および `**` ワイルドカードに対応）

### Q5：パッケージパスでワイルドカードをどのように使いますか？

**A**：バージョン 1.1.0 以降、パッケージパスでワイルドカードを使用できます：
- `*` - 単一階層のパッケージに一致（例：`org.example.*` は `org.example.boot`、`org.example.base` などに一致）
- `**` - 複数階層のパッケージに一致（例：`com.company.**` は `com.company` 配下のすべてのパッケージに一致）

### Q6：スキャン用のカスタムアノテーションはどのように設定しますか？

**A**：バージョン 1.1.0 以降、`auto-scan.include-annotations` を設定して、`com.company.annotation.CustomComponent` などのカスタムアノテーションをスキャン対象に指定できます。

## 📊 パフォーマンスに関する注記

- **スキャンタイミング**：Spring コンテナ起動の初期段階で実行され、後続の起動プロセスには影響しません
- **スキャン範囲**：設定されたパッケージパスのみをスキャンし、クラスパス全体のスキャンを回避します
- **メモリ使用量**：必要なコンポーネントのみを登録し、オンデマンドでロードします
- **キャッシュ機構**：Spring がスキャン結果をキャッシュし、重複スキャンを回避します

## 🤝 コントリビュート

コントリビューション、Issue、提案を歓迎します！

### Issue の提出

- 問題が発生したシナリオを明確に説明する
- 再現手順を記載する
- 関連する設定とログを添付する

### PR の提出

1. このリポジトリをフォークする
2. フィーチャーブランチを作成する（`git checkout -b feature/AmazingFeature`）
3. 変更をコミットする（`git commit -m 'Add some AmazingFeature'`）
4. ブランチをプッシュする（`git push origin feature/AmazingFeature`）
5. Pull Request を作成する

## 📄 ライセンス

このプロジェクトは [Apache License 2.0](LICENSE) の下でライセンスされています。

## 🙏 謝辞

- [Spring Boot](https://spring.io/projects/spring-boot) - 優れた Java 開発フレームワーク

## 📞 お問い合わせ

- **GitHub**: [https://github.com/itrys/autoscan-spring-boot-starter](https://github.com/itrys/autoscan-spring-boot-starter)
- **Gitee**: [https://gitee.com/itrys/autoscan-spring-boot-starter](https://gitee.com/itrys/autoscan-spring-boot-starter)
- **メール**: contact@itrys.org

---

**このプロジェクトが役に立ったら、応援のために Star ⭐ をお願いします！**
