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

> Ein leichtgewichtiges Erweiterungs-Framework auf Basis von Spring Kafka, das das Senden und Empfangen von Nachrichten vereinfacht.

## Inhaltsverzeichnis

- [1. Einführung](#一简介)
- [2. Entwicklungsumgebung](#二开发环境)
- [3. Schnellstart](#三快速开始)
  - [3.1 Nachrichten senden](#31-发送消息)
  - [3.2 Nachrichten konsumieren](#32-消费消息)
- [4. Kernfunktionen](#四核心功能)
  - [4.1 Nachrichtentypen](#41-消息类型)
  - [4.2 Nachrichten-Annotationen](#42-消息注解)
  - [4.3 Sende-Callbacks](#43-发送回调)
  - [4.4 Generisches Senden (ObjectPublisher)](#44-泛型发送objectpublisher)
  - [4.5 Multi-Cluster & Grayscale-Routing](#45-多集群与灰度路由)
  - [4.6 Automatische Wiederholungsversuche](#46-自动重试)
- [5. Konfigurationsreferenz](#五配置参考)
  - [5.1 Cluster-Konfiguration](#51-集群配置)
  - [5.2 Producer-Laufzeitkonfiguration](#52-生产者运行时配置)
  - [5.3 Consumer-Laufzeitkonfiguration](#53-消费者运行时配置)
  - [5.4 Vollständiges Konfigurationsbeispiel](#54-完整配置示例)
- [6. Architekturbeschreibung](#六架构说明)
- [7. Build & Tests](#七构建与测试)

---

## 1. Einführung

EasyKafka ist ein Erweiterungs-Framework auf Basis von Spring Kafka; alle Funktionen des ursprünglichen Spring Kafka sind vollständig kompatibel.

**Kernziel: Das Senden und Empfangen von Nachrichten einfacher machen.**

Es löst vor allem folgende Probleme:

- **Vereinfachter Sendeablauf**: Nachrichten mit einer einzigen Codezeile senden, ohne manuell ein `ProducerRecord` erstellen zu müssen
- **Vereinfachte Consumer-Anbindung**: Consumer-Registrierung über die Annotationen `@EventHandler` + `@KafkaHandler`
- **Einheitliche Nachrichten-Retries**: Integrierte 3 Wiederholungsversuche mit exponentiellem Backoff (100ms → 5000ms), ohne manuelle Behandlung
- **Multi-Cluster-Unterstützung**: Gleichzeitige Anbindung mehrerer Kafka-Cluster in derselben Anwendung
- **Grayscale-Routing**: Automatische Unterscheidung zwischen Baseline- und Grayscale-Umgebung sowie präzises Routing der Nachrichten an den jeweiligen Cluster

---

## 2. Entwicklungsumgebung

| Abhängigkeit | Version |
|------|------|
| Java | 1.8+ |
| Maven | 3.6.3+ |
| Spring Boot | 2.4.3+ |

---

## 3. Schnellstart

### 3.1 Nachrichten senden

Vollständiges Beispiel: [EventPublisherTest](example-producer/src/test/java/io/github/open/easykafka/example/producer/EventPublisherTest.java)

**1. Abhängigkeit hinzufügen**

```xml
<dependency>
    <groupId>io.github.studeyang</groupId>
    <artifactId>easykafka-spring-boot-starter</artifactId>
    <version>${easykafka.version}</version>
</dependency>
```

**2. Kafka-Cluster konfigurieren**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send
        brokers: kafka.example.com:9092
```

**3. Nachricht definieren**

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

**4. Nachricht senden**

```java
import io.github.open.easykafka.client.EventPublisher;

OrderCreatedEvent event = new OrderCreatedEvent();
event.setOrderId("ORD-123");
event.setUserId("USER-456");

EventPublisher.publish(event);
```

---

### 3.2 Nachrichten konsumieren

Vollständiges Beispiel: [MultiMethodEventHandler](example-consumer/src/main/java/io/github/open/easykafka/example/handler/MultiMethodEventHandler.java)

**1. Abhängigkeit hinzufügen**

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

**2. Konsumlogik implementieren**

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

## 4. Kernfunktionen

### 4.1 Nachrichtentypen

EasyKafka bietet drei grundlegende Nachrichtentypen; alle Nachrichtentypen erben von `AbstractMessage`:

| Typ | Beschreibung | Anwendungsfall |
|------|------|----------|
| `Event` | Standard-Domänenereignis | Benachrichtigung über Geschäftsereignisse (Bestellung erstellt, Zahlung abgeschlossen usw.) |
| `Broadcast` | Broadcast-Nachricht | 1-zu-n-Benachrichtigung (Konfigurationsänderung, Cache-Aktualisierung usw.) |
| `DataSync` | Datensynchronisationsnachricht | Dienstübergreifende Datensynchronisation |

Das Framework füllt vor dem Senden automatisch die folgenden Felder aus:

| Feld | Beschreibung |
|------|------|
| `messageId` | Eindeutige Nachrichten-ID (UUID) |
| `messageKey` | Kafka Record Key (aus dem mit `@MessageKey` annotierten Feld) |
| `messageHeader` | Kafka Headers (aus den mit `@MessageHeader` annotierten Feldern) |
| `messageTag` | Routing-Tag (BASE / GRAY) |
| `messageService` | Name des Quelldienstes |
| `messageTopic` | Topic-Metadaten (Clustername + Topic-Name) |
| `messageCreateTime` | Erstellungszeitpunkt der Nachricht |

---

### 4.2 Nachrichten-Annotationen

#### `@Topic`

Wird auf einer Nachrichtenklasse annotiert, um den zugehörigen Kafka-Cluster und den Topic-Namen zu deklarieren.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    // ...
}
```

| Attribut | Typ | Erforderlich | Beschreibung |
|------|------|------|------|
| `cluster` | String | Ja | Logischer Clustername; muss mit `cluster` in der Konfiguration übereinstimmen |
| `name` | String | Ja | Name des Kafka-Topics |

---

#### `@MessageKey`

Wird auf einem Feld der Nachrichtenklasse annotiert, um den Wert dieses Feldes als Kafka Record Key für das Partitions-Routing der Nachricht zu verwenden.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageKey
    private String orderId;  // 同一 orderId 的消息路由到同一分区
}
```

---

#### `@MessageHeader`

Wird auf einem Feld der Nachrichtenklasse annotiert, um den Wert dieses Feldes in den Kafka Record Header zu schreiben; die Consumer-Seite kann ihn über `@Header` abrufen.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageHeader
    private String requestId;

    @MessageHeader
    private String traceId;
}
```

Header auf Consumer-Seite lesen:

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

Wird auf einer Consumer-Klasse annotiert, um diese Klasse als Kafka-Nachrichtenprozessor zu deklarieren. Intern handelt es sich um eine Kapselung von `@KafkaListener`.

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

| Attribut | Typ | Erforderlich | Standardwert | Beschreibung |
|------|------|------|--------|------|
| `cluster` | String | Ja | - | Name des konsumierten Kafka-Clusters |
| `topics` | String | Ja | - | Abonnierter Topic-Name |
| `groupId` | String | Nein | Automatisch generiert | Consumer-Group-ID, standardmäßig `{groupIdPrefix}{topics}` |
| `concurrency` | String | Nein | `"1"` | Anzahl nebenläufiger Consumer-Threads |
| `id` | String | Nein | Automatisch generiert | Listener-Container-ID |

---

### 4.3 Sende-Callbacks

`EventPublisher.publish` unterstützt die Übergabe eines Callbacks, der nach erfolgreichem oder fehlgeschlagenem Versand asynchron ausgeführt wird.

**Vollständiger Callback (MessageCallback)**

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

**Nur Erfolg beachten (SuccessCallback)**

```java
EventPublisher.publish(event, new SuccessCallback() {
    @Override
    public void onSuccess() {
        log.info("消息发送成功");
    }
});
```

**Nur Fehlschlag beachten (FailCallback)**

```java
EventPublisher.publish(event, new FailCallback() {
    @Override
    public void onFail(Exception e) {
        log.error("消息发送失败，进行告警", e);
    }
});
```

**Stapelversand**

```java
List<OrderCreatedEvent> events = buildEvents();
EventPublisher.publish(events);
```

---

### 4.4 Generisches Senden (ObjectPublisher)

Wenn ein Nachrichtenobjekt nicht von `Event` erbt oder das Topic dynamisch angegeben werden muss, verwenden Sie `ObjectPublisher`.

**Mit angegebenem Topic senden**

```java
ObjectPublisher.publish(myObject, new TopicMetadata("send", "custom-topic"));
```

**Mit vollständigen Metadaten senden**

```java
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "custom-topic")
    .messageKey("key-123")
    .messageHeader("requestId", "req-456")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(myObject, metadata);
```

**Mit Callback senden**

```java
ObjectPublisher.publish(myObject, metadata, new MessageCallback() {
    public void onSuccess() { ... }
    public void onFail(Exception e) { ... }
});
```

---

### 4.5 Multi-Cluster & Grayscale-Routing

EasyKafka unterstützt die gleichzeitige Anbindung mehrerer Kafka-Cluster in derselben Anwendung und bietet integrierte Grayscale-Routing-Funktionen.

**Multi-Cluster-Konfiguration**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: order     # 订单集群
        brokers: order-kafka.example.com:9092
      - cluster: payment   # 支付集群
        brokers: pay-kafka.example.com:9092
```

**Grayscale-Routing-Konfiguration**

Konfigurieren Sie einen Grayscale-Knoten mit `tag: gray` für den Cluster; das Framework routet automatisch entsprechend der aktuellen Umgebung:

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

> **Hinweis**: Wenn kein Grayscale-Knoten konfiguriert ist, kopiert das Framework automatisch die Baseline-Konfiguration als Grayscale-Konfiguration, ohne den normalen Start zu beeinträchtigen.

**Routing-Tag manuell angeben**

```java
// 强制路由到灰度集群
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "order-topic")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(event, metadata);
```

---

### 4.6 Automatische Wiederholungsversuche

Bei einem Sendefehler wiederholt das Framework automatisch ohne Eingriff des Geschäftscodes:

| Parameter | Wert |
|------|----|
| Maximale Wiederholungsanzahl | 3 Mal |
| Anfängliche Wartezeit | 100ms |
| Backoff-Faktor | 2x |
| Maximale Wartezeit | 5000ms |
| Wiederholungsstrategie | Exponentieller Backoff |

---

## 5. Konfigurationsreferenz

### 5.1 Cluster-Konfiguration

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send              # 逻辑集群名称（与 @Topic/@EventHandler 对应）
        brokers: 127.0.0.1:9092    # Broker 地址，多个用逗号分隔
        tag: BASE                  # 标签：BASE（默认）或 GRAY
```

| Attribut | Typ | Erforderlich | Standardwert | Beschreibung |
|------|------|------|--------|------|
| `cluster` | String | Ja | - | Logischer Cluster-Bezeichner |
| `brokers` | String | Ja | - | Liste der Broker-Adressen im Format `host:port` |
| `tag` | Tag | Nein | BASE | Umgebungs-Tag (BASE / GRAY) |

---

### 5.2 Producer-Laufzeitkonfiguration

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

| Attribut | Standardwert | Beschreibung |
|------|--------|------|
| `partitionSize` | - | Partitionsgröße beim Stapelversand |
| `async.corePoolSize` | 3 | Kern-Thread-Anzahl des asynchronen Thread-Pools |
| `async.maxPoolSize` | 5 | Maximale Thread-Anzahl des asynchronen Thread-Pools |
| `async.keepAliveSeconds` | 60 | Überlebenszeit leerlaufender Threads |
| `async.queueCapacity` | 100 | Kapazität der Aufgabenwarteschlange |
| `async.rejectedHandler` | `CallerRunsPolicy` | Ablehnungsstrategie (vollqualifizierter Klassenname) |
| `async.threadNamePrefix` | `kafka-async-producer-` | Präfix der Thread-Namen |

---

### 5.3 Consumer-Laufzeitkonfiguration

```yaml
easykafka:
  runtime:
    consumer:
      groupIdPrefix: "my-service-" # 消费者组 ID 前缀
```

| Attribut | Standardwert | Beschreibung |
|------|--------|------|
| `groupIdPrefix` | - | Präfix der automatisch generierten Group ID; endgültige Group ID = `{groupIdPrefix}{topicName}` |

---

### 5.4 Vollständiges Konfigurationsbeispiel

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

## 6. Architekturbeschreibung

### Sendeablauf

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

### Konsumablauf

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

### Modulstruktur

```
easykafka/
├── easykafka-client/             # 核心模块：生产者/消费者逻辑与注解
├── easykafka-spring-boot-starter/ # Spring Boot 自动配置入口
├── example-sdk/                  # 消息定义包（模拟真实 SDK jar）
├── example-producer/             # 生产者示例应用
└── example-consumer/             # 消费者示例应用
```

---

## 7. Build & Tests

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
