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

> Spring Kafka 기반의 경량 확장 프레임워크로, 메시지 송수신을 더욱 간편하게 해줍니다.

## 목차

- [1. 소개](#一简介)
- [2. 개발 환경](#二开发环境)
- [3. 빠른 시작](#三快速开始)
  - [3.1 메시지 전송](#31-发送消息)
  - [3.2 메시지 소비](#32-消费消息)
- [4. 핵심 기능](#四核心功能)
  - [4.1 메시지 유형](#41-消息类型)
  - [4.2 메시지 어노테이션](#42-消息注解)
  - [4.3 전송 콜백](#43-发送回调)
  - [4.4 제네릭 전송(ObjectPublisher)](#44-泛型发送objectpublisher)
  - [4.5 멀티 클러스터 및 그레이스케일 라우팅](#45-多集群与灰度路由)
  - [4.6 자동 재시도](#46-自动重试)
- [5. 설정 레퍼런스](#五配置参考)
  - [5.1 클러스터 설정](#51-集群配置)
  - [5.2 프로듀서 런타임 설정](#52-生产者运行时配置)
  - [5.3 컨슈머 런타임 설정](#53-消费者运行时配置)
  - [5.4 전체 설정 예시](#54-完整配置示例)
- [6. 아키텍처 설명](#六架构说明)
- [7. 빌드 및 테스트](#七构建与测试)

---

## 1. 소개

EasyKafka는 Spring Kafka 기반의 확장 프레임워크로, 기존 Spring Kafka의 모든 기능을 완벽하게 지원합니다.

**핵심 목표: 메시지 송수신을 더 간단하게 만드는 것입니다.**

주로 다음 문제를 해결합니다:

- **전송 흐름 단순화**: 수동으로 `ProducerRecord` 를 구성할 필요 없이 한 줄의 코드로 메시지 전송
- **소비 연동 단순화**: `@EventHandler` + `@KafkaHandler` 어노테이션만으로 컨슈머 등록 완료
- **통합 메시지 재시도**: 지수 백오프 전략(100ms → 5000ms)으로 기본 3회 재시도를 내장하여 수동 처리 불필요
- **멀티 클러스터 지원**: 동일한 애플리케이션에서 여러 Kafka 클러스터에 동시 연결
- **그레이스케일 라우팅**: 베이스라인/그레이스케일 환경을 자동으로 구분하고 해당 클러스터로 메시지를 정확히 라우팅

---

## 2. 개발 환경

| 의존성 | 버전 |
|------|------|
| Java | 1.8+ |
| Maven | 3.6.3+ |
| Spring Boot | 2.4.3+ |

---

## 3. 빠른 시작

### 3.1 메시지 전송

전체 예시: [EventPublisherTest](example-producer/src/test/java/io/github/open/easykafka/example/producer/EventPublisherTest.java)

**1. 의존성 추가**

```xml
<dependency>
    <groupId>io.github.studeyang</groupId>
    <artifactId>easykafka-spring-boot-starter</artifactId>
    <version>${easykafka.version}</version>
</dependency>
```

**2. Kafka 클러스터 설정**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send
        brokers: kafka.example.com:9092
```

**3. 메시지 정의**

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

**4. 메시지 전송**

```java
import io.github.open.easykafka.client.EventPublisher;

OrderCreatedEvent event = new OrderCreatedEvent();
event.setOrderId("ORD-123");
event.setUserId("USER-456");

EventPublisher.publish(event);
```

---

### 3.2 메시지 소비

전체 예시: [MultiMethodEventHandler](example-consumer/src/main/java/io/github/open/easykafka/example/handler/MultiMethodEventHandler.java)

**1. 의존성 추가**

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

**2. 소비 로직 구현**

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

## 4. 핵심 기능

### 4.1 메시지 유형

EasyKafka는 세 가지 기본 메시지 유형을 제공하며, 모든 메시지 유형은 `AbstractMessage` 를 상속받습니다:

| 유형 | 설명 | 사용 시나리오 |
|------|------|----------|
| `Event` | 표준 도메인 이벤트 | 비즈니스 이벤트 알림(주문 생성, 결제 완료 등) |
| `Broadcast` | 브로드캐스트 메시지 | 1:N 알림(설정 변경, 캐시 갱신 등) |
| `DataSync` | 데이터 동기화 메시지 | 서비스 간 데이터 동기화 |

프레임워크는 전송 전에 다음 필드를 자동으로 채웁니다:

| 필드 | 설명 |
|------|------|
| `messageId` | 고유 메시지 ID(UUID) |
| `messageKey` | Kafka Record Key(`@MessageKey` 어노테이션 필드에서 가져옴) |
| `messageHeader` | Kafka Headers(`@MessageHeader` 어노테이션 필드에서 가져옴) |
| `messageTag` | 라우팅 태그(BASE / GRAY) |
| `messageService` | 발신 서비스 이름 |
| `messageTopic` | Topic 메타데이터(클러스터 이름 + Topic 이름) |
| `messageCreateTime` | 메시지 생성 시간 |

---

### 4.2 메시지 어노테이션

#### `@Topic`

메시지 클래스에 지정하여 메시지가 속한 Kafka 클러스터와 Topic 이름을 선언합니다.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    // ...
}
```

| 속성 | 유형 | 필수 | 설명 |
|------|------|------|------|
| `cluster` | String | 예 | 논리적 클러스터 이름, 설정의 `cluster` 와 일치해야 함 |
| `name` | String | 예 | Kafka Topic 이름 |

---

#### `@MessageKey`

메시지 클래스의 필드에 지정하여 해당 필드의 값을 메시지 파티션 라우팅을 위한 Kafka Record Key로 사용합니다.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageKey
    private String orderId;  // 同一 orderId 的消息路由到同一分区
}
```

---

#### `@MessageHeader`

메시지 클래스의 필드에 지정하여 해당 필드의 값을 Kafka Record Header에 기록하며, 컨슈머 측에서 `@Header` 로 가져올 수 있습니다.

```java
@Topic(cluster = "send", name = "order-topic")
public class OrderCreatedEvent extends Event {
    @MessageHeader
    private String requestId;

    @MessageHeader
    private String traceId;
}
```

컨슈머 측에서 Header 읽기:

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

컨슈머 클래스에 지정하여 해당 클래스를 Kafka 메시지 핸들러로 선언합니다. 내부적으로는 `@KafkaListener` 를 래핑합니다.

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

| 속성 | 유형 | 필수 | 기본값 | 설명 |
|------|------|------|--------|------|
| `cluster` | String | 예 | - | 소비할 Kafka 클러스터 이름 |
| `topics` | String | 예 | - | 구독할 Topic 이름 |
| `groupId` | String | 아니요 | 자동 생성 | 컨슈머 그룹 ID, 기본값은 `{groupIdPrefix}{topics}` |
| `concurrency` | String | 아니요 | `"1"` | 동시 소비 스레드 수 |
| `id` | String | 아니요 | 자동 생성 | Listener 컨테이너 ID |

---

### 4.3 전송 콜백

`EventPublisher.publish` 는 전송 성공/실패 후 비동기로 실행할 콜백 전달을 지원합니다.

**전체 콜백(MessageCallback)**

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

**성공만 처리(SuccessCallback)**

```java
EventPublisher.publish(event, new SuccessCallback() {
    @Override
    public void onSuccess() {
        log.info("消息发送成功");
    }
});
```

**실패만 처리(FailCallback)**

```java
EventPublisher.publish(event, new FailCallback() {
    @Override
    public void onFail(Exception e) {
        log.error("消息发送失败，进行告警", e);
    }
});
```

**일괄 전송**

```java
List<OrderCreatedEvent> events = buildEvents();
EventPublisher.publish(events);
```

---

### 4.4 제네릭 전송(ObjectPublisher)

메시지 객체가 `Event` 를 상속하지 않았거나 동적으로 Topic을 지정해야 할 때 `ObjectPublisher` 를 사용합니다.

**Topic 지정 전송**

```java
ObjectPublisher.publish(myObject, new TopicMetadata("send", "custom-topic"));
```

**전체 메타데이터로 전송**

```java
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "custom-topic")
    .messageKey("key-123")
    .messageHeader("requestId", "req-456")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(myObject, metadata);
```

**콜백 포함 전송**

```java
ObjectPublisher.publish(myObject, metadata, new MessageCallback() {
    public void onSuccess() { ... }
    public void onFail(Exception e) { ... }
});
```

---

### 4.5 멀티 클러스터 및 그레이스케일 라우팅

EasyKafka는 하나의 애플리케이션에서 여러 Kafka 클러스터에 동시에 연결할 수 있으며, 그레이스케일 라우팅 기능을 내장하고 있습니다.

**멀티 클러스터 설정**

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: order     # 订单集群
        brokers: order-kafka.example.com:9092
      - cluster: payment   # 支付集群
        brokers: pay-kafka.example.com:9092
```

**그레이스케일 라우팅 설정**

클러스터에 `tag: gray` 인 그레이스케일 노드를 설정하면 프레임워크가 현재 환경에 따라 자동으로 라우팅합니다:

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

> **팁**: 그레이스케일 노드가 설정되지 않은 경우, 프레임워크가 베이스라인 설정을 자동으로 복사하여 그레이스케일 설정으로 사용하므로 정상 구동에 영향을 주지 않습니다.

**라우팅 태그 수동 지정**

```java
// 强制路由到灰度集群
MessageMetadata metadata = new MessageMetadataBuilder()
    .topicMetadata("send", "order-topic")
    .messageTag(Tag.GRAY)
    .build();

ObjectPublisher.publish(event, metadata);
```

---

### 4.6 자동 재시도

전송 실패 시 비즈니스 코드 개입 없이 프레임워크가 자동으로 재시도합니다:

| 매개변수 | 값 |
|------|----|
| 최대 재시도 횟수 | 3회 |
| 초기 대기 시간 | 100ms |
| 백오프 배수 | 2x |
| 최대 대기 시간 | 5000ms |
| 재시도 전략 | 지수 백오프 |

---

## 5. 설정 레퍼런스

### 5.1 클러스터 설정

```yaml
easykafka:
  init:
    kafkaCluster:
      - cluster: send              # 逻辑集群名称（与 @Topic/@EventHandler 对应）
        brokers: 127.0.0.1:9092    # Broker 地址，多个用逗号分隔
        tag: BASE                  # 标签：BASE（默认）或 GRAY
```

| 속성 | 유형 | 필수 | 기본값 | 설명 |
|------|------|------|--------|------|
| `cluster` | String | 예 | - | 논리적 클러스터 식별자 |
| `brokers` | String | 예 | - | `host:port` 형식의 Broker 주소 목록 |
| `tag` | Tag | 아니요 | BASE | 환경 태그(BASE / GRAY) |

---

### 5.2 프로듀서 런타임 설정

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

| 속성 | 기본값 | 설명 |
|------|--------|------|
| `partitionSize` | - | 일괄 전송 시 파티션 크기 |
| `async.corePoolSize` | 3 | 비동기 스레드 풀 코어 스레드 수 |
| `async.maxPoolSize` | 5 | 비동기 스레드 풀 최대 스레드 수 |
| `async.keepAliveSeconds` | 60 | 유휴 스레드 생존 시간 |
| `async.queueCapacity` | 100 | 작업 큐 용량 |
| `async.rejectedHandler` | `CallerRunsPolicy` | 거부 정책(전체 클래스명) |
| `async.threadNamePrefix` | `kafka-async-producer-` | 스레드 이름 접두사 |

---

### 5.3 컨슈머 런타임 설정

```yaml
easykafka:
  runtime:
    consumer:
      groupIdPrefix: "my-service-" # 消费者组 ID 前缀
```

| 속성 | 기본값 | 설명 |
|------|--------|------|
| `groupIdPrefix` | - | 자동 생성 Group ID 접두사, 최종 Group ID = `{groupIdPrefix}{topicName}` |

---

### 5.4 전체 설정 예시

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

## 6. 아키텍처 설명

### 전송 흐름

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

### 소비 흐름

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

### 모듈 구조

```
easykafka/
├── easykafka-client/             # 核心模块：生产者/消费者逻辑与注解
├── easykafka-spring-boot-starter/ # Spring Boot 自动配置入口
├── example-sdk/                  # 消息定义包（模拟真实 SDK jar）
├── example-producer/             # 生产者示例应用
└── example-consumer/             # 消费者示例应用
```

---

## 7. 빌드 및 테스트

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
