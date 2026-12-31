[![RustFS](https://repository-images.githubusercontent.com/722597620/0fa936a2-8164-4f53-867f-def4beb64b21)](https://rustfs.com)

<p align="center">RustFS — это высокопроизводительная распределенная система объектного хранилища, написанная на Rust.</p>

<p align="center">
  <a href="https://github.com/rustfs/rustfs/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/rustfs/rustfs/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/rustfs/rustfs/actions/workflows/docker.yml"><img alt="Build and Push Docker Images" src="https://github.com/rustfs/rustfs/actions/workflows/docker.yml/badge.svg" /></a>
  <a href="https://www.bestpractices.dev/projects/17421"><img alt="OpenSSF Best Practices" src="https://www.bestpractices.dev/projects/17421/badge" /></a>
  <img alt="GitHub commit activity" src="https://img.shields.io/github/commit-activity/m/rustfs/rustfs"/>
  <img alt="Github Last Commit" src="https://img.shields.io/github/last-commit/rustfs/rustfs"/>
  <a href="https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA"><img alt="Slack" src="https://img.shields.io/badge/Slack-Join%20Chat-4A154B?logo=slack&logoColor=white" /></a>
  <a href="https://hellogithub.com/repository/rustfs/rustfs" target="_blank"><img src="https://abroad.hellogithub.com/v1/widgets/recommend.svg?rid=b95bcb72bdc340b68f16fdf6790b7d5b&claim_uid=MsbvjYeLDKAH457&theme=small" alt="Featured｜HelloGitHub" /></a>
</p>

<p align="center">
<a href="https://trendshift.io/repositories/14181" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14181" alt="rustfs%2Frustfs | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://docs.rustfs.com/en/installation">Начало работы</a>
  · <a href="https://docs.rustfs.com/">Документация</a>
  · <a href="https://github.com/rustfs/rustfs/issues">Сообщить об ошибке</a>
  · <a href="https://github.com/rustfs/rustfs/discussions">Обсуждения</a>
</p>

<p align="center">
English | <a href="https://github.com/rustfs/rustfs/blob/main/README_ZH.md">简体中文</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=de">Deutsch</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=es">Español</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=fr">français</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ja">日本語</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ko">한국어</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=pt">Portuguese</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ru">Русский</a>
</p>

RustFS — это высокопроизводительная распределенная система объектного хранилища, созданная на Rust — одном из самых любимых языков программирования в мире. RustFS объединяет простоту MinIO с безопасностью памяти и нативной производительностью Rust. Система обеспечивает широкую совместимость с S3 API для поддерживаемых функций, полностью открыта и оптимизирована для озер данных (data lakes), задач ИИ и больших данных.

В отличие от других систем хранения, RustFS распространяется под пермиссивной лицензией Apache 2.0, избегая ограничений AGPL. Опираясь на Rust, RustFS предлагает высокую скорость и надежные распределенные возможности для объектных хранилищ нового поколения.

## Возможности и статус

- **Высокая производительность**: Написана на Rust для максимальной скорости и эффективности использования ресурсов.
- **Распределенная архитектура**: Масштабируемая и отказоустойчивая архитектура для крупных развертываний.
- **Совместимость с S3**: Плавная интеграция с популярными S3-совместимыми приложениями и инструментами; текущий охват отражен в [матрице совместимости S3](docs/architecture/s3-compatibility-matrix.md).
- **OpenStack Swift API**: Нативная поддержка протокола Swift с аутентификацией Keystone.
- **Интеграция с OpenStack Keystone**: Нативная поддержка аутентификации OpenStack Keystone через заголовки `X-Auth-Token`.
- **Поддержка Data Lake**: Оптимизация для высоконагруженных рабочих нагрузок big data и ИИ.
- **Открытый исходный код**: Лицензия Apache 2.0 поощряет свободный вклад сообщества и коммерческое использование.
- **Удобство использования**: Спроектирована с акцентом на простоту развертывания и администрирования.

Обозначения статусов: ✅ Доступно — реализовано и покрыто проверками CI; 🧪 Превью — доступно за опциональным флагом или с ограниченным объемом заявленной совместимости; 🧬 Alpha — ранняя функциональность, которая может измениться.

| Функция                          | Статус      | Функция                            | Статус      |
| :------------------------------- | :---------- | :--------------------------------- | :---------- |
| **Базовые функции S3**           | ✅ Доступно | **Распределенный режим**           | ✅ Доступно |
| **Загрузка / скачивание**        | ✅ Доступно | **Одноузловой режим**              | ✅ Доступно |
| **Версионирование**              | ✅ Доступно | **Защита от битрота**              | ✅ Доступно |
| **Object Lock (WORM)**           | ✅ Доступно | **Восстановление и сканер**        | ✅ Доступно |
| **Серверное шифрование**         | ✅ Доступно | **Расширение / вывод пулов**       | ✅ Доступно |
| **RustFS KMS**                   | ✅ Доступно | **Репликация бакетов**             | ✅ Доступно |
| **Управление жизненным циклом (ILM)** | ✅ Доступно | **Межсайтовая репликация**    | ✅ Доступно |
| **ILM Tiering (удаленный S3)**   | ✅ Доступно | **Квоты бакетов**                  | ✅ Доступно |
| **S3 Select**                    | ✅ Доступно | **Уведомления о событиях**         | ✅ Доступно |
| **S3 Tables (Iceberg REST)**     | ✅ Доступно | **Аудит-логирование**              | ✅ Доступно |
| **IAM / Политики**               | ✅ Доступно | **Логирование и наблюдаемость**    | ✅ Доступно |
| **OIDC / SSO**                   | ✅ Доступно | **Веб-консоль**                    | ✅ Доступно |
| **Аутентификация Keystone**      | ✅ Доступно | **K8s Helm Charts**                | ✅ Доступно |
| **Swift API**                    | ✅ Доступно | **FTPS / WebDAV**                  | ✅ Доступно |
| **Мультитенантность**            | ✅ Доступно | **SFTP**                           | ✅ Доступно |
| **Миграция с MinIO**             | ✅ Доступно | **Расширение без простоя**         | ✅ Доступно |
| **S3 Over RDMA**                 | 🧬 Alpha    | **KV Bucket**                      | 🧬 Alpha    |
| **S3 Vector**                    | 🧬 Alpha    | **Erasure Code**                   | ✅ Доступно |
| **Native CLI(rc)**               | ✅ Доступно |                                    |             |

Примечания:

- **RustFS KMS**: Для продакшена поддерживаются бэкенды Vault (KV2 / Transit) и AWS KMS. Бэкенды `Local` и `Static` предназначены только для разработки и тестирования. См. [свойства безопасности бэкендов KMS](docs/operations/kms-backend-security.md).
- **Swift API / SFTP**: опциональные фичи Cargo (`--features swift`, `--features sftp` или `full`). FTPS и WebDAV включены в сборку по умолчанию.
- **S3 Tables**: поставляется как Iceberg REST Catalog с автоматизированным покрытием PyIceberg и DuckDB; для других движков и профилей вендоров действуют ограниченные гарантии из [матрицы поддержки S3 Tables](docs/architecture/s3-tables-support-matrix.md).
- **Миграция с MinIO**: сборки по умолчанию читают незашифрованные файлы MinIO `xl.meta` (meta_ver 1–3) и в одностороннем порядке импортируют метаданные бакетов `.minio.sys`, а также открытые или зашифрованные корневыми учётными данными записи IAM в `.rustfs.sys`, безопасно отказывая (fail-closed) при чтении объектов, зашифрованных MinIO. Сборки из исходников с `--features m-compatible` (отсутствует в `default`, `full` и релизных бинарниках/образах) дополнительно читают объекты со встроенным статическим KMS MinIO (`SSE-S3` / `SSE-KMS` с общим мастер-ключом), объекты `SSE-C` и записи IAM со статическим KMS; объекты, запечатанные через KES / MinKMS, не поддерживаются ни в одной сборке. См. [совместимость форматов файлов MinIO](docs/architecture/minio-file-format-compat.md).

## Производительность: RustFS против MinIO

**Среда нагрузочного тестирования:**

| Тип    | Параметр | Примечание                                               |
| ------ | -------- | -------------------------------------------------------- |
| CPU    | 2 Core   | Intel Xeon (Sapphire Rapids) Platinum 8475B, 2.7/3.2 GHz |
| Память | 4GB      |                                                          |
| Сеть   | 15Gbps   |                                                          |
| Диск   | 40GB x 4 | IOPS 3800 / Диск                                         |

<https://github.com/user-attachments/assets/2e4979b5-260c-4f2c-ac12-c87fd558072a>

### RustFS против других объектных хранилищ

| Параметр               | RustFS                                                                                                                                               | Другие объектные хранилища                                                               |
| :--------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| **Консоль управления** | **Мощная консоль**<br>Полнофункциональный интерфейс администрирования.                                                                               | **Базовая / ограниченная консоль**<br>Часто чрезмерно проста или лишена важных функций.  |
| **Язык и безопасность**| **На базе Rust**<br>Безопасность памяти на уровне архитектуры.                                                                                       | **На базе Go или C**<br>Риск пауз сборщика мусора или утечек памяти.                     |
| **Суверенитет данных** | **Без телеметрии / полное соответствие**<br>Защита от несанкционированного трансграничного вывода данных. Соответствие GDPR (ЕС/UK), CCPA (США) и APPI (Япония). | **Потенциальный риск**<br>Возможные юридические риски и нежелательная телеметрия.        |
| **Лицензирование**     | **Пермиссивная Apache 2.0**<br>Удобна для бизнеса, без «отравленных» условий.                                                                        | **Ограничительная AGPL v3**<br>Риск лицензионных ловушек и загрязнения ИС.               |
| **Совместимость**      | **S3-совместимое ядро**<br>Работает с распространенными S3-клиентами; охват фиксируется в матрице совместимости.                                     | **Неоднородная совместимость**<br>Может отсутствовать поддержка локальных облаков и API. |
| **Edge и IoT**         | **Сильная поддержка Edge**<br>Идеально подходит для безопасных современных edge-устройств.                                                           | **Слабая поддержка Edge**<br>Зачастую слишком тяжело для edge-шлюзов.                    |
| **Профиль рисков**     | **Снижение корпоративных рисков**<br>Прозрачные права на ИС и безопасность коммерческого применения.                                                 | **Юридические риски**<br>Неясность прав на ИС и ограничения использования.               |

## Будьте в курсе

Поставьте звезду RustFS на GitHub, чтобы мгновенно получать уведомления о новых релизах.

<img src="https://github.com/user-attachments/assets/7ee40bb4-3e46-4eac-b0d0-5fbeb85ff8f3" />

## Быстрый старт

> [!IMPORTANT]
> **Примечание о расширении пулов:**
>
> - Развертывание с одним узлом и одним диском (SNSD) поддерживается только как автономный локальный путь. Его нельзя расширить на месте или добавить в качестве пула. Для перехода на многодисковую топологию создайте новое развертывание и мигрируйте данные через S3.
> - Сохраняйте неизменными эндпоинты и ширину Erasure Set существующего многодискового пула; расширяйте систему добавлением нового пула. При расширении через многоточие (`...`) каждый аргумент пула должен содержать выражение с многоточием и разворачиваться минимум в два дисковых эндпоинта.
> - Допускаются одноузловые многодисковые пулы и многоузловые пулы с одним диском на узел при соблюдении корректной геометрии Erasure Set и настроек EC; само принятие конфигурации не гарантирует отказоустойчивость на уровне хоста.
>
> Эти правила топологии следуют MinIO, однако автоматический выбор четности между проектами различается. Перед расширением развертывания изучите [совместимость компоновки пулов и регрессионные тесты](docs/testing/pool-layout-compatibility.md).

Чтобы начать работу с RustFS, выполните следующие шаги:

### 1. Установка в один клик (Вариант 1)

```bash
curl -O https://rustfs.com/install_rustfs.sh && bash install_rustfs.sh
```

### 2. Быстрый старт в Docker (Вариант 2)

Контейнер RustFS запускается от имени непривилегированного пользователя `rustfs` (UID/GID `10001:10001`). Если вы подключаете каталоги хоста через bind-mount в Docker или Compose, каждый смонтированный путь должен быть доступен на запись этому пользователю, иначе запуск завершится ошибкой отказа в доступе. Это относится к каталогам данных, каталогам логов и каталогам TLS-сертификатов при включенном `RUSTFS_TLS_PATH`.

**Обновление существующего тома данных:** некоторые старые образы запускались от имени root. Замена образа не меняет владельца смонтированных файлов. Перед обновлением на non-root образ остановите экземпляры, использующие этот том, проверьте фактические пути монтирования на хосте и UID/GID запуска, а затем предоставьте этой учетной записи доступ ко всем существующим каталогам данных и логов. Для обычных Docker bind-mount со стандартным UID/GID выполните на хосте `sudo chown -R 10001:10001 /actual/data /actual/logs`. Повторите для каждого тома данных и не применяйте рекурсивно к посторонним общим каталогам. Для Kubernetes, NFS, ACL и rootless-маппинга UID может потребоваться иная настройка владельцев или прав доступа.

При открытии локального диска RustFS проверяет создание, запись и удаление небольшого временного файла в каждом корне данных и в фиксированных внутренних каталогах метаданных. При сбое проверки диск отклоняется по действующим правилам запуска и кворума, а ошибка файловой системы записывается в лог; диагностика прав в Unix включает текущий UID/GID и владельца пути. Это не рекурсивная проверка существующих бакетов или объектов: права также должны обеспечивать доступ к их содержимому. RustFS не меняет владельцев автоматически. После миграции проверьте загрузку, скачивание и удаление, не полагаясь исключительно на зеленый статус health-эндпоинта.

```bash
# Create data and logs directories
mkdir -p data logs

# Change the owner of these directories
chown -R 10001:10001 data logs

# Using latest version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data" -v "$(pwd)/logs:/logs" rustfs/rustfs:latest

# Using specific version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 -v $(pwd)/data:/data -v $(pwd)/logs:/logs rustfs/rustfs:1.0.5
```

Официальные релизные образы, публикуемые текущим конвейером релизов, подписываются по дайджесту с помощью бесключевой подписи Cosign и сопровождаются аттестациями SLSA provenance и CycloneDX SBOM. Перед развертыванием проверьте точный дайджест образа из примечаний к релизу:

```bash
IMAGE="docker.io/rustfs/rustfs@sha256:<index-digest>"
IMAGE_IDENTITY="https://github.com/rustfs/rustfs/.github/workflows/release-publish.yml@refs/heads/main"
cosign verify --certificate-identity "$IMAGE_IDENTITY" --certificate-oidc-issuer https://token.actions.githubusercontent.com "$IMAGE"
gh attestation verify "oci://$IMAGE" --repo rustfs/rustfs --cert-identity "$IMAGE_IDENTITY"
```

Команды для проверки provenance, SBOM и артефактов релиза см. в разделе [проверка релиза](docs/operations/release-pipeline.md#verify-a-published-release).

Если вместо Docker вы используете [podman](https://github.com/containers/podman), запустите RustFS следующей командой:

```bash
# Create data and logs directories
mkdir -p data logs

# Run the container (podman will automatically set the folders ownership)
podman run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data:Z,U" -v "$(pwd)/logs:/logs:Z,U" rustfs/rustfs:latest
```

Если вы включаете TLS со смонтированным каталогом сертификатов, подготовьте его аналогичным образом:

```bash
mkdir -p certs
chown -R 10001:10001 certs
```

Также можно использовать Docker Compose с файлом `docker-compose-simple.yml` из корневого каталога:

```bash
docker compose -f docker-compose-simple.yml up -d
```

Откройте локальную Console по адресу `http://127.0.0.1:9001/rustfs/console/`. Браузер использует `http://127.0.0.1:9000` для S3 и STS. Используйте `127.0.0.1` последовательно, так как `localhost` является другим origin для браузера. Профиль `dev` в `docker-compose.yml` использует порты 9011 и 9010 для дополнительного экземпляра. Необязательный профиль `proxy` обслуживает S3, STS и ресурсы Console. Для полной версии Console и Admin V5 используйте ограниченный порт управления.

Примеры Compose публикуют S3 на хосте, а управление привязывают к loopback-интерфейсу хоста. В `docker-compose-simple.yml` переменная `RUSTFS_CONSOLE_PORT` задает порт управления на хосте, тогда как контейнер по-прежнему слушает 9001. Задайте `RUSTFS_MANAGEMENT_HOST_IP` явным частным адресом хоста, если удаленному клиенту управления нужен доступ. Прокси в ограниченной сети контейнеров может обращаться к `rustfs:9001` без проброса порта управления на хост.

При использовании TLS или удалённых браузеров переопределите `RUSTFS_CONSOLE_S3_ENDPOINT` и `RUSTFS_CONSOLE_STS_ENDPOINT` на [URL, доступные из браузера](crates/config/README.md#browser-endpoints-for-the-embedded-console), и задайте в `RUSTFS_CORS_ALLOWED_ORIGINS` точный origin Console, включая нестандартный порт. Если доверенный same-origin прокси уже маршрутизирует S3 и STS, задайте всем трём переменным Compose пустые строки, чтобы отключить локальные значения по умолчанию.

Пример decommission публикует S3 API RustFS по адресу `http://127.0.0.1:9100`, а управление — по адресу `http://127.0.0.1:9101`. Пример observability публикует их по адресам `http://127.0.0.1:9000` и `http://127.0.0.1:9001`. Оба используют порты контейнера 9000 и 9001. [Пример репликации сайтов](.docker/test/site-replication/README.md#ports) сопоставляет эти порты контейнера отдельно для каждого сайта.

Релизные образы и образы для разработки из исходников объявляют для автоматической публикации (`-P`) только порт S3. Публикуйте управление явно с помощью `-p 127.0.0.1:9001:9001`, когда хосту нужен доступ. `RUSTFS_CONSOLE_ENABLE=false` отключает веб-интерфейс, сохраняя слушатель управления. При использовании host networking задайте `RUSTFS_CONSOLE_ADDRESS` как loopback- или частный адрес хоста, поскольку контейнер привязывается напрямую к сети хоста. Ограничьте доступ к порту 9001 в общих сетях контейнеров или Pod.

После изменения опубликованного адреса или порта пересоздайте контейнеры с помощью `compose up -d`. Для отката восстановите предыдущий дайджест образа и конфигурацию Compose, затем пересоздайте контейнеры с существующими монтированиями данных.

Перед запуском Compose с bind-mount каталогами хоста:

- Убедитесь, что каждый смонтированный путь хоста доступен на запись для `10001:10001`.
- Если включен TLS, убедитесь, что каталог сертификатов для `/opt/tls` также доступен на чтение для `10001:10001`.
- Если выравнивание владельца на хосте неудобно, запустите сервис `rustfs` с параметром `user: "<host-uid>:<host-gid>"`.
- `docker-compose-simple.yml` включает сервис `volume-permission-helper` для именованных томов. Для bind-mount путей хоста `docker-compose-simple.yml` предполагает, что вы подготовили их заранее.

Аналогично можно выполнить запуск через podman:

```bash
podman compose -f docker-compose-simple.yml up -d
```

Быстрый старт webhook-уведомлений (Docker):

```bash
docker run -d --name rustfs -p 9000:9000 \
  -e RUSTFS_NOTIFY_ENABLE=true \
  -e RUSTFS_NOTIFY_WEBHOOK_ENABLE_PRIMARY=on \
  -e RUSTFS_NOTIFY_WEBHOOK_ENDPOINT_PRIMARY=http://<host-ip>:3020/webhook \
  -e RUSTFS_NOTIFY_WEBHOOK_QUEUE_DIR_PRIMARY=/tmp/rustfs-events \
  -e RUSTFS_OUTBOUND_ALLOW_ORIGINS=http://<host-ip>:3020 \
  rustfs/rustfs:latest
```

Примечания:
- `RUSTFS_NOTIFY_ENABLE=true` включает глобальный переключатель модуля уведомлений.
- Для ARN `arn:rustfs:sqs::primary:webhook` используются переменные окружения экземпляра с суффиксом `_PRIMARY`.
- Если каталог очереди не задан, официальный образ отображает `/opt/rustfs/events` в постоянный том `/data`, благодаря чему он доступен на запись пользователю контейнера, а ожидающие события переживают пересоздание контейнера. Переопределите `queue_dir` при другой схеме развертывания или задайте `RUSTFS_TARGET_STORE_DIR` для переноса всех очередей по умолчанию; в нативной Windows по умолчанию используется `%ProgramData%\RustFS`. См. [Target queue storage](docs/operations/target-queue-storage.md).
- `RUSTFS_NOTIFY_WEBHOOK_SKIP_TLS_VERIFY_PRIMARY` по умолчанию равен `false`; его включение отключает проверку TLS-сертификата webhook, допускает MITM-атаки и выводит предупреждение при запуске. Для частных УЦ используйте `RUSTFS_NOTIFY_WEBHOOK_CLIENT_CA_PRIMARY`.
- Начиная с `1.0.0-beta.11` webhook-эндпоинты в частных или контейнерных сетях (`Docker Compose service names`, `host.docker.internal`, адреса RFC 1918) блокируются, если их точный origin `scheme://host:port` (только origin, без пути) не указан в `RUSTFS_OUTBOUND_ALLOW_ORIGINS`. См. [Политику исходящих подключений](docs/operations/outbound-connection-policy.md).

**ПРИМЕЧАНИЕ**: Рекомендуем изучить файл `docker-compose.yml` перед запуском. В нем описаны сервисы Grafana, Prometheus и Jaeger, полезные для наблюдаемости RustFS. Если вам нужны контейнеры Redis или Nginx, укажите соответствующие профили.

### 3\. Сборка из исходного кода (Вариант 3) — для опытных пользователей

Для разработчиков, желающих собрать Docker-образы RustFS из исходного кода с поддержкой нескольких архитектур:

```bash
# Build multi-architecture images locally
./docker-buildx.sh

# Build a single-platform image locally
./docker-buildx.sh -p linux/amd64

# Build and push to registry
./docker-buildx.sh --push

# Build specific version
./docker-buildx.sh --release 1.0.5 --push

# Build for custom registry
./docker-buildx.sh --registry your-registry.com --namespace yourname --push
```

Скрипт `docker-buildx.sh` поддерживает:

- **Мультиархитектурные сборки**: `linux/amd64`, `linux/arm64`
- **Автоматическое определение версии**: Использует Git-теги или хеши коммитов
- **Гибкость реестров**: Поддерживает Docker Hub, GitHub Container Registry и др.
- **Оптимизацию сборки**: Включает кэширование и параллельную сборку

Для удобства также можно использовать цели Make:

```bash
make docker-buildx                    # Build locally
make docker-buildx-push               # Build and push
make docker-buildx-version VERSION=1.0.5  # Build specific version
make help-docker                      # Show all Docker-related commands
```

> **Внимание (кросс-компиляция на macOS)**: В macOS по умолчанию установлено `ulimit -n` = 256, поэтому `cargo zigbuild` или `./build-rustfs.sh --platform ...` могут падать с ошибкой `ProcessFdQuotaExceeded` при сборке под Linux. Скрипт пытается повысить лимит автоматически, но если предупреждение сохраняется, выполните `ulimit -n 4096` (или выше) в оболочке перед сборкой.

### 4\. Развертывание с помощью Helm Chart (Вариант 4) — Cloud Native

Следуйте инструкциям в [Helm Chart README](https://charts.rustfs.com/) для установки RustFS в кластер Kubernetes.

Настройки темпа сканера, бюджетов циклов, периодичности проверки битрота, статуса переходов жизненного цикла и оптимизации CPU в простое для конфигурации с одним узлом и одним диском описаны в [Scanner Runtime Controls](docs/operations/scanner-runtime-controls.md). Воспроизводимая проверка нагрузки сканера приведена в [Scanner Benchmark Runbook](docs/operations/scanner-benchmark-runbook.md). Настройки таймаутов дисков на медленных хранилищах — включая бюджет простоя обхода для `ListObjects` на больших префиксах — см. в [Drive Timeout Tuning](docs/operations/drive-timeout-tuning.md).

### 5\. Nix Flake (Вариант 5)

Если у вас установлен [Nix с включенными flakes](https://nixos.wiki/wiki/Flakes#Enable_flakes):

```bash
# Run directly without installing
nix run github:rustfs/rustfs

# Build the binary
nix build github:rustfs/rustfs
./result/bin/rustfs --help

# Or from a local checkout
nix build
nix run
```

Flake также экспортирует модуль NixOS и клиент RustFS `rc`. Модуль из flake заменяет встроенный модуль NixOS для RustFS, когда доступны оба.

Передавайте учетные данные через файлы среды выполнения, например с помощью `sops-nix` или `agenix`, чтобы секреты не попадали в Nix store.

```nix
imports = [ inputs.rustfs.nixosModules.rustfs ];

services.rustfs = {
  enable = true;
  accessKeyFile = "/run/secrets/rustfs-access-key";
  secretKeyFile = "/run/secrets/rustfs-secret-key";
  volumes = [ "/var/lib/rustfs" ];
};
```

Установите S3-совместимый клиент командой `nix profile install github:rustfs/rustfs#rustfs-client` (исполняемый файл называется `rc`) или используйте `inputs.rustfs.packages.${pkgs.system}.rustfs-client` в конфигурации системы.

### 6\. X-CMD (Вариант 6)

Если вы используете [x-cmd](https://www.x-cmd.com/install/rustfs):

```bash
# Run directly without installing
x rustfs

# Download the binary and install it to the global environment
x env use rustfs
rustfs --help
```

### 7\. Docker Swarm с чартом SwarmCLI (Вариант 7)

Следуйте [руководству по чарту SwarmCLI](https://docs.rustfs.com/en/installation/cloud-native/swarmcli-chart), чтобы развернуть RustFS в Docker Swarm — как одноузловой сервис или как распределенный кластер с erasure coding и одним узлом на хост — с помощью открытого [чарта SwarmCLI `rustfs`](https://github.com/Eldara-Tech/swarmcli-charts/tree/main/charts/rustfs). Чарт хранит root-учетные данные в Docker secrets и отклоняет стандартные ключи `rustfsadmin`, выполняет обновления и откаты как версионированные релизы и может обслуживать S3 API по HTTPS через Traefik. Консоль остается отключенной, пока вы ее не включите. Чарт и [SwarmCLI](https://github.com/Eldara-Tech/swarmcli) поддерживаются компанией Eldara Tech, а не проектом RustFS.

---

### Доступ к RustFS

1. **Откройте Console** по адресу `http://127.0.0.1:9001/rustfs/console/` для приведённых выше примеров локальных контейнеров. Для других развёртываний используйте настроенный URL управления.
    - Учетные данные по умолчанию: `rustfsadmin` / `rustfsadmin`
2. **Создайте бакет**: Через консоль создайте новый бакет для ваших объектов.
3. **Загрузите объекты**: Загружайте файлы напрямую через консоль или используйте S3-совместимые API и клиенты для работы с экземпляром RustFS.

**ПРИМЕЧАНИЕ**: Чтобы подключаться к RustFS по `https`, обратитесь к [документации по настройке TLS](https://docs.rustfs.com/integration/tls-configured).

### OIDC Roles Claim (Microsoft Entra ID)

RustFS поддерживает сопоставление OIDC-клейма со значениями ролей в существующий конвейер авторизации. Параметр `roles_claim` **необязателен**: если он не задан или пуст, в авторизации участвует только клейм `groups` (как в предыдущих версиях RustFS). Для ролей приложений Microsoft Entra ID задайте `roles_claim=roles`, чтобы эти роли учитывались как при проверке прав администратора консоли, так и в IAM-политиках бакетов.

Пример конфигурации переменных окружения (подключение roles claim):

```bash
RUSTFS_IDENTITY_OPENID_ENABLE=on
RUSTFS_IDENTITY_OPENID_CONFIG_URL="https://login.microsoftonline.com/<tenant-id>/v2.0/.well-known/openid-configuration"
RUSTFS_IDENTITY_OPENID_CLIENT_ID="<client-id>"
RUSTFS_IDENTITY_OPENID_CLIENT_SECRET="<client-secret>"
RUSTFS_IDENTITY_OPENID_SCOPES="openid,profile,email"
RUSTFS_IDENTITY_OPENID_GROUPS_CLAIM="groups"
RUSTFS_IDENTITY_OPENID_ROLES_CLAIM="roles"
```

Пример условия политики (прямая проверка ролей приложения через `jwt:roles`; при настроенном `roles_claim` RustFS также объединяет эти значения с `jwt:groups` для обратной совместимости со старыми политиками):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["admin:*"],
      "Resource": ["arn:aws:s3:::*"],
      "Condition": {
        "ForAnyValue:StringEquals": {
          "jwt:roles": ["RustFS.ConsoleAdmin"]
        }
      }
    }
  ]
}
```

## Документация

Подробная документация, включая параметры конфигурации, справочники API и расширенные сценарии использования, доступна на портале [Документация](https://docs.rustfs.com).

## Получение помощи

Если у вас есть вопросы или нужна помощь:

- Ознакомьтесь с [FAQ](https://github.com/rustfs/rustfs/discussions/categories/q-a) для ответов на частые вопросы.
- Присоединяйтесь к [GitHub Discussions](https://github.com/rustfs/rustfs/discussions), чтобы задавать вопросы и делиться опытом.
- Создайте задачу в [GitHub Issues](https://github.com/rustfs/rustfs/issues) для сообщений об ошибках или запросов функций.

## Ссылки

- [Документация](https://docs.rustfs.com) — руководство, которое стоит прочитать
- [Changelog](https://github.com/rustfs/rustfs/releases) — что мы изменили и исправили
- [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA) — чат с сообществом RustFS

## Контакты

- **Ошибки**: [GitHub Issues](https://github.com/rustfs/rustfs/issues)
- **Бизнес**: [hello@rustfs.com](mailto:hello@rustfs.com)
- **Вакансии**: [jobs@rustfs.com](mailto:jobs@rustfs.com)
- **Канал Slack**: [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA)
- **Участие в разработке**: [CONTRIBUTING.md](CONTRIBUTING.md)

## Контрибьюторы

RustFS — проект, развиваемый сообществом, и мы ценим любой вклад. Загляните на страницу [Контрибьюторы](https://github.com/rustfs/rustfs/graphs/contributors), чтобы увидеть всех замечательных людей, помогающих делать RustFS лучше.

<a href="https://github.com/rustfs/rustfs/graphs/contributors">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-light.svg" alt="Контрибьюторы RustFS">
</picture>
</a>

## История звезд

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-light.svg" alt="График истории звезд RustFS">
</picture>

## Лицензия

[Apache 2.0](https://opensource.org/licenses/Apache-2.0)

**RustFS** является товарным знаком RustFS, Inc. Все прочие товарные знаки принадлежат их законным владельцам.
