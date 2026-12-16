<div align="center">

<img src="./docs/banner.png" alt="Plakar: движок резервного копирования с открытым исходным кодом" />

# Plakar: движок резервного копирования с открытым исходным кодом

**Шифрование, дедупликация, проверяемость и масштабируемость.**

Создавайте резервные копии чего угодно, храните где угодно, восстанавливайте повсюду — с шифрованием с нулевым доверием и без привязки к поставщику.

[![Join our Discord community](https://img.shields.io/badge/Discord-Join%20Us-purple?logo=discord&logoColor=white&style=for-the-badge)](https://discord.gg/uuegtnF2Q5)
[![Subscribe on YouTube](https://img.shields.io/badge/YouTube-Subscribe-red?logo=youtube&logoColor=white&style=for-the-badge)](https://www.youtube.com/@PlakarKorp)
[![Join our Subreddit](https://img.shields.io/badge/Reddit-Join%20r%2Fplakar-orange?logo=reddit&logoColor=white&style=for-the-badge)](https://www.reddit.com/r/plakar/)

[Deutsch](https://www.readme-i18n.com/PlakarKorp/plakar?lang=de) |
[Español](https://www.readme-i18n.com/PlakarKorp/plakar?lang=es) |
[français](https://www.readme-i18n.com/PlakarKorp/plakar?lang=fr) |
[日本語](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ja) |
[한국어](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ko) |
[Português](https://www.readme-i18n.com/PlakarKorp/plakar?lang=pt) |
[Русский](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ru) |
[中文](https://www.readme-i18n.com/PlakarKorp/plakar?lang=zh)

</div>

## Что такое Plakar?

Plakar — это решение для резервного копирования с открытым исходным кодом на базе [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store) и [ptar](https://www.plakar.io/posts/2025-06-27/it-doesnt-make-sense-to-wrap-modern-data-in-a-1979-format-introducing-.ptar/). Оно создаёт снимки ваших данных, сохраняет их в зашифрованном хранилище с дедупликацией и позволяет позже просматривать, проверять и восстанавливать их.

Plakar открыто разрабатывается с марта 2021 года. Релизы перечислены на [странице релизов](https://github.com/PlakarKorp/plakar/releases), а примечания к ним приведены в [CHANGELOG.md](./CHANGELOG.md).

Plakar сохраняет резервные копии в [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store) — неизменяемом хранилище данных с открытым исходным кодом, позволяющем реализовывать продвинутые сценарии защиты данных.

Через [интеграции](https://www.plakar.io/integrations) Plakar может создавать резервные копии и восстанавливать базы данных, рабочие нагрузки Kubernetes, объектные хранилища и другие источники наряду с обычными файлами.

Что отличает Plakar:

- снимки доступны для просмотра: вы можете изучить их содержимое, сравнить два снимка или восстановить один файл, не затрагивая остальные;
- каждый снимок можно независимо проверить без какого-либо восстановления;
- резервные копии дедуплицируются и сжимаются, поэтому хранение множества снимков не увеличивает кратно затраты на хранение;
- шифрование охватывает как данные, так и метаданные, с [прошедшей аудит криптографической реализацией](https://www.plakar.io/posts/2025-02-28/audit-of-plakar-cryptography/);
- Plakar расширяется с помощью интеграций для дополнительных источников, бэкендов хранения и назначений.

Plakar можно использовать из командной строки или через встроенный веб-интерфейс.

## Быстрый старт

```sh
# Install (macOS, Linux)
brew install plakar

# Create a local repository
plakar at /var/backups create

# Back up a directory
plakar at /var/backups backup /etc

# List snapshots
plakar at /var/backups ls

# Restore a snapshot
plakar at /var/backups restore -to /tmp/restore <snapshot-id>

# Open the web UI
plakar at /var/backups ui
```

Также доступны готовые бинарные файлы и apt-репозиторий для Debian/Ubuntu: см. [Установка](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/). Подробное пошаговое руководство см. в [руководстве по быстрому старту](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup).

## Резервное копирование в S3

Хранилище может располагаться непосредственно в любом S3-совместимом бакете:

```sh
plakar pkg add s3
plakar store add mybucket location=s3://<endpoint>/<bucket> access_key=<key-id> secret_access_key=<secret>
plakar at @mybucket create
plakar at @mybucket backup /etc
```

Для готовых пакетов требуется `plakar login`. Без учётной записи команда `plakar pkg build s3` собирает интеграцию с открытым исходным кодом из исходного кода. См. [страницу интеграции S3](https://www.plakar.io/docs/community/v1.1.0/integrations/s3/).

## Установка

### Homebrew

```sh
brew install plakar
```

### Debian и Ubuntu

Plakar публикует apt-репозиторий. Команды настройки см. в [руководстве по установке](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/).

### Готовые бинарные файлы

Скачайте бинарный файл для вашей платформы: https://www.plakar.io/download

### Сборка из исходного кода

Plakar требует Go 1.23.3 или выше.

```sh
go install github.com/PlakarKorp/plakar@latest
```

`@latest` устанавливает последний релиз, включающий веб-интерфейс. Сборка из ветки `main` его не включает: при `go install github.com/PlakarKorp/plakar@main` или `make` в клоне команда `plakar ui` обслуживает API и страницу с объяснением, как получить веб-интерфейс. Чтобы собрать интерфейс в клоне, выполните `make ui` перед `make`; для этого требуются Node.js и pnpm.

## Больше возможностей с Plakar

**Архивы.** Вы можете экспортировать один или несколько снимков в виде архива `.ptar` с помощью `plakar ptar`. Файл `.ptar` — это самодостаточный, дедуплицированный, сжатый и зашифрованный архив.

**Интеграции.** Plakar поддерживает дополнительные источники резервного копирования и бэкенды хранения через свой менеджер пакетов. Доступные интеграции включают PostgreSQL, MySQL, etcd, Kubernetes, S3-совместимые объектные хранилища и многое другое.

```sh
plakar pkg add <integration>
```

**Распределённые хранилища.** Хранилища Kloset можно синхронизировать между площадками для реализации стратегий резервного копирования 3-2-1 или более сложных рабочих процессов push, pull и sync в разнородных средах.

```sh
plakar at /var/backups sync to @s3
```

**Хранение снимков.** `plakar at @mybucket prune -days 7 -per-day 1 -months 12 -per-month 1` сохраняет по одному снимку в день в течение недели и по одному в месяц в течение года. Команда лишь выводит список удаляемых объектов, пока вы не добавите `-apply`. Затем `plakar maintenance` освобождает место после 7-дневной задержки.

**Резервное копирование по расписанию.** Plakar не работает как демон. Для запуска по расписанию выполняйте `plakar backup` через таймер systemd или cron. См. [Настройка резервного копирования по расписанию](https://www.plakar.io/docs/community/v1.1.0/guides/setup-scheduler-daily-backups/).

```sh
0 2 * * * /usr/local/bin/plakar at /var/backups backup /etc
```

**Куда попадают восстановленные файлы.** `restore -to` записывает содержимое сохранённого пути непосредственно в целевой каталог. Если снимок был сделан для `/etc`, команда `plakar at /var/backups restore -to /tmp/restore <id>` создаст `/tmp/restore/hosts`, а не `/tmp/restore/etc/hosts`. Чтобы восстановить один каталог или файл, добавьте его путь к ID снимка: `<id>:/etc/ssh`.

Полный список поддерживаемых сценариев работы см. в [документации](https://www.plakar.io/docs/community).

## Документация

https://www.plakar.io/docs/community

Документация версионируется по минорным релизам: страницы в разделе `v1.1.0` охватывают все выпуски 1.1.x, включая последний.

- [Быстрый старт](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup)
- [Справочник команд](https://www.plakar.io/docs/community/v1.1.0/references/commands)
- [Интеграции](https://www.plakar.io/integrations)

## Участие в разработке и сообщения об ошибках

Пожалуйста, ознакомьтесь с [руководством по участию](./CONTRIBUTING.md) и [кодексом поведения](./CODE_OF_CONDUCT.md) перед открытием pull request.

Если вы нашли ошибку или хотите предложить изменение, откройте issue:

https://github.com/PlakarKorp/plakar/issues

## Выпуск релизов

Теги релизов содержат собранный веб-интерфейс, а ветка `main` — нет. Релизы создаются из ветки `release/vX.Y`: создайте её от `main` для новой минорной версии и используйте повторно для патч-релизов. Чтобы выпустить `vX.Y.Z`:

```sh
git switch release/vX.Y        # for vX.Y.0: git switch -c release/vX.Y main
# set version to "vX.Y.Z" in utils/utils.go
make release-ui
git commit -am "release vX.Y.Z"
git tag vX.Y.Z
git push origin release/vX.Y vX.Y.Z
```

Выполняйте `make release-ui` для каждого релиза, включая патч-релизы: ветка уже содержит веб-интерфейс предыдущего релиза, а рабочий процесс выпуска отклоняет тег, чей веб-интерфейс не был собран из его собственного `ui/web/src`.

## Сообщество

- [Discord](https://discord.gg/A2yvjS6r2C)
- [Reddit](https://www.reddit.com/r/plakar/)
- [YouTube](https://www.youtube.com/@PlakarKorp)

## История изменений

Примечания к релизам и историю версий см. в [CHANGELOG.md](./CHANGELOG.md).
