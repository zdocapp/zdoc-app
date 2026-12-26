<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/agent_scope_demo) | 
[English](https://zdoc.app/en/kute/agent_scope_demo) | 
[Español](https://zdoc.app/es/kute/agent_scope_demo) | 
[Français](https://zdoc.app/fr/kute/agent_scope_demo) | 
[日本語](https://zdoc.app/ja/kute/agent_scope_demo) | 
[한국어](https://zdoc.app/ko/kute/agent_scope_demo) | 
[Português](https://zdoc.app/pt/kute/agent_scope_demo) | 
[Русский](https://zdoc.app/ru/kute/agent_scope_demo)

# agent_scope_demo

**AgentScope Java 2.0.5**와 **Spring Boot 3.1.12** 기반의 기본 Agent 스캐폴드로, 핵심 컴포넌트와 Harness 기능을 포괄합니다.
Agent 조립은 AgentScope 2.0.5 공식 문서의 Builder API를 중심으로 구성되며, Spring은 설정 바인딩과 Bean 생명주기 관리를 담당합니다.
빌드 과정이 필요 없는 내장 채팅 UI와 관리자 콘솔(시스템 라이트 / 다크 테마 자동 연동)을 제공하여 스트리밍 대화, 사고 과정, 도구 호출, HITL 승인, 파일 첨부 및 6단계 권한 모드를 지원하며, 백엔드는 비동기 Run API + SSE, Kafka 큐, 모델 설정 핫 스왑 및 멀티 노드 확장 기능을 제공합니다.

프로젝트는 책임에 따라 두 계층으로 분리되어 **스캐폴드 기능과 데모 초기화 콘텐츠를 혼용하지 않습니다**:

- `org.example.scaffold.*`: 스캐폴드 계층입니다. Agent 조립(설정 바인딩, 모델, 도구, 미들웨어, 권한, 상태 저장소, `HarnessAgent`), 데이터베이스 영속화, AgentState 트리밍, 워크스페이스 준비 훅이 모두 이곳에 위치합니다. 포함된 도구와 미들웨어는 스캐폴드에 내장된 샘플 구현으로 비즈니스 요구에 맞게 교체하면 되며 데모 초기화에 해당하지 않습니다.
- `org.example.demo.*`: 데모 초기화 및 데모 실행 콘텐츠입니다. 예제를 구동하기 위해 준비된 초기화 데이터/흐름과 데모 드라이버만 포함합니다: 샘플 워크스페이스 템플릿 복사(`DemoWorkspaceInitializer`), 샘플 기본 권한 템플릿(`DemoPermissionConfiguration` / `DemoPermissionPolicy`), 데모 러너(`AgentDemoRunner`), Channel 데모(`ChannelDemo`). 프로덕션 환경에서는 워크스페이스와 권한 설정을 사전에 준비하거나 배포 파이프라인/설정 센터에서 배포하므로 이 패키지는 바로 삭제해도 됩니다.

## 목차

- [화면 미리보기](#界面预览)
- [문서](#文档)
- [실행](#运行)
  - [0. 외부 의존성 및 데이터베이스 초기화(최초 실행 전 필수)](#0-外部依赖与数据库初始化首次启动前必须执行)
  - [1. 모델 설정](#1-配置模型)
  - [2. 시작](#2-启动)
  - [3. 비동기 Run API 및 SSE](#3-异步-run-api-与-sse)
  - [4. 채팅 화면](#4-聊天页面)
  - [5. 관리자 콘솔](#5-管理后台)
  - [6. 확장 기능 및 프로덕션 설정](#6-扩展能力与生产化配置)
- [디렉터리 구조](#目录结构)
- [컴포넌트 및 코드 매핑](#组件与代码映射)
- [Spring 관리 방식](#spring-管理方式)
- [데이터베이스 영속화(기본 SQLite, 다중 DB 지원)](#数据库持久化默认-sqlite支持多数据库)
- [참고 사항](#说明)

## 화면 미리보기

채팅 화면과 관리자 콘솔은 동일한 디자인 언어를 공유하며 시스템 라이트 / 다크 모드를 자동으로 따르고, 별도 빌드 없이 애플리케이션과 함께 패키징됩니다.

| 채팅 화면(라이트 데스크톱) | 채팅 화면(다크 데스크톱) |
| - | - |
| ![채팅 화면(라이트 데스크톱)](docs/images/chat-light-desktop.jpg) | ![채팅 화면(다크 데스크톱)](docs/images/chat-dark-desktop.jpg) |

| 관리자 로그인(라이트) | 관리자 모델 설정(다크) |
| - | - |
| ![관리자 로그인(라이트)](docs/images/admin-login-light.jpg) | ![관리자 모델 설정(다크)](docs/images/admin-model-dark.jpg) |

모바일 채팅 화면:

<img src="docs/images/chat-light-mobile.jpg" alt="채팅 화면(모바일)" width="320" />

## 문서

| 문서 | 내용 |
| - | - |
| [docs/脚手架说明文档.md](docs/脚手架说明文档.md) | 계층·모듈별 전체 아키텍처 설명: 각 컴포넌트의 역할, 호출 체인, 해결 과제, 소스 해설 및 아키텍처/시퀀스/상태 머신 다이어그램, 데이터 모델, 안정성 및 보안 설계 체크리스트, 확장 포인트 목록, 프로덕션 권장 사항 |
| [docs/本地测试与二次开发指南.md](docs/本地测试与二次开发指南.md) | 로컬 환경 준비, DB 초기화, 4가지 시작 방식, API 및 UI 검증, 자동화 테스트 및 트러블슈팅; 2차 개발 단계(도구/미들웨어/서브 Agent/모델 프로바이더/API/테이블 추가, 커스텀 인증, 큐 및 이벤트 로그 교체, 권한 및 워크스페이스 커스터마이징)와 커밋 전 체크리스트 |

## 실행

요구 사항: **JDK 17+**(AgentScope Java 2.0.5 최소 요구 사항).

> 참고: **Maven 자체도 반드시 JDK 17+에서 실행되어야 합니다**(컴파일 대상뿐만 아니라 실행 런타임 포함). 터미널의 `JAVA_HOME`이 JDK 8을 가리키면
> `spring-boot-maven-plugin:3.1.12`(class file version 61) 로드 시 즉시 실패합니다:
> `UnsupportedClassVersionError: ... this version of the Java Runtime only recognizes class file versions up to 52.0`.
> 다중 JDK 환경에서는 `scripts/dev-up.sh`(내부에서 JDK 17로 고정 전환)를 사용하거나
> 수동으로 지정하세요: `JAVA_HOME=$(/usr/libexec/java_home -v 17) mvn -q -pl starter spring-boot:run`.

### 0. 외부 의존성 및 데이터베이스 초기화(최초 실행 전 필수)

로컬 시작 순서는 고정입니다: **SQLite 데이터베이스 초기화 / 확인 → Kafka 기동 및 헬스 체크 통과 대기 → 애플리케이션 시작**.
애플리케이션은 시작 시 **테이블을 자동 생성하지 않으며** 존재 여부만 검증하고, 누락 시 즉시 실패(Fail-Fast)하며 초기화 스크립트 실행을 안내합니다.
Kafka는 명령 큐와 이벤트 로그의 기본 구현(`demo.run.queue=kafka`, `demo.run.event-log=kafka`)이며, Kafka가 꺼져 있어도 앱은 시작되지만 run 생성 시 `503 RUNTIME_UNAVAILABLE`을 반환합니다.

#### 0.1 데이터베이스 초기화 및 백업

테이블 생성 DDL은 `starter/src/main/resources/db/` 아래에 별도 관리되므로 데이터베이스 유형에 맞는 파일을 선택해 실행하세요(재실행 가능):

```bash
# 默认 SQLite（目录不存在时先创建）
mkdir -p .agentscope
sqlite3 .agentscope/agentscope.db < starter/src/main/resources/db/schema-sqlite.sql

# 其他数据库示例（当前仓库提供 MySQL / MariaDB 脚本）：
# mysql -h 127.0.0.1 -u root -p agent_demo < starter/src/main/resources/db/schema-mysql.sql
```

| 스크립트 | 적용 데이터베이스 |
| - | - |
| `db/schema-sqlite.sql` | SQLite(기본값) |
| `db/schema-mysql.sql` | MySQL / MariaDB |

초기화 스크립트는 9개의 테이블을 생성합니다: 세션 상태 `agentscope_sessions`, 권한 `agentscope_permission_state`, 모델 설정 `agentscope_model_config`, run `agent_run`, 메시지 `conversation_message`, 관리자 콘솔의 `agentscope_admin_config`(런타임 오버라이드), `agentscope_custom_tool`(커스텀 HTTP 도구), `agentscope_custom_skill`(커스텀 스킬), 그리고 채팅 첨부 메타데이터 `agentscope_attachment`(바이트 본문은 DB에 저장하지 않음).

> 기존 DB 업그레이드: 스크립트를 한 번 더 실행하면 관리자 콘솔 테이블 3개가 보완됩니다(모두 `CREATE TABLE IF NOT EXISTS`로 반복 실행 가능).
> 권한 레벨 컬럼 `agentscope_permission_state.chat_level`은 **신규 추가 컬럼**이며 스크립트가 기존 테이블에 컬럼을 추가하지 않으므로 기존 DB에서는 수동으로 1회 실행해야 합니다:
> `ALTER TABLE agentscope_permission_state ADD COLUMN chat_level VARCHAR(16);`(미추가 시에도 앱은 정상 기동되고 권한 규칙도 동작하지만 선택한 레벨은 저장되지 않음).

SQLite 기본 파일은 `.agentscope/agentscope.db`(무시 처리됨, 커밋 제외)입니다. 쓰기 중인 파일을 직접 복사하지 말고 SQLite 온라인 백업 명령을 사용하세요:

```bash
mkdir -p .agentscope/backups
sqlite3 .agentscope/agentscope.db ".backup '.agentscope/backups/agentscope-$(date +%Y%m%d-%H%M%S).db'"

# 恢复：停止应用与 Kafka 消费后，用备份文件替换数据库并重启
# cp .agentscope/backups/agentscope-YYYYMMDD-HHMMSS.db .agentscope/agentscope.db
```

> 다중 인스턴스가 DB를 공유할 때 로컬 SQLite 파일은 단일 머신 검증용으로만 적합합니다. 멀티 호스트 환경에서는 "데이터베이스 영속화 → 다른 데이터베이스로 전환"에 따라 MySQL / PostgreSQL 등 공유 DB로 전환하세요.

#### 0.2 Docker Compose로 Kafka 시작(로컬 개발 전용)

저장소 루트의 `docker-compose.yml`은 Docker Compose를 통해 단일 노드 Kafka(KRaft 모드, ZooKeeper 없음)만 헬스 체크와 네임드 볼륨 영속화와 함께 기동합니다. 데이터베이스는 로컬 SQLite를 유지하며 Compose로 기동하지 않습니다.

```bash
# 首次准备本地环境文件（.env 已忽略，不提交）
cp .env.example .env

# 方式一：脚本按顺序执行 docker compose up -d --wait 等待 Kafka 健康，再以 docker profile 启动应用
./scripts/dev-up.sh

# 方式二：手动分步执行
docker compose up -d --wait
mvn -q -pl starter spring-boot:run -Dspring-boot.run.profiles=docker

# 停止 Kafka（保留数据卷）；需要清理本地 Kafka 数据时追加 -v
docker compose down
```

- `.env`에는 로컬 비민감 기본값(포트, 컨테이너명, Topic 설정 등)만 두고, Kafka SASL/SSL 자격 증명 등은 환경 변수나 커밋되지 않는 `.env` / 시크릿 관리 도구로만 주입하세요.
- `application-docker.yml`은 `spring.kafka.bootstrap-servers`(기본 `localhost:9092`)와 `demo.run.role=all`만 덮어쓰며 SQLite 데이터소스는 변경하지 않습니다.
- Compose는 로컬 개발 및 검증 전용이며 단일 브로커 / 복제본 1 구성은 프로덕션에 사용할 수 없습니다. 프로덕션 요구 사항은 아래 "Kafka 프로덕션 배포 시 주의 사항"을 참고하세요.

### 1. 모델 설정

모델 설정은 **데이터베이스 우선 + Spring 설정 폴백** 계층 방식을 사용합니다:

- 데이터베이스 `agentscope_model_config`에 활성화된 기본 설정(`id=1, enabled=1`)이 있으면 이를 우선 사용하고,
  `provider` / `model_name` / `base_url` / `api_key_encrypted` / `stream` 중 비어 있는 필드는 개별적으로 `demo.model.*`를 상속합니다;
- DB에 레코드가 없거나 비활성화되어 있으면 전체가 `demo.model.*`로 폴백됩니다;
- 시작 시 `ModelConfigService`가 설정을 로드하고 모델을 초기화하며, 테이블 누락·설정 오류·암호문 복호화 실패 시 즉시 실패합니다;
- 두 곳 모두 사용 가능한 API Key가 없어도 앱은 시작되며 Runner가 오프라인 컴포넌트 안내를 출력합니다.

#### 1.1 Spring 설정 폴백(`demo.model.*`)

`demo.model` 접두사의 Spring Properties입니다. API Key를 설정하지 않아도 시작되며 오프라인 컴포넌트 설명을 출력합니다:

```bash
# 本地敏感配置（api-key / base-url / 模型名等）放在 starter/src/main/resources/application-local.yml，
# 该文件已加入 .gitignore，不会提交到 Git；可参考同目录 application.yml 中的 demo.model 结构。
export DASHSCOPE_API_KEY=sk-xxxx
# 也可使用 Spring 宽松绑定的环境变量（优先级高于 application.yml）：
# export DEMO_MODEL_API_KEY=sk-xxxx
# 或在 application-local.yml 中配置（默认激活 local profile）：
#   demo:
#     model:
#       provider: dashscope            # 可选：dashscope（阿里云百炼）/ openai（OpenAI 及兼容网关）
#       api-key: sk-xxxx
#       model-name: qwen-plus
#       base-url: https://dashscope.aliyuncs.com/compatible-mode/v1
#       stream: true
# 也可用命令行参数覆盖：--demo.model.api-key=sk-xxxx

# 使用 OpenAI 或 OpenAI 兼容网关（DeepSeek / 企业内网网关 / vLLM 等）：
#   demo:
#     model:
#       provider: openai
#       api-key: sk-xxxx
#       base-url: https://api.openai.com/v1   # 兼容网关地址，provider=openai 时必填
#       model-name: gpt-4.1-mini
#       stream: true
```

#### 1.2 데이터베이스 설정 및 API Key 암호화

`agentscope_model_config` 테이블에는 기본 설정 1건만 저장되며, API Key는 AES-256-GCM으로 암호화한 `ENC1:` 암호문 형태로 `api_key_encrypted`에 기록되고 평문은 저장하지 않습니다. 마스터 비밀번호와 솔트는 환경 변수로 주입하세요(저장소 커밋 금지):

```bash
# password 至少 16 个字符；salt 为至少 16 位的偶数长度十六进制字符串
export AGENTSCOPE_MODEL_CRYPTO_PASSWORD='your-master-password-16+'
export AGENTSCOPE_MODEL_CRYPTO_SALT='0123456789abcdef0123456789abcdef'
```

- 저장 / 업데이트: `ModelConfigService`를 주입해 `saveConfig(ModelConfigInput)`를 호출하면 입력 API Key를 암호화한 뒤 저장합니다.
  새 Key를 전달하지 않으면 기존 암호문을 유지하고, `clearApiKey=true`를 전달하면 암호문을 삭제하고 `demo.model.api-key` 상속으로 복귀합니다;
- 런타임 리프레시: 외부에서 DB를 직접 수정한 뒤 `ModelConfigService#refresh()`를 호출합니다. 새 설정 검증과 모델 생성에 성공한 경우에만 현재 모델을 원자적으로 교체하며, 실패 시 기존 모델을 유지하고 오류 로그를 남깁니다;
- 폴백 복원: `ModelConfigService#clearConfig()`로 DB 설정을 삭제하고 `demo.model.*`를 다시 사용합니다;
- 모델 서비스의 일시적 장애로 앱 기동이 차단되지 않도록 시작 단계에서 원격 모델 연결 테스트를 강제하지 않습니다.

#### 1.3 HTTP 관리 API

서비스 시작 후 기본적으로 `8081` 포트(`SERVER_PORT` 또는 `server.port`로 변경 가능)에서 리슨하며 모델 설정 관리 API를 제공합니다:

| 메서드 | 경로 | 설명 |
| - | - | - |
| `GET` | `/api/model/config` | 현재 적용 중인 설정 조회(API Key는 마스킹된 요약만 반환) |
| `PUT` | `/api/model/config` | DB 기본 설정 저장 / 업데이트 및 즉시 핫 스왑 |
| `DELETE` | `/api/model/config` | DB 설정 삭제 및 `demo.model.*`로 폴백 |
| `POST` | `/api/model/config/refresh` | DB를 다시 읽어 모델을 원자적으로 리프레시 |

```bash
# 查询当前配置
curl http://localhost:8081/api/model/config

# 更新配置：apiKey 明文仅出现在请求中，服务端加密为 ENC1: 密文后入库
curl -X PUT http://localhost:8081/api/model/config \
  -H 'Content-Type: application/json' \
  -d '{"provider":"openai","modelName":"gpt-4.1-mini","baseUrl":"https://api.openai.com/v1",
       "apiKey":"sk-xxxxxx","stream":true,"enabled":true,"updatedBy":"admin"}'

# 外部直接改库后刷新
curl -X POST http://localhost:8081/api/model/config/refresh

# 清除数据库配置并回退 demo.model.*
curl -X DELETE http://localhost:8081/api/model/config
```

- API Key를 비우고 `clearApiKey`를 전달하지 않으면 기존 암호문을 유지하며, `"clearApiKey": true`를 전달하면 암호문을 삭제하고 `demo.model.api-key`를 상속합니다.
- 잘못된 파라미터는 `400`, 서버 상태 이상(암호화 키 미설정, 저장 실패 등)은 `500`을 반환하며 통합 오류 본문은 `{"code":"...","message":"...","traceId":"..."}`입니다.
- 이 API는 기본(인증 비활성화 시)으로 보호되지 않으므로 내부 관리 / 로컬 테스트 전용입니다. 프로덕션 환경에서는 인증을 활성화하고 게이트웨이 또는 보안 계층에서 인증·인가를 적용하세요.

```java
// 示例：管理端 / CLI 注入 ModelConfigService 后保存配置并热刷新
modelConfigService.saveConfig(new ModelConfigInput(
        "openai", "gpt-4.1-mini", "https://api.openai.com/v1",
        "sk-xxxxxx", false, true, true, "admin"));

// 外部直接改库后手动刷新
modelConfigService.refresh();
```

#### 1.4 멀티 노드 `/refresh` 및 MQ 어댑터 안내

현재 구현은 HTTP 요청을 수신한 노드만 리프레시합니다. 공유 DB가 설정의 진실 원천을 보관하지만 다른 노드에 능동적으로 알리지는 않으며,
`Model`은 각 노드의 로컬 캐시에만 존재하므로 직렬화해 Redis나 MQ로 전송해서는 안 됩니다.

프로덕션 환경에서는 "**DB 커밋 + 설정 변경 메시지 + 각 노드 로컬 리프레시**" 패턴을 권장합니다:

1. 업데이트 노드는 DB 기록 완료 후 `agentscope-model-config-changed` 같은 경량 이벤트를 발행합니다.
   이벤트에는 `eventId`, `configId`, `occurredAt`만 포함하고 API Key, 암호문, `Model`은 절대 포함하지 않습니다.
2. 각 애플리케이션 노드는 이벤트를 소비해 자신의 `ModelConfigService#refresh()`를 호출해 최신 DB 설정을 다시 읽고,
   `ModelProvider`가 설정에 따라 해당 노드의 `Model`을 재사용하거나 새로 생성합니다.
3. 중복 메시지는 멱등합니다: 소비자는 메시지 내용으로 덮어쓰지 않고 항상 DB 최신값을 다시 읽으며, 소비 실패 시 기존 모델을 유지하고
   재시도·알림·데드레터 처리는 MQ 어댑터 계층이 담당합니다.
4. 업데이트 노드는 자체 핫 스왑을 즉시 완료한 뒤 이벤트를 발행할 수 있으며, 발행 실패에 대한 로깅과 보상 메커니즘,
   그리고 노드가 오래된 설정에 머무르는 것을 막기 위한 저빈도 주기적 리프레시를 보조 수단으로 두는 것이 좋습니다.

연동 시 애플리케이션 계층은 "설정 변경 퍼블리셔"와 "설정 변경 이벤트 핸들러"에만 의존하게 하고 구체적인 MQ는 어댑터에 격리하세요.
그러면 로컬 구현과 프로덕션 RocketMQ / Kafka / RabbitMQ를 모델 생성·캐싱 로직 변경 없이 교체할 수 있습니다.

로컬 테스트는 목적에 따라 선택할 수 있습니다:

- **발행 / 소비 흐름만 검증(단일 JVM)**: 추가 미들웨어 없이 Spring `ApplicationEventPublisher` + `@EventListener`를 직접 사용하세요(프로세스 간 MQ가 아니므로 멀티 노드 알림 검증은 불가).
- **두 애플리케이션 노드 검증(프로세스 간)**: 로컬 Redis Pub/Sub(예: `docker run --rm --name agentscope-redis -p 6379:6379 redis:7-alpine`)을 띄우고 서로 다른 `SERVER_PORT`로 두 인스턴스를 실행하는 것이 간편합니다. Redis Pub/Sub은 메시지를 영속화하지 않아 캐시 리프레시 알림 검증에 적합하며, 노드는 시작 시 어차피 최신 DB 설정을 읽습니다. 메시지 무손실이 필요하면 영속성과 재시도를 지원하는 MQ로 전환하고 주기적 리프레시를 병행하세요.

### 2. 시작

```bash
# 服务模式（默认）：只提供 HTTP API、聊天页面与 Worker 执行链路，启动后不执行任何演示
mvn -q -pl starter spring-boot:run

# 引导式自动演示（需显式开启 demo.runner.enabled）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments=--demo.runner.enabled=true

# 交互对话模式（支持 /state /plan /perm /clear /exit）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --chat"

# Docker 沙箱模式（需要本机 Docker 可用）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --demo.agent.sandbox-enabled=true"
```

다중 JDK 환경에서는 `scripts/dev-up.sh`를 사용할 수 있습니다. 내부에서 JDK 17(`/usr/libexec/java_home -v 17`)로 전환한 뒤
`docker compose up -d --wait`로 Kafka를 기동·헬스 체크하고 `local` 프로필로 앱을 실행합니다.

```bash
scripts/dev-up.sh
```

CLI 데모 러너 `AgentDemoRunner`(데모용 상주 `HarnessAgent` 포함)는 `demo.runner.enabled`로 제어되며
**기본적으로 비활성화**(`DEMO_RUNNER_ENABLED=false`)되어 있습니다. 비활성화 시 두 Bean은 컨테이너에 등록되지 않고 시작 시 모델을 자동 호출하지 않습니다.
활성화하려면 `--demo.runner.enabled=true` 또는 환경 변수 `DEMO_RUNNER_ENABLED=true`를 설정하세요.

`demo.agent.*` 하위의 모든 설정은 환경 변수나 커맨드라인 인자로 덮어쓸 수 있으며, 정의는 `starter/src/main/resources/application.yml`과 `AgentProperties`를 참고하세요. 기본적으로 `local` 프로필이 활성화되며 `--spring.profiles.active=xxx` 또는 `SPRING_PROFILES_ACTIVE`로 전환할 수 있고, 로컬 민감 설정은 `starter/src/main/resources/application-local.yml`(무시 처리, 커밋 제외)에 배치합니다.

서비스 시작 후 <http://localhost:8081/chat>(루트 `/`는 자동 리다이렉트)을 열면 내장 채팅 화면을 사용할 수 있으며, 자세한 내용은 아래 "4. 채팅 화면"을 참고하세요.

### 3. 비동기 Run API 및 SSE

WebFlux 기반 장시간 작업 Run API를 제공합니다: `POST`로 run을 생성하면 즉시 `runId + streamUrl`을 반환하고, Worker가 Kafka 명령 큐를 소비해 DB 리스/CAS로 `AgentRuntime` 실행을 제어합니다. SSE는 Kafka 이벤트 로그를 `{partition}:{offset}` 기준으로 재생 및 tail하며 최종 메시지와 run 상태는 SQLite에 저장됩니다. 기본값은 `demo.run.role=all`(API + Worker)이며 멀티 인스턴스 배포 시 `api` / `worker`로 분리할 수 있습니다.

#### 3.1 REST API

| 메서드 | 경로 | 설명 | 성공 상태 |
| - | - | - | - |
| `POST` | `/api/chat/runs` | run 생성(멱등 키 재전송 시 기존 run 반환) | 신규 `202`; 멱등 히트 `200` |
| `GET` | `/api/chat/runs/{runId}` | run 상태, 오류 코드/안전 메시지, 사용량 및 출력 메시지 참조 조회 | `200` |
| `GET` | `/api/chat/runs/{runId}/stream` | SSE 구독 / 연결 끊김 후 이어받기 | `200 text/event-stream` |
| `POST` | `/api/chat/runs/{runId}/cancel` | 명시적 run 취소(멱등) | 대기 중 즉시 취소 / 이미 종료 `200`; 실행 중 접수 `202` |
| `GET` | `/api/chat/sessions/{sessionId}/messages` | 이력 메시지 커서 페이지네이션(`before={createdAt}:{messageId}`, `limit=1..100`, 기본 20) | `200` |
| `GET` | `/api/chat/sessions` | 세션 페이지 목록(`limit=1..100` 기본 50, `offset` 0 이상 기본 0), 최근 활성 시각 내림차순 | `200` |
| `POST` | `/api/chat/sessions` | 새 세션 ID 할당(최초 run 생성 시 DB 저장) | `201` |
| `DELETE` | `/api/chat/sessions/{sessionId}` | 세션 및 메시지 삭제; 없거나 본인 소유 아님 `404`, 활성 run 존재 `409` | `204` |
| `POST` | `/api/chat/attachments` | 첨부 파일 업로드(multipart, 필드명 `file`; 선택 `?sessionId=`), 첨부 참조 반환 | `201` |
| `GET` | `/api/chat/attachments/{attachmentId}` | 첨부 바이트 조회(이미지는 썸네일 및 이력 표시용 inline) | `200` |
| `DELETE` | `/api/chat/attachments/{attachmentId}` | 아직 전송하지 않은 첨부 삭제 | `204` |
| `GET` | `/api/chat/sessions/{sessionId}/pending-confirmations` | 세션에서 사람 승인(ASK 권한)을 대기 중인 도구 호출 조회 | `200` |
| `GET` | `/api/chat/sessions/{sessionId}/permission-level` | 세션 현재 권한 레벨 및 선택 가능한 전체 레벨 조회 | `200` |
| `PUT` | `/api/chat/sessions/{sessionId}/permission-level` | 세션 권한 레벨 전환(`ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full`, 세션별 영속화, 다음 run부터 적용) | `200` |
| `GET` | `/api/me` | 현재 사용자 ID, 역할 및 인증 여부 | `200` |
| `GET` | `/chat` | 채팅 화면 진입점(`/`는 `/chat`으로 리다이렉트) | `200 text/html` |

run 생성 요청 및 응답 예시:

```bash
curl -X POST http://localhost:8081/api/chat/runs \
  -H 'Content-Type: application/json' \
  -H 'X-API-Key: <api-key>' \
  -d '{"sessionId":"s-1","input":"请帮我总结这份文档","idempotencyKey":"idem-001"}'
```

```json
{
  "runId": "9ecce715-2415-48dc-aab3-daad5fab22a6",
  "sessionId": "s-1",
  "status": "QUEUED",
  "streamUrl": "/api/chat/runs/9ecce715-2415-48dc-aab3-daad5fab22a6/stream",
  "createdAt": 1700000000000
}
```

규약 및 오류 코드:

- 멱등 키는 `(userId, idempotencyKey)`별로 유일하며, 동일 키·동일 `sessionId/input`이면 기존 run(`200`)을 반환하고 다른 요청이면 `409 IDEMPOTENCY_CONFLICT`를 반환합니다.
- 동일 세션에는 활성 run(`QUEUED/RUNNING`) 1개만 허용되며 충돌 시 `409 RUN_ALREADY_ACTIVE`와 `details.activeRunId`를 반환합니다.
  사용자당 활성 한도 초과는 `429 ACTIVE_RUN_LIMIT_EXCEEDED`, 생성 빈도 초과는 `429 RATE_LIMITED`를 반환합니다.
- 빈 입력, 길이 초과(`demo.run.max-input-chars`) 또는 파라미터 형식 오류는 `400 INVALID_ARGUMENT`, 존재하지 않거나 타인 소유 리소스는 존재 여부를 노출하지 않도록 일괄 `404 RUN_NOT_FOUND`를 반환합니다.
- 취소 의미론: `QUEUED`는 즉시 CAS로 `CANCELLED` 전이 및 종료 이벤트 기록; `RUNNING`은 `cancel_requested=1`을 기록해 Worker가 ≤1초 내에 감지·취소하고 비어 있지 않은 부분 출력을 저장한 뒤 `CANCELLED`로 확정; 이미 종료된 run의 중복 취소는 멱등합니다.
- DB 트랜잭션 커밋 후 Kafka 명령을 동기 전송하며, 전송 실패 시 run을 `FAILED / ENQUEUE_FAILED`로 수렴하고 `503 RUNTIME_UNAVAILABLE`을 반환하여 매달린 `QUEUED`를 남기지 않습니다.
- 통합 JSON 오류 응답: `{"code":"...","message":"...","traceId":"...","details":{...}}`(`details` 선택). 조회 API는 사용자 입력, 모델 출력 본문, 암호문을 반환하지 않습니다.

이력 페이지네이션 응답: `{"items":[{"messageId":"...","runId":"...","role":"USER|ASSISTANT","content":"복호화된 본문","contentType":"text","metadataJson":null,"createdAt":1700000000000}],"nextBefore":"1700000000000:msg-id"}` (생성 시각 내림차순, `nextBefore=null`은 이전 메시지 없음).

#### 3.2 SSE 이벤트 규약

```text
id:0:1
event:content
data:{"type":"CONTENT","runId":"...","delta":"模型输出增量"}

id:0:2
event:run_completed
data:{"type":"RUN_COMPLETED","runId":"...","status":"COMPLETED","outputMessageId":"..."}

: heartbeat
```

- `id`는 이벤트 레코드의 `{partition}:{offset}`을 그대로 사용합니다(partition은 `runId` 해시로 결정하며 별도 `seq`를 두지 않음). `event`는 이벤트 타입 와이어명(`run_started`, `thinking`, `content`, `tool_start`, `tool_end`, `run_completed`, `run_failed`, `run_cancelled`), `data`는 `RunEvent` JSON입니다.
- 연속된 `content`/`thinking` 델타는 퍼블리셔가 `demo.run.event-coalesce-window`와 `demo.run.event-coalesce-max-chars` 기준으로 병합한 뒤 이벤트 로그에 기록하며, 그 외 이벤트 타입은 즉시 기록합니다.
- 이어받기는 `Last-Event-ID` 헤더를 우선 읽고 `?lastEventId=` 쿼리 파라미터도 지원합니다(네이티브 `EventSource`는 커스텀 헤더 불가). 커서 형식 오류·파티션 불일치·워터마크 초과는 `400 INVALID_EVENT_CURSOR`, 파티션 최구 유효 offset보다 이전(보존 기간 만료) 커서는 run이 이미 종료되었더라도 `410 EVENT_CURSOR_EXPIRED`를 반환하므로 클라이언트는 이벤트 누락 없이 `GET /api/chat/runs/{runId}` 또는 이력 API를 조회해야 합니다.
- 커서 없이 활성 run 구독: 파티션 최구 유효 offset부터 `runId`로 필터링해 재생 및 tail; 커서 없이 종료된 run 구독: 과거 델타를 재생하지 않고 현재 워터마크 기준으로 합성 종료 이벤트 1건만 전송합니다.
- 하트비트는 SSE 주석 행 `: heartbeat`(`id` 없음, 이벤트 로그 미기록, 클라이언트 `Last-Event-ID` 미갱신)이며 간격은 `demo.run.sse-heartbeat`(기본 15초, `0`으로 비활성화)입니다.
- 유휴 상태에서는 `demo.run.sse-idle-db-check`(기본 5초)마다 DB run 상태를 확인하며, DB는 종료되었으나 스트림에 종료 이벤트가 도착하지 않은 경우(DB 커밋 후 이벤트 기록 전 크래시 보완) 합성 종료 이벤트 1건을 전송하고 스트림을 종료합니다.
- 스트림 시작 전 오류(`400/401/404/410/503`)는 일반 HTTP JSON으로 응답하고, 시작 후 읽기 예외는 스택 트레이스를 노출하지 않고 `run_failed` 이벤트로 변환해 종료합니다. 클라이언트 연결 해제는 구독만 취소하며 **run 상태를 변경하지 않습니다**. 생성 중단은 반드시 별도 cancel API를 호출해야 합니다.

```bash
# 断线续流示例：请求头 Last-Event-ID 优先于 lastEventId 查询参数
curl -N http://localhost:8081/api/chat/runs/<runId>/stream \
  -H 'Accept: text/event-stream' \
  -H 'Last-Event-ID: 0:12' \
  -H 'X-API-Key: <api-key>'
```

#### 3.3 EventSource와 fetch 스트리밍의 인증 차이

인증 활성화 시(`demo.auth.enabled=true`) `/api/chat/**`는 보호 경로가 되어 `Authorization: Bearer <key>` 또는 `X-API-Key: <key>`를 지원합니다. 네이티브 `EventSource`는 **커스텀 요청 헤더를 지정할 수 없으므로** 두 가지 연동 방식이 있습니다:

1. **권장: `fetch` + `ReadableStream`(또는 `@microsoft/fetch-event-source`)** — 인증 헤더와 `Last-Event-ID`를 함께 전달할 수 있으며 URL에 비밀 키를 넣지 않습니다:

```javascript
let lastEventId = null;
async function openStream(runId) {
  const headers = { Accept: 'text/event-stream', 'X-API-Key': '<api-key>' };
  if (lastEventId) headers['Last-Event-ID'] = lastEventId;
  const resp = await fetch(`/api/chat/runs/${runId}/stream`, { headers });
  if (!resp.ok) {
    // 流开始前错误为普通 HTTP JSON（401/404/410 等），按 resp.json() 处理
    throw new Error(`HTTP ${resp.status}`);
  }
  const reader = resp.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += value;
    let index;
    while ((index = buffer.indexOf('\n\n')) >= 0) {
      const frame = buffer.slice(0, index);
      buffer = buffer.slice(index + 2);
      let event = 'message';
      let data = [];
      for (const line of frame.split('\n')) {
        if (line.startsWith('id:')) lastEventId = line.slice(3).trim();
        else if (line.startsWith('event:')) event = line.slice(6).trim();
        else if (line.startsWith('data:')) data.push(line.slice(5).trim());
        // 以 ':' 开头的心跳注释行直接忽略
      }
      if (data.length) handleEvent(event, JSON.parse(data.join('\n')));
    }
  }
}
openStream(runId).catch(() => setTimeout(() => openStream(runId), 1000));
```

2. **네이티브 `EventSource`**는 게이트웨이/세션 쿠키로 인증을 처리하는 환경에만 적합하며 URL의 `?lastEventId=0:12`로 이어받을 수 있습니다.
   장기 API Key를 쿼리 파라미터에 넣지 마세요(프록시/접근 로그와 브라우저 히스토리에 남음). 또한 `EventSource`에서 커스텀 `Authorization` 헤더에 의존하지 마세요.

#### 3.4 리버스 프록시 및 게이트웨이 주의 사항

SSE는 장시간 연결을 유지하며 프레임 단위로 전송해야 하므로 배포 시 응답 버퍼링과 압축을 끄고 읽기 타임아웃을 하트비트 주기보다 길게 설정해야 합니다:

- 응답에는 이미 `Cache-Control: no-cache`와 `X-Accel-Buffering: no`가 포함되어 있으며, Nginx에서는 `proxy_http_version 1.1; proxy_buffering off; proxy_cache off; gzip off; proxy_read_timeout 3600s;`를 명시적으로 설정하는 것이 좋습니다(`proxy_read_timeout`은 `demo.run.sse-heartbeat` 및 활성화된 경우 유휴 DB 체크 주기보다 커야 함).
- 클라우드 게이트웨이/CDN/로드밸런서에서 `text/event-stream`에 대한 버퍼링·압축·캐싱을 끄고 SSE에 `Content-Encoding: gzip`을 적용하지 마세요.
- 프록시/게이트웨이가 연결을 끊거나 타임아웃하기 전에 클라이언트는 `Last-Event-ID`로 자동 이어받기할 수 있습니다. 스트림 완료 후에도 `lastEventId`를 보관하되 종료된 run의 이벤트는 만료될 수 있으므로 `410` 수신 시 상태/이력 API로 전환하세요.
- 프록시가 단일 연결 최대 시간을 제한하는 경우 `demo.run.run-timeout`보다 크게 설정하거나 하트비트 유휴 회수 및 끊김 재연결과 함께 사용하세요.

#### 3.5 설정 항목 총람

`spring.kafka.*` 외의 비동기 run 관련 설정은 `RunProperties`(접두사 `demo.run`)와 `RetentionProperties`(접두사 `demo.retention`)에 선언되어 있으며 기본값은 `application.yml`에 있습니다:

| 설정 항목 | 기본값 | 설명 |
| - | - | - |
| `demo.run.role` | `all` | 실행 역할: `all` / `api` / `worker` |
| `demo.run.queue` | `kafka` | 명령 큐 구현: `kafka` / `memory`(`memory`는 로컬/테스트 전용) |
| `demo.run.event-log` | `kafka` | 이벤트 로그 구현: `kafka` / `memory`(`memory`는 로컬/테스트 전용) |
| `demo.run.default-user-id` | `local-user` | 인증 비활성화 시 기본 사용자 |
| `demo.run.max-active-per-user` | `2` | 사용자당 최대 활성 run 수 |
| `demo.run.create-rate-limit-per-minute` | `30` | 사용자당 분당 run 생성 상한 |
| `demo.run.max-input-chars` | `8000` | 1회 입력 최대 문자 수 |
| `demo.run.max-attempts` | `3` | run 최대 시도 횟수(최초 포함) |
| `demo.run.run-timeout` | `30m` | 단일 run 최대 실행 시간; 초과 시 `FAILED / RUN_TIMEOUT` |
| `demo.run.lease-duration` | `60s` | Worker 리스 기간 |
| `demo.run.lease-renew-interval` | `15s` | 리스 갱신 간격 |
| `demo.run.reaper-interval` | `15s` | Reaper 대조 스캔 주기 |
| `demo.run.queued-stale-threshold` | `30s` | 정체된 `QUEUED` 명령 재전송 임계값 |
| `demo.run.shutdown-grace` | `20s` | Worker 우아한 종료 대기 창; 초과 시 종료 상태를 기록하지 않고 리스를 해제해 `QUEUED`로 복귀 |
| `demo.run.sse-heartbeat` | `15s` | SSE 하트비트 간격; `0`이면 비활성화 |
| `demo.run.sse-idle-db-check` | `5s` | SSE 유휴 DB 종료 상태 폴백 확인 간격; `0`이면 비활성화 |
| `demo.run.event-coalesce-window` | `80ms` | `content`/`thinking` 병합 시간 창 |
| `demo.run.event-coalesce-max-chars` | `512` | 델타 병합 문자 임계값(도달 시 즉시 기록) |
| `demo.run.memory-queue-capacity` | `1000` | 메모리 큐 용량(`queue=memory`) |
| `demo.run.memory-event-max-events` | `10000` | 메모리 이벤트 로그 최대 이벤트 수(`event-log=memory`) |
| `demo.run.memory-event-retention` | `2h` | 메모리 이벤트 로그 보존 창(`event-log=memory`) |
| `demo.run.kafka.commands-topic` | `agent.runs.commands` | 작업 명령 Topic |
| `demo.run.kafka.events-topic` | `agent.runs.events` | 이벤트 로그 Topic |
| `demo.run.kafka.dlt-topic` | `agent.runs.commands.dlt` | 잘못된 명령용 데드레터 Topic |
| `demo.run.kafka.consumer-group-id` | `agent-run-worker` | 명령 컨슈머 그룹 |
| `demo.run.kafka.topic-partitions` | `6` | 신규 Topic 파티션 수 |
| `demo.run.kafka.topic-replicas` | `1` | 신규 Topic 복제본 수(로컬 1; 프로덕션 ≥3 필수) |
| `demo.run.kafka.commands-retention` | `7d` | 명령 Topic 보존 기간 |
| `demo.run.kafka.events-retention` | `2h` | 이벤트 Topic 보존 기간(끊김 재연결 창을 포함해야 함) |
| `demo.run.kafka.dlt-retention` | `14d` | 데드레터 Topic 보존 기간 |
| `demo.run.kafka.produce-timeout` | `10s` | 프로듀서 메타데이터/ACK 대기 타임아웃 |
| `demo.run.kafka.consumer-concurrency` | `2` | 단일 Worker 컨슈머 동시성 |
| `demo.run.kafka.max-poll-records` | `1` | 1회 poll 최대 명령 수 |
| `demo.run.kafka.auto-create-topics` | `true` | 앱의 Topic 자동 생성 여부(프로덕션은 비활성화 후 운영팀 사전 생성 권장) |
| `demo.run.kafka.topic-cleanup-policy-compact-delete` | `false` | `compact,delete` 정리 정책 사용 여부 |
| `demo.retention.enabled` | `false` | 세션 데이터 보존 정리 스위치 |
| `demo.retention.cron` | `0 30 3 * * *` | 정리 스케줄 cron |
| `demo.retention.message-days` | `90` | 메시지 보존 일수 |
| `demo.retention.run-days` | `30` | 종료 run 보존 일수 |
| `demo.retention.batch-size` | `500` | 1회 배치 삭제 건수 |

`spring.kafka.producer.*` 기본값은 `acks=all`, `retries=5`, `enable.idempotence=true`, `compression.type=lz4`이며,
`spring.kafka.consumer.enable-auto-commit=false`, `auto-offset-reset=earliest`로 Kafka 큐 컨슈머는 독립 컨슈머와 수동 오프셋 커밋을 사용합니다.
`demo.retention.enabled=true` 활성화 시 정리 작업은 보존 기간이 지난 메시지와 종료된 run만 삭제하며 `QUEUED` / `RUNNING`은 절대 삭제하지 않습니다. `db/schema-mysql.sql`도 함께 동기화 유지됩니다.

#### 3.6 Kafka 프로덕션 배포 시 주의 사항

- 로컬 Docker Compose는 단일 노드 KRaft(복제본 1)로 개발/검증 전용입니다. 프로덕션은 브로커 ≥3대, Topic 복제본 ≥3, `min.insync.replicas=2`, `unclean.leader.election.enable=false`를 요구하며 프로듀서의 `acks=all`과 멱등 프로듀서를 유지해야 합니다.
- 프로덕션에서는 브로커 자동 Topic 생성(`auto.create.topics.enable=false`)과 `demo.run.kafka.auto-create-topics=false`를 설정하고, 운영팀이 파티션·복제본·보존 기간·정리 정책에 맞춰 명령/이벤트/DLT Topic을 사전 생성하세요.
- Topic 의미론: 명령 Topic key=`sessionId`(영속 작업 전달, 중복 명령은 DB CAS로 멱등 제거, 잘못된/역직렬화 불가 명령은 DLT 이동), 이벤트 Topic key=`runId`(`{partition}:{offset}` 기준 재생/이어받기). 이벤트 보존 기간은 일반 run 실행 시간과 클라이언트 재연결 창을 충분히 덮어야 하며 만료 시 SSE는 `410`을 반환하고 결과는 DB에서 조회합니다.
- 컨슈머 lag, 프로듀스 실패, 재시도 횟수, DLT 건수, SSE 활성 연결 수를 모니터링에 연동하세요. Kafka SASL/SSL 인증, ACL, 비밀 키는 환경 변수/시크릿 관리에서만 주입하고 저장소나 `.env.example`에 기록하지 마세요.
- 멀티 인스턴스: `api` 역할은 HTTP/SSE와 큐 적재를, `worker` 역할은 명령 소비·리스 실행·Reaper를 담당하며 Kafka와 공유 DB를 함께 사용합니다(멀티 호스트는 MySQL/PostgreSQL 전환, 로컬 SQLite는 단일 호스트 검증 전용). 리스는 DB CAS + `attempt` 펜싱으로 보장되며 Reaper가 DB 진실 원천 기준으로 만료 리스를 회수하고 정체된 `QUEUED` 명령을 재전송합니다.

### 4. 채팅 화면

별도 빌드가 필요 없는 내장 채팅 화면을 제공하며 소스는 `starter/src/main/resources/static/`(`chat.html` / `chat.css` / `chat.js`)에 위치해 앱과 함께 패키징됩니다(**Node 불필요, 프론트엔드 별도 배포 불필요**). `ChatPageController`가 `/chat`을 `static/chat.html`에 매핑하고 루트 `/`는 `/chat`으로 리다이렉트합니다.

| 채팅 화면(라이트 데스크톱) | 채팅 화면(다크 데스크톱) |
| - | - |
| ![채팅 화면(라이트 데스크톱)](docs/images/chat-light-desktop.jpg) | ![채팅 화면(다크 데스크톱)](docs/images/chat-dark-desktop.jpg) |

모바일 스크린샷은 상단 "화면 미리보기"를 참고하세요.

화면 기능:

- **비주얼 및 모션**: 오로라 글로우 + 미세 그리드 + 노이즈 배경, 글래스모피즘 사이드바와 입력 영역, 통일된 라인 아이콘과 브랜드 심볼; Chrome Modern Web Guidance(대비, `prefers-reduced-motion`, `:has()`, CSS 중첩, `@starting-style`, 네이티브 `<dialog>`, 포커스 가시성 및 본문 바로가기 링크) 준수, 외부 의존성 제로, 오프라인 사용 가능;
- 좌측 세션 목록: 페이지네이션 로딩(제목은 해당 세션의 첫 사용자 메시지), 검색 필터, 새 대화, 세션 삭제(활성 run 존재 시 먼저 취소하도록 안내);
- 우측 메시지 스트림: 사용자 말풍선, 어시스턴트 답변(Markdown 렌더링), 접이식 사고 과정 패널, 도구 호출 단계 목록(실행 중/성공/실패 상태와 소요 시간), 답변 복사(복사 후 잠시 "복사됨" 표시);
- **웰컴 영역**: 빈 세션에 브랜드 심볼, 안내 문구 및 빠른 프롬프트(클릭 시 입력창에 자동 입력) 표시;
- **사고 과정(기본 접힘)**: 펼치면 한 번의 ReAct 루프에 주입된 전체 내용—프롬프트 주입(시스템 프롬프트 / 런타임 힌트), 각 모델 호출의 이력 메시지 주입과 사용 가능 도구 목록, 도구 호출 인자와 결과 델타—을 확인할 수 있습니다;
- **중단 후 전송**: 스트리밍 출력 중에도 전송 가능—일반 전송은 대기열에 들어가 현재 run 종료 후 자동 전송되며, "중단하고 전송"을 클릭하면 현재 run을 취소하고 종료 상태를 확인한 뒤 새 메시지를 즉시 전송합니다;
- **토큰 하단 바**: 화면 하단에 세부 토큰 사용량(입력 / 출력 / 캐시 히트 / 캐시 쓰기 / 추론 / 도구 프롬프트 / 합계)과 모델 호출 횟수를 실시간 표시하며, 백엔드도 `[token] 模型调用用量` 및 `[token] run 汇总` 로그를 함께 출력합니다;
- **첨부 파일**: **이미지/파일 붙여넣기**, **대화창 드래그 앤 드롭**, "첨부" 버튼 파일 선택 지원; 업로드 후 입력창 상단에 썸네일(이미지) 또는 파일 카드로 표시되며 개별 삭제 가능; 전송 후 이미지는 사용자 말풍선에 바로 표시되고 이력에도 유지됩니다. 이미지는 멀티모달 `ImageBlock`으로 모델 입력에 전달되고, 텍스트 첨부는 절단 후 인라인 포함, 그 외 형식은 이름/유형/크기 정보만 전달합니다;
- **도구 승인(HITL)**: 권한 판정이 ASK인 도구(데모 템플릿에서는 `execute` 셸과 `delete_note`)는 즉시 실행되지 않고 Agent가 일시 중지하며 `confirm_required` 이벤트를 전송해 화면에 승인 카드(도구명 + 인자 + 허용 / 거부)를 띄웁니다. 결정은 `POST /api/chat/runs`의 `confirmations`로 제출해 실행을 재개합니다. 새로고침이나 세션 전환 시 `GET /api/chat/sessions/{sessionId}/pending-confirmations`로 카드를 복원하며, 승인 대기 중 일반 메시지를 보내도 충돌하지 않고 명확한 `CONFIRMATION_REQUIRED` 안내를 반환합니다. 일시 중지 상태는 `agentscope_sessions`에 저장되어 재시작 후에도 유지됩니다;
- **권한 레벨**: 입력 도구 모음의 "권한" 드롭다운은 6단계(**기본 확인 / 자동 편집 / 묻지 않음 / 읽기 전용 탐색 / 무인 모드 / 전체 접근**)를 지원하며 세션별로 저장되어 다음 run부터 적용됩니다. "자동 편집"은 작업 디렉터리 내 파일 수정을 자동 허용, "읽기 전용 탐색"은 읽기만 허용하고 쓰기/명령을 거부, "무인 모드"는 확인이 필요한 작업을 즉시 거부합니다. "묻지 않음"은 금지 규칙과 도구 내장 안전 검사를 유지하고, "전체 접근"은 금지 규칙까지 허용합니다(도구 내장 안전 검사는 우회 불가). 레벨 전환은 이미 승인 대기 중인 호출을 암묵적으로 처리하지 않습니다;
- 스트리밍 파이프라인: `POST /api/chat/runs`로 run 생성 후 `fetch` + `ReadableStream`으로 `GET /api/chat/runs/{runId}/stream`을 구독해 `run_started` / `thinking` / `content` / `prompt` / `context` / `tool_start` / `tool_args` / `tool_result` / `tool_end` / `usage` / `confirm_required` / `external_execution_required` / `run_completed` / `run_failed` / `run_cancelled` 이벤트를 소비하며, "생성 중지"(`POST /api/chat/runs/{runId}/cancel`)와 끊김 이어받기(`Last-Event-ID` 헤더 + `?lastEventId=` 폴백)를 지원합니다;
- 이력 재생: 세션 전환 시 `GET /api/chat/sessions/{sessionId}/messages` 커서 페이지네이션으로 이전 메시지 로드;
- **테마 및 반응형**: `color-scheme: light dark`와 CSS `light-dark()`로 시스템 라이트 / 다크를 자동 추적(수동 전환 버튼 없음); 좁은 화면에서는 사이드바가 자동 접히며 배경 클릭, `Esc` 닫기, 포커스 관리를 지원합니다;
- **정적 리소스 버저닝 및 캐시**: 페이지가 `?v=` 버전 파라미터가 붙은 `chat.css` / `chat.js`를 참조하고 서버는 정적 리소스에 일괄 `Cache-Control: no-cache`(`spring.web.resources.cache.cachecontrol.no-cache=true`)를 반환해 브라우저가 매번 원본을 검증하도록 하여 HTML은 갱신됐는데 이전 CSS/JS 캐시가 쓰이는 문제를 방지합니다.

인증 안내: 페이지와 정적 리소스는 `demo.auth.public-paths`에 포함되어 있으며(브라우저가 페이지 로드 시 API Key를 보낼 수 없으므로), 페이지에서 호출하는 `/api/**` 요청에는 필요에 따라 `X-API-Key`를 첨부합니다. 인증 비활성화 시 `demo.run.default-user-id`를 로컬 기본 사용자로 사용합니다. 인증 활성화 시(`demo.auth.enabled=true`) API가 `401`을 반환하면 "자격 증명 필요" 대화상자가 뜨고, API Key(`demo.auth.api-key`와 일치)를 입력하면 로컬 브라우저 `localStorage`에만 저장한 뒤 자동 재시도합니다.

#### 첨부 파일 업로드 및 저장 전략

첨부 파일은 먼저 업로드한 뒤 run에서 참조하며 바이트 본문은 **DB에 저장하지 않습니다**:

```bash
# 上传（multipart，字段名 file）
curl -X POST http://localhost:8081/api/chat/attachments -F "file=@./screenshot.png;type=image/png"
# → 201 {"id":"...","name":"screenshot.png","mediaType":"image/png","size":12345,"url":"/api/chat/attachments/..."}

# 创建 run 时携带（可只发附件，input 留空）
curl -X POST http://localhost:8081/api/chat/runs -H 'Content-Type: application/json' \
  -d '{"sessionId":"<sid>","input":"请描述这张图片","attachmentIds":["<id>"]}'
```

설정(`demo.attachment.*`):

| 설정 항목 | 기본값 | 설명 |
| - | - | - |
| `enabled` | `true` | 첨부 파일 업로드 활성화 여부 |
| `storage` | `local` | 저장 전략명; 일치하는 전략이 없으면 시작 시 즉시 실패 |
| `local-dir` | `.agentscope/uploads` | 로컬 전략 루트 디렉터리, `{yyyy-MM-dd}/{attachmentId}{ext}` 경로로 저장 |
| `max-file-size` | `10MB` | 단일 파일 크기 상한, 초과 시 400 반환 |
| `max-files-per-message` | `6` | 메시지당 최대 첨부 수, 초과 시 400 반환 |
| `inline-text-max-chars` | `20000` | 텍스트 첨부를 모델 입력에 인라인할 때의 절단 길이 |
| `oss.endpoint` / `oss.bucket` / `oss.prefix` | 비어 있음 / 비어 있음 / `attachments` | `storage=oss`일 때 OSS 엔드포인트, Bucket 및 객체 접두사 |
| `oss.access-key-id` / `oss.access-key-secret` / `oss.security-token` | 비어 있음 | OSS 자격 증명, 환경 변수 또는 `application-local.yml`에서만 주입 |

모델 입력 매핑: 이미지 → `ImageBlock(Base64)`; 텍스트 계열(`text/*`, JSON/XML/YAML/CSV…) → 절단 후 인라인 포함;
그 외 형식(PDF, Office, 압축 파일…) → 이름/유형/크기 정보만 전달.

**저장 전략 확장**: `org.example.scaffold.attachment.AttachmentStorage`를 구현해 Spring Bean으로 등록하고 `demo.attachment.storage`에 해당 전략명을 지정하기만 하면(오브젝트 스토리지, NAS, 암호화 저장 등) 업로드 / 미리보기 / run 해석 / 삭제 호출부를 수정할 필요가 없습니다.

> 인증 활성화 시(`demo.auth.enabled=true`) 이력 메시지의 이미지는 프론트엔드가 `X-API-Key`를 실은 `fetch`로 가져와 `blob:` URL로 표시합니다(`<img src>`는 커스텀 헤더 전송 불가). 입력 영역 썸네일은 로컬 `objectURL`을 사용하므로 영향이 없습니다.
> 첨부 저장소는 Alibaba Cloud OSS(`demo.attachment.storage=oss`)로 전환할 수 있으며 메타데이터는 여전히 로컬 DB 테이블에 저장됩니다.

### 5. 관리자 콘솔

진입점 <http://localhost:8081/admin>(채팅 화면 우측 상단에도 링크 있음), 소스는 `starter/src/main/resources/static/admin.*`에 있으며 마찬가지로 별도 빌드 없이 앱과 함께 패키징됩니다. **반드시 비밀번호를 먼저 설정해야 하며** 미설정 시 모든 `/api/admin/**`가 `403`을 반환합니다:

```bash
export DEMO_ADMIN_PASSWORD='your-password'      # 或在 application-local.yml 配置 demo.admin.password
```

로그인 후 메모리 토큰(8시간 유효, 앱 재시작 후 재로그인 필요)이 발급되며 이후 요청에 `X-Admin-Token` 헤더로 전달합니다.

| 관리자 로그인(라이트) | 관리자 모델 설정(다크) |
| - | - |
| ![관리자 로그인(라이트)](docs/images/admin-login-light.jpg) | ![관리자 모델 설정(다크)](docs/images/admin-model-dark.jpg) |

채팅 화면과 동일한 디자인 언어 및 디자인 토큰(오로라 + 미세 그리드 + 노이즈 배경, 글래스모피즘, 라인 아이콘, 통일 브랜드 심볼)을 공유하며 `color-scheme: light dark`와 `light-dark()`로 시스템 라이트 / 다크를 자동 추적합니다(수동 전환 없음). 좁은 화면에서는 내비게이션이 가로 스크롤되며 현재 모듈을 자동 중앙 정렬합니다. `admin.css` / `admin.js`도 `?v=` 버전 파라미터를 사용하며 정적 리소스는 `Cache-Control: no-cache`로 제공됩니다.

| 모듈 | 기능 |
| - | - |
| 모델 설정 | provider, 모델, base-url, API Key(마스킹 값만 표시) 조회 / 전환 및 즉시 핫 스왑 |
| 시스템 프롬프트 | DB로 시스템 프롬프트 덮어쓰기; "기본값 복원"으로 덮어쓰기 삭제 및 `demo.agent.system-prompt` 복귀 |
| 세션 관리 | 전체 사용자 세션 목록, 세션 삭제(메시지 및 run 레코드 동시 정리) |
| 대화 이력 | 임의 세션의 메시지 조회(본문 복호화 실패 시 플레이스홀더 문구로 폴백) |
| 사용자 권한 | 권한 모드 및 규칙 조회와 업데이트 |
| 압축 정책 | 컨텍스트 압축 스위치 및 트리거 / 유지 메시지 수 설정 |
| 스킬 마운트 | 내장 스킬 이름별 활성/비활성; **커스텀 스킬**(이름 + 설명 + Markdown 본문) CRUD |
| 도구 설정 | 내장 도구 이름별 활성/비활성; **커스텀 HTTP 도구**(메서드 / URL 템플릿 / 헤더 / 입력 Schema / 타임아웃) CRUD |
| 감사 로그 | `logs/agent.log` 끝부분 N행 읽기 전용 조회 및 키워드 필터링 |
| 메트릭 모니터링 | JVM 메트릭 + run 통계 + Micrometer meters |

**적용 시점**: 모든 오버라이드 항목과 커스텀 도구 / 스킬은 Agent 생성 시마다 DB에서 읽으므로 **저장 후 다음 run부터 재시작 없이 즉시 적용**되며, 실행 중인 run에는 영향을 주지 않습니다.

**커스텀 도구 보안 경계**: "URL 템플릿 렌더링 + 1회 HTTP 호출"로 고정되어 동적 코드를 실행하지 않습니다. URL은 http/https만 허용, 내장 도구와 이름 중복 불가, 입력 Schema는 반드시 `type=object`, 10,000자 초과 응답은 절단되며, 비-2xx / 타임아웃 / 네트워크 오류는 run을 중단하지 않고 오류 결과로 모델에 반환합니다.

주요 API:

| 메서드 | 경로 | 설명 |
| - | - | - |
| `POST` | `/api/admin/login` | 비밀번호로 토큰 발급(공개) |
| `GET` | `/api/admin/session` | 비밀번호 설정 여부 / 로그인 여부 확인(공개) |
| `POST` | `/api/admin/logout` | 토큰 폐기 |
| `GET/PUT/DELETE` | `/api/admin/model/config` | 모델 설정 조회 / 업데이트 / 삭제 |
| `POST` | `/api/admin/model/config/refresh` | 외부 DB 수정 후 현재 노드 리프레시 |
| `GET/PUT` | `/api/admin/agent/config` | 시스템 프롬프트, 압축 정책, 내장 도구 및 스킬 활성/비활성 |
| `GET/POST` | `/api/admin/custom-tools`, `/api/admin/custom-skills` | 커스텀 도구 / 스킬 목록 및 생성 |
| `PUT/DELETE` | `/api/admin/custom-tools/{name}`, `/api/admin/custom-skills/{name}` | 수정 및 삭제 |
| `GET/DELETE` | `/api/admin/sessions`, `/api/admin/sessions/{id}`, `/api/admin/sessions/{id}/messages` | 세션 및 대화 이력 |
| `GET/PUT` | `/api/admin/permissions` | 권한 |
| `GET` | `/api/admin/audit/logs?lines=&keyword=` | 감사 로그 |
| `GET` | `/api/admin/metrics` | 메트릭 |

### 6. 확장 기능 및 프로덕션 설정

스캐폴드는 기본 동작을 유지하면서 AgentScope Java 2.0.5의 공식 확장과 프로덕션 기능을 보완했습니다. 모든 기능은 기본적으로 비활성화되거나 호환 기본값을 유지하며 필요에 따라 `application.yml` / 환경 변수로 활성화할 수 있습니다.

#### 6.1 공식 확장

| 기능 | 설정 접두사 | 설명 |
| - | - | - |
| MCP 도구 | `demo.agent.mcp.*` | `stdio` / `sse` / `streamable-http` 지원, Harness가 연결 생명주기 관리; allow/deny/strict-allow, 도구 필터링 및 등록 리스너 지원 |
| RAG 지식 베이스 | `demo.agent.rag.*` | `provider=simple`(인메모리 벡터 스토어 + DashScope/OpenAI Embedding) 또는 `bailian`; `mode=tool`은 검색 도구 노출, `mode=auto`는 매 호출 전 자동 검색 후 컨텍스트 주입; 시작 디렉터리 임포트 선택 가능 |
| Mem0 장기 기억 | `demo.agent.long-term-memory.*` | `Mem0Client` 기반 애플리케이션 계층 통합, userId별 유한 캐시로 스토어 인스턴스 보관; `mode=record/retrieve/both`로 호출 전 검색 주입 및 종료 후 대화 기록 |
| 샌드박스 및 파일시스템 | `demo.agent.filesystem.*` | `local` / `docker` / `kubernetes` / `e2b` / `daytona` / `agentrun` / `remote` 지원; 통합 `isolation-scope`(기본 `USER` 멀티 테넌트 버킷); 기존 `demo.agent.sandbox-enabled` 호환 |
| 스킬 마켓 | `demo.agent.skills.market.*` | 공식 Git / MySQL / PostgreSQL 스킬 저장소 지원; DB 저장소는 테이블을 자동 생성하지 않으므로 먼저 `db/schema-skill-mysql.sql` 또는 `db/schema-skill-postgresql.sql` 실행 필요 |
| 스킬 자가 학습 및 정리 | `demo.agent.skills.learning.*` | 스킬 관리 도구, 승격 게이트(`reject-all` / `local`), 환경/카나리/허용 목록 필터; 백그라운드 정리는 장수명 유지보수 Agent가 수행 |
| 외부 채널 | `demo.channel.*` | Feishu / DingTalk / GitHub / GitLab / WeCom 지원; 콜백 경로 `/api/channels/**`는 기본 공개(채널 자체 서명 검증), 활성화 시 `GatewayBootstrap`이 게이트웨이 기동 |

#### 6.2 SDK 핵심 기능

| 기능 | 진입점 / 설정 | 설명 |
| - | - | - |
| 구조화 출력 | `POST /api/chat/structured` | 요청 본문 `{sessionId, input, schema}`, JSON Schema에 맞춰 `{runId, replyId, data}` 동기 반환; 비동기 run 큐 및 이력 테이블을 거치지 않음 |
| 모델 폴백 | `demo.model.fallback.*` | 주 모델 재시도 실패 시 공식 `fallbackModel`로 자동 전환; 예비 모델은 시작 시 검증하며 실패 시 즉시 실패 |
| 멀티모달 메시지 | 첨부 업로드 + `attachmentIds` | 이미지 → `ImageBlock(Base64)`, 오디오/비디오 → `DataBlock(Base64)`, 텍스트 계열 절단 인라인 |
| 도구 그룹 | `demo.agent.tool-groups.*` | 그룹 단위 도구 활성화, `META` / `SKILL` 그룹 지원; 활성화 시 메타 도구 `reset_equipped_tools` 자동 등록 |
| 요청 단위 도구 | `POST /api/chat/runs`의 `requestTools` | 단일 요청에 도구 Schema 포함, `RequestToolProvider`와 `RuntimeContext`로 주입되어 해당 run에만 적용 |
| 외부 실행 도구 | `demo.agent.external-tools.enabled=true` | 샘플 도구 `external_sync` 호출 시 일시 중지하고 `external_execution_required` 발행; 다음 요청의 `externalExecutions`로 결과를 채워 재개 |
| 내장 미들웨어 | `demo.agent.middleware.final-answer-filter-enabled` | 설정에 따라 공식 최종 답변 필터 미들웨어 활성화 |
| 6단계 권한 모드 | `GET/PUT /api/chat/sessions/{sessionId}/permission-level` | `ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full` |
| Redis 세션 및 분산 저장소 | `agentscope.redis.*` / `agentscope.distributed.*` / `agentscope.state.store=redis` | `JedisPooled` 공유; Redis 세션 상태 저장 및 `RedisDistributedStore` 지원; `demo.run.rate-limit-backend=redis`로 멀티 노드 슬라이딩 윈도우 속도 제한 활성화 |
| 멀티 테넌트 격리 | `demo.agent.filesystem.isolation-scope=USER` | 사용자별 워크스페이스 버킷 분리; `remote` 모드는 분산 저장소 필요, `kubernetes` 모드는 `warm-pool-name` 필수 |

#### 6.3 엔지니어링 기능

- **Redis 속도 제한**: `docker-compose.yml`에 헬스 체크 포함 Redis 서비스 내장; `scripts/dev-up.sh`가 Kafka와 Redis 준비를 대기; `demo.run.rate-limit-backend=redis`는 Lua ZSET 슬라이딩 윈도우로 멀티 노드 간 할당량을 공유합니다(노드 시계 동기화 필요).
- **모델 설정 멀티 노드 브로드캐스트**: `demo.model.broadcast.enabled=true` 시 전용 Kafka Topic으로 `SAVE/CLEAR/REFRESH` 경량 이벤트(비밀 키 미포함)를 브로드캐스트하며, 각 노드가 고유 컨슈머 그룹으로 소비 후 DB를 재조회해 로컬 모델을 갱신합니다.
- **관측성(Observability)**: `demo.observability.otel.enabled=true`로 OTLP HTTP 내보내기 활성화(`service-name` / `timeout` 설정 가능); `demo.observability.metrics.prometheus-enabled=true`로 `PrometheusMeterRegistry` 등록 및 Actuator를 통해 `/actuator/prometheus` 노출.
- **OSS 첨부 저장소**: `demo.attachment.storage=oss`는 Alibaba Cloud OSS SDK로 저장·조회·삭제하며 객체 키는 `{prefix}/{yyyy-MM-dd}/{attachmentId}{ext}`입니다. 자격 증명은 환경 변수나 로컬 무시 파일에서만 주입합니다.
- **신규 API**: `POST /api/chat/structured`, `GET /api/chat/sessions/{sessionId}/pending-external-executions`; `POST /api/chat/runs`에 선택 필드 `requestTools`와 `externalExecutions` 추가.

## 디렉터리 구조

```text
starter/src/main/java/org/example
├── App.java                                      # @SpringBootApplication 启动类
├── scaffold/                                     # 脚手架层：Agent 装配 + 通用能力（工具等为示例实现）
│   ├── common/crypto/
│   │   └── SensitiveTextCipher.java              # 通用敏感文本 AES-256-GCM 加解密（ENC1: 密文，不依赖业务模型）
│   ├── config/
│   │   └── AgentConfiguration.java               # Tool / Middleware / HarnessAgent 装配
│   ├── controller/
│   │   └── model/
│   │       ├── dto/ModelConfigResponse.java      # HTTP 响应 DTO（脱敏 API Key）
│   │       └── ModelConfigController.java        # 模型配置管理 HTTP 接口（查询 / 更新 / 删除 / 刷新）
│   ├── model/
│   │   ├── config/
│   │   │   ├── ModelConfiguration.java           # 模型存储 / 加密 / Provider / ReloadableModel / 配置服务装配
│   │   │   └── ModelConfig.java                  # 已解析生效的模型配置（来源 DATABASE / PROPERTIES）
│   │   ├── service/
│   │   │   ├── ModelConfigInput.java             # 配置服务入参（管理端 / CLI 共用）
│   │   │   └── ModelConfigService.java           # 启动加载 / 字段继承 / 校验 / 保存 / 热刷新
│   │   ├── persistence/
│   │   │   ├── StoredModelConfig.java            # 模型配置表行对象
│   │   │   ├── ModelConfigSql.java               # 模型配置表 SQL 集中定义（? 占位符）
│   │   │   ├── ModelConfigStore.java             # 模型配置持久化接口（单条默认配置）
│   │   │   └── JdbcModelConfigStore.java         # 模型配置表 JDBC 实现（JdbcTemplate + 事务，启动校验表存在）
│   │   ├── provider/
│   │   │   ├── ModelStrategy.java                # 厂商标识、特有校验与客户端构建策略
│   │   │   ├── DashScopeModelStrategy.java       # 百炼客户端构建策略
│   │   │   ├── OpenAiModelStrategy.java          # OpenAI 兼容客户端构建策略与 base-url 校验
│   │   │   └── ModelProvider.java                # 策略注册表 + 节点内 Model 缓存（不序列化到分布式缓存）
│   │   └── runtime/ReloadableModel.java          # 可原子替换底层 Model 的委托，供 HarnessAgent 长期持有
│   ├── properties/
│   │   ├── AgentProperties.java                  # @ConfigurationProperties("demo.agent")
│   │   ├── AgentStateProperties.java             # @ConfigurationProperties("agentscope.state")
│   │   ├── ModelProperties.java                  # @ConfigurationProperties("demo.model") 兜底模型配置
│   │   └── ModelCryptoProperties.java            # @ConfigurationProperties("agentscope.model.crypto")
│   ├── component/
│   │   ├── tools/WorkspaceTools.java             # 示例工具（注解式）：时间 / 计算器 / 保存笔记
│   │   ├── tools/DeleteNoteTool.java             # 示例工具（ToolBase）：删除笔记 + 内置权限检查
│   │   ├── AuditLogMiddleware.java               # 审计日志中间件（5 个钩子）
│   │   ├── StopOnAllDeniedMiddleware.java        # 全部工具被拒绝时停止循环
│   │   └── EventPrinter.java                     # AgentEvent 流式事件渲染 + HITL 事件收集
│   ├── persistence/
│   │   ├── config/PersistenceConfiguration.java  # DataSource / AgentStateStore / PermissionStateStore 装配
│   │   ├── PermissionSql.java                    # 权限表 SQL 集中定义（全部使用 ? 占位符）
│   │   ├── PermissionStateStore.java             # 权限状态持久化接口（按 userId + sessionId）
│   │   ├── JdbcPermissionStateStore.java         # 权限表 JDBC 实现（启动校验表存在，不建表）
│   │   └── PermissionAwareAgentStateStore.java   # AgentStateStore 装饰器：新会话注入默认权限、权限变更落库
│   ├── state/
│   │   └── TrimmingAgentStateStore.java          # AgentStateStore 装饰器：落库前裁剪上下文
│   └── workspace/WorkspaceInitializer.java       # 工作区准备钩子（Agent 构建前调用，生产可提前准备）
└── demo/                                         # 演示初始化与演示运行内容（生产环境可删除）
    ├── init/
    │   ├── DemoPermissionPolicy.java             # 示例默认权限规则模板
    │   ├── DemoPermissionConfiguration.java      # 注册默认 PermissionContextState Bean
    │   └── DemoWorkspaceInitializer.java         # 启动时从 workspace-template 复制示例工作区文件（幂等）
    ├── channel/ChannelDemo.java                  # ChatUiChannel / SendOptions 演示
    └── runner/AgentDemoRunner.java               # ApplicationRunner：概览 / 引导演示 / 交互对话 / HITL 确认
```

비동기 Run / SSE / Kafka / 관측성 관련 추가 구조(`scaffold` 계층 위치):

```text
scaffold/
├── admin/                        # AdminTokenService、AdminConfigService、AdminQueryService、AdminRegistryService、AdminAuthWebFilter
├── attachment/                   # AttachmentStorage、本地 / OSS 存储策略与附件服务
├── auth/                         # AuthConfiguration、AuthWebFilter、ApiKeyIdentityProvider、RequestIdentity
├── chat/
│   ├── config/RunConfiguration.java          # Run 业务服务、Worker、Reaper、发布器、SSE 服务装配（按 role 条件）
│   ├── event/                                # RunEvent/RunEventType/EventCoordinate、事件日志接口、聚合发布器
│   ├── memory/                               # InMemoryRunQueue、InMemoryRunEventLog（仅本地/测试）
│   ├── queue/                                # RunQueue、RunCommand、处理器与不可用异常
│   ├── run/                                  # ChatRunService、RunStatus、RunStateMachine
│   ├── session/                              # ChatSessionService、SessionConfiguration、SessionRetentionService、RetentionConfiguration
│   ├── sse/RunSseService.java                # SSE 游标校验、重放 + tail、心跳、终态兜底
│   └── worker/                               # RunWorker、RunLeaseManager、RunReaper、WorkerLifecycle
├── kafka/                        # KafkaConfiguration、KafkaRunQueue、KafkaRunEventLog、Topic/分区/初始化
├── controller/
│   ├── admin/                                # 管理后台接口（登录 / 模型 / 系统提示词 / 会话 / 权限 / 自定义工具与技能 / 审计 / 指标）
│   ├── advice/GlobalExceptionHandler.java    # 统一错误体 {code, message, traceId}
│   ├── chat/ChatRunController.java           # Run API / SSE / 取消 / 历史消息
│   ├── chat/ChatSessionController.java       # 会话列表 / 新建 / 删除
│   ├── chat/ChatPageController.java          # 聊天页面入口（/chat → static/chat.html，/ 重定向）
│   ├── chat/dto/                             # HTTP 请求/响应 DTO
│   └── identity/IdentityController.java      # 当前用户信息（/api/me）
├── observability/                # TraceFilter、RunMetrics、Micrometer/OTel 装配
├── persistence/
│   ├── config/                   # 数据源与启动校验（缺表快速失败）
│   ├── message/                  # ConversationMessage、JdbcConversationMessageStore、MessageSql
│   ├── run/                      # AgentRunRecord、JdbcAgentRunStore、AgentRunSql
│   └── session/                  # ChatSessionRecord、JdbcChatSessionStore、ChatSessionSql
├── runtime/                      # 契约 AgentRuntime/AgentRuntimeEvent、AgentEventMapper、DefaultAgentRuntime、AgentFactory
└── properties/                   # Agent/Run/Retention/Auth/Observability/Resilience/Compaction 等配置绑定
```

리소스 디렉터리:

- `starter/src/main/resources/application.yml`: 전체 외부화 설정(`demo.run.*` / `demo.retention.*` 기본값 포함)
- `starter/src/main/resources/application-docker.yml`: docker 프로필 예시(Kafka 주소와 실행 역할만 덮어씀)
- `starter/src/main/resources/db/`: 데이터베이스 초기화 스크립트(`schema-*.sql`)
- `starter/src/main/resources/workspace-template/`: 워크스페이스 템플릿(AGENTS.md, MEMORY.md, knowledge/, skills/, subagents/, tools.json)
- `starter/src/main/resources/skills/`: classpath 스킬 저장소 샘플
- `starter/src/main/resources/static/`: 내장 채팅 화면(`chat.html` / `chat.css` / `chat.js`) 및 관리자 콘솔(`admin.html` / `admin.css` / `admin.js`), 별도 빌드 없이 JAR에 패키징
- `docs/images/`: README 화면 스크린샷(채팅 화면 및 관리자 콘솔)
- 저장소 루트 `docker-compose.yml`(Kafka KRaft 전용), `.env.example`, `scripts/dev-up.sh`: 로컬 의존성 오케스트레이션 및 시작 스크립트

## 컴포넌트 및 코드 매핑

| 기능 | 구현 위치 | 설명 |
| - | - | - |
| 에이전트 | `AgentConfiguration#harnessAgent` | `HarnessAgent.builder()`로 조립, `destroyMethod = "close"` |
| 메시지 및 이벤트 | `EventPrinter`, `AgentDemoRunner#printMessageDemo`, `streamWithHitl` | `Msg` / `ContentBlock` 및 `AgentEvent` 스트리밍 이벤트 |
| Middleware | `AuditLogMiddleware`, `StopOnAllDeniedMiddleware` | 5개 훅: onAgent / onReasoning / onActing / onModelCall / onSystemPrompt |
| Model | `ModelConfiguration`(`ModelConfigService` + `ModelProvider` + `ReloadableModel`) | DB `agentscope_model_config` 우선, `demo.model.*` 폴백; AES-GCM 암호화 Key; 시작 로드 + 핫 리프레시; 사용 가능 Key 없을 시 오프라인 안내 모드 |
| Permission System | `DemoPermissionPolicy`(데모 초기화), `DeleteNoteTool#checkPermissions`, `JdbcPermissionStateStore` | 규칙(ALLOW/ASK/DENY) + 모드 + 도구 내장 검사 + HITL 승인; 기본 권한 템플릿은 데모 초기화에 속하며 권한 컨텍스트는 세션별 영속화 |
| Tool | `WorkspaceTools`(어노테이션), `DeleteNoteTool`(ToolBase) | `Toolkit`에 등록, 어노테이션 방식은 `RuntimeContext` 자동 주입 |
| 컨텍스트 및 AgentState | `RuntimeContext`, `JdbcAgentStateStore` + `TrimmingAgentStateStore` + `PermissionAwareAgentStateStore` | `(userId, sessionId)`별 격리, AgentState 트리밍 후 `agentscope_sessions`에 저장 |
| Harness 아키텍처 | `AgentConfiguration#harnessAgent` | ReAct 루프 위에 워크스페이스 / 메모리 / 압축 / 파일시스템 기능 적층 |
| 컨텍스트 압축 | `CompactionConfig` + `ToolResultEvictionConfig` | 메시지 수 임계값 초과 시 요약 압축; 초대형 도구 결과는 디스크에 저장 후 미리보기 반환 |
| 워크스페이스 Workspace | `WorkspaceInitializer` 훅 + `DemoWorkspaceInitializer` + `workspace-template/` | 스캐폴드는 "Agent 빌드 전 준비 완료" 시점만 정의; 샘플 파일은 데모 초기화가 복사 |
| 메모리 Memory | `MemoryConfig` | 일일 로그 `memory/YYYY-MM-DD.md` + 장기 기억 `MEMORY.md` |
| 파일시스템 Filesystem | `LocalFilesystemSpec`(기본값) | Overlay 의미론 + `ROOTED` 경로 제한 + 설정 가능한 셸 타임아웃 / 출력 상한 |
| 샌드박스 Sandbox | `DockerFilesystemSpec`(`sandbox-enabled=true`) | 컨테이너 내 격리된 파일 작업 및 셸 실행, `IsolationScope.USER` |
| 서브 Agent Subagent | `workspace-template/subagents/researcher.md`, `SubagentDeclaration` | 워크스페이스 선언 + 코드 선언 `reviewer` + 내장 `general-purpose` |
| 스킬 Skill | `workspace-template/skills/weekly-report`, `resources/skills/code-explainer` | 워크스페이스 자동 탐색 + `ClasspathSkillRepository` |
| 플랜 모드 Plan Mode | `enablePlanMode()` / `enterPlanMode()` / `exitPlanMode()` | `plan_enter` / `plan_write` / `plan_exit` 및 `todo_write` |
| Channel | `ChannelDemo` | `agent.channel(ChatUiChannel.create())`, `SendOptions` |

## Spring 관리 방식

모든 컴포넌트가 Bean으로 관리되어 향후 교체하거나 확장 모듈을 추가하기 쉽습니다:

- 모델: `ModelConfiguration`에서 통합 조립:
  - `ModelConfigService`가 시작 시 DB `agentscope_model_config`를 읽고(활성 레코드 우선, 빈 필드는 `demo.model.*` 상속; 없으면 전체 `demo.model.*` 폴백) 검증, API Key 복호화 및 모델 초기화를 수행합니다;
  - `ModelProvider`는 `ModelStrategy` 레지스트리로 벤더 구현을 선택해 모델 클라이언트를 캐싱합니다: `provider=dashscope`는 `DashScopeChatModel`, `provider=openai`는 `OpenAIChatModel`(`base-url` 필수). 구체 전략은 `@Component`로 자동 스캔 등록되며 `ModelConfiguration`은 전략 목록만 주입받으므로 신규 벤더 추가 시 `ModelConfiguration`이나 `ModelProvider`를 수정할 필요가 없습니다;
  - `ReloadableModel`이 `Model`을 구현해 유일한 `Model` Bean으로 `HarnessAgent`에 주입되며, `ModelConfigService#refresh()` 호출 시 내부 모델을 원자적으로 교체하고 실패 시 기존 모델을 유지합니다;
  - `SensitiveTextCipher`(`scaffold.common.crypto` 공용 유틸리티)가 DB의 API Key를 AES-256-GCM(`ENC1:` 접두사)으로 암호화하며 로그와 `toString`에는 마스킹된 요약만 출력합니다;
  - `ModelConfigController`(`scaffold.controller.model`)가 `/api/model/config` 조회 / 업데이트 / 삭제 / 리프레시 API를 제공하며 응답에는 마스킹된 Key만 반환합니다.
- 멀티 노드 배포: `Model`은 각 노드 프로세스 내에서만 캐싱되며 DB 설정이 공유 진실 원천입니다. 현재 저장 및 `/refresh` API는 요청을 받은 노드만 핫 리프레시하며, 노드 간 알림과 로컬 테스트 방법은 "1.4 멀티 노드 `/refresh` 및 MQ 어댑터 안내"를 참고하세요.
- 도구: `WorkspaceTools`, `DeleteNoteTool`은 Bean으로 `harnessAgent` 메서드에 주입되어 동일한 `Toolkit`에 등록됩니다.
- 미들웨어: `AuditLogMiddleware`, `StopOnAllDeniedMiddleware`는 Bean으로 필요에 따라 추가·제거할 수 있습니다.
- 권한: 기본 `PermissionContextState` 템플릿은 선택적 Bean으로 제공되며 데모 계층에서는 `DemoPermissionConfiguration` + `DemoPermissionPolicy`가 `demo.agent.permission-mode`에 따라 생성합니다. 스캐폴드 계층은 데모 규칙을 내장하지 않으며 Bean 미제공 시 "빈 규칙 + DEFAULT 모드" 중립 템플릿을 사용합니다.
- 상태 및 권한: `AgentStateStore` Bean 체인은 `PermissionAwareAgentStateStore -> TrimmingAgentStateStore -> JdbcAgentStateStore`로 구성되어 `JdbcPermissionStateStore`와 같은 `DataSource`(기본 SQLite)를 공유합니다.
- 워크스페이스: `AgentConfiguration`은 선택적 `WorkspaceInitializer` 훅으로 `HarnessAgent` 빌드 전 워크스페이스를 준비합니다. 데모 계층의 `DemoWorkspaceInitializer`는 컨테이너 시작 시 샘플 템플릿을 복사(기존 파일 덮어쓰지 않음)해 오프라인 모드에서도 완전한 워크스페이스를 볼 수 있게 합니다. 훅이 없으면 스캐폴드는 디렉터리만 생성합니다(프로덕션에서는 보통 사전 준비 완료).
- Harness 기능 스위치: `compaction-enabled`, `memory-enabled`, `plan-mode-enabled`, `skills-enabled`, `subagents-enabled`, `sandbox-enabled`.

## 데이터베이스 영속화(기본 SQLite, 다중 DB 지원)

### 초기화 및 테이블 구조

**테이블 생성 DDL은 Java 코드에서 조합하지 않으며** `starter/src/main/resources/db/schema-*.sql`에 일괄 관리되어 배포자가 최초 시작 전 실행합니다(상단 "0.1 데이터베이스 초기화 및 백업" 참고). 앱은 테이블 존재 여부만 검증하고 누락 시 즉시 실패합니다.

| 테이블 | 관리 주체 | 내용 |
| - | - | - |
| `agentscope_sessions` | 공식 `JdbcAgentStateStore`(`agentscope-extensions-jdbc`) | AgentState 등 상태 JSON을 `(session_id, state_key, item_index)`로 저장, `version` 컬럼으로 CAS 낙관적 동시성 지원 |
| `agentscope_permission_state` | `JdbcPermissionStateStore` | `(user_id, session_id)` 기본 키로 권한 모드 `mode`와 전체 `PermissionContextState` JSON(규칙 + 작업 디렉터리) 저장, `updated_at`은 갱신 타임스탬프(epoch 밀리초) |
| `agentscope_model_config` | `JdbcModelConfigStore` | 단일 기본 모델 설정(고정 `id=1`); 빈 필드는 `demo.model.*` 상속, `api_key_encrypted`는 `ENC1:` 접두사 AES-256-GCM 암호문만 저장, `updated_at`은 갱신 타임스탬프(epoch 밀리초) |
| `agent_run` | `JdbcAgentRunStore` | 장시간 run 상태(`QUEUED/RUNNING/COMPLETED/FAILED/CANCELLED`), 리스 `lease_owner/lease_until`, `attempt` 펜싱, `cancel_requested`, 멱등 키 및 사용량 요약; `(user_id, idempotency_key)`와 `(session_id, active_key)` 유일 제약으로 멱등성과 세션당 단일 활성 보장 |
| `conversation_message` | `JdbcConversationMessageStore` | 세션 입력/어시스턴트 메시지, `content_encrypted`는 `ENC1:` 암호문만 저장; `(session_id, created_at)` 인덱스로 커서 페이지네이션·보존 정리·이력 API 지원 |
| `agentscope_admin_config` | `JdbcAdminConfigStore` | 관리자 콘솔 런타임 오버라이드(시스템 프롬프트, 압축 스위치 및 임계값, 비활성 도구 / 스킬), 키·값 모두 문자열이며 Agent 생성 시마다 조회 |
| `agentscope_custom_tool` | `JdbcCustomRegistryStore` | 관리 화면에서 추가한 커스텀 HTTP 도구: 설명, 입력 JSON Schema, HTTP 메서드, URL 템플릿, 정적 헤더, 타임아웃, 활성화 플래그 |
| `agentscope_custom_skill` | `JdbcCustomRegistryStore` | 관리 화면에서 추가한 커스텀 스킬: 설명 + Markdown 본문 + 활성화 플래그; 내장 스킬과 동명일 경우 런타임에 내장 스킬을 덮어씀 |
| `agentscope_attachment` | `JdbcAttachmentStore` | 채팅 첨부 메타데이터: 원본 파일명, MIME, 크기, 저장 전략 및 위치 키; 바이트 본문은 `AttachmentStorage` 전략(현재 로컬 고정 디렉터리)이 담당 |

`agentscope_sessions` 스키마는 사용 중인 `agentscope-extensions-jdbc` 버전의 방언(Dialect)과 일치해야 하며(SQL 파일 헤더 참고) 확장 업그레이드 시 함께 점검해야 합니다. SQLite 기본 파일은 `.agentscope/agentscope.db`이며 백업·복구 방법은 "0.1 데이터베이스 초기화 및 백업"을 참고하세요.

### 설정

데이터소스 설정은 `application.yml`에 작성합니다:

```yaml
spring:
  datasource:
    url: jdbc:sqlite:.agentscope/agentscope.db
    driver-class-name: org.sqlite.JDBC
```

- 시작 시 SQLite DB 파일의 상위 디렉터리를 자동 생성합니다(디렉터리만 생성, 테이블 미생성).
- SQLite 커넥션 풀은 단일 연결(`maximumPoolSize=1`)로 고정해 동시 쓰기로 인한 `SQLITE_BUSY`를 방지합니다.

### SQL 관리 규약

- **DDL**: `resources/db/schema-*.sql`에만 존재하며 Java 코드에는 `CREATE / ALTER / DROP` 등의 DDL 문이 없습니다.
- **DML**: `PermissionSql` / `ModelConfigSql` / `AgentRunSql` / `MessageSql` 상수에 완전한 SQL로 집중 정의(메서드 내 문자열 결합 금지)하고 모두 `?` 플레이스홀더와 `PreparedStatement`로 바인딩합니다.
- **공식 스토리지**: `agentscope_sessions`의 DML은 `agentscope-extensions-jdbc` 방언 구현이 관리(내부도 모두 프리페어드 파라미터 사용)하며 본 프로젝트에서 중복 구현하지 않습니다.
- **크로스 DB 쓰기**: 권한 및 모델 설정 테이블 쓰기는 "트랜잭션 내 `UPDATE` 선행, 미적중 시 `INSERT`" 범용 패턴을 사용해 DB별 고유 upsert 문법에 의존하지 않습니다.

### AgentState 영속화 설정 및 트리밍

Harness가 런타임 컨텍스트 압축(`triggerMessages=30`, `keepMessages=10`)을 수행하지만, 압축 비활성화·실패 또는 컨텍스트 비정상 증가 시 상태 JSON이 무한 팽창하는 것을 막기 위해 영속화 계층에 안전장치를 추가했습니다:

```yaml
agentscope:
  state:
    context-keep-messages: 40   # 落库保留的上下文消息条数（含 compaction 摘要）；0 表示关闭裁剪
```

- **트리밍 시점**: `context`가 `context-keep-messages`를 초과할 때만 동작하며 `save`와 `saveIfVersion` 모두에 적용되고 읽기 시에는 트리밍하지 않습니다. 상한 이내 상태는 그대로 저장되며 `0` 설정 시 트리밍을 비활성화합니다.
- **트리밍 규칙**(`TrimmingAgentStateStore`): 메시지 내용을 수정하지 않고 선택만 수행합니다—가장 최근 compaction 요약 메시지 + 최근 N개 메시지 유지, 예산 내 최근 user 메시지 최대한 유지, 고아 도구 결과가 남지 않도록 트리밍된 접미사가 TOOL 메시지로 시작하지 않게 보정합니다. thinking 블록과 요약 본문은 원형 그대로 보존합니다.
- **보존 필드**: `permissionContext`, `toolContext`, `tasksContext`, `planModeContext`, `summary`, `replyId`, `curIter`, `shutdownInterrupted` 등은 모두 그대로 유지됩니다. 이 프로젝트는 플랜 모드, 작업 목록, 서브 Agent를 활성화하므로 트리밍은 `context`만 교체하며 해당 필드를 비워 런타임 상태 복구를 깨뜨리지 않습니다.
- **버전 관리**: `TrimmingAgentStateStore`는 `supportsVersioning` / `getVersioned` / `saveIfVersion`을 완전히 위임해 래핑으로 인해 CAS 낙관적 동시성이 손실되지 않도록 합니다.

### 읽기/쓰기 흐름

1. **신규 세션**: `getVersioned`에서 `agent_state`를 찾지 못하면 권한 테이블을 먼저 조회하고, 역시 없으면 데모 계층이 제공하는 `PermissionContextState` Bean(`DemoPermissionConfiguration` / `DemoPermissionPolicy`가 `demo.agent.permission-mode`로 구성)을 기본 권한으로 사용해 version=0 초기 AgentState를 반환합니다.
2. **권한 변경 저장**: `/perm` 모드 전환이나 HITL 승인으로 ALLOW 규칙이 추가된 뒤 프레임워크가 `agent_state`를 저장하면 `PermissionAwareAgentStateStore`가 저장 성공(CAS 성공 포함) 후 `permissionContext`를 권한 테이블에 동기화합니다(`saveIfVersion` 충돌 실패 시 미동기화).
3. **기존 세션**: `agent_state` 로드 후 재시작 시 정적 기본 템플릿이 권한을 덮어쓰지 않도록 권한 테이블을 기준으로 권한 컨텍스트를 복원합니다. `agent_state`만 있고 권한 테이블 레코드가 없는 과거 데이터는 권한 테이블에 보완 기록하고, 권한 컨텍스트가 비어 있는 과거 데이터는 기본 템플릿으로 채웁니다.
4. **세션 삭제**: `delete(userId, sessionId)`는 `agent_state`와 권한 테이블 레코드를 함께 삭제합니다.
5. **`builder.permissionContext` 미설정 이유**: AgentScope 2.0.5의 `ReActAgent`는 최초 세션 로드 시 builder에 초기 권한이 있으면 DB 권한을 덮어씁니다. 데코레이터가 신규 세션에만 초기 권한을 주입하도록 해 `BYPASS` 등 런타임 변경 사항이 재시작 이후에도 유지됩니다.

### 다른 데이터베이스로 전환

1. `spring.datasource.*`를 대상 DB의 URL / 드라이버 / 사용자명 / 비밀번호로 변경하고 `starter/pom.xml`에 해당 JDBC 드라이버 의존성을 추가합니다;
2. 대응 초기화 스크립트로 테이블을 생성합니다: 저장소에 `db/schema-mysql.sql`이 포함되어 있으며, PostgreSQL / H2 등 다른 DB를 사용할 경우 이 스크립트를 참고해 대상 방언에 맞게 컬럼 타입을 조정해 실행하세요(`agentscope_sessions` 스키마는 공식 확장 방언과 일치해야 함).

- AgentState: 공식 `AbstractJdbcDialect`가 SPI를 통해 SQLite / MySQL / PostgreSQL / H2를 자동 감지하고 해당 방언으로 `agentscope_sessions`를 읽고 씁니다.
- 권한 테이블: `JdbcPermissionStateStore` SQL은 크로스 DB 범용 구문이며 컬럼 타입은 각 `schema-*.sql`에서 DB에 맞게 선택합니다(MySQL `LONGTEXT`, H2 `CLOB`, SQLite/PostgreSQL `TEXT`).
- 모델 설정 테이블: `JdbcModelConfigStore` 역시 범용 SQL이며 `stream` / `enabled`는 SQLite/MySQL에서 `INTEGER` / `TINYINT` 불리언 의미를 사용하고 타 DB에서는 방언에 따라 `BOOLEAN`으로 조정할 수 있습니다.

### 테스트

```bash
mvn -pl starter test
```

테스트 DB는 배포자 테이블 생성 단계를 모사하기 위해 먼저 `db/schema-sqlite.sql`을 실행합니다(앱은 테이블 자동 생성 안 함):

- `SqlitePersistenceTest`: 공식 방언 자동 감지, AgentState CRUD + CAS 버전, 권한 테이블 CRUD, 재시작 복구 및 기본 권한 격리.
- `TrimmingAgentStateStoreTest`: 초과 트리밍, 상한 내 원형 저장, 요약 유지, 최근 user 유지, TOOL 접미사 정리, 트리밍 비활성화, 버전 위임 및 CAS 전달.
- `HarnessAgentPersistenceIntegrationTest`: 실제 `HarnessAgent`의 권한 모드 전환 및 AgentState 수정 후 Agent 재구성 시 SQLite에서 복원.
- `PersistenceConfigurationTest`: Spring 조립(SQLite 데이터소스, 초기화 스크립트 DDL, Store Bean 읽기/쓰기 및 CAS, `agentscope.state.*` 설정 기반 트리밍, 테이블 누락 시 즉시 실패 안내).
- `SensitiveTextCipherTest`: 범용 AES-GCM 암복호화 왕복, 랜덤 IV, 잘못된 키 / 암호문 변조, 키 미설정, 평문 및 잘못된 인자 거부.
- `JdbcModelConfigStoreTest`: 모델 설정 테이블 CRUD, nullable 필드, 테이블 누락 시 즉시 실패 안내.
- `ModelConfigServiceTest`: DB 우선 및 필드 상속, 비활성/레코드 부재 시 `demo.model.*` 폴백, 오프라인 모드, 핫 리프레시 성공 및 실패 시 기존 모델 유지, 저장 시 암호화/유지/삭제, 잘못된 설정 거부.
- `ModelConfigurationTest`: Spring 조립 시작 시 DB 설정 로드, 오프라인 시작, 테이블 누락 시 즉시 실패.
- `ModelProviderTest`: 전략 선택, 커스텀 전략 등록, 벤더별 검증, 동일 설정 노드 내 캐시 재사용 및 서로 다른 Provider 인스턴스 격리.
- `ModelConfigControllerTest`: HTTP API 조회 / 업데이트 / 리프레시 / 삭제, 마스킹 응답, 잘못된 파라미터 400, 오프라인 상태 응답.
- 확장 기능 테스트: `McpToolsConfigFactoryTest`, `RagComponentsTest`, `LongTermMemoryTest`, `SkillComponentsTest`, `ChannelGatewayLifecycleTest`, `ToolAdvancedTest`, `AgentFactoryToolGroupTest`, `StructuredOutputServiceTest`, `ChatStructuredControllerTest`, `RunInputMetadataCodecExtendedTest`, `ChatRunServiceExtendedTest`, `PermissionLevelSixModesTest`, `RateLimiterTest`, `SandboxFilesystemSpecFactoryTest`, `ModelFallbackAndBroadcastTest`, `OssAttachmentStorageTest`.
- 비동기 run / SSE 테스트(기본적으로 모두 메모리 큐 및 메모리 이벤트 로그를 사용해 외부 Kafka나 네트워크 의존성 없음):
  - `RunStateMachineTest`, `JdbcAgentRunStoreTest`, `JdbcConversationMessageStoreTest`: run 상태 머신, CAS/리스/멱등 유일 제약, 메시지 암복호화 및 커서 페이지네이션;
  - `ChatRunServiceTest`: 생성/멱등 재전송/멱등 충돌/단일 세션 활성 409/활성 한도 429/빈도 제한 429, 인큐 실패 수렴, 취소 멱등성, 이력 페이지네이션 및 소유권 검증;
  - `RunWorkerTest`, `RunWorkerCancelTest`, `RunLeaseManagerTest`, `RunReaperTest`: 이벤트 매핑, 종료 순서, 타임아웃, 취소, 부분 출력 저장, 리스 갱신/펜싱, Reaper 만료 리스 회수 및 정체 명령 재전송;
  - `RunEventPublisherTest`: 델타 병합 창/문자 임계값, 이벤트 순서, 종료 마감, 쓰기 실패 재시도 및 건너뛰기;
  - `RunSseServiceTest`: offset 재생 + tail, `Last-Event-ID` 우선순위, 커서 400/410, id 없는 하트비트, 연결 해제 시 run 미취소, 합성 종료 이벤트 및 DB 폴백, 스트림 중 예외의 `run_failed` 전환;
  - `ChatRunControllerTest`: WebTestClient로 생성 202/200, 조회, 취소 202/200, 이력 페이지네이션, 인증 401/소유권 404, SSE 응답 헤더 및 스트림 전 JSON 오류 검증;
  - `WorkerLifecycleTest`: 시작/중지 멱등성, 유예 기간 대기, 유예 초과 시 종료 상태 미기록 및 리스 해제 후 `QUEUED` 복귀, Reaper/큐 시작·중지;
  - `SessionRetentionServiceTest`, `RunPropertiesTest`: 보존 정리 배치 삭제 및 활성 run 보호, 설정 기본값/kebab-case 바인딩/잘못된 값 검증.

실제 Kafka 클러스터 통합 테스트(`RunSseKafkaIT`)는 기본적으로 건너뛰며, 로컬 Compose Kafka 기동 후 명시적으로 활성화할 수 있습니다:

```bash
docker compose up -d --wait
KAFKA_IT_ENABLED=true KAFKA_BOOTSTRAP_SERVERS=localhost:9092 \
  mvn -pl starter test -Dtest=RunSseKafkaIT
```

## 참고 사항

- DB `agentscope_model_config`에 활성 설정이 없고 Spring 속성 `demo.model.api-key`도 비어 있을 때(기본 플레이스홀더는 `DASHSCOPE_API_KEY` 참조),
  `ModelConfigService`는 모델을 비활성으로 표시하고 `ReloadableModel`은 그대로 `Model` Bean으로 `HarnessAgent`에 주입됩니다. 앱은 정상 기동해 워크스페이스를 초기화하고 코드 구조를 파악하기 쉽도록 오프라인 컴포넌트 맵을 출력합니다.
  이 상태에서 모델을 실제 호출하면 설정 안내가 포함된 예외가 발생하며, 설정을 보완한 뒤 `ModelConfigService#refresh()`를 호출하면 사용 가능한 모델로 원자적 전환됩니다.
- 워크스페이스, 상태 및 메모리는 기본적으로 실행 디렉터리 하위 `.agentscope/`에 생성됩니다(`.gitignore`에 추가됨).
- 데모 워크스페이스 템플릿(`resources/workspace-template/`)과 샘플 워크스페이스 초기화(`DemoWorkspaceInitializer`)는 데모 콘텐츠입니다. 프로덕션 환경에서는 워크스페이스 파일을 사전 준비하거나 `org.example.demo` 패키지를 삭제하세요.
- API 사용법은 AgentScope Java 2.0.5에 엄격히 맞춰져 있습니다(공식 문서: <https://java.agentscope.io/v2.0.5/zh/docs/quickstart>).
