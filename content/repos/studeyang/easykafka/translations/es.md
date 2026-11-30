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

> Un framework de mejora ligero basado en Spring Kafka que hace más sencillo el envío y la recepción de mensajes.

## Índice

- [1. Introducción](#一简介)
- [2. Entorno de desarrollo](#二开发环境)
- [3. Inicio rápido](#三快速开始)
  - [3.1 Enviar mensajes](#31-发送消息)
  - [3.2 Consumir mensajes](#32-消费消息)
- [4. Funciones principales](#四核心功能)
  - [4.1 Tipos de mensaje](#41-消息类型)
  - [4.2 Anotaciones de mensaje](#42-消息注解)
  - [4.3 Callbacks de envío](#43-发送回调)
  - [4.4 Envío genérico (ObjectPublisher)](#44-泛型发送objectpublisher)
  - [4.5 Multiclúster y enrutamiento canary (Grayscale)](#45-多集群与灰度路由)
  - [4.6 Reintento automático](#46-自动重试)
- [5. Referencia de configuración](#五配置参考)
  - [5.1 Configuración de clúster](#51-集群配置)
  - [5.2 Configuración en tiempo de ejecución del productor](#52-生产者运行时配置)
  - [5.3 Configuración en tiempo de ejecución del consumidor](#53-消费者运行时配置)
  - [5.4 Ejemplo de configuración completa](#54-完整配置示例)
- [6. Descripción de arquitectura](#六架构说明)
- [7. Compilación y pruebas](#七构建与测试)

---

## 1. Introducción

EasyKafka es un framework de mejora basado en Spring Kafka; todas las funciones originales de Spring Kafka son totalmente compatibles.

**Objetivo principal: hacer más sencillo el envío y la recepción de mensajes.**

Resuelve principalmente los siguientes problemas:

- **Simplificación del flujo de envío**: envía mensajes con una sola línea de código, sin necesidad de construir manualmente `ProducerRecord`
- **Simplificación de la integración del consumidor**: completa el registro del consumidor mediante las anotaciones `@EventHandler` + `@KafkaHandler`
- **Reintento unificado de mensajes**: 3 reintentos integrados con estrategia de retroceso exponencial (100ms → 5000ms), sin manejo manual
- **Soporte multiclúster**: conéctate simultáneamente a múltiples clústeres de Kafka en la misma aplicación
- **Enrutamiento canary (Grayscale)**: distingue automáticamente entre entornos base y grayscale, enrutando los mensajes con precisión al clúster correspondiente

---

## 2. Entorno de desarrollo

| Dependencia | Versión |
|------|------|
| Java | 1.8+ |
| Maven | 3.6.3+ |
| Spring Boot | 2.4.3+ |

---

## 3. Inicio rápido

### 3.1 Enviar mensajes

Ejemplo completo: [EventPublisherTest](example-producer/src/test/java/io/github/open/easykafka/example/producer/EventPublisherTest.java)

**1. Añadir dependencia**

```xml
<dependency>
    <groupId>io.github.studeyang</groupId>
    <artifactId>easykafka-spring-boot-starter</artifactId>
    <version>${easykafka.version}</version>
</dependency>
```

**2. Configurar el clúster de Kafka**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send
        brokers: kafka.example.com:9092
```

**3. Definir el mensaje**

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

**4. Enviar el mensaje**

```java
import io.github.open.easykafka.client.EventPublisher;

OrderCreatedEvent event = new OrderCreatedEvent();
event.setOrderId("ORD-123");
event.setUserId("USER-456");

EventPublisher.publish(event);
```

---

### 3.2 Consumir mensajes

Ejemplo completo: [MultiMethodEventHandler](example-consumer/src/main/java/io/github/open/easykafka/example/handler/MultiMethodEventHandler.java)

**1. Añadir dependencia**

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

**2. Implementar la lógica de consumo**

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

## 4. Funciones principales

### 4.1 Tipos de mensaje

EasyKafka ofrece tres tipos básicos de mensaje; todos los tipos de mensaje heredan de `AbstractMessage`:

| Tipo | Descripción | Caso de uso |
|------|------|----------|
| `Event` | Evento de dominio estándar | Notificaciones de eventos de negocio (creación de pedido, pago completado, etc.) |
| `Broadcast` | Mensaje de difusión | Notificaciones uno a muchos (cambios de configuración, actualización de caché, etc.) |
| `DataSync` | Mensaje de sincronización de datos | Sincronización de datos entre servicios |

El framework rellena automáticamente los siguientes campos antes de enviar:

| Campo | Descripción |
|------|------|
| `messageId` | ID único de mensaje (UUID) |
| `messageKey` | Kafka Record Key (proviene del campo anotado con `@MessageKey`) |
| `messageHeader` | Kafka Headers (proviene de los campos anotados con `@MessageHeader`) |
| `messageTag` | Etiqueta de enrutamiento (BASE / GRAY) |
| `messageService` | Nombre del servicio de origen |
| `messageTopic` | Metadatos del Topic (nombre de clúster + nombre de Topic) |
| `messageCreateTime` | Hora de creación del mensaje |

---

### 4.2 Anotaciones de mensaje

#### `@Topic`

Se anota en la clase del mensaje para declarar el clúster de Kafka y el nombre del Topic al que pertenece el mensaje.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    // ...
}
```

| Atributo | Tipo | Obligatorio | Descripción |
|------|------|------|------|
| `cluster` | String | Sí | Nombre lógico del clúster, debe coincidir con `cluster` en la configuración |
| `name` | String | Sí | Nombre del Topic de Kafka |

---

#### `@MessageKey`

Se anota en un campo de la clase del mensaje para usar el valor de ese campo como Kafka Record Key para el enrutamiento de particiones de mensajes.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageKey
    private String orderId;  // 同一 orderId 的消息路由到同一分区
}
```

---

#### `@MessageHeader`

Se anota en un campo de la clase del mensaje para escribir el valor de ese campo en el Kafka Record Header; el consumidor puede obtenerlo mediante `@Header`.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageHeader
    private String requestId;

    @MessageHeader
    private String traceId;
}
```

Leer Header en el consumidor:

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

Se anota en la clase consumidora para declararla como procesador de mensajes de Kafka. Por debajo encapsula `@KafkaListener`.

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

| Atributo | Tipo | Obligatorio | Valor por defecto | Descripción |
|------|------|------|--------|------|
| `cluster` | String | Sí | - | Nombre del clúster de Kafka consumido |
| `topics` | String | Sí | - | Nombre del Topic suscrito |
| `groupId` | String | No | Generado automáticamente | ID del grupo de consumidores, por defecto `{groupIdPrefix}{topics}` |
| `concurrency` | String | No | `"1"` | Número de hilos de consumo concurrente |
| `id` | String | No | Generado automáticamente | ID del contenedor Listener |

---

### 4.3 Callbacks de envío

`EventPublisher.publish` admite pasar un callback para ejecutarse de forma asíncrona tras el éxito o fallo del envío.

**Callback completo (MessageCallback)**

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

**Solo éxito (SuccessCallback)**

```java
EventPublisher.publish(event, new SuccessCallback() {
    @Override
    public void onSuccess() {
        log.info("消息发送成功");
    }
});
```

**Solo fallo (FailCallback)**

```java
EventPublisher.publish(event, new FailCallback() {
    @Override
    public void onFail(Exception e) {
        log.error("消息发送失败，进行告警", e);
    }
});
```

**Envío por lotes**

```java
List<OrderCreatedEvent> events = buildEvents();
EventPublisher.publish(events);
```

---

### 4.4 Envío genérico (ObjectPublisher)

Utiliza `ObjectPublisher` cuando el objeto de mensaje no herede de `Event` o necesites especificar el Topic dinámicamente.

**Enviar con Topic específico**

```java
ObjectPublisher.publish(myObject, new TopicMetadata("send", "custom-topic"));
```

**Enviar con metadatos completos**

```java
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "custom-topic")
    .messageKey("key-123")
    .messageHeader("requestId", "req-456")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(myObject, metadata);
```

**Enviar con callback**

```java
ObjectPublisher.publish(myObject, metadata, new MessageCallback() {
    public void onSuccess() { ... }
    public void onFail(Exception e) { ... }
});
```

---

### 4.5 Multiclúster y enrutamiento canary (Grayscale)

EasyKafka admite conectarse simultáneamente a múltiples clústeres de Kafka en la misma aplicación e incluye capacidades integradas de enrutamiento grayscale.

**Configuración multiclúster**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: order     # 订单集群
        brokers: order-kafka.example.com:9092
      - cluster: payment   # 支付集群
        brokers: pay-kafka.example.com:9092
```

**Configuración de enrutamiento grayscale**

Configura un nodo grayscale con `tag: gray` para el clúster; el framework enrutará automáticamente según el entorno actual:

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

> **Nota**: Si no se configura un nodo grayscale, el framework copiará automáticamente la configuración base como configuración grayscale, sin afectar al arranque normal.

**Especificar manualmente la etiqueta de enrutamiento**

```java
// 强制路由到灰度集群
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "order-topic")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(event, metadata);
```

---

### 4.6 Reintento automático

Cuando falla el envío, el framework reintenta automáticamente sin intervención del código de negocio:

| Parámetro | Valor |
|------|----|
| Máximo de reintentos | 3 veces |
| Tiempo de espera inicial | 100ms |
| Multiplicador de retroceso | 2x |
| Tiempo máximo de espera | 5000ms |
| Estrategia de reintento | Retroceso exponencial |

---

## 5. Referencia de configuración

### 5.1 Configuración de clúster

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send              # 逻辑集群名称（与 @Topic/@EventHandler 对应）
        brokers: 127.0.0.1:9092    # Broker 地址，多个用逗号分隔
        tag: BASE                  # 标签：BASE（默认）或 GRAY
```

| Atributo | Tipo | Obligatorio | Valor por defecto | Descripción |
|------|------|------|--------|------|
| `cluster` | String | Sí | - | Identificador lógico del clúster |
| `brokers` | String | Sí | - | Lista de direcciones de Broker en formato `host:port` |
| `tag` | Tag | No | BASE | Etiqueta de entorno (BASE / GRAY) |

---

### 5.2 Configuración en tiempo de ejecución del productor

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

| Atributo | Valor por defecto | Descripción |
|------|--------|------|
| `partitionSize` | - | Tamaño de partición durante el envío por lotes |
| `async.corePoolSize` | 3 | Número de hilos principales del pool asíncrono |
| `async.maxPoolSize` | 5 | Número máximo de hilos del pool asíncrono |
| `async.keepAliveSeconds` | 60 | Tiempo de supervivencia de hilos inactivos |
| `async.queueCapacity` | 100 | Capacidad de la cola de tareas |
| `async.rejectedHandler` | `CallerRunsPolicy` | Política de rechazo (nombre de clase completamente calificado) |
| `async.threadNamePrefix` | `kafka-async-producer-` | Prefijo del nombre de hilo |

---

### 5.3 Configuración en tiempo de ejecución del consumidor

```yaml
easykafka:
  runtime:
    consumer:
      groupIdPrefix: "my-service-" # 消费者组 ID 前缀
```

| Atributo | Valor por defecto | Descripción |
|------|--------|------|
| `groupIdPrefix` | - | Prefijo para el Group ID autogenerado, Group ID final = `{groupIdPrefix}{topicName}` |

---

### 5.4 Ejemplo de configuración completa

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

## 6. Descripción de arquitectura

### Flujo de envío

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

### Flujo de consumo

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

### Estructura de módulos

```
easykafka/
├── easykafka-client/             # 核心模块：生产者/消费者逻辑与注解
├── easykafka-spring-boot-starter/ # Spring Boot 自动配置入口
├── example-sdk/                  # 消息定义包（模拟真实 SDK jar）
├── example-producer/             # 生产者示例应用
└── example-consumer/             # 消费者示例应用
```

---

## 7. Compilación y pruebas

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
