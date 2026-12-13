<!--lint disable no-literal-urls-->
<div align="center">
    <img src="./logo.svg" width="200px"/>
</div>
<br/>
<div align="center">
    <strong>TURN-сервер, реализованный на ❤️ Rust</strong>
    <p>TURN-сервер — это сервер и шлюз для обхода NAT при передаче медиатрафика VoIP.</p>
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

Реализация сервера пересылки на чистом Rust использует гарантии безопасности памяти и многопоточности Rust для обработки 40 миллионов сообщений пересылки канальных данных и 600 000 запросов выделения в секунду в одном потоке (без учёта накладных расходов сетевого стека). Задержка пересылки остаётся ниже 35 микросекунд (эквивалентно полной задержке отправки/приёма в локальной сети между точками A и B). Проект ориентирован на ключевую функциональность, требует минимальной настройки и практически готов к работе «из коробки».

Это очень лёгкая реализация: turn-rs обеспечит быструю передачу данных, даже если вы запустите только базовую функциональность, а использование предварительно выделенной памяти во многих местах помогает справляться с пиковыми нагрузками, обеспечивая высокую производительность в целом (он демонстрирует очень высокую скорость пересылки на моём Raspberry Pi 4 и уверенно работает при большом количестве клиентов).

Если вам нужен только чистый TURN-сервер для задач WebRTC и требуется высокая производительность пересылки, этот проект вас полностью устроит.

## Отличия от coturn?

Прежде всего, я с глубоким уважением и почтением отношусь к coturn — это гораздо более зрелая реализация с очень широкой поддержкой множества возможностей.

Однако turn-rs не является простым дублированием, и этот проект — не слепой «RIIR». Поскольку основной сценарий использования TURN-сервера сейчас связан с WebRTC, где многие функции избыточны, лучшим выбором является простота и скорость.

## Содержание

Подробную информацию см. непосредственно в документации: [AGENTS.md](./AGENTS.md)

-   [возможности](#features)
-   [использование](#usage)
    -   [docker](#docker)
    -   [служба linux](#linux-service)
-   [сборка](#building)
-   [документация](./docs)
    -   [установка](./docs/install.md)
    -   [сборка](./docs/build.md)
    -   [запуск сервера](./docs/start-the-server.md)
    -   [настройка](./docs/configure.md)
    -   [api](./sdk/protos/server.proto)

## Возможности

-   Используются только механизмы долгосрочных учётных данных.
-   В конфигурационных файлах можно использовать статические списки аутентификации.
-   Всегда выделяются только виртуальные порты, реальные системные порты не занимаются.
-   Транспортный уровень поддерживает протоколы TCP и UDP, а также привязку к нескольким сетевым картам или интерфейсам.
-   Можно использовать gRPC API, чтобы TURN-сервер мог проактивно уведомлять внешний сервис о событиях, а внешний сервис мог проактивно управлять TURN-сервером и сессиями.

#### RFC

-   [RFC 3489](https://datatracker.ietf.org/doc/html/rfc3489) — «классический» STUN, только запросы Binding
-   [RFC 8489](https://datatracker.ietf.org/doc/html/rfc8489) — актуальный STUN, включая MESSAGE-INTEGRITY-SHA256 и согласование алгоритма пароля
-   [RFC 5389](https://datatracker.ietf.org/doc/html/rfc5389) — базовая «новая» спецификация STUN, заменена на RFC 8489
-   [RFC 5769](https://datatracker.ietf.org/doc/html/rfc5769) — тестовые векторы для тестирования протокола STUN
-   [RFC 8656](https://datatracker.ietf.org/doc/html/rfc8656) — актуальный TURN: разрешения по IP пира, время жизни каналов и разрешений, обработка nonce и ошибок
-   [RFC 5766](https://datatracker.ietf.org/doc/html/rfc5766) — базовая спецификация TURN, заменена на RFC 8656
-   [RFC 6156](https://datatracker.ietf.org/doc/html/rfc6156) — расширение IPv6 для TURN
-   [TURN REST API](http://tools.ietf.org/html/draft-uberti-behave-turn-rest-00)

Выделение TCP-ретрансляции ([RFC 6062](https://datatracker.ietf.org/doc/html/rfc6062)) не поддерживается: ретрансляторы виртуальны и соединяют друг с другом TURN-клиенты этого сервера. При этом TURN-клиенты по-прежнему могут подключаться к серверу по TCP или TLS.

## Использование

Сначала загрузите скомпилированные бинарные файлы из [github release](https://github.com/mycrl/turn-rs/releases).

Запуск с файлом конфигурации:

```bash
turn-server --config=/etc/turn-server/config.toml
```

Подробности см. в примере файла конфигурации: [turn-server.toml](./turn-server.toml)

#### Docker

```bash
docker pull ghcr.io/mycrl/turn-server
```

Пользовательский файл конфигурации переопределяет путь `/etc/turn-server/config.toml` внутри образа с помощью `-v`.

#### Служба Linux

```
./install-service.sh
```

Эта команда скомпилирует проект, установит и запустит службу.

## Сборка

#### Предварительные требования

Необходимо установить инструментарий Rust; если он уже установлен, этот шаг можно пропустить: [Установить Rust](https://www.rust-lang.org/tools/install), затем получите исходный код:

```bash
git clone https://github.com/mycrl/turn-rs
```

#### Сборка workspace

Скомпилируйте весь workspace в режиме release:

```bash
cd turn-rs
cargo build --release
```

#### Функции (Features)

Если вам не нужна определённая функция, вы можете уменьшить размер пакета, включив только необходимые возможности.

-   `udp` — включает поддержку транспортного уровня UDP.
-   `tcp` — включает поддержку транспортного уровня TCP.
-   `ssl` — включает поддержку шифрования TLS.
-   `api` — включает сервер gRPC API.
-   `prometheus` — включает поддержку Prometheus.

> [!NOTE]
> Для плоскости данных включение `server.interfaces.ssl` на TCP-интерфейсе переводит его в TLS; транспорт UDP не поддерживает ssl.

По умолчанию включены все функции.

```bash
cargo build --release
```

После завершения сборки бинарный файл будет находиться в каталоге `"target/release"`.

## Лицензия

[MIT](./LICENSE)
Copyright (c) 2022 Mycrl.
