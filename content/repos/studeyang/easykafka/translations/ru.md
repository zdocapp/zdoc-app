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

> Легковесный фреймворк-расширение на базе Spring Kafka, упрощающий отправку и получение сообщений.

## Содержание

- [1. Введение](#一简介)
- [2. Среда разработки](#二开发环境)
- [3. Быстрый старт](#三快速开始)
  - [3.1 Отправка сообщений](#31-发送消息)
  - [3.2 Потребление сообщений](#32-消费消息)
- [4. Ключевые возможности](#四核心功能)
  - [4.1 Типы сообщений](#41-消息类型)
  - [4.2 Аннотации сообщений](#42-消息注解)
  - [4.3 Коллбэки отправки](#43-发送回调)
  - [4.4 Обобщенная отправка (ObjectPublisher)](#44-泛型发送objectpublisher)
  - [4.5 Мультикластерность и канареечная (Grayscale) маршрутизация](#45-多集群与灰度路由)
  - [4.6 Автоматические повторы](#46-自动重试)
- [5. Справочник по конфигурации](#五配置参考)
  - [5.1 Конфигурация кластеров](#51-集群配置)
  - [5.2 Конфигурация среды выполнения продюсера](#52-生产者运行时配置)
  - [5.3 Конфигурация среды выполнения консюмера](#53-消费者运行时配置)
  - [5.4 Полный пример конфигурации](#54-完整配置示例)
- [6. Описание архитектуры](#六架构说明)
- [7. Сборка и тестирование](#七构建与测试)

---

## 1. Введение

EasyKafka — это фреймворк-расширение на основе Spring Kafka с полной совместимостью со всеми исходными функциями Spring Kafka.

**Главная цель: сделать отправку и получение сообщений проще.**

Основные решаемые задачи:

- **Упрощение процесса отправки**: отправка сообщения одной строкой кода без ручного создания `ProducerRecord`
- **Упрощение подключения консюмеров**: регистрация консюмера с помощью аннотаций `@EventHandler` + `@KafkaHandler`
- **Единый механизм повторов**: встроенные 3 попытки с экспоненциальной задержкой (100ms → 5000ms), без ручной обработки
- **Поддержка нескольких кластеров**: одновременное подключение к нескольким кластерам Kafka в одном приложении
- **Канареечная (Grayscale) маршрутизация**: автоматическое различение базовой и grayscale-среды с точной маршрутизацией сообщений в соответствующий кластер

---

## 2. Среда разработки

| Зависимость | Версия |
|------|------|
| Java | 1.8+ |
| Maven | 3.6.3+ |
| Spring Boot | 2.4.3+ |

---

## 3. Быстрый старт

### 3.1 Отправка сообщений

Полный пример: [EventPublisherTest](example-producer/src/test/java/io/github/open/easykafka/example/producer/EventPublisherTest.java)

**1. Подключение зависимости**

```xml
<dependency>
    <groupId>io.github.studeyang</groupId>
    <artifactId>easykafka-spring-boot-starter</artifactId>
    <version>${easykafka.version}</version>
</dependency>
```

**2. Настройка кластера Kafka**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send
        brokers: kafka.example.com:9092
```

**3. Определение сообщения**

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

**4. Отправка сообщения**

```java
import io.github.open.easykafka.client.EventPublisher;

OrderCreatedEvent event = new OrderCreatedEvent();
event.setOrderId("ORD-123");
event.setUserId("USER-456");

EventPublisher.publish(event);
```

---

### 3.2 Потребление сообщений

Полный пример: [MultiMethodEventHandler](example-consumer/src/main/java/io/github/open/easykafka/example/handler/MultiMethodEventHandler.java)

**1. Подключение зависимости**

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

**2. Реализация логики потребления**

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

## 4. Ключевые возможности

### 4.1 Типы сообщений

EasyKafka предоставляет три базовых типа сообщений; все типы сообщений наследуются от `AbstractMessage`:

| Тип | Описание | Сценарий использования |
|------|------|----------|
| `Event` | Стандартное доменное событие | Уведомления о бизнес-событиях (создание заказа, завершение оплаты и т. д.) |
| `Broadcast` | Широковещательное сообщение | Уведомления «один ко многим» (изменение конфигурации, обновление кэша и т. д.) |
| `DataSync` | Сообщение синхронизации данных | Межсервисная синхронизация данных |

Фреймворк автоматически заполняет следующие поля перед отправкой:

| Поле | Описание |
|------|------|
| `messageId` | Уникальный ID сообщения (UUID) |
| `messageKey` | Kafka Record Key (из поля с аннотацией `@MessageKey`) |
| `messageHeader` | Kafka Headers (из полей с аннотацией `@MessageHeader`) |
| `messageTag` | Тег маршрутизации (BASE / GRAY) |
| `messageService` | Имя исходного сервиса |
| `messageTopic` | Метаданные Topic (имя кластера + имя Topic) |
| `messageCreateTime` | Время создания сообщения |

---

### 4.2 Аннотации сообщений

#### `@Topic`

Указывается на классе сообщения, объявляя кластер Kafka и имя Topic, к которым относится сообщение.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    // ...
}
```

| Атрибут | Тип | Обязательный | Описание |
|------|------|------|------|
| `cluster` | String | Да | Логическое имя кластера, должно соответствовать `cluster` в конфигурации |
| `name` | String | Да | Имя Kafka Topic |

---

#### `@MessageKey`

Указывается на поле класса сообщения, чтобы использовать значение этого поля в качестве Kafka Record Key для маршрутизации по партициям.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageKey
    private String orderId;  // 同一 orderId 的消息路由到同一分区
}
```

---

#### `@MessageHeader`

Указывается на поле класса сообщения для записи значения этого поля в Kafka Record Header; сторона консюмера может получить его через `@Header`.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageHeader
    private String requestId;

    @MessageHeader
    private String traceId;
}
```

Чтение Header на стороне консюмера:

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

Указывается на классе консюмера, объявляя его обработчиком сообщений Kafka. Под капотом является оберткой над `@KafkaListener`.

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

| Атрибут | Тип | Обязательный | По умолчанию | Описание |
|------|------|------|--------|------|
| `cluster` | String | Да | - | Имя потребляемого кластера Kafka |
| `topics` | String | Да | - | Имя подписанного Topic |
| `groupId` | String | Нет | Генерируется автоматически | ID группы консюмеров, по умолчанию `{groupIdPrefix}{topics}` |
| `concurrency` | String | Нет | `"1"` | Количество параллельных потоков потребления |
| `id` | String | Нет | Генерируется автоматически | ID контейнера Listener |

---

### 4.3 Коллбэки отправки

`EventPublisher.publish` поддерживает передачу коллбэка, который асинхронно выполняется после успешной или неудачной отправки.

**Полный коллбэк (MessageCallback)**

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

**Только при успехе (SuccessCallback)**

```java
EventPublisher.publish(event, new SuccessCallback() {
    @Override
    public void onSuccess() {
        log.info("消息发送成功");
    }
});
```

**Только при ошибке (FailCallback)**

```java
EventPublisher.publish(event, new FailCallback() {
    @Override
    public void onFail(Exception e) {
        log.error("消息发送失败，进行告警", e);
    }
});
```

**Пакетная отправка**

```java
List<OrderCreatedEvent> events = buildEvents();
EventPublisher.publish(events);
```

---

### 4.4 Обобщенная отправка (ObjectPublisher)

Используйте `ObjectPublisher`, если объект сообщения не наследуется от `Event` или нужно динамически указать Topic.

**Отправка с указанием Topic**

```java
ObjectPublisher.publish(myObject, new TopicMetadata("send", "custom-topic"));
```

**Отправка с полными метаданными**

```java
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "custom-topic")
    .messageKey("key-123")
    .messageHeader("requestId", "req-456")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(myObject, metadata);
```

**Отправка с коллбэком**

```java
ObjectPublisher.publish(myObject, metadata, new MessageCallback() {
    public void onSuccess() { ... }
    public void onFail(Exception e) { ... }
});
```

---

### 4.5 Мультикластерность и канареечная (Grayscale) маршрутизация

EasyKafka поддерживает одновременное подключение к нескольким кластерам Kafka в одном приложении и имеет встроенную поддержку grayscale-маршрутизации.

**Конфигурация нескольких кластеров**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: order     # 订单集群
        brokers: order-kafka.example.com:9092
      - cluster: payment   # 支付集群
        brokers: pay-kafka.example.com:9092
```

**Конфигурация grayscale-маршрутизации**

Настройте для кластера grayscale-узел с `tag: gray` — фреймворк будет автоматически маршрутизировать сообщения в соответствии с текущей средой:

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

> **Подсказка**: Если grayscale-узел не настроен, фреймворк автоматически скопирует базовую конфигурацию в качестве grayscale-конфигурации, не мешая нормальному запуску.

**Ручное указание тега маршрутизации**

```java
// 强制路由到灰度集群
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "order-topic")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(event, metadata);
```

---

### 4.6 Автоматические повторы

При ошибке отправки фреймворк автоматически повторяет попытку без вмешательства бизнес-кода:

| Параметр | Значение |
|------|----|
| Максимум попыток | 3 раза |
| Начальная задержка | 100ms |
| Множитель задержки | 2x |
| Максимальная задержка | 5000ms |
| Стратегия повторов | Экспоненциальная задержка |

---

## 5. Справочник по конфигурации

### 5.1 Конфигурация кластеров

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send              # 逻辑集群名称（与 @Topic/@EventHandler 对应）
        brokers: 127.0.0.1:9092    # Broker 地址，多个用逗号分隔
        tag: BASE                  # 标签：BASE（默认）或 GRAY
```

| Атрибут | Тип | Обязательный | По умолчанию | Описание |
|------|------|------|--------|------|
| `cluster` | String | Да | - | Логический идентификатор кластера |
| `brokers` | String | Да | - | Список адресов Broker в формате `host:port` |
| `tag` | Tag | Нет | BASE | Тег среды (BASE / GRAY) |

---

### 5.2 Конфигурация среды выполнения продюсера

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

| Атрибут | По умолчанию | Описание |
|------|--------|------|
| `partitionSize` | - | Размер партиции при пакетной отправке |
| `async.corePoolSize` | 3 | Базовое количество потоков асинхронного пула |
| `async.maxPoolSize` | 5 | Максимальное количество потоков асинхронного пула |
| `async.keepAliveSeconds` | 60 | Время жизни простаивающих потоков |
| `async.queueCapacity` | 100 | Емкость очереди задач |
| `async.rejectedHandler` | `CallerRunsPolicy` | Политика отклонения (полное имя класса) |
| `async.threadNamePrefix` | `kafka-async-producer-` | Префикс имен потоков |

---

### 5.3 Конфигурация среды выполнения консюмера

```yaml
easykafka:
  runtime:
    consumer:
      groupIdPrefix: "my-service-" # 消费者组 ID 前缀
```

| Атрибут | По умолчанию | Описание |
|------|--------|------|
| `groupIdPrefix` | - | Префикс автогенерируемого Group ID, итоговый Group ID = `{groupIdPrefix}{topicName}` |

---

### 5.4 Полный пример конфигурации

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

## 6. Описание архитектуры

### Процесс отправки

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

### Процесс потребления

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

### Структура модулей

```
easykafka/
├── easykafka-client/             # 核心模块：生产者/消费者逻辑与注解
├── easykafka-spring-boot-starter/ # Spring Boot 自动配置入口
├── example-sdk/                  # 消息定义包（模拟真实 SDK jar）
├── example-producer/             # 生产者示例应用
└── example-consumer/             # 消费者示例应用
```

---

## 7. Сборка и тестирование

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
