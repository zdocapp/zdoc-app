<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/dsh-keelwatch) | 
[Español](https://zdoc.app/es/kute/dsh-keelwatch) | 
[Français](https://zdoc.app/fr/kute/dsh-keelwatch) | 
[日本語](https://zdoc.app/ja/kute/dsh-keelwatch) | 
[한국어](https://zdoc.app/ko/kute/dsh-keelwatch) | 
[Português](https://zdoc.app/pt/kute/dsh-keelwatch) | 
[Русский](https://zdoc.app/ru/kute/dsh-keelwatch) | 
[中文](https://zdoc.app/zh/kute/dsh-keelwatch)

# dsh-keelwatch

![панель мониторинга](https://kute.github.io/dsh-keelwatch/images/dashboard.png)

> На изображении выше показан режим демонстрационных данных панели (`?demo=1`) для иллюстрации макета; на живой странице отображаются ваши собственные сессии.

Keelwatch помогает ответить на практический вопрос перед обновлением DeepSeek Harness (DSH): **продолжат ли работать инструменты, от которых зависят ваши сессии?** Версия 2 объединяет мониторинг плагинов в реальном времени с локальным CLI для инспекции, репетиции обновлений и восстановления.

| Проблема | Что вы видите | Что делает keelwatch |
|:---|:---|:---|
| Плагин незаметно перестал работать | DSH запускается без ошибок, но нужная функция исчезла | Считывает результат загрузки каждого bundle и указывает точный пакет, который не загрузился |
| После обновления сессия теряет инструмент | Ранее успешный вызов пропадает или меняет структуру | Сравнивает прежние прямые вызовы с именами инструментов и схемами ввода в последнем заголовке запроса |
| DSH не запускается | GUI и отчёт в чате недоступны | Проверяет локальные манифесты и патчи, сверяет с контрольной точкой и может восстановить управляемую конфигурацию Keelwatch |
| Апстрим обновился — следующая переустановка сломается | Работает сегодня, ломается после обновления | Сравнивает объявленные диапазоны зависимостей с реестром и классифицирует дрейф (major / minor / patch) |
| Один сломанный инструмент повторяется бесконечно | Токены сгорают, ходы замедляются | Опционально применяет паузу (cooldown) для конкретной сессии и инструмента. Отмены пользователем и блокировки тормоза исключаются |
| Расход токенов остаётся загадкой | Большие счета без атрибуции | Распределяет поверхностные токены по источникам (`user` / `model` / `tool` / `plugin:xxx`) и перечисляет самые дорогие отдельные сообщения |

## Прежде всего: что такое bundle?

**Профиль (profile)** DSH (`~/.dsh/profiles/<name>/`) — это композиция плагинов. Единица установки называется **bundle**: один npm-пакет плюс конфигурационный патч (`cordis.patch.yml`), вставляющий в профиль несколько *строк (rows)* плагинов. Поэтому «плагин сломан» может означать как ошибку загрузки пакета, так и неверную настройку одной строки. Строка `bundles:` в отчёте относится к уровню пакетов, а `row` — к уровню конфигурации.

## Установка

```sh
# Choose one source. Use a separate profile for testing.
dsh plugin --profile keelwatch-verify add @kutebai/dsh-keelwatch

# Local tarball from npm pack or a release
dsh plugin --profile keelwatch-verify add ./kutebai-dsh-keelwatch-2.0.0.tgz

# Repository with prebuilt lib/
dsh plugin --profile keelwatch-verify add github:kute/dsh-keelwatch

# Local development (directory link; rebuild + restart after changes)
pnpm install --frozen-lockfile
pnpm build
dsh plugin --profile keelwatch-verify add "$PWD"
```

**В магазине плагинов DSH**: центрального индекса нет — добавьте этот URL в разделе Plugins → Discover → Add index source:

```
https://kute.github.io/dsh-keelwatch/index.json
```

Поддерживаемый диапазон DSH: `>=0.3.0-rc.2 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`. Пакет требует Node `>=22.19`. Загрузчики DSH, используемые в CI, требуют `^24.22.3 || >=26.13.1`. Для DSH 0.2.x используйте Keelwatch 0.4.3.

## CLI: проверка обновления

Из клонированного репозитория используйте `node lib/cli.js` вместо `keelwatch` ниже. В npm-проекте с установленным пакетом используйте `./node_modules/.bin/keelwatch`. Профиль по умолчанию — `web`; передайте `--profile` явно для работы с другим профилем. Вывод выполняется в формате JSON. `--out file.json` создаёт новый файл и отказывается перезаписывать существующий.

```sh
keelwatch doctor --profile keelwatch-verify
keelwatch preflight --profile keelwatch-verify --target 0.4.0-rc.1 --candidate ./my-bundle
keelwatch sessions --profile keelwatch-verify
keelwatch incidents --profile keelwatch-verify
keelwatch impact --profile keelwatch-verify --bundle my-bundle
keelwatch simulate --profile keelwatch-verify --threshold 3
```

- `doctor` (псевдоним `inspect`) и `preflight` проверяют файлы без импорта кода-кандидата. Целевая проверка охватывает диапазоны движков, зависимости, строки патчей и выбранные подсказки совместимости. `preflight` завершается с кодом **0**, если статические проверки не выявили проблем, **1** при блокирующей несовместимости и **2** при рисках, нехватке данных или неверном вводе. `doctor` также выводит неблокирующие находки в JSON с кодом возврата 0.
- Остальные команды требуют сохранённых наблюдений. `sessions --from-profile old --profile new` сопоставляет один и тот же псевдоним сессии между профилями. `missing` и `changed` сравниваются с прежними успешными прямыми вызовами; `unknown` означает отсутствие актуальных данных. Само по себе наличие инструмента не гарантирует его работу. `impact` опирается на наблюдаемые пресеты и явные сопоставления `toolToBundle`.
- `simulate` воспроизводит записанные результаты относительно политики по умолчанию с заданным порогом последовательных ошибок (2–100). `successes` подсчитывает успешные вызовы, которые были бы заблокированы.

### Локальная репетиция

```sh
keelwatch rehearse --allow-exec --bin "$OLD_DSH_BIN" --repeat 2 --out before.json
keelwatch rehearse --allow-exec --bin "$NEW_DSH_BIN" --baseline before.json --with ./my-bundle
keelwatch isolate --allow-exec --bin "$NEW_DSH_BIN" --with ./bundle-a --with ./bundle-b
```

Указывайте абсолютные пути к доверенным файлам DSH `lib/bin.js` и локальным bundle с установленными зависимостями. Каждый прогон запускает код во временном headless-профиле с локальной mock-моделью на loopback. **Это не обеспечивает изоляцию на уровне ОС.** Модель запрашивает только статус `keelwatch_report`. `--tool` проверяет объявление и никогда не воспроизводит перехваченный вызов инструмента. `--profile` сравнивает наблюдаемые требования с заголовком headless-режима, который может отличаться от Web-пресета. Сравнение с базовой линией отмечает удалённые или изменённые инструменты. `isolate` требует рабочую базу и воспроизводимо падающую комбинацию; объявленные зависимости сохраняются вместе.

### Сохранение базовой точки и восстановление

```sh
keelwatch checkpoint --profile keelwatch-verify
keelwatch scenario --profile keelwatch-verify --tool read --out read.json
# After the change, exercise the tool in DSH and let observations flush.
keelwatch verify --profile keelwatch-verify --scenario read.json
keelwatch diff --profile keelwatch-verify
keelwatch recover --profile keelwatch-verify --dry-run
```

Создавайте контрольную точку **до** внесения изменений, после того как в текущем запуске зафиксированы активная строка и успешный прямой вызов. У профиля одна контрольная точка. `verify` проверяет последнюю сессию или `--session <pseudonym>` на совпадение схем и успешные прямые результаты с момента запуска. При нехватке данных или провале проверки возвращается код 1.

Проверьте `configChanges` и `canRestoreRow`. Чтобы применить предпросмотр, выполните `keelwatch recover --profile keelwatch-verify --confirm <patch>` с **текущим** идентификатором `patch`. Восстановление создаёт резервную копию патча и изменяет только управляемый Keelwatch раздел `config`. Версии пакетов, прочие строки и написанный вручную YAML остаются нетронутыми. Перезапустите и повторите проверку.

## Конфигурация

Выберите способ управления переопределениями профиля:

1. **Web GUI** — Plugins → `@kutebai/dsh-keelwatch` → configuration. При сохранении значения валидируются, создаётся резервная копия, а `config` строки заменяется однострочным JSON-объектом.
2. **YAML** — редактируйте `~/.dsh/profiles/<profile>/cordis.patch.yml` напрямую. GUI считает написанный вручную блочный YAML доступным только для чтения.

```yaml
- id: keelwatch
  config:
    driftRadar:
      enabled: true
      checkIntervalHours: 24     # 0 = scan at startup only
      alertLevel: major          # major | minor | all
      whitelist: []
      registryUrl: ''            # empty = https://registry.npmjs.org
      requestTimeoutMs: 8000
    failureBrake:
      enabled: false             # enable with log to observe without blocking
      action: log                # log | brake
      maxConsecutiveErrors: 5
      thresholds: {}             # e.g. {read: 3}
      cooldownMinutes: 10
      windowSize: 0              # 0 = off; otherwise 5–200 results
      failurePercent: 80         # 10–100; applies to a full window
      maxBackoff: 1              # 1–32; failed probes double the cooldown up to this multiple
      tools: []
      exclude: []
      neverBrake: [ask_user_question]
    costAttribution:
      enabled: true
      captureRuntime: true       # session and incident timeline
      previews: false            # opt in to 100-character message excerpts
      retentionDays: 7
      topN: 10
      toolToBundle: {}
    dashboard:
      enabled: false        # opt-in: serves /keelwatch/dashboard
      refreshSeconds: 30    # 10-600
```

## Панель мониторинга (опционально, по умолчанию выключена)

Включите её на странице настроек плагина или в YAML:

```yaml
dashboard:
  enabled: true       # default false
  refreshSeconds: 30  # 10–600
```

Нажмите **打开仪表盘 ↗** на странице настроек или откройте `/keelwatch/dashboard` на том же хосте DSH. Используйте `?demo=1` для синтетических данных или `?lang=en` для английского интерфейса.

Восемь вкладок охватывают возможности, сессии, трассировки, использование, инциденты, изменения, защиту и обновление/восстановление. Доступна фильтрация по сессии или инструменту и экспорт сводки инцидентов с временными метками, счётчиками, типами событий, кодами и длительностями. Под вкладками отображаются состояние bundle, дрейф, состояние тормоза, тайминги инструментов, источники токенов, самые дорогие сообщения, семидневный тренд и недавняя история.

Держите DSH привязанным к loopback. Маршруты панели, статуса, конфигурации и истории требуют GUI-токен, если хост его объявляет. В противном случае при наличии `Origin` его хост сверяется с `Host`; запросы без `Origin` могут проходить. Отключение панели убирает только маршруты панели и статуса.

## Как выполняется обнаружение

| Проверка | Когда |
|:---|:---|
| Состояние bundle (есть ли ошибки загрузки?) | Через 5 с после запуска, далее по расписанию радара, если он включён |
| Дрейф зависимостей | При запуске, затем каждые `checkIntervalHours` |
| Тормоз сбоев | В реальном времени: подсчёт после каждого вызова, применение перед следующим |
| Токены / задержки | Накапливаются в реальном времени, суммируются по запросу |

`checkIntervalHours` (по умолчанию 24, `0` = только при запуске) задаёт периодичность проверок. Отчёты и запросы панели используют общий краткоживущий кэш сканирования и при необходимости запускают новое сканирование.

## Как вы получаете уведомления

1. **Логи** — серьёзные находки также пишутся в `stderr` (например, `~/Library/Logs/dsh-web.err.log`), поэтому сохраняются даже без открытой сессии.
2. **Страница плагина** — список *recent detections* со временем, уровнем и двуязычной строкой для каждой записи.
3. **Чат** — `keelwatch_report` для полного отчёта с итоговым выводом.

Плагин никогда не вставляет шум мониторинга в ваш диалог: push тратит контекст, pull работает чище.

## Где хранится история

| Где | Что |
|:---|:---|
| Страница плагина → recent detections | Последние 20 записей: время, уровень, ZH + EN |
| `$DSH_HOME/keelwatch/profiles/<profile>/history.jsonl` | Сырые записи (`kind`/`level`/`en`/`zh`/`detail`/`at`) |
| `GET /keelwatch/history?limit=50` | Те же данные по HTTP |

По умолчанию `DSH_HOME` равен `~/.dsh`. В версии 2.0 у каждого профиля собственный каталог. Старые общие файлы истории и тормоза игнорируются. История уплотняется до 500 записей и `retentionDays` (по умолчанию 7). `runtime.json` хранит до 64 сессий и 512 последних событий. Состояние среды выполнения и тормоза (`brake.json`) сбрасывается на диск каждые 30 секунд и при штатной выгрузке. Явный файл `checkpoint.json` хранится до замены или удаления.

Регистратор сохраняет псевдонимы сессий и вызовов, имена, отпечатки схем, потребление и исходы. Он не записывает промпты, аргументы инструментов и их результаты. Установите `captureRuntime: false`, чтобы остановить запись снимков среды выполнения; отключение одной лишь атрибуции затрат может оставить запись активной, если включены радар или панель. Существующие файлы сохраняются. Параметр `previews: true` может показывать фрагменты сообщений в живых отчётах и на панели. Относитесь к контрольным точкам, резервным копиям конфигурации и экспортам как к приватным данным.

## Отчёт

```
keelwatch_report                                    # status (default)
keelwatch_report action=capabilities                 # registry and row states
keelwatch_report action=sessions                     # recent session changes
keelwatch_report action=incidents                    # recent grouped errors
keelwatch_report action=impact bundle=<pkg name>     # affected rows, presets and sessions
keelwatch_report action=disable bundle=<pkg name>   # turn off a broken bundle
```

Каждый раздел содержит строки `EN:` и `ZH:`, а завершается отчёт единым разделом `Conclusion`, который подсказывает, нужно ли предпринимать действия:

```
[1] Bundles 插件包            29 tracked, no load errors
[2] Dependency drift 依赖漂移 19 scanned, 2 findings (minor)
[3] Failure brake 失败刹车    disabled in configuration
[4] Tool time 工具耗时        per tool: calls, errors, total, p95
[5] Tokens 上下文成本          surface / total per session, by source kind
[6] Conclusion 结论           incomplete if coverage is insufficient
Runtime 运行诊断              profile, DSH version, pending rows, changes, incidents
```

Примечания к чтению:

- `bundles` — уровень пакетов (включая поставляемые, но отключённые bundle); `drift` сканирует только пакеты, у которых реально есть `package.json` на диске, поэтому числа различаются.
- `no findings` при `alertLevel: major` означает лишь отсутствие переходов через границу мажорной версии — укажите `all`, чтобы видеть минорные.
- `unattributed` означает, что источник недоступен, например если сообщение появилось до запуска или его запись истекла.

## Чего плагин намеренно не делает

Таймауты, отмены и напоминания о повторных вызовах находятся в ведении хоста. Keelwatch не вмешивается в выполняющиеся вызовы и не трогает исходный код плагинов.

## Точность атрибуции

| Измерение | Точность |
|:---|:---|
| Итог по сессии, давление контекста | Точная (`ctx.tokenMeter` хоста) |
| Токены по типу источника сообщения | Точная для событий, зафиксированных после загрузки keelwatch |
| Задержка и доля ошибок по инструментам | Вызовы с сопоставленным выполнением и итоговым результатом; p95 использует последние 200 выборок на инструмент |
| Атрибуция к npm-пакету | Явные сопоставления инструментов или метки источников от плагина |

## Разработка

```sh
pnpm install --frozen-lockfile
pnpm build      # tsc -> lib/ ; browser half src/client/index.js -> lib/client.js
pnpm typecheck
pnpm test
pnpm market:check
pnpm verify:host "$OLD_DSH_BIN" "$NEW_DSH_BIN"
pnpm verify:web "$NEW_DSH_BIN"  # requires Google Chrome
pnpm measure                    # synthetic tools/result observer timings
```

Для разработки используйте pnpm 11. `test/e2e-cordis.test.mjs` монтирует плагин с настоящим Cordis. Статически внедряется только `tools`. Таймеры разрешаются через `std:timer`, устаревший сервис `timer` или таймер Node с привязкой к жизненному циклу.

Проверка и откат: [VERIFY.md](VERIFY.md), [scripts/rollback.sh](scripts/rollback.sh).

## Лицензия

[MITNC-1.1](LICENSE) (MIT + No Capture License) — исходный код доступен, но это не OSI-лицензия с открытым исходным кодом.
