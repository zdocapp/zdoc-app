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

> Um framework de aprimoramento leve baseado em Spring Kafka que torna o envio e o recebimento de mensagens mais simples.

## Sumário

- [1. Introdução](#一简介)
- [2. Ambiente de desenvolvimento](#二开发环境)
- [3. Início rápido](#三快速开始)
  - [3.1 Enviar mensagens](#31-发送消息)
  - [3.2 Consumir mensagens](#32-消费消息)
- [4. Recursos principais](#四核心功能)
  - [4.1 Tipos de mensagem](#41-消息类型)
  - [4.2 Anotações de mensagem](#42-消息注解)
  - [4.3 Callbacks de envio](#43-发送回调)
  - [4.4 Envio genérico (ObjectPublisher)](#44-泛型发送objectpublisher)
  - [4.5 Múltiplos clusters e roteamento canary (Grayscale)](#45-多集群与灰度路由)
  - [4.6 Nova tentativa automática](#46-自动重试)
- [5. Referência de configuração](#五配置参考)
  - [5.1 Configuração de cluster](#51-集群配置)
  - [5.2 Configuração de runtime do produtor](#52-生产者运行时配置)
  - [5.3 Configuração de runtime do consumidor](#53-消费者运行时配置)
  - [5.4 Exemplo de configuração completa](#54-完整配置示例)
- [6. Descrição da arquitetura](#六架构说明)
- [7. Build e testes](#七构建与测试)

---

## 1. Introdução

EasyKafka é um framework de aprimoramento baseado em Spring Kafka, com total compatibilidade para todos os recursos originais do Spring Kafka.

**Objetivo principal: tornar o envio e o recebimento de mensagens mais simples.**

Ele resolve principalmente os seguintes problemas:

- **Fluxo de envio simplificado**: envie mensagens com uma única linha de código, sem precisar montar manualmente o `ProducerRecord`
- **Integração de consumo simplificada**: registre consumidores usando apenas as anotações `@EventHandler` + `@KafkaHandler`
- **Nova tentativa unificada de mensagens**: 3 tentativas integradas com estratégia de backoff exponencial (100ms → 5000ms), sem tratamento manual
- **Suporte a múltiplos clusters**: conecte-se simultaneamente a vários clusters Kafka na mesma aplicação
- **Roteamento canary (Grayscale)**: distingue automaticamente entre ambientes baseline e grayscale, roteando as mensagens com precisão para o cluster correspondente

---

## 2. Ambiente de desenvolvimento

| Dependência | Versão |
|------|------|
| Java | 1.8+ |
| Maven | 3.6.3+ |
| Spring Boot | 2.4.3+ |

---

## 3. Início rápido

### 3.1 Enviar mensagens

Exemplo completo: [EventPublisherTest](example-producer/src/test/java/io/github/open/easykafka/example/producer/EventPublisherTest.java)

**1. Adicionar dependência**

```xml
<dependency>
    <groupId>io.github.studeyang</groupId>
    <artifactId>easykafka-spring-boot-starter</artifactId>
    <version>${easykafka.version}</version>
</dependency>
```

**2. Configurar cluster Kafka**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send
        brokers: kafka.example.com:9092
```

**3. Definir mensagem**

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

**4. Enviar mensagem**

```java
import io.github.open.easykafka.client.EventPublisher;

OrderCreatedEvent event = new OrderCreatedEvent();
event.setOrderId("ORD-123");
event.setUserId("USER-456");

EventPublisher.publish(event);
```

---

### 3.2 Consumir mensagens

Exemplo completo: [MultiMethodEventHandler](example-consumer/src/main/java/io/github/open/easykafka/example/handler/MultiMethodEventHandler.java)

**1. Adicionar dependência**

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

**2. Implementar lógica de consumo**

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

## 4. Recursos principais

### 4.1 Tipos de mensagem

EasyKafka fornece três tipos básicos de mensagem; todos os tipos de mensagem herdam de `AbstractMessage`:

| Tipo | Descrição | Caso de uso |
|------|------|----------|
| `Event` | Evento de domínio padrão | Notificações de eventos de negócio (criação de pedido, pagamento concluído, etc.) |
| `Broadcast` | Mensagem de broadcast | Notificações um-para-muitos (alteração de configuração, atualização de cache, etc.) |
| `DataSync` | Mensagem de sincronização de dados | Sincronização de dados entre serviços |

O framework preenche automaticamente os seguintes campos antes do envio:

| Campo | Descrição |
|------|------|
| `messageId` | ID único da mensagem (UUID) |
| `messageKey` | Kafka Record Key (proveniente do campo anotado com `@MessageKey`) |
| `messageHeader` | Kafka Headers (provenientes dos campos anotados com `@MessageHeader`) |
| `messageTag` | Tag de roteamento (BASE / GRAY) |
| `messageService` | Nome do serviço de origem |
| `messageTopic` | Metadados do Topic (nome do cluster + nome do Topic) |
| `messageCreateTime` | Hora de criação da mensagem |

---

### 4.2 Anotações de mensagem

#### `@Topic`

Anotada na classe da mensagem para declarar o cluster Kafka e o nome do Topic aos quais a mensagem pertence.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    // ...
}
```

| Atributo | Tipo | Obrigatório | Descrição |
|------|------|------|------|
| `cluster` | String | Sim | Nome lógico do cluster, deve corresponder a `cluster` na configuração |
| `name` | String | Sim | Nome do Topic Kafka |

---

#### `@MessageKey`

Anotada em um campo da classe de mensagem para usar o valor desse campo como Kafka Record Key para roteamento de partições da mensagem.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageKey
    private String orderId;  // 同一 orderId 的消息路由到同一分区
}
```

---

#### `@MessageHeader`

Anotada em um campo da classe de mensagem para gravar o valor desse campo no Kafka Record Header; o lado consumidor pode obtê-lo via `@Header`.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageHeader
    private String requestId;

    @MessageHeader
    private String traceId;
}
```

Ler Header no lado consumidor:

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

Anotada na classe consumidora para declará-la como processadora de mensagens Kafka. Por baixo dos panos é um encapsulamento de `@KafkaListener`.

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

| Atributo | Tipo | Obrigatório | Padrão | Descrição |
|------|------|------|--------|------|
| `cluster` | String | Sim | - | Nome do cluster Kafka consumido |
| `topics` | String | Sim | - | Nome do Topic inscrito |
| `groupId` | String | Não | Gerado automaticamente | ID do grupo de consumidores, padrão `{groupIdPrefix}{topics}` |
| `concurrency` | String | Não | `"1"` | Número de threads de consumo concorrente |
| `id` | String | Não | Gerado automaticamente | ID do contêiner Listener |

---

### 4.3 Callbacks de envio

`EventPublisher.publish` suporta a passagem de um callback para execução assíncrona após sucesso ou falha no envio.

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

**Apenas sucesso (SuccessCallback)**

```java
EventPublisher.publish(event, new SuccessCallback() {
    @Override
    public void onSuccess() {
        log.info("消息发送成功");
    }
});
```

**Apenas falha (FailCallback)**

```java
EventPublisher.publish(event, new FailCallback() {
    @Override
    public void onFail(Exception e) {
        log.error("消息发送失败，进行告警", e);
    }
});
```

**Envio em lote**

```java
List<OrderCreatedEvent> events = buildEvents();
EventPublisher.publish(events);
```

---

### 4.4 Envio genérico (ObjectPublisher)

Use `ObjectPublisher` quando o objeto de mensagem não herdar de `Event` ou quando for necessário especificar o Topic dinamicamente.

**Enviar com Topic especificado**

```java
ObjectPublisher.publish(myObject, new TopicMetadata("send", "custom-topic"));
```

**Enviar com metadados completos**

```java
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "custom-topic")
    .messageKey("key-123")
    .messageHeader("requestId", "req-456")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(myObject, metadata);
```

**Enviar com callback**

```java
ObjectPublisher.publish(myObject, metadata, new MessageCallback() {
    public void onSuccess() { ... }
    public void onFail(Exception e) { ... }
});
```

---

### 4.5 Múltiplos clusters e roteamento canary (Grayscale)

EasyKafka suporta a conexão simultânea a múltiplos clusters Kafka na mesma aplicação e inclui recursos integrados de roteamento grayscale.

**Configuração de múltiplos clusters**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: order     # 订单集群
        brokers: order-kafka.example.com:9092
      - cluster: payment   # 支付集群
        brokers: pay-kafka.example.com:9092
```

**Configuração de roteamento grayscale**

Configure um nó grayscale com `tag: gray` para o cluster; o framework fará o roteamento automaticamente de acordo com o ambiente atual:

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

> **Dica**: Se nenhum nó grayscale for configurado, o framework copiará automaticamente a configuração baseline como configuração grayscale, sem afetar a inicialização normal.

**Especificar manualmente a tag de roteamento**

```java
// 强制路由到灰度集群
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "order-topic")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(event, metadata);
```

---

### 4.6 Nova tentativa automática

Quando o envio falha, o framework tenta novamente de forma automática sem intervenção do código de negócio:

| Parâmetro | Valor |
|------|----|
| Máximo de tentativas | 3 vezes |
| Tempo de espera inicial | 100ms |
| Multiplicador de backoff | 2x |
| Tempo máximo de espera | 5000ms |
| Política de nova tentativa | Backoff exponencial |

---

## 5. Referência de configuração

### 5.1 Configuração de cluster

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send              # 逻辑集群名称（与 @Topic/@EventHandler 对应）
        brokers: 127.0.0.1:9092    # Broker 地址，多个用逗号分隔
        tag: BASE                  # 标签：BASE（默认）或 GRAY
```

| Atributo | Tipo | Obrigatório | Padrão | Descrição |
|------|------|------|--------|------|
| `cluster` | String | Sim | - | Identificador lógico do cluster |
| `brokers` | String | Sim | - | Lista de endereços Broker no formato `host:port` |
| `tag` | Tag | Não | BASE | Tag de ambiente (BASE / GRAY) |

---

### 5.2 Configuração de runtime do produtor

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

| Atributo | Padrão | Descrição |
|------|--------|------|
| `partitionSize` | - | Tamanho da partição durante o envio em lote |
| `async.corePoolSize` | 3 | Número de threads principais do pool assíncrono |
| `async.maxPoolSize` | 5 | Número máximo de threads do pool assíncrono |
| `async.keepAliveSeconds` | 60 | Tempo de sobrevivência de threads ociosas |
| `async.queueCapacity` | 100 | Capacidade da fila de tarefas |
| `async.rejectedHandler` | `CallerRunsPolicy` | Política de rejeição (nome completo da classe) |
| `async.threadNamePrefix` | `kafka-async-producer-` | Prefixo do nome das threads |

---

### 5.3 Configuração de runtime do consumidor

```yaml
easykafka:
  runtime:
    consumer:
      groupIdPrefix: "my-service-" # 消费者组 ID 前缀
```

| Atributo | Padrão | Descrição |
|------|--------|------|
| `groupIdPrefix` | - | Prefixo para geração automática do Group ID; Group ID final = `{groupIdPrefix}{topicName}` |

---

### 5.4 Exemplo de configuração completa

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

## 6. Descrição da arquitetura

### Fluxo de envio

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

### Fluxo de consumo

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

### Estrutura de módulos

```
easykafka/
├── easykafka-client/             # 核心模块：生产者/消费者逻辑与注解
├── easykafka-spring-boot-starter/ # Spring Boot 自动配置入口
├── example-sdk/                  # 消息定义包（模拟真实 SDK jar）
├── example-producer/             # 生产者示例应用
└── example-consumer/             # 消费者示例应用
```

---

## 7. Build e testes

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
