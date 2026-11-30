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

> A lightweight enhancement framework based on Spring Kafka that makes sending and receiving messages simpler.

## Table of Contents

- [1. Introduction](#一简介)
- [2. Development Environment](#二开发环境)
- [3. Quick Start](#三快速开始)
  - [3.1 Send Messages](#31-发送消息)
  - [3.2 Consume Messages](#32-消费消息)
- [4. Core Features](#四核心功能)
  - [4.1 Message Types](#41-消息类型)
  - [4.2 Message Annotations](#42-消息注解)
  - [4.3 Send Callbacks](#43-发送回调)
  - [4.4 Generic Sending (ObjectPublisher)](#44-泛型发送objectpublisher)
  - [4.5 Multi-Cluster & Grayscale Routing](#45-多集群与灰度路由)
  - [4.6 Automatic Retry](#46-自动重试)
- [5. Configuration Reference](#五配置参考)
  - [5.1 Cluster Configuration](#51-集群配置)
  - [5.2 Producer Runtime Configuration](#52-生产者运行时配置)
  - [5.3 Consumer Runtime Configuration](#53-消费者运行时配置)
  - [5.4 Complete Configuration Example](#54-完整配置示例)
- [6. Architecture Description](#六架构说明)
- [7. Build & Test](#七构建与测试)

---

## 1. Introduction

EasyKafka is an enhancement framework built on top of Spring Kafka, with full compatibility for all original Spring Kafka features.

**Core goal: Make sending and receiving messages simpler.**

Main problems addressed:

- **Simplified sending flow**: Send a message in one line of code without manually building `ProducerRecord`
- **Simplified consumer integration**: Complete consumer registration using `@EventHandler` + `@KafkaHandler` annotations
- **Unified message retry**: Built-in 3 retries with an exponential backoff strategy (100ms → 5000ms), no manual handling needed
- **Multi-cluster support**: Connect to multiple Kafka clusters simultaneously within the same application
- **Grayscale routing**: Automatically distinguish baseline/grayscale environments and route messages accurately to the corresponding cluster

---

## 2. Development Environment

| Dependency | Version |
|------|------|
| Java | 1.8+ |
| Maven | 3.6.3+ |
| Spring Boot | 2.4.3+ |

---

## 3. Quick Start

### 3.1 Send Messages

Complete example: [EventPublisherTest](example-producer/src/test/java/io/github/open/easykafka/example/producer/EventPublisherTest.java)

**1. Add Dependency**

```xml
<dependency>
    <groupId>io.github.studeyang</groupId>
    <artifactId>easykafka-spring-boot-starter</artifactId>
    <version>${easykafka.version}</version>
</dependency>
```

**2. Configure Kafka Cluster**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send
        brokers: kafka.example.com:9092
```

**3. Define Message**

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

**4. Send Message**

```java
import io.github.open.easykafka.client.EventPublisher;

OrderCreatedEvent event = new OrderCreatedEvent();
event.setOrderId("ORD-123");
event.setUserId("USER-456");

EventPublisher.publish(event);
```

---

### 3.2 Consume Messages

Complete example: [MultiMethodEventHandler](example-consumer/src/main/java/io/github/open/easykafka/example/handler/MultiMethodEventHandler.java)

**1. Add Dependency**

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

**2. Implement Consumption Logic**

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

## 4. Core Features

### 4.1 Message Types

EasyKafka provides three basic message types, all of which inherit from `AbstractMessage`:

| Type | Description | Use Case |
|------|------|----------|
| `Event` | Standard domain event | Business event notifications (order created, payment completed, etc.) |
| `Broadcast` | Broadcast message | One-to-many notifications (configuration changes, cache refresh, etc.) |
| `DataSync` | Data sync message | Cross-service data synchronization |

The framework automatically populates the following fields before sending:

| Field | Description |
|------|------|
| `messageId` | Unique message ID (UUID) |
| `messageKey` | Kafka Record Key (from the `@MessageKey` annotated field) |
| `messageHeader` | Kafka Headers (from `@MessageHeader` annotated fields) |
| `messageTag` | Routing tag (BASE / GRAY) |
| `messageService` | Source service name |
| `messageTopic` | Topic metadata (cluster name + topic name) |
| `messageCreateTime` | Message creation time |

---

### 4.2 Message Annotations

#### `@Topic`

Annotated on a message class to declare the Kafka cluster and topic name the message belongs to.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    // ...
}
```

| Attribute | Type | Required | Description |
|------|------|------|------|
| `cluster` | String | Yes | Logical cluster name, must match `cluster` in configuration |
| `name` | String | Yes | Kafka Topic name |

---

#### `@MessageKey`

Annotated on a field of a message class to use that field's value as the Kafka Record Key for message partition routing.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageKey
    private String orderId;  // 同一 orderId 的消息路由到同一分区
}
```

---

#### `@MessageHeader`

Annotated on a field of a message class to write that field's value into the Kafka Record Header; the consumer side can retrieve it via `@Header`.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageHeader
    private String requestId;

    @MessageHeader
    private String traceId;
}
```

Reading Headers on the consumer side:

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

Annotated on a consumer class to declare it as a Kafka message handler. Under the hood, it wraps `@KafkaListener`.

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

| Attribute | Type | Required | Default | Description |
|------|------|------|--------|------|
| `cluster` | String | Yes | - | Kafka cluster name to consume from |
| `topics` | String | Yes | - | Subscribed Topic name |
| `groupId` | String | No | Auto-generated | Consumer group ID, defaults to `{groupIdPrefix}{topics}` |
| `concurrency` | String | No | `"1"` | Number of concurrent consumer threads |
| `id` | String | No | Auto-generated | Listener container ID |

---

### 4.3 Send Callbacks

`EventPublisher.publish` supports passing a callback to execute asynchronously after sending succeeds or fails.

**Full Callback (MessageCallback)**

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

**Success Only (SuccessCallback)**

```java
EventPublisher.publish(event, new SuccessCallback() {
    @Override
    public void onSuccess() {
        log.info("消息发送成功");
    }
});
```

**Failure Only (FailCallback)**

```java
EventPublisher.publish(event, new FailCallback() {
    @Override
    public void onFail(Exception e) {
        log.error("消息发送失败，进行告警", e);
    }
});
```

**Batch Sending**

```java
List<OrderCreatedEvent> events = buildEvents();
EventPublisher.publish(events);
```

---

### 4.4 Generic Sending (ObjectPublisher)

Use `ObjectPublisher` when the message object does not inherit from `Event` or when you need to specify the Topic dynamically.

**Send with Specified Topic**

```java
ObjectPublisher.publish(myObject, new TopicMetadata("send", "custom-topic"));
```

**Send with Full Metadata**

```java
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "custom-topic")
    .messageKey("key-123")
    .messageHeader("requestId", "req-456")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(myObject, metadata);
```

**Send with Callback**

```java
ObjectPublisher.publish(myObject, metadata, new MessageCallback() {
    public void onSuccess() { ... }
    public void onFail(Exception e) { ... }
});
```

---

### 4.5 Multi-Cluster & Grayscale Routing

EasyKafka supports connecting to multiple Kafka clusters simultaneously in the same application and includes built-in grayscale routing capabilities.

**Multi-Cluster Configuration**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: order     # 订单集群
        brokers: order-kafka.example.com:9092
      - cluster: payment   # 支付集群
        brokers: pay-kafka.example.com:9092
```

**Grayscale Routing Configuration**

Configure a grayscale node with `tag: gray` for the cluster, and the framework will automatically route according to the current environment:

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

> **Tip**: If no grayscale node is configured, the framework will automatically copy the baseline configuration as the grayscale configuration without affecting normal startup.

**Manually Specify Routing Tag**

```java
// 强制路由到灰度集群
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "order-topic")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(event, metadata);
```

---

### 4.6 Automatic Retry

When sending fails, the framework automatically retries without business code intervention:

| Parameter | Value |
|------|----|
| Max retries | 3 times |
| Initial wait time | 100ms |
| Backoff multiplier | 2x |
| Max wait time | 5000ms |
| Retry policy | Exponential backoff |

---

## 5. Configuration Reference

### 5.1 Cluster Configuration

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send              # 逻辑集群名称（与 @Topic/@EventHandler 对应）
        brokers: 127.0.0.1:9092    # Broker 地址，多个用逗号分隔
        tag: BASE                  # 标签：BASE（默认）或 GRAY
```

| Attribute | Type | Required | Default | Description |
|------|------|------|--------|------|
| `cluster` | String | Yes | - | Logical cluster identifier |
| `brokers` | String | Yes | - | Broker address list in `host:port` format |
| `tag` | Tag | No | BASE | Environment tag (BASE / GRAY) |

---

### 5.2 Producer Runtime Configuration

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

| Attribute | Default | Description |
|------|--------|------|
| `partitionSize` | - | Partition size during batch sending |
| `async.corePoolSize` | 3 | Core thread count of async thread pool |
| `async.maxPoolSize` | 5 | Max thread count of async thread pool |
| `async.keepAliveSeconds` | 60 | Idle thread keep-alive time |
| `async.queueCapacity` | 100 | Task queue capacity |
| `async.rejectedHandler` | `CallerRunsPolicy` | Rejection policy (fully qualified class name) |
| `async.threadNamePrefix` | `kafka-async-producer-` | Thread name prefix |

---

### 5.3 Consumer Runtime Configuration

```yaml
easykafka:
  runtime:
    consumer:
      groupIdPrefix: "my-service-" # 消费者组 ID 前缀
```

| Attribute | Default | Description |
|------|--------|------|
| `groupIdPrefix` | - | Prefix for auto-generated Group ID, final Group ID = `{groupIdPrefix}{topicName}` |

---

### 5.4 Complete Configuration Example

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

## 6. Architecture Description

### Sending Flow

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

### Consumption Flow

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

### Module Structure

```
easykafka/
├── easykafka-client/             # 核心模块：生产者/消费者逻辑与注解
├── easykafka-spring-boot-starter/ # Spring Boot 自动配置入口
├── example-sdk/                  # 消息定义包（模拟真实 SDK jar）
├── example-producer/             # 生产者示例应用
└── example-consumer/             # 消费者示例应用
```

---

## 7. Build & Test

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
