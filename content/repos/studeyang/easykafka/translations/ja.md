<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/studeyang/easykafka">Deutsch</a> |
  <a href="https://zdoc.app/en/studeyang/easykafka">English</a> |
  <a href="https://zdoc.app/es/studeyang/easykafka">Español</a> |
  <a href="https://zdoc.app/fr/studeyang/easykafka">français</a> |
  <a href="https://zdoc.app/ja/studeyang/easykafka">日本語</a> |
  <a href="https://zdoc.app/ko/studeyang/easykafka">한국어</a> |
  <a href="https://zdoc.app/pt/studeyang/easykafka">Português</a> |
  <a href="https://zdoc.app/ru/studeyang/easykafka">Русский</a> |
  <a href="https://zdoc.app/zh/studeyang/easykafka">中文</a>
</p>

# EasyKafka

> Spring Kafka をベースにした軽量な拡張フレームワークで、メッセージの送受信をよりシンプルにします。

## 目次

- [1. 概要](#一简介)
- [2. 開発環境](#二开发环境)
- [3. クイックスタート](#三快速开始)
  - [3.1 メッセージの送信](#31-发送消息)
  - [3.2 メッセージの消費](#32-消费消息)
- [4. コア機能](#四核心功能)
  - [4.1 メッセージタイプ](#41-消息类型)
  - [4.2 メッセージアノテーション](#42-消息注解)
  - [4.3 送信コールバック](#43-发送回调)
  - [4.4 汎用送信（ObjectPublisher）](#44-泛型发送objectpublisher)
  - [4.5 マルチクラスターとグレイスケールルーティング](#45-多集群与灰度路由)
  - [4.6 自動リトライ](#46-自动重试)
- [5. 設定リファレンス](#五配置参考)
  - [5.1 クラスター設定](#51-集群配置)
  - [5.2 プロデューサーランタイム設定](#52-生产者运行时配置)
  - [5.3 コンシューマーランタイム設定](#53-消费者运行时配置)
  - [5.4 完全な設定例](#54-完整配置示例)
- [6. アーキテクチャ説明](#六架构说明)
- [7. ビルドとテスト](#七构建与测试)

---

## 1. 概要

EasyKafka は Spring Kafka をベースにした拡張フレームワークであり、元の Spring Kafka のすべての機能と完全に互換性があります。

**コア目標：メッセージの送受信をよりシンプルにすること。**

主に以下の課題を解決します：

- **送信フローの簡素化**：手動で `ProducerRecord` を構築することなく、1行のコードでメッセージを送信
- **コンシューマー連携の簡素化**：`@EventHandler` + `@KafkaHandler` アノテーションのみでコンシューマー登録を完了
- **統一されたメッセージリトライ**：指数バックオフ戦略（100ms → 5000ms）による3回のリトライを内蔵し、手動処理が不要
- **マルチクラスター対応**：同一アプリケーション内で複数の Kafka クラスターに同時接続
- **グレイスケールルーティング**：ベースライン環境とグレイスケール環境を自動判別し、対応するクラスターへメッセージを正確にルーティング

---

## 2. 開発環境

| 依存関係 | バージョン |
|------|------|
| Java | 1.8+ |
| Maven | 3.6.3+ |
| Spring Boot | 2.4.3+ |

---

## 3. クイックスタート

### 3.1 メッセージの送信

完全なサンプル：[EventPublisherTest](example-producer/src/test/java/io/github/open/easykafka/example/producer/EventPublisherTest.java)

**1. 依存関係の導入**

```xml
<dependency>
    <groupId>io.github.studeyang</groupId>
    <artifactId>easykafka-spring-boot-starter</artifactId>
    <version>${easykafka.version}</version>
</dependency>
```

**2. Kafka クラスターの設定**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send
        brokers: kafka.example.com:9092
```

**3. メッセージの定義**

```java
import io.github.open.easykafka.client.annotation.Topic;
import io.github.open.easykafka.client.message.Event;

@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    private String orderId;
    private String userId;
    // getter/setter ...
}
```

**4. メッセージの送信**

```java
import io.github.open.easykafka.client.EventPublisher;

OrderCreatedEvent event = new OrderCreatedEvent();
event.setOrderId("ORD-123");
event.setUserId("USER-456");

EventPublisher.publish(event);
```

---

### 3.2 メッセージの消費

完全なサンプル：[MultiMethodEventHandler](example-consumer/src/main/java/io/github/open/easykafka/example/handler/MultiMethodEventHandler.java)

**1. 依存関係の導入**

```xml
<!-- easykafka -->
<dependency>
    <groupId>io.github.studeyang</groupId>
    <artifactId>easykafka-spring-boot-starter</artifactId>
    <version>${easykafka.version}</version>
</dependency>

<!-- 消息定义包（与生产者共享） -->
<dependency>
    <groupId>io.github.studeyang</groupId>
    <artifactId>example-sdk</artifactId>
    <version>${sdk.version}</version>
</dependency>
```

**2. 消費ロジックの実装**

```java
import io.github.open.easykafka.client.annotation.EventHandler;
import org.springframework.kafka.annotation.KafkaHandler;
import org.springframework.stereotype.Service;

@Service
@EventHandler(cluster = "send", topics = "order-topic")
public class OrderEventHandler {

    @KafkaHandler
    public void handle(OrderCreatedEvent event) {
        System.out.println("收到订单创建事件: " + event.getOrderId());
    }
}
```

---

## 4. コア機能

### 4.1 メッセージタイプ

EasyKafka は3種類の基本メッセージタイプを提供しており、すべてのメッセージタイプは `AbstractMessage` を継承しています：

| タイプ | 説明 | 使用シナリオ |
|------|------|----------|
| `Event` | 標準ドメインイベント | ビジネスイベント通知（注文作成、支払い完了など） |
| `Broadcast` | ブロードキャストメッセージ | 1対多通知（設定変更、キャッシュ更新など） |
| `DataSync` | データ同期メッセージ | サービス間のデータ同期 |

フレームワークは送信前に以下のフィールドを自動設定します：

| フィールド | 説明 |
|------|------|
| `messageId` | 一意のメッセージ ID（UUID） |
| `messageKey` | Kafka Record Key（`@MessageKey` アノテーション付きフィールドから取得） |
| `messageHeader` | Kafka Headers（`@MessageHeader` アノテーション付きフィールドから取得） |
| `messageTag` | ルーティングタグ（BASE / GRAY） |
| `messageService` | 送信元サービス名 |
| `messageTopic` | Topic メタデータ（クラスター名 + Topic 名） |
| `messageCreateTime` | メッセージ作成時刻 |

---

### 4.2 メッセージアノテーション

#### `@Topic`

メッセージクラスに付与し、メッセージが属する Kafka クラスターと Topic 名を宣言します。

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    // ...
}
```

| 属性 | 型 | 必須 | 説明 |
|------|------|------|------|
| `cluster` | String | はい | 論理クラスター名。設定内の `cluster` と一致させる必要があります |
| `name` | String | はい | Kafka Topic 名 |

---

#### `@MessageKey`

メッセージクラスのフィールドに付与し、そのフィールドの値をメッセージのパーティションルーティング用の Kafka Record Key として使用します。

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageKey
    private String orderId;  // 同一 orderId 的消息路由到同一分区
}
```

---

#### `@MessageHeader`

メッセージクラスのフィールドに付与し、そのフィールドの値を Kafka Record Header に書き込みます。コンシューマー側は `@Header` で取得できます。

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageHeader
    private String requestId;

    @MessageHeader
    private String traceId;
}
```

コンシューマー側での Header 読み取り：

```java
@KafkaHandler
public void handle(OrderCreatedEvent event,
                   @Header(value = "requestId", required = false) String requestId,
                   @Header(value = "traceId", required = false) String traceId) {
    log.info("requestId={}, traceId={}", requestId, traceId);
}
```

---

#### `@EventHandler`

コンシューマークラスに付与し、そのクラスを Kafka メッセージハンドラーとして宣言します。内部的には `@KafkaListener` のラッパーです。

```java
@Service
@EventHandler(
    cluster = "send",
    topics = "order-topic",
    concurrency = "3"
)
public class OrderEventHandler {

    @KafkaHandler
    public void handleCreated(OrderCreatedEvent event) { ... }

    @KafkaHandler
    public void handleCancelled(OrderCancelledEvent event) { ... }
}
```

| 属性 | 型 | 必須 | デフォルト値 | 説明 |
|------|------|------|--------|------|
| `cluster` | String | はい | - | 消費する Kafka クラスター名 |
| `topics` | String | はい | - | 購読する Topic 名 |
| `groupId` | String | いいえ | 自動生成 | コンシューマーグループ ID。デフォルトは `{groupIdPrefix}{topics}` |
| `concurrency` | String | いいえ | `"1"` | 並列消費スレッド数 |
| `id` | String | いいえ | 自動生成 | Listener コンテナ ID |

---

### 4.3 送信コールバック

`EventPublisher.publish` はコールバックの受け渡しをサポートしており、送信成功／失敗後に非同期で実行されます。

**完全コールバック（MessageCallback）**

```java
EventPublisher.publish(event, new MessageCallback() {
    @Override
    public void onSuccess() {
        log.info("消息发送成功");
    }

    @Override
    public void onFail(Exception e) {
        log.error("消息发送失败", e);
        // 可在此处做补偿操作
    }
});
```

**成功時のみ（SuccessCallback）**

```java
EventPublisher.publish(event, new SuccessCallback() {
    @Override
    public void onSuccess() {
        log.info("消息发送成功");
    }
});
```

**失敗時のみ（FailCallback）**

```java
EventPublisher.publish(event, new FailCallback() {
    @Override
    public void onFail(Exception e) {
        log.error("消息发送失败，进行告警", e);
    }
});
```

**一括送信**

```java
List<OrderCreatedEvent> events = buildEvents();
EventPublisher.publish(events);
```

---

### 4.4 汎用送信（ObjectPublisher）

メッセージオブジェクトが `Event` を継承していない場合や、Topic を動的に指定する必要がある場合は `ObjectPublisher` を使用します。

**Topic を指定して送信**

```java
ObjectPublisher.publish(myObject, new TopicMetadata("send", "custom-topic"));
```

**完全なメタデータを使用して送信**

```java
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "custom-topic")
    .messageKey("key-123")
    .messageHeader("requestId", "req-456")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(myObject, metadata);
```

**コールバック付きで送信**

```java
ObjectPublisher.publish(myObject, metadata, new MessageCallback() {
    public void onSuccess() { ... }
    public void onFail(Exception e) { ... }
});
```

---

### 4.5 マルチクラスターとグレイスケールルーティング

EasyKafka は同一アプリケーション内で複数の Kafka クラスターへの同時接続をサポートし、グレイスケールルーティング機能を内蔵しています。

**マルチクラスター設定**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: order     # 订单集群
        brokers: order-kafka.example.com:9092
      - cluster: payment   # 支付集群
        brokers: pay-kafka.example.com:9092
```

**グレイスケールルーティング設定**

クラスターに `tag: gray` のグレイスケールノードを設定すると、フレームワークは現在の環境に応じて自動的にルーティングします：

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send
        brokers: kafka-prod.example.com:9092       # 基线环境
      - cluster: send
        brokers: kafka-gray.example.com:9092
        tag: gray                                   # 灰度环境
```

> **ヒント**：グレイスケールノードが設定されていない場合、フレームワークはベースライン設定を自動的に複製してグレイスケール設定として使用するため、通常の起動には影響しません。

**ルーティングタグを手動指定**

```java
// 强制路由到灰度集群
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "order-topic")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(event, metadata);
```

---

### 4.6 自動リトライ

送信に失敗した場合、業務コードの介入なしでフレームワークが自動的にリトライします：

| パラメータ | 値 |
|------|----|
| 最大リトライ回数 | 3 回 |
| 初回待機時間 | 100ms |
| バックオフ倍率 | 2x |
| 最大待機時間 | 5000ms |
| リトライ戦略 | 指数バックオフ |

---

## 5. 設定リファレンス

### 5.1 クラスター設定

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send              # 逻辑集群名称（与 @Topic/@EventHandler 对应）
        brokers: 127.0.0.1:9092    # Broker 地址，多个用逗号分隔
        tag: BASE                  # 标签：BASE（默认）或 GRAY
```

| 属性 | 型 | 必須 | デフォルト値 | 説明 |
|------|------|------|--------|------|
| `cluster` | String | はい | - | 論理クラスター識別子 |
| `brokers` | String | はい | - | Broker アドレス一覧（`host:port` 形式） |
| `tag` | Tag | いいえ | BASE | 環境タグ（BASE / GRAY） |

---

### 5.2 プロデューサーランタイム設定

```yaml
easykafka:
  runtime:
    producer:
      partitionSize: 500           # 批量发送时的分区大小
      async:
        corePoolSize: 3            # 核心线程数
        maxPoolSize: 5             # 最大线程数
        keepAliveSeconds: 60       # 空闲线程存活时间（秒）
        queueCapacity: 100         # 队列容量
        rejectedHandler: java.util.concurrent.ThreadPoolExecutor.CallerRunsPolicy
        threadNamePrefix: kafka-async-producer-
```

| 属性 | デフォルト値 | 説明 |
|------|--------|------|
| `partitionSize` | - | 一括送信時のパーティションサイズ |
| `async.corePoolSize` | 3 | 非同期スレッドプールのコアスレッド数 |
| `async.maxPoolSize` | 5 | 非同期スレッドプールの最大スレッド数 |
| `async.keepAliveSeconds` | 60 | アイドルスレッドの生存時間 |
| `async.queueCapacity` | 100 | タスクキューの容量 |
| `async.rejectedHandler` | `CallerRunsPolicy` | 拒否ポリシー（完全修飾クラス名） |
| `async.threadNamePrefix` | `kafka-async-producer-` | スレッド名のプレフィックス |

---

### 5.3 コンシューマーランタイム設定

```yaml
easykafka:
  runtime:
    consumer:
      groupIdPrefix: "my-service-" # 消费者组 ID 前缀
```

| 属性 | デフォルト値 | 説明 |
|------|--------|------|
| `groupIdPrefix` | - | 自動生成される Group ID のプレフィックス。最終的な Group ID = `{groupIdPrefix}{topicName}` |

---

### 5.4 完全な設定例

```yaml
spring:
  application:
    name: order-service

easykafka:
  init:
    kafkaCluster:
      - cluster: order
        brokers: order-kafka.example.com:9092
        tag: BASE
      - cluster: order
        brokers: order-kafka-gray.example.com:9092
        tag: GRAY
      - cluster: payment
        brokers: pay-kafka.example.com:9092
    producer:
      - beanName: orderProducer
        config:
          retries: 3
          batch.size: 32768
          linger.ms: 5
          acks: all
    consumer:
      - beanName: paymentConsumer
        cluster: payment
        config:
          session.timeout.ms: 30000

  runtime:
    producer:
      partitionSize: 1000
      async:
        corePoolSize: 5
        maxPoolSize: 10
        keepAliveSeconds: 120
        queueCapacity: 500
    consumer:
      groupIdPrefix: "order-service-"
```

---

## 6. アーキテクチャ説明

### 送信フロー

```
EventPublisher.publish(event)
    │
    ▼
DefaultMessagePublisher（异步线程池）
    │
    ▼
SendMessageConverter（Event → SendMessage）
    │
    ▼
Sender 责任链（装饰器模式）
    ├── ReportableSender（记录发送结果日志）
    ├── RetryableSender（失败重试，最多 3 次，指数退避）
    └── ProducerSender（构建 ProducerRecord，调用 Kafka）
    │
    ▼
ProducerContainer.getProducer(cluster, tag)
    │
    ▼
StringKafkaProducer → Kafka Broker
    │
    ▼
MessageCallback.onSuccess() / onFail()
```

### 消費フロー

```
Kafka Broker
    │
    ▼
@EventHandler（标注在消费者类上）
    │
    ▼
EventHandlerAnnotationBeanPostProcessor
（发现 Handler，注册元数据到 ListenerContainer）
    │
    ▼
KafkaListenerContainerFactoryRegistrar
（为每个集群创建 ConcurrentKafkaListenerContainerFactory
  命名规则：{cluster}KafkaListenerContainerFactory
  AckMode：RECORD，自定义反序列化器）
    │
    ▼
@KafkaHandler 方法（根据消息类型自动路由到对应方法）
```

### モジュール構成

```
easykafka/
├── easykafka-client/             # 核心模块：生产者/消费者逻辑与注解
├── easykafka-spring-boot-starter/ # Spring Boot 自动配置入口
├── example-sdk/                  # 消息定义包（模拟真实 SDK jar）
├── example-producer/             # 生产者示例应用
└── example-consumer/             # 消费者示例应用
```

---

## 7. ビルドとテスト

```bash
# 构建所有模块
mvn clean install

# 运行所有测试
mvn clean test

# 运行指定模块的测试
mvn clean test -f easykafka-client/pom.xml

# 运行指定测试类
mvn test -Dtest=JsonUtilsTest

# 运行指定测试方法
mvn test -Dtest=JsonUtilsTest#someMethod

# 打包（CI 环境使用）
mvn -B package --file pom.xml
```
