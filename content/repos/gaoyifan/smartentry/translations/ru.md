# Smartentry

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/smartentry) | 
[English](https://zdoc.app/en/gaoyifan/smartentry) | 
[Español](https://zdoc.app/es/gaoyifan/smartentry) | 
[français](https://zdoc.app/fr/gaoyifan/smartentry) | 
[日本語](https://zdoc.app/ja/gaoyifan/smartentry) | 
[한국어](https://zdoc.app/ko/gaoyifan/smartentry) | 
[Português](https://zdoc.app/pt/gaoyifan/smartentry) | 
[Русский](https://zdoc.app/ru/gaoyifan/smartentry) | 
[中文](https://zdoc.app/zh/gaoyifan/smartentry)

Smartentry — это универсальный Docker-entrypoint «из коробки», реализованный в виде одного shell-скрипта `smartentry.sh`. Он собирает ваш контейнер во время выполнения из каталога «assets» с поддержкой шаблонизации, патчинга, инициализации томов и согласования прав доступа.

- Лицензия: MIT (см. `LICENSE`)
- Основная программа: `smartentry.sh`
- Необязательный CI-помощник для мейнтейнеров: `smartentry-build` (используется в `.github/workflows/build.yml`)

---

## Что делает Smartentry

При запуске контейнера Smartentry может:
- Загружать переменные окружения из файла `env` (с возможностью переопределения) и проверять обязательные переменные.
- Разворачивать шаблон `rootfs/` в `/`, заменяя `{{VARNAME}}` значениями из окружения.
- Применять файлы `patch`/diff из `patch/` либо на этапе сборки, либо во время выполнения.
- Инициализировать постоянные тома из архива при первом запуске и при необходимости исправлять владельца.
- Согласовывать права доступа и владельцев файлов на основе сохранённого `chmod.list`.
- Запускать необязательные хуки перед шаблонизацией и перед запуском основного процесса.
- Запускать вашу основную программу от имени указанного пользователя или UID/GID.

Всё это управляется с помощью переменных окружения (см. ниже) и каталога assets (по умолчанию `/opt/smartentry/HEAD`).

## Быстрый старт

Минимальный Dockerfile:

```Dockerfile
FROM debian:bookworm
COPY smartentry.sh /sbin/smartentry.sh
ENV ASSETS_DIR=/opt/smartentry/HEAD
ENTRYPOINT ["/sbin/smartentry.sh"]
CMD ["run"]
```

Пример каталога assets, примонтированного или встроенного в образ:

```
/opt/smartentry/HEAD/
  env
  rootfs/
    etc/myapp/config.yaml   # may contain {{MYAPP_PORT}}
  run                       # executable main program
  pre-entry.sh              # optional
  pre-run                   # optional
  patch/                    # optional (runtime or build-time)
  volumes.list              # optional
```

Запуск:

```bash
docker run --rm \
  -e MYAPP_PORT=8080 \
  -v $(pwd)/assets:/opt/smartentry/HEAD \
  smartentry/debian:bookworm
```

## Готовые образы

Этот репозиторий публикует готовые образы через GitHub Actions (см. `.github/workflows/build.yml`). Образы имеют теги вида `smartentry/<base>:<tag>` (например, `smartentry/debian:bookworm`) и пересобираются при обновлении исходных тегов. Эти образы содержат `smartentry.sh` в качестве entrypoint и подходят для прямого использования с томом `ASSETS_DIR`.

## Структура каталога assets

- `env`: конфигурация окружения (см. следующие разделы)
- `rootfs/`: дерево шаблонов, копируемое в `/` (с шаблонизацией)
- `patch/`: unified diff файлы, применяемые поверх `/` (на этапе сборки или при запуске)
- `pre-entry.sh`: подключается через `source` до шаблонизации
- `pre-run`: выполняется непосредственно перед основной программой
- `run`: основная программа, вызываемая через `CMD ["run"]`
- `volumes.list`: разделённый переводами строк список путей для архивации/восстановления
- Генерируется на этапе сборки (необязательно):
  - `checklist.md5`: список контрольных сумм для сохранения пользовательских правок
  - `chmod.list`: сохранённые данные о правах и владельцах файлов
  - `volumes.tar`: архив перечисленных томов

Базовый путь по умолчанию — `ASSETS_DIR=/opt/smartentry/HEAD` (настраивается).

## Поток выполнения (режимы build и run)

Smartentry поддерживает два режима входа:

- Режим build: `smartentry.sh build`
  - Необязательно генерирует `checklist.md5` из существующих целевых файлов для сохранения пользовательских изменений
  - Собирает `chmod.list`, если `ENABLE_CHMOD_AUTO_FIX=true`
  - Применяет патчи этапа сборки (`PATCH_MODE=buildtime`)
  - Добавляет пути из `volumes.list` в `volumes.tar`

- Режим run (по умолчанию): `smartentry.sh run [args...]` или `smartentry.sh <command>`
  - Определяет первый запуск по `INITIALIZED_FLAG`
  - Подключает `pre-entry.sh` через `source`
  - Загружает/проверяет `env`, применяет шаблон (`rootfs/`) и патчи времени выполнения
  - Инициализирует тома и исправляет права владения, если включено
  - Применяет исправления `chmod`/`chown` из `chmod.list`
  - Выполняет `pre-run` (если включено), затем запускает основную программу или переданную команду через `exec`

## Хуки и скрипты

- `BUILD_SCRIPT` (`$ASSETS_DIR/build`): необязательный скрипт, выполняемый в режиме build перед остальными шагами.
- `PRE_ENTRY_SCRIPT` (`$ASSETS_DIR/pre-entry.sh`): подключается во время выполнения до шаблонизации.
- `PRE_RUN_SCRIPT` (`$ASSETS_DIR/pre-run`): выполняется непосредственно перед основной программой.
- `RUN_SCRIPT` (`$ASSETS_DIR/run`): основная программа при использовании `CMD ["run"]`.

Включение/отключение через `ENABLE_PRE_RUN_SCRIPT` и др. (см. переключатели ниже).

---

## Загрузка окружения и обязательные переменные

- `ENV_FILE` по умолчанию равен `$ASSETS_DIR/env`.
- Строки вида `KEY=VALUE` экспортируют переменные (если только не задано `ENABLE_OVERRIDE_ENV=false` и переменная уже не установлена в окружении).
- Строки только с `KEY` объявляют обязательные переменные. Если `ENABLE_MANDATORY_CHECK_ENV=true`, Smartentry завершится с ошибкой при отсутствии любой обязательной переменной.

Совет: вы можете передавать файлы формата `.env` через bind-монтирование в `$ASSETS_DIR/env`.

---

## Шаблонизация (`{{VAR}}`) и поиск переменных

- Файлы, копируемые из `rootfs/` в `/`, проходят подстановку строк: каждое вхождение `{{VARNAME}}` заменяется значением `$VARNAME`.
- Символ `/` при подстановке обрабатывается буквально, чтобы не повредить пути.
- Переменные без значения заменяются пустой строкой.
- Для вывода списка переменных, используемых в шаблонах, предусмотрен вспомогательный скрипт:

  ```bash
  tools/get_template_variable.sh /path/to/rootfs
  ```

## Патчинг (этап сборки vs время выполнения)

- Храните diff-файлы, совместимые с GNU `patch`, в `patch/`, используя целевые пути относительно `/`. Smartentry запускает `patch <destination> <diff-file>` для каждого файла, поэтому diff должен описывать преобразование существующего целевого файла.
- Выберите момент применения с помощью `PATCH_MODE`:
  - `buildtime`: применяется командой `smartentry.sh build`
  - `runtime`: применяется при каждом запуске контейнера
- Пример структуры:

  ```
  patch/
    etc/myapp/config.yaml.diff
    usr/local/bin/tool.sh.patch
  ```

- Чтобы создать diff из изменённого файла:

  ```bash
  diff -u /etc/myapp/config.yaml new-config.yaml > patch/etc/myapp/config.yaml.diff
  ```

## Сохранение пользовательских изменений (контрольные суммы)

- Если `ENABLE_KEEP_USER_MODIFICATION=true` и существует `checklist.md5`, Smartentry перезапишет целевой файл только в том случае, если его контрольная сумма всё ещё совпадает с записанным значением (то есть пользователь его не изменял). Новые файлы создаются всегда.
- Генерация `checklist.md5` в режиме build: для каждого файла в `rootfs/` записывается контрольная сумма целевого пути, если он существует.

## Инициализация томов и права доступа

- Перечислите сохраняемые пути в `volumes.list`. В режиме build каждый путь добавляется в `volumes.tar`.
- При первом запуске, если указанный путь пуст или отсутствует (или если `ENABLE_FORCE_INIT_VOLUMES_DATA=true`), он извлекается из `volumes.tar`.
- Исправление владельца для пользователей без прав root:
  - `ENABLE_FIX_OWNER_OF_VOLUMES=true` меняет владельца пути верхнего уровня
  - `ENABLE_FIX_OWNER_OF_VOLUMES_DATA=true` меняет владельца рекурсивно

## Согласование прав доступа и владельцев файлов

- Если в режиме build установлено `ENABLE_CHMOD_AUTO_FIX=true`, Smartentry сохраняет права, владельца и группу в `chmod.list` для всех файлов/каталогов из `rootfs/`, существующих в целевом расположении.
- Во время выполнения при `ENABLE_CHMOD_FIX=true` применяются записанные права и владельцы для существующих путей.

## Сопоставление пользователя и домашнего каталога

Вы можете запускать основную программу от имени:
- Конкретного UID (`DOCKER_UID`): Smartentry сопоставляет или создаёт запись в `passwd`.
- Конкретного имени пользователя (`DOCKER_USER`): Smartentry определяет UID/GID.
- По умолчанию: root (UID/GID 0).

`DOCKER_HOME` можно переопределить; Smartentry обновит `/etc/passwd`, чтобы отразить новый домашний каталог выбранного пользователя.

## Усиление защиты окружения (необязательная очистка)

Установите `ENABLE_UNSET_ENV_VARIBLES=true`, чтобы очистить окружение перед запуском основной программы, сохранив только `TERM`, `PATH`, `HOME` и `SHLVL`.

Используйте это для снижения риска случайной утечки секретов этапа сборки во время выполнения.

## Справочник по конфигурации (таблицы)

### Базовые пути и файлы

| Переменная | По умолчанию |
|---|---|
| `ASSETS_DIR` | `/opt/smartentry/HEAD` |
| `ENV_FILE` | `$ASSETS_DIR/env` |
| `ROOTFS_DIR` | `$ASSETS_DIR/rootfs` |
| `PATCH_DIR` | `$ASSETS_DIR/patch` |
| `PATCH_MODE` | `buildtime` (или `runtime`) |
| `CHECKLIST_FILE` | `$ASSETS_DIR/checklist.md5` |
| `CHMOD_FILE` | `$ASSETS_DIR/chmod.list` |
| `RUN_SCRIPT` | `$ASSETS_DIR/run` |
| `BUILD_SCRIPT` | `$ASSETS_DIR/build` |
| `PRE_ENTRY_SCRIPT` | `$ASSETS_DIR/pre-entry.sh` |
| `PRE_RUN_SCRIPT` | `$ASSETS_DIR/pre-run` |
| `VOLUMES_LIST` | `$ASSETS_DIR/volumes.list` |
| `VOLUMES_ARCHIVE` | `$ASSETS_DIR/volumes.tar` |
| `INITIALIZED_FLAG` | `/var/run/smartentry.initialized` |
| `DOCKER_SHELL` | `/bin/bash` |

### Переключатели функций

| Переменная | По умолчанию |
|---|---|
| `ENABLE_OVERRIDE_ENV` | `false` |
| `ENABLE_KEEP_USER_MODIFICATION` | `true` |
| `ENABLE_CHMOD_AUTO_FIX` | `true` |
| `ENABLE_INIT_VOLUMES_DATA` | `true` |
| `ENABLE_ROOTFS` | `true` |
| `ENABLE_PATCH` | `true` |
| `ENABLE_CHMOD_FIX` | `true` |
| `ENABLE_UNSET_ENV_VARIBLES` | `true` |
| `ENABLE_PRE_RUN_SCRIPT` | `true` |
| `ENABLE_FORCE_INIT_VOLUMES_DATA` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES_DATA` | `false` |
| `ENABLE_MANDATORY_CHECK_ENV` | `true` |

### Выбор пользователя

| Переменная |
|---|
| `DOCKER_UID` |
| `DOCKER_GID` |
| `DOCKER_USER` |
| `DOCKER_HOME` |

## Примеры проектов

- Посмотрите реальные примеры использования образов Smartentry: [Поиск на GitHub](https://github.com/search?q=%2F%5EFROM+smartentry%2F+path%3A**%2FDockerfile)

## Примечание по сопровождению: CI-помощник

Для мейнтейнеров репозитория небольшой Python-помощник (`smartentry-build`) оркестрирует дифференциальные мультиархитектурные сборки в CI. Он используется в GitHub Action, определённом в `.github/workflows/build.yml`. Конечным пользователям `smartentry.sh` этот помощник не требуется.

## Лицензия

Лицензия MIT. См. `LICENSE`.
