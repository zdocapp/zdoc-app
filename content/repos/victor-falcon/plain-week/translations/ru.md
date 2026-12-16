<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/header-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/header-light.png">
    <img src="./docs/images/header-light.png" alt="Plain Week: ваша неделя, просто и понятно. Минималистичный недельный планировщик и список дел." width="100%">
  </picture>
</p>

<p align="center">
  <strong>Ваша неделя — просто и понятно.</strong><br>
  <strong>Одна неделя на одном экране. Local-first и приватность: аккаунт не нужен, задачи хранятся в вашем браузере, и приложение
  работает офлайн. Бесплатно и под лицензией MIT.</strong><br>
  Бесплатно в браузере и на собственном сервере; синхронизация между устройствами на plainweek.eu бесплатна для 5 новых задач в неделю,
  а тарифный план снимает это ограничение.
</p>

<p align="center">
  <img src="./docs/images/promo-loop.gif" alt="Plain Week в действии: ввод задач прямо в дни недели и перетаскивание их между днями" width="100%">
</p>

<p align="center">
  <a href="https://zdoc.app/de/victor-falcon/plain-week">Deutsch</a> |
  <a href="https://zdoc.app/es/victor-falcon/plain-week">Español</a> |
  <a href="https://zdoc.app/fr/victor-falcon/plain-week">Français</a> |
  <a href="https://zdoc.app/ja/victor-falcon/plain-week">日本語</a> |
  <a href="https://zdoc.app/ko/victor-falcon/plain-week">한국어</a> |
  <a href="https://zdoc.app/pt/victor-falcon/plain-week">Português</a> |
  <a href="https://zdoc.app/ru/victor-falcon/plain-week">Русский</a> |
  <a href="https://zdoc.app/zh/victor-falcon/plain-week">中文</a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/victor-falcon/plain-week" alt="Лицензия: MIT"></a>
  <a href="https://github.com/victor-falcon/plain-week/releases/latest"><img src="https://img.shields.io/github/v/release/victor-falcon/plain-week" alt="Последний релиз"></a>
  <a href="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml"><img src="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml/badge.svg?branch=main" alt="Тесты"></a>
  <a href="https://github.com/victor-falcon/plain-week/pkgs/container/plain-week"><img src="https://img.shields.io/badge/ghcr.io-victor--falcon%2Fplain--week-2496ED?logo=docker&amp;logoColor=white" alt="Docker-образ на GHCR"></a>
</p>

## Начало работы

- 🌐 **Используйте прямо сейчас на [plainweek.eu](https://plainweek.eu).** Откройте и начните планировать без регистрации.
- 🐳 **Запустите через Docker.** Один контейнер, SQLite на томе, никаких других сервисов. Затем откройте http://localhost:8080.

    ```sh
    docker run -d -p 127.0.0.1:8080:8080 -v plainweek-storage:/app/storage \
      -e APP_URL=http://localhost:8080 -e APP_KEY="base64:$(openssl rand -base64 32)" \
      ghcr.io/victor-falcon/plain-week:latest
    ```

- 🚀 **Разверните на [Coolify](https://coolify.io).** Создайте ресурс **Docker Compose Empty**, вставьте
  [шаблон](https://raw.githubusercontent.com/victor-falcon/plain-week/main/deploy/coolify/plain-week.yaml), укажите
  домен сервиса `plainweek` и выполните развёртывание ([подробности](./docs/self-hosting.md#coolify)).

> ⭐ **Если Plain Week оказался вам полезен, звезда поможет другим пользователям найти проект.** Идеи, вопросы или отзывы? Загляните в
> [GitHub Discussions](https://github.com/victor-falcon/plain-week/discussions).

## Возможности

- ⚡ **Быстрый ввод.** Нажмите на пустую строку, введите текст, нажмите Enter и продолжайте. «17:30 Gym» автоматически установит время.
- 🔁 **Повторяющиеся задачи.** Повтор каждые N дней, еженедельно в любые дни недели или ежемесячно в выбранный день, с необязательной датой окончания.
  Можно изменить или перенести одно повторение либо это и все последующие.
- 🎨 **Цвета, заметки и подзадачи.** Восемь цветов, обычные текстовые заметки и чек-лист — всё в одном окне задачи.
- ↔️ **Перетаскивание (Drag-and-drop).** Меняйте порядок внутри дня, переносите задачи между днями и в «Когда-нибудь», или перетащите к краю экрана, чтобы отправить задачу на
  другую неделю. Поддерживаются мышь, сенсорный экран и клавиатура.
- 🖱️ **Правый клик для остальных действий.** Контекстное меню для выбора цвета, дублирования, удаления или переноса задачи на завтра, следующую неделю или
  в «Когда-нибудь», с возможностью отмены.
- ⌨️ **Горячие клавиши.** h / j / k / l или стрелки для перемещения, H / L или Shift ← / → для переключения недель, T для возврата к сегодняшнему дню.
- 📴 **Offline-first и установка как приложение.** Данные хранятся в IndexedDB; приложение загружается и работает без подключения к сети и устанавливается
  как PWA.
- 🔄 **Аккаунт и синхронизация по желанию.** Начните как гость, полностью локально. Создайте аккаунт на собственном сервере или на
  [plainweek.eu](https://plainweek.eu) (бесплатно для 5 новых задач в неделю, без ограничений по тарифу), чтобы синхронизироваться между устройствами;
  ваши локальные задачи перенесутся с вами.
- 📦 **Экспорт и импорт.** С аккаунтом можно скачать все задачи в формате JSON в разделе Настройки › Данные и загрузить их обратно на
  любой инстанс.
- 🌗 **Светлая и тёмная темы, поддержка интерфейсов справа налево (RTL).**
- 🏠 **Self-hosting в одном контейнере.** Docker-образ в GHCR, шаблон Coolify, SQLite и никаких других
  сервисов.

![Plain Week: вид недели в светлой теме](./docs/images/desktop-light.png)

| Тёмная тема                                                      | Окно задачи                                              |
| ---------------------------------------------------------------- | -------------------------------------------------------- |
| ![Вид недели в тёмной теме](./docs/images/desktop-dark.png)      | ![Окно задачи](./docs/images/dialog-light.png)           |

| Повтор каждые N дней                                                  | Меню по правому клику                                           |
| --------------------------------------------------------------------- | --------------------------------------------------------------- |
| ![Параметры повтора задачи](./docs/images/repeat-light.png)           | ![Контекстное меню задачи](./docs/images/context-menu-light.png)|

| Экспорт и импорт                                                            | Окно задачи, тёмная тема                                         |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| ![Настройки › Данные: экспорт и импорт](./docs/images/settings-data-light.png) | ![Окно задачи в тёмной теме](./docs/images/dialog-dark.png)      |

| Телефон, светлая тема                                                             | Телефон, тёмная тема                                                             |
| --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| <img src="./docs/images/mobile-light.png" alt="Телефон, светлая тема" width="300"> | <img src="./docs/images/mobile-dark.png" alt="Телефон, тёмная тема" width="300"> |

## Локальная разработка

Требования: PHP 8.3+ (рекомендуется 8.5), Composer, bun 1.3+ и Node.js 24+.

```sh
git clone https://github.com/victor-falcon/plain-week.git
cd plain-week
composer setup      # install dependencies, create .env, generate key, migrate SQLite, build assets
composer run dev    # serve the app, queue worker, logs and Vite
```

Затем откройте http://127.0.0.1:8000.

Перед отправкой изменений выполните проверки, аналогичные CI:

```sh
composer ci:check   # JS lint/format, TS types, JS tests, Pint, PHPStan, Pest
bun run build       # production assets
```

## Self-hosting

Один контейнер, SQLite на томе, никаких других сервисов: команды `docker run` из раздела [Начало работы](#get-started) полностью
достаточно. Также доступны шаблон [Coolify](https://coolify.io), `docker-compose.yml` для любого сервера и
руководство по запуску без Docker, а также описание всех переменных окружения (почта, Google Календарь, уведомления): см.
[docs/self-hosting.md](./docs/self-hosting.md).

## Документация

См. [docs/](./docs/README.md) для изучения архитектуры (offline-first и контракт синхронизации), руководства по стилю, стека
и соглашений, а также [CHANGELOG.md](./CHANGELOG.md) для просмотра изменений в каждом релизе.

## Лицензия

[MIT](./LICENSE)
