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

> Un framework d'amélioration léger basé sur Spring Kafka qui simplifie l'envoi et la réception de messages.

## Table des matières

- [1. Introduction](#一简介)
- [2. Environnement de développement](#二开发环境)
- [3. Démarrage rapide](#三快速开始)
  - [3.1 Envoyer des messages](#31-发送消息)
  - [3.2 Consommer des messages](#32-消费消息)
- [4. Fonctionnalités principales](#四核心功能)
  - [4.1 Types de messages](#41-消息类型)
  - [4.2 Annotations de messages](#42-消息注解)
  - [4.3 Callbacks d'envoi](#43-发送回调)
  - [4.4 Envoi générique (ObjectPublisher)](#44-泛型发送objectpublisher)
  - [4.5 Multi-cluster et routage canary (Grayscale)](#45-多集群与灰度路由)
  - [4.6 Réessai automatique](#46-自动重试)
- [5. Référence de configuration](#五配置参考)
  - [5.1 Configuration des clusters](#51-集群配置)
  - [5.2 Configuration d'exécution du producteur](#52-生产者运行时配置)
  - [5.3 Configuration d'exécution du consommateur](#53-消费者运行时配置)
  - [5.4 Exemple de configuration complète](#54-完整配置示例)
- [6. Description de l'architecture](#六架构说明)
- [7. Build et tests](#七构建与测试)

---

## 1. Introduction

EasyKafka est un framework d'amélioration basé sur Spring Kafka ; toutes les fonctionnalités d'origine de Spring Kafka sont entièrement compatibles.

**Objectif principal : simplifier l'envoi et la réception de messages.**

Il résout principalement les problèmes suivants :

- **Flux d'envoi simplifié** : envoyez un message en une ligne de code, sans construire manuellement de `ProducerRecord`
- **Intégration de consommation simplifiée** : enregistrez les consommateurs via les annotations `@EventHandler` + `@KafkaHandler`
- **Réessai unifié des messages** : 3 tentatives intégrées avec stratégie de backoff exponentiel (100ms → 5000ms), sans gestion manuelle
- **Support multi-cluster** : connectez-vous simultanément à plusieurs clusters Kafka dans la même application
- **Routage canary (Grayscale)** : distingue automatiquement les environnements baseline/grayscale et route précisément les messages vers le cluster correspondant

---

## 2. Environnement de développement

| Dépendance | Version |
|------|------|
| Java | 1.8+ |
| Maven | 3.6.3+ |
| Spring Boot | 2.4.3+ |

---

## 3. Démarrage rapide

### 3.1 Envoyer des messages

Exemple complet : [EventPublisherTest](example-producer/src/test/java/io/github/open/easykafka/example/producer/EventPublisherTest.java)

**1. Ajouter la dépendance**

```xml
<dependency>
    <groupId>io.github.studeyang</groupId>
    <artifactId>easykafka-spring-boot-starter</artifactId>
    <version>${easykafka.version}</version>
</dependency>
```

**2. Configurer le cluster Kafka**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send
        brokers: kafka.example.com:9092
```

**3. Définir le message**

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

**4. Envoyer le message**

```java
import io.github.open.easykafka.client.EventPublisher;

OrderCreatedEvent event = new OrderCreatedEvent();
event.setOrderId("ORD-123");
event.setUserId("USER-456");

EventPublisher.publish(event);
```

---

### 3.2 Consommer des messages

Exemple complet : [MultiMethodEventHandler](example-consumer/src/main/java/io/github/open/easykafka/example/handler/MultiMethodEventHandler.java)

**1. Ajouter la dépendance**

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

**2. Implémenter la logique de consommation**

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

## 4. Fonctionnalités principales

### 4.1 Types de messages

EasyKafka fournit trois types de messages de base, tous héritant de `AbstractMessage` :

| Type | Description | Cas d'usage |
|------|------|----------|
| `Event` | Événement de domaine standard | Notifications d'événements métier (création de commande, paiement terminé, etc.) |
| `Broadcast` | Message de diffusion | Notifications un-à-plusieurs (changement de configuration, rafraîchissement de cache, etc.) |
| `DataSync` | Message de synchronisation de données | Synchronisation de données inter-services |

Le framework remplit automatiquement les champs suivants avant l'envoi :

| Champ | Description |
|------|------|
| `messageId` | ID unique de message (UUID) |
| `messageKey` | Kafka Record Key (issu du champ annoté `@MessageKey`) |
| `messageHeader` | Kafka Headers (issu des champs annotés `@MessageHeader`) |
| `messageTag` | Tag de routage (BASE / GRAY) |
| `messageService` | Nom du service source |
| `messageTopic` | Métadonnées du Topic (nom de cluster + nom de Topic) |
| `messageCreateTime` | Heure de création du message |

---

### 4.2 Annotations de messages

#### `@Topic`

Annotée sur une classe de message pour déclarer le cluster Kafka et le nom du Topic auxquels le message appartient.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    // ...
}
```

| Attribut | Type | Obligatoire | Description |
|------|------|------|------|
| `cluster` | String | Oui | Nom logique du cluster, doit correspondre à `cluster` dans la configuration |
| `name` | String | Oui | Nom du Topic Kafka |

---

#### `@MessageKey`

Annotée sur un champ de la classe de message pour utiliser la valeur de ce champ comme Kafka Record Key pour le routage des partitions de messages.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageKey
    private String orderId;  // 同一 orderId 的消息路由到同一分区
}
```

---

#### `@MessageHeader`

Annotée sur un champ de la classe de message pour écrire la valeur de ce champ dans le Kafka Record Header ; le consommateur peut la récupérer via `@Header`.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageHeader
    private String requestId;

    @MessageHeader
    private String traceId;
}
```

Lire le Header côté consommateur :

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

Annotée sur une classe consommatrice pour la déclarer comme processeur de messages Kafka. Il s'agit sous le capot d'une encapsulation de `@KafkaListener`.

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

| Attribut | Type | Obligatoire | Valeur par défaut | Description |
|------|------|------|--------|------|
| `cluster` | String | Oui | - | Nom du cluster Kafka consommé |
| `topics` | String | Oui | - | Nom du Topic abonné |
| `groupId` | String | Non | Généré automatiquement | ID du groupe de consommateurs, par défaut `{groupIdPrefix}{topics}` |
| `concurrency` | String | Non | `"1"` | Nombre de threads de consommation concurrente |
| `id` | String | Non | Généré automatiquement | ID du conteneur Listener |

---

### 4.3 Callbacks d'envoi

`EventPublisher.publish` prend en charge le passage d'un callback exécuté de manière asynchrone après succès ou échec de l'envoi.

**Callback complet (MessageCallback)**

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

**Succès uniquement (SuccessCallback)**

```java
EventPublisher.publish(event, new SuccessCallback() {
    @Override
    public void onSuccess() {
        log.info("消息发送成功");
    }
});
```

**Échec uniquement (FailCallback)**

```java
EventPublisher.publish(event, new FailCallback() {
    @Override
    public void onFail(Exception e) {
        log.error("消息发送失败，进行告警", e);
    }
});
```

**Envoi par lots**

```java
List<OrderCreatedEvent> events = buildEvents();
EventPublisher.publish(events);
```

---

### 4.4 Envoi générique (ObjectPublisher)

Utilisez `ObjectPublisher` lorsque l'objet message n'hérite pas de `Event` ou qu'il faut spécifier dynamiquement le Topic.

**Envoi avec Topic spécifié**

```java
ObjectPublisher.publish(myObject, new TopicMetadata("send", "custom-topic"));
```

**Envoi avec métadonnées complètes**

```java
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "custom-topic")
    .messageKey("key-123")
    .messageHeader("requestId", "req-456")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(myObject, metadata);
```

**Envoi avec callback**

```java
ObjectPublisher.publish(myObject, metadata, new MessageCallback() {
    public void onSuccess() { ... }
    public void onFail(Exception e) { ... }
});
```

---

### 4.5 Multi-cluster et routage canary (Grayscale)

EasyKafka permet de connecter simultanément plusieurs clusters Kafka dans la même application et intègre le routage grayscale.

**Configuration multi-cluster**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: order     # 订单集群
        brokers: order-kafka.example.com:9092
      - cluster: payment   # 支付集群
        brokers: pay-kafka.example.com:9092
```

**Configuration du routage grayscale**

Configurez un nœud grayscale avec `tag: gray` pour le cluster ; le framework routera automatiquement selon l'environnement actuel :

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

> **Astuce** : Si aucun nœud grayscale n'est configuré, le framework copie automatiquement la configuration baseline comme configuration grayscale, sans affecter le démarrage normal.

**Spécifier manuellement le tag de routage**

```java
// 强制路由到灰度集群
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "order-topic")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(event, metadata);
```

---

### 4.6 Réessai automatique

En cas d'échec d'envoi, le framework réessaie automatiquement sans intervention du code métier :

| Paramètre | Valeur |
|------|----|
| Nombre maximal de réessais | 3 fois |
| Temps d'attente initial | 100ms |
| Multiplicateur de backoff | 2x |
| Temps d'attente maximal | 5000ms |
| Politique de réessai | Backoff exponentiel |

---

## 5. Référence de configuration

### 5.1 Configuration des clusters

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send              # 逻辑集群名称（与 @Topic/@EventHandler 对应）
        brokers: 127.0.0.1:9092    # Broker 地址，多个用逗号分隔
        tag: BASE                  # 标签：BASE（默认）或 GRAY
```

| Attribut | Type | Obligatoire | Valeur par défaut | Description |
|------|------|------|--------|------|
| `cluster` | String | Oui | - | Identifiant logique du cluster |
| `brokers` | String | Oui | - | Liste d'adresses Broker au format `host:port` |
| `tag` | Tag | Non | BASE | Tag d'environnement (BASE / GRAY) |

---

### 5.2 Configuration d'exécution du producteur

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

| Attribut | Valeur par défaut | Description |
|------|--------|------|
| `partitionSize` | - | Taille de partition lors de l'envoi par lots |
| `async.corePoolSize` | 3 | Nombre de threads principaux du pool asynchrone |
| `async.maxPoolSize` | 5 | Nombre maximal de threads du pool asynchrone |
| `async.keepAliveSeconds` | 60 | Durée de survie des threads inactifs |
| `async.queueCapacity` | 100 | Capacité de la file de tâches |
| `async.rejectedHandler` | `CallerRunsPolicy` | Politique de rejet (nom de classe complet) |
| `async.threadNamePrefix` | `kafka-async-producer-` | Préfixe du nom des threads |

---

### 5.3 Configuration d'exécution du consommateur

```yaml
easykafka:
  runtime:
    consumer:
      groupIdPrefix: "my-service-" # 消费者组 ID 前缀
```

| Attribut | Valeur par défaut | Description |
|------|--------|------|
| `groupIdPrefix` | - | Préfixe du Group ID généré automatiquement, Group ID final = `{groupIdPrefix}{topicName}` |

---

### 5.4 Exemple de configuration complète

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

## 6. Description de l'architecture

### Flux d'envoi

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

### Flux de consommation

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

### Structure des modules

```
easykafka/
├── easykafka-client/             # 核心模块：生产者/消费者逻辑与注解
├── easykafka-spring-boot-starter/ # Spring Boot 自动配置入口
├── example-sdk/                  # 消息定义包（模拟真实 SDK jar）
├── example-producer/             # 生产者示例应用
└── example-consumer/             # 消费者示例应用
```

---

## 7. Build et tests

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
