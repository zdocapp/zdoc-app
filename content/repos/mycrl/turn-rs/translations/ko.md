<!--lint disable no-literal-urls-->
<div align="center">
    <img src="./logo.svg" width="200px"/>
</div>
<br/>
<div align="center">
    <strong>❤️ Rust로 구현된 TURN 서버</strong>
    <p>이 TURN 서버는 VoIP 미디어 트래픽용 NAT 통과 서버이자 게이트웨이입니다.</p>
</div>
<div align="center">
    <img src="https://img.shields.io/github/actions/workflow/status/mycrl/turn-rs/tests.yml?branch=main&style=flat-square"/>
    <img src="https://img.shields.io/crates/v/turn-server?style=flat-square"/>
    <img src="https://img.shields.io/docsrs/turn-server?style=flat-square"/>
    <img src="https://img.shields.io/github/license/mycrl/turn-rs?style=flat-square"/>
    <img src="https://img.shields.io/github/issues/mycrl/turn-rs?style=flat-square"/>
    <img src="https://img.shields.io/github/stars/mycrl/turn-rs?style=flat-square"/>
</div>
<div align="center">
    <a href="https://zdoc.app/de/mycrl/turn-rs">Deutsch</a> | 
    <a href="https://zdoc.app/es/mycrl/turn-rs">Español</a> | 
    <a href="https://zdoc.app/fr/mycrl/turn-rs">français</a> | 
    <a href="https://zdoc.app/ja/mycrl/turn-rs">日本語</a> | 
    <a href="https://zdoc.app/ko/mycrl/turn-rs">한국어</a> | 
    <a href="https://zdoc.app/pt/mycrl/turn-rs">Português</a> | 
    <a href="https://zdoc.app/ru/mycrl/turn-rs">Русский</a> | 
    <a href="https://zdoc.app/zh/mycrl/turn-rs">中文</a>
</div>

---

순수 Rust로 구현된 포워딩 서버는 Rust의 메모리 및 동시성 안전성을 활용하여 단일 스레드 내에서 초당 4,000만 건의 채널 데이터 포워딩 메시지와 60만 건의 할당 요청을 처리합니다(네트워크 스택 오버헤드 제외). 포워딩 지연 시간은 35마이크로초 미만으로 유지됩니다(A 지점과 B 지점 간의 완전한 로컬 네트워크 송수신 지연 시간과 동등). 이 프로젝트는 핵심 기능에 집중하여 최소한의 설정만으로 사용할 수 있으며 거의 즉시 사용 가능한 편의성을 제공합니다.

매우 가벼운 구현체이므로 기본 기능만 실행해도 turn-rs가 데이터를 빠르게 전달하며, 여러 곳에 사전 할당된 메모리를 사용하여 갑작스러운 성능 부하에 대응하므로 전반적으로 뛰어난 성능을 발휘합니다(제 Raspberry Pi 4에서도 매우 빠른 포워딩 성능을 제공하며 다수의 클라이언트가 접속해도 잘 동작합니다).

WebRTC 비즈니스를 처리하기 위해 순수 TURN 서버만 필요하고 뛰어난 포워딩 성능을 원한다면 이 프로젝트가 만족스러울 것입니다.

## coturn과의 차이점은?

우선, 저는 훨씬 더 성숙한 구현체이며 광범위한 기능을 매우 포괄적으로 지원하는 coturn에 대해 깊은 경외와 존경을 표합니다.

하지만 turn-rs는 단순한 복제 구현이 아니며, 이 프로젝트는 맹목적인 "RIIR"도 아닙니다. 현재 TURN 서버의 가장 큰 활용 분야가 WebRTC이고 WebRTC 비즈니스에서는 많은 기능이 불필요하기 때문에 단순하고 빠르게 유지하는 것이 최선의 선택입니다.

## 목차

자세한 내용은 문서를 직접 읽어보세요: [AGENTS.md](./AGENTS.md)

-   [기능](#features)
-   [사용법](#usage)
    -   [Docker](#docker)
    -   [Linux 서비스](#linux-service)
-   [빌드](#building)
-   [문서](./docs)
    -   [설치](./docs/install.md)
    -   [빌드](./docs/build.md)
    -   [서버 시작](./docs/start-the-server.md)
    -   [구성](./docs/configure.md)
    -   [API](./sdk/protos/server.proto)

## 기능

-   장기 자격 증명(long-term credential) 메커니즘만 사용됩니다.
-   구성 파일에서 정적 인증 목록을 사용할 수 있습니다.
-   항상 가상 포트만 할당되며 실제 시스템 포트는 점유하지 않습니다.
-   전송 계층은 TCP와 UDP 프로토콜을 지원하며 여러 네트워크 카드 또는 인터페이스 바인딩을 지원합니다.
-   gRPC API를 사용하여 TURN 서버가 외부 서비스에 이벤트를 능동적으로 알릴 수 있으며, 외부에서도 TURN 서버를 능동적으로 제어하고 세션을 관리할 수 있습니다.

#### RFC

-   [RFC 3489](https://datatracker.ietf.org/doc/html/rfc3489) - "클래식" STUN, Binding 요청만 지원
-   [RFC 8489](https://datatracker.ietf.org/doc/html/rfc8489) - 최신 STUN, MESSAGE-INTEGRITY-SHA256 및 비밀번호 알고리즘 협상 포함
-   [RFC 5389](https://datatracker.ietf.org/doc/html/rfc5389) - 기본 "신규" STUN 사양, RFC 8489로 대체됨
-   [RFC 5769](https://datatracker.ietf.org/doc/html/rfc5769) - STUN 프로토콜 테스트용 테스트 벡터
-   [RFC 8656](https://datatracker.ietf.org/doc/html/rfc8656) - 최신 TURN: 피어 IP별 권한, 채널 및 권한 수명, nonce 및 오류 처리
-   [RFC 5766](https://datatracker.ietf.org/doc/html/rfc5766) - 기본 TURN 사양, RFC 8656으로 대체됨
-   [RFC 6156](https://datatracker.ietf.org/doc/html/rfc6156) - TURN용 IPv6 확장
-   [TURN REST API](http://tools.ietf.org/html/draft-uberti-behave-turn-rest-00)

TCP 릴레이 할당([RFC 6062](https://datatracker.ietf.org/doc/html/rfc6062))은 지원되지 않습니다. 릴레이는 가상으로 동작하며 이 서버의 TURN 클라이언트들을 서로 연결합니다. 다만 TURN 클라이언트는 여전히 TCP 또는 TLS를 통해 서버에 접속할 수 있습니다.

## 사용법

먼저 [github release](https://github.com/mycrl/turn-rs/releases) 에서 컴파일된 바이너리를 다운로드합니다.

구성 파일로 시작:

```bash
turn-server --config=/etc/turn-server/config.toml
```

자세한 내용은 예제 구성 파일을 확인하세요: [turn-server.toml](./turn-server.toml)

#### Docker

```bash
docker pull ghcr.io/mycrl/turn-server
```

사용자 지정 구성 파일은 `-v` 를 통해 이미지 내부의 `/etc/turn-server/config.toml` 경로를 덮어씁니다.

#### Linux 서비스

```
./install-service.sh
```

이 명령은 프로젝트를 컴파일하고 서비스를 설치 및 시작합니다.

## 빌드

#### 사전 요구 사항

Rust 툴체인을 설치해야 합니다. 이미 설치되어 있다면 건너뛰어도 됩니다. [Rust 설치](https://www.rust-lang.org/tools/install) 후 소스 코드를 가져옵니다:

```bash
git clone https://github.com/mycrl/turn-rs
```

#### 워크스페이스 빌드

전체 워크스페이스를 릴리스 모드로 컴파일합니다:

```bash
cd turn-rs
cargo build --release
```

#### 기능 (Features)

특정 기능이 필요하지 않다면 필요한 기능만 활성화하여 패키지 크기를 줄일 수 있습니다.

-   `udp` - UDP 전송 계층 지원을 활성화합니다.
-   `tcp` - TCP 전송 계층 지원을 활성화합니다.
-   `ssl` - TLS 암호화 지원을 활성화합니다.
-   `api` - gRPC API 서버 기능을 활성화합니다.
-   `prometheus` - Prometheus 지원을 활성화합니다.

> [!NOTE]
> 데이터 평면의 경우 TCP 인터페이스에서 `server.interfaces.ssl` 을 활성화하면 TLS로 전환됩니다. UDP 전송은 ssl을 지원하지 않습니다.

모든 기능은 기본적으로 활성화되어 있습니다.

```bash
cargo build --release
```

컴파일이 완료되면 `"target/release"` 디렉터리에서 바이너리 파일을 찾을 수 있습니다.

## 라이선스

[MIT](./LICENSE)
Copyright (c) 2022 Mycrl.
