# nacos-tpl

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/jiqinga/nacos-tpl) | 
[English](https://zdoc.app/en/jiqinga/nacos-tpl) | 
[Español](https://zdoc.app/es/jiqinga/nacos-tpl) | 
[français](https://zdoc.app/fr/jiqinga/nacos-tpl) | 
[日本語](https://zdoc.app/ja/jiqinga/nacos-tpl) | 
[한국어](https://zdoc.app/ko/jiqinga/nacos-tpl) | 
[Português](https://zdoc.app/pt/jiqinga/nacos-tpl) | 
[Русский](https://zdoc.app/ru/jiqinga/nacos-tpl) | 
[中文](https://zdoc.app/zh/jiqinga/nacos-tpl)


CLI-инструмент для шаблонизации и импорта конфигураций Nacos. На данный момент поддерживается:
- Обнаружение/слияние конфигураций (пользовательских/проектных/явных) и частичное переопределение через переменные окружения
- Рендеринг `render` (Tera + совместимость с синтаксисом `${VAR}`)
- Прямой вывод одного файла с `--stdout` + `--print` или вывод в каталог с `-o`
- `init` (входной каталог/zip) с заменой по правилам и генерацией `variables.example.yaml`
- Базовые процессы `apply` (публикация через OpenAPI) и `package` (упаковка в zip)
- `diff-remote` (удалённое сравнение `same`/`changed`/`added` + опциональный unified diff)

<p align="center">
  <img src="https://count.getloli.com/get/@jiqinga.nacos-tpl?theme=rule34" alt="Visitors">
</p>

## Установка и загрузка (GitHub Release) 📦

Вы можете скачать готовые бинарные файлы для каждой платформы напрямую со страницы [Release](https://github.com/jiqinga/nacos-tpl/releases):


Пример быстрой установки:
nacos-tpl-v0.1.0-x86_64-pc-windows-msvc.zip
```bash
# Linux (glibc)
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu.tar.gz
mkdir -p ~/bin 
tar -C /tmp/ -xzf nacos-tpl.tar.gz
mv /tmp/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl ~/bin
chmod +x ~/bin/nacos-tpl && export PATH=~/bin:$PATH
nacos-tpl --help

# Linux (musl 静态, x86_64) —— 更便于分发
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-unknown-linux-musl.tar.gz
mkdir -p ~/bin 
tar -C /tmp/ -xzf nacos-tpl.tar.gz
mv /tmp/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl ~/bin
chmod +x ~/bin/nacos-tpl && export PATH=~/bin:$PATH
nacos-tpl --help

# macOS（ aarch64 或 x86_64）
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-apple-darwin.tar.gz
sudo tar -C /tmp/ -xzf nacos-tpl.tar.gz
sudo mv  nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl /usr/local/bin
sudo chmod +x /usr/local/bin/nacos-tpl
nacos-tpl --help
```


### Сборка из исходного кода (опционально) 🛠️

```bash
cargo build --release
# 生成的二进制：target/release/nacos-tpl
```



## Build & Run
```
cargo run -- render -t examples/template -v examples/vars.yaml --print app.yaml --stdout

# 将单文件渲染到指定路径 📄➡️📁
cargo run -- render -t examples/template -v examples/vars.yaml --print app.yaml --output-file build/app.yaml

# 按 dataId 渲染单个文件（模板目录需包含 manifest.yaml）🆔
cargo run -- render -t template -v variables.yaml --print-id app.yaml --stdout
cargo run -- render -t template -v variables.yaml --print-id app.yaml --group DEFAULT_GROUP --output-file build/app.yaml
# 若缺少 manifest.yaml，则 print-id 回退到文件 YAML 头部（--- dataId/group ---）📜

# 通过通配符选择子集（目录输出）🗂️
cargo run -- render -t template -v variables.yaml -o build/dev --include "**/*.yml,**/*.properties" --exclude "**/test/**"

# 目录渲染后写出 manifest.yaml（供后续按 dataId 选择）📝
cargo run -- render -t template -v variables.yaml -o build/dev --write-manifest

# diff-remote：对比本地与远端（文本级）🔍
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --json --report dist/diff-report.json
# JSON 报告包含 overall 计数、按组汇总（groups）以及按组的 changed/added 明细（groups_detail）

# diff-remote 支持 include/exclude 过滤器 🔎
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --include "**/*.yml" --exclude "**/test/**"

# 展示统一 diff 的变更项 📘
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 5

# 仅输出变更/新增（省略汇总）📝
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --only-changed

# 仅输出新增项 ➕
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --only-added

# 按组列出清单 📂
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --grouped

# 初始化（目录或 zip 输入）🧭
cargo run -- init -i examples/export_dir -o template/ -r mapping.rules.yaml
cargo run -- init -i export.zip -o template/ -r mapping.rules.yaml

# 规则（JSON/YAML/properties 路径替换 + properties 正则）📐
# 匹配示例（YAML）：
# - when:
#     ext: yaml
#     path_glob: "**/application*.yml"
#   replace:
#     spring.datasource.url: "${DB_URL}"
# 匹配示例（properties + 正则）：
# - when:
#     ext: properties
#   replace:
#     kafka.bootstrap.servers: "${KAFKA_BOOTSTRAP}"
#   regex_replace:
#     - pattern: "(?i)password=([^;&\n]+)"
#       to: "password=${DB_PASS}"
# JSON 也支持 regex_replace（整体文本层面）：
# - when:
#     ext: json
#   regex_replace:
#     - pattern: "(?i)\"password\"\s*:\s*\"[^\"]+\""
#       to: "\"password\": \"${DB_PASS}\""
# 掩码关键字（可在 rules 顶层配置 mask_keywords）命中时，示例变量值将写为 ******
# 说明：示例变量会自动生成；带敏感关键词（PASSWORD/SECRET/TOKEN/AK/SK/KEY）的变量将被掩码为 ******。

# 打包为 zip（控制台导入）📦
cargo run -- package -t template/ -v examples/vars.yaml -o dist/dev.zip

# 通过 OpenAPI 执行发布（重试/超时/并发 + JSON 报告）🚀
cargo run -- apply -d build/dev -s http://127.0.0.1:8848 -n public \
  --skip-unchanged --retries 3 --timeout-ms 10000 --concurrency 5 \
  --json --report dist/apply-report.json --report-mode overwrite --fail-on-error
  # 追加或时间戳模式：
  # --report dist/apply-report.json --report-mode append
  # --report dist/apply-report.json --report-mode timestamp
  # 使用 --dry-run 仅计算变更、不实际发布 🧪
  # 示例：nacos-tpl apply ... --dry-run

# 非 JSON 输出：显示按组汇总与失败清单 📊

# 校验（严格模式 + 必填）✅
cargo run -- validate -t template/ -v variables.dev.yaml --strict -r mapping.rules.yaml

# 校验并生成 JSON 报告 🧾
cargo run -- validate -t template/ -v variables.dev.yaml --json --report dist/validate-report.json
```

## Стиль diff и цветовая подсветка 🌈
- Унифицированный diff (по умолчанию: удалено=красный, добавлено=зелёный, без изменений=серый):
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed`
- Построчное сравнение рядом (side-by-side: слева=удалённый, справа=локальный, оба с цветом):
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed --diff-style side-by-side`
- Управление контекстом: `--context 5` (по умолчанию 3)
- Вывести только список (без отображения различий): `--no-show-changed`

Подсказка: `-s` поддерживает адреса без протокола (например, `127.0.0.1:8848`), автоматически дополняя их до `http://...`; инструмент автоматически выполняет вход для получения `accessToken` и прикрепляет его к последующим запросам. 🔐

## Файл правил Validate (`-r`/`--rules`) 🧭
`--rules` используется для объявления ключей, которые «должны быть явно указаны в переменных», помогая проверять обязательные поля перед рендерингом (в дополнение к `--strict`).

Пример `rules.yaml`:
```yaml
required:
  - DB_HOST
  - DB_PORT
  - REDIS_URL
  - SPRING_PROFILES_ACTIVE
```

Как формируются имена ключей переменных (правило выравнивания):
- Иерархический путь YAML объединяется через подчёркивание и переводится в верхний регистр: `db.host` -> `DB_HOST`, `spring.profiles.active` -> `SPRING_PROFILES_ACTIVE`.
- Массивы преобразуются в JSON-строки для хранения, а имя ключа формируется по тем же правилам.
- Переменные окружения с тем же именем (в верхнем регистре) переопределяют одноимённые ключи в файле переменных. ✅

Часто используемые команды:
- Базовая проверка + правила: `cargo run -- validate -t ./templates -v ./vars/dev.yaml -r ./rules.yaml`
- Строгая проверка + JSON-отчёт: `cargo run -- validate -t ./templates -v ./vars/prod.yaml -r ./rules.yaml --strict --json --report ./build/validate_report.json`

## Частые вопросы (FAQ) ❓
- Почему `diff-remote` возвращает 403?
  - Чаще всего из-за отсутствия `accessToken`. Инструмент сначала выполняет вход, получает токен и автоматически добавляет его к запросам. Убедитесь, что `-u/-p` указаны верно, или задайте `token` в конфигурации.
- Почему отображается только «same/changed/added», но не видно изменённого содержимого?
  - По умолчанию отображение различий включено (`--show-changed`). Чтобы отключить его, добавьте `--no-show-changed`. Также можно переключиться на сравнение рядом с помощью `--diff-style side-by-side`.
- Проблемы с отображением цветов?
  - В некоторых терминалах нужно включить поддержку ANSI; либо при перенаправлении логов цвета удаляются терминалом. В будущих версиях может быть добавлен флаг `--no-color`.
- Ошибка параметров при запуске `--help`?
  - Исправлено: теперь используется встроенный в clap `Cli::parse()`, и `--help/--version` корректно завершаются с кодом 0. ✅

Документация по проектированию и планированию находится в каталоге `plan/`. 📂

## Минимальный запускаемый пример (Быстрый старт локально) 🚀

Приведённые ниже примеры используют шаблоны и файлы переменных из репозитория; вывод и журналы на китайском языке:

1) Рендеринг в каталог (с генерацией `manifest.yaml`)
```
cargo run -- render -t examples/template -v examples/vars.yaml -o build/dev --write-manifest
```

2) Рендеринг одного файла в стандартный вывод (выбор по относительному пути)
```
cargo run -- render -t examples/template -v examples/vars.yaml --print DEFAULT_GROUP/app.yaml --stdout
```

3) Строгая проверка (завершается ошибкой, если остались незаполненные заполнители)
```
cargo run -- validate -t examples/template -v examples/vars.yaml --strict
```

4) Упаковка в импортируемый zip-архив (включая `manifest.yaml`)
```
cargo run -- package -t examples/template -v examples/vars.yaml -o dist/dev.zip
```

5) Удалённое сравнение (требуется доступный локальный или удалённый Nacos)
```
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 3
```

6) Публикация на удалённый сервер (требуются действующие Nacos и пространство имён)
```
cargo run -- apply -s http://127.0.0.1:8848 -n public -d build/dev \
  --skip-unchanged --retries 3 --concurrency 5 --timeout-ms 10000 \
  --normalize-lf --max-bytes 1048576 \
  --json --report dist/apply-report.json
```

Подсказки:
- Отказоустойчивость с несколькими серверами: `--server` поддерживает несколько адресов через запятую с автоматическим циклическим переключением при сбое. 🧩
- Коды выхода: параметры=1, рендеринг/проверка=2, IO/разбор=3, сеть/аутентификация=4. 🧭
- Полностью на китайском: журналы, ошибки и не-JSON вывод сформулированы на китайском языке. 🈶️
- Опции качества: `--normalize-lf` унифицирует переводы строк, `--max-bytes` ограничивает размер отдельного элемента (в байтах). 📏
- Расширение отчёта: `--include-md5` добавляет `localMd5` и `sizeBytes` в записи JSON-отчёта. 🧮


## Переменные окружения (приоритет переопределения) 🔧
- Цепочка приоритетов: командная строка > переменные окружения (этот раздел) > конфигурация проекта > конфигурация пользователя > встроенные значения по умолчанию
- Часто используемые переменные:
  - `NACOS_TPL_PROFILE`: имя активного профиля (переопределяет `active_profile` в конфигурации).
  - `NACOS_TPL_SERVER`: адрес одного сервера, например `http://127.0.0.1:8848`.
  - `NACOS_TPL_SERVERS`: несколько адресов серверов через запятую для отказоустойчивости, например `https://a,https://b`.
  - `NACOS_TPL_NAMESPACE`: ID пространства имён (tenant).
  - `NACOS_TPL_USERNAME` / `NACOS_TPL_PASSWORD`: имя пользователя/пароль для входа (используются для получения `accessToken`).
  - `NACOS_TPL_ACCESS_KEY` / `NACOS_TPL_SECRET_KEY` / `NACOS_TPL_TOKEN`: опциональный набор учётных данных (в зависимости от возможностей сервера).
  - `NACOS_TPL_TIMEOUT_MS`: тайм-аут запроса в миллисекундах.
  - `NACOS_TPL_TLS_INSECURE`: `true|false` — пропускать ли проверку TLS.
  - `NACOS_TPL_TLS_CA_CERT`: путь к пользовательскому CA-сертификату.
  - `NACOS_TPL_RENDER_VARIABLES_FILE`: путь к файлу переменных по умолчанию для `render`.
  - `NACOS_TPL_RENDER_STDOUT`: вывод одного файла в stdout по умолчанию (`true|false`).
  - `NACOS_TPL_INIT_EXAMPLE_FILE`: имя файла примера переменных, создаваемого `init`.

## Локальные правила фильтрации загрузки/сравнения (`.metadata.yml`) 🧩
- Расположение: корень каталога отрендеренного вывода (например, `build/dev/.metadata.yml`).
- Область действия: `apply` и `diff-remote` используют общий модуль «фильтрации загрузки», применяя одинаковую логику отбора к одному и тому же набору файлов.
- Базовая структура (пример):

```
metadata:
  - dataId: application-nocprodrun.yml
    group: euoap
    type: yaml        # 可选，供 apply 作为类型提示；未指定时按扩展名推断
    tenant: public    # 可选，仅用于辅助推断命名空间
    desc: "某环境专用配置"  # 可选，仅用于说明
```

- Поведение:
  - Если обнаружен `.metadata.yml` и он содержит список `metadata`, обрабатываются только перечисленные в нём записи `(group, dataId)` (белый список). ✅
  - Управляющие файлы всегда пропускаются: `.metadata.yml/.yaml`, `manifest.yml/.yaml`. 🚫
  - Помимо соблюдения указанного белого списка, `diff-remote` может дополнительно применять `--include/--exclude` для вторичной фильтрации (glob относительно каталога). 🎯
