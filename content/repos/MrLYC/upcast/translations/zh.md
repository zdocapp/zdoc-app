# upcast

[![Release](https://img.shields.io/github/v/release/mrlyc/upcast)](https://img.shields.io/github/v/release/mrlyc/upcast)
[![Build status](https://img.shields.io/github/actions/workflow/status/mrlyc/upcast/main.yml?branch=main)](https://github.com/mrlyc/upcast/actions/workflows/main.yml?query=branch%3Amain)
[![codecov](https://codecov.io/gh/mrlyc/upcast/branch/main/graph/badge.svg)](https://codecov.io/gh/mrlyc/upcast)
[![Commit activity](https://img.shields.io/github/commit-activity/m/mrlyc/upcast)](https://img.shields.io/github/commit-activity/m/mrlyc/upcast)
[![License](https://img.shields.io/github/license/mrlyc/upcast)](https://img.shields.io/github/license/mrlyc/upcast)

[English](https://github.com/MrLYC/upcast/blob/main/README.md) | [中文](https://www.zdoc.app/zh/MrLYC/upcast)

一个面向 Python 项目的全面静态分析工具集。Upcast 提供 18 个专用扫描器，无需执行代码即可分析项目，提取关于 Django 模型与视图、环境变量、HTTP 请求、日志模式、并发模式、代码复杂度、队列使用、OFFSET 分页使用、Redis 使用等方面的洞察。

- **GitHub 仓库**: <https://github.com/mrlyc/upcast/>
- **在线文档**: <https://mrlyc.github.io/upcast/>
- **📚 扫描器文档**: [docs/README.md](docs/README.md) - 详细的扫描规则与字段参考
- **🔬 类型推断**: [docs/type-inference.md](docs/type-inference.md) - 静态类型与值推断机制

## 快速开始

```bash
# Install
pip install upcast

# Scan environment variables
upcast scan-env-vars /path/to/project

# Analyze logging patterns
upcast scan-logging /path/to/project

# Analyze Django models
upcast scan-django-models /path/to/django/project

# Combine saved scanner YAML files into one Markdown report
upcast generate-report ./scan-results -o project-analysis.md

# Scan Redis usage patterns
upcast scan-redis-usage /path/to/django/project

# Scan queue usage and hardcoded parameters
upcast scan-queue-usage /path/to/project

# Find Django ORM and pagination patterns that can generate SQL OFFSET
upcast scan-offset-usage /path/to/django/project

# Find blocking operations
upcast scan-blocking-operations /path/to/project -o blocking.yaml

# Check cyclomatic complexity
upcast scan-complexity-patterns /path/to/project --threshold 15
```

## 安装

```bash
pip install upcast
```

## 通用选项

所有扫描器命令均支持强大的文件过滤选项：

```bash
# Include specific patterns
upcast scan-env-vars . --include "app/**" --include "core/**"

# Exclude patterns
upcast scan-env-vars . --exclude "tests/**" --exclude "migrations/**"

# Disable default excludes (venv/, build/, dist/, etc.)
upcast scan-env-vars . --no-default-excludes

# Combine options
upcast scan-env-vars . --include "src/**" --exclude "**/*_test.py"
```

默认情况下，除了 Upcast 内置的默认排除目录（如 `venv/`、`build/` 和 `dist/`）之外，文件发现还会遵循被扫描目标目录中的 `.gitignore`。

**其他常用选项：**

- `-o, --output FILE`：将结果保存到文件，而非输出到标准输出
- `--format FORMAT`：选择输出格式（`yaml` 或 `json`）
- `-v, --verbose`：启用详细日志输出

## 扫描器

Upcast 提供 18 个专用扫描器用于全面的静态代码分析。每个扫描器都在不执行代码的前提下提取特定洞察，使分析既安全又快速。

> 💡 **查看示例输出：** 所有扫描器结果均基于 [blueking-paas 项目](https://github.com/TencentBlueKing/blueking-paas) 提供，位于 [`example/scan-results/`](example/scan-results/)。
>
> 📖 **详细文档：** 完整字段参考与扫描规则请参阅 [扫描器文档](docs/README.md)。

### Django 扫描器

#### scan-django-models

分析 Django 模型定义，提取字段、关系与元数据。

```bash
upcast scan-django-models /path/to/django/project
```

**输出示例：**

> 查看完整输出：[`example/scan-results/django-models.yaml`](example/scan-results/django-models.yaml)

```yaml
app.models.User:
  name: User
  module: app.models
  bases:
    - models.Model
  description: "User model for authentication and profile management."
  fields:
    username:
      type: models.CharField
      max_length: 150
      unique: true
    email:
      type: models.EmailField
    created_at:
      type: models.DateTimeField
      auto_now_add: true
  relationships:
    - type: ForeignKey
      to: Group
      field: group
```

**核心特性：**

- 检测所有 Django 模型类
- 从 docstring 中提取模型描述
- 提取字段类型与参数
- 识别关联关系（ForeignKey、ManyToMany、OneToOne）
- 捕获模型元数据与配置选项

#### scan-django-settings

查找所有对 Django settings 变量的引用，并从 Django 项目中提取 settings 定义。

**基础用法（仅扫描使用位置）：**

```bash
upcast scan-django-settings /path/to/django/project
```

**仅扫描定义：**

```bash
upcast scan-django-settings --definitions-only /path/to/django/project
```

**同时扫描定义与使用位置：**

```bash
upcast scan-django-settings --combined /path/to/django/project
```

**输出示例（使用位置）：**

> 查看完整输出：[`example/scan-results/django-settings.yaml`](example/scan-results/django-settings.yaml)

```yaml
DEBUG:
  count: 5
  locations:
    - file: app/views.py
      line: 15
      column: 8
      code: settings.DEBUG
      pattern: attribute_access
    - file: middleware/security.py
      line: 23
      column: 12
      code: getattr(settings, 'DEBUG', False)
      pattern: getattr
```

**输出示例（定义）：**

```yaml
definitions:
  settings.base:
    DEBUG:
      value: true
      line: 10
      type: bool
    SECRET_KEY:
      value: "base-secret-key"
      line: 11
      type: string
    INSTALLED_APPS:
      value: ["django.contrib.admin", "django.contrib.auth"]
      line: 15
      type: list
    __star_imports__:
      - settings.common

  settings.dev:
    DEBUG:
      value: false
      line: 5
      type: bool
      overrides: settings.base
    DEV_MODE:
      value: true
      line: 6
      type: bool
```

**输出示例（合并）：**

```yaml
definitions:
  settings.base:
    DEBUG:
      value: true
      line: 10
      type: bool

usages:
  DEBUG:
    count: 5
    locations:
      - file: app/views.py
        line: 15
```

**核心特性：**

- **使用位置扫描：**

  - 检测 `settings.VARIABLE` 属性访问模式
  - 查找 `getattr(settings, ...)` 调用
  - 追踪 `from django.conf import settings` 导入
  - 按配置项聚合统计使用次数

- **定义扫描：**
  - 扫描 `settings/` 或 `config/` 目录下的配置模块
  - 提取配置项值并进行类型推断
  - 通过 `from .base import *` 检测继承关系
  - 追踪哪些配置覆盖了基础配置
  - 支持动态导入（`importlib.import_module`）
  - 动态值使用反引号包裹（例如 `` `os.environ.get('KEY')` ``）

**CLI 选项：**

- `--definitions-only`：仅扫描并输出 settings 定义
- `--usages-only`：仅扫描并输出 settings 使用位置（默认行为）
- `--combined`：同时扫描并输出定义与使用位置
- `--no-usages`：跳过使用位置扫描（仅需定义时速度更快）
- `--no-definitions`：跳过定义扫描（默认行为）
- `-o, --output FILE`：将结果写入 YAML 文件
- `-v, --verbose`：启用详细输出

#### scan-django-urls

扫描 Django URL 配置并提取路由模式，包括视图解析。

```bash
upcast scan-django-urls /path/to/django/project
```

**输出示例：**

> 查看完整输出：[`example/scan-results/django-urls.yaml`](example/scan-results/django-urls.yaml)

#### scan-django-views

基于框架语义和 URL/Router 证据（而非文件名约定）分析 Django/DRF 视图。报告包含路由引用、ViewSet action、直接模型证据，以及独立的认证、授权、CSRF 和原始自定义控制信号。

```bash
upcast scan-django-views /path/to/django/project
```

> 字段参考与静态分析边界请参阅 [docs/scanners/django-views.md](docs/scanners/django-views.md)。

```yaml
apiserver.paasng.paas_wl.apis.admin.urls:
  urlpatterns:
    - pattern: wl_api/platform/process_spec_plan/manage/
      type: path
      name: null
      view_module: paas_wl.apis.admin.views.processes
      view_name: ProcessSpecPlanManageViewSet
      converters: []
      named_groups: []
      is_partial: false
      is_conditional: false
    - pattern: api/users/<int:pk>/
      type: path
      name: user-detail
      view_module: users.views
      view_name: UserDetailView
      converters:
        - pk:int
      named_groups: []
      is_partial: false
      is_conditional: false
    - pattern: api/accounts/
      type: include
      include_module: accounts.urls
      namespace: accounts
```

**核心特性：**

- 从 `urlpatterns` 中提取 URL 模式
- **解析视图函数与类** - 自动为包括 ViewSet 在内的所有视图解析 `view_module` 和 `view_name`
- **统一字段命名** - 普通视图与 ViewSet 均一致使用 `view_module` 和 `view_name` 字段
- **兜底提取** - 即使完整模块路径解析失败，仍可提取视图名称
- 捕获路由名称
- 检测路径转换器（`<int:id>`、`<slug:slug>`）
- 处理 `include()` 模式与命名空间
- 支持 Django REST Framework 路由器注册与 `ViewSet.as_view()` 模式

**视图解析：**

- `view_module`：视图/ViewSet 定义所在的完整模块路径（例如 `users.views`）
- `view_name`：函数或类名，包括 ViewSet（例如 `UserDetailView`、`UserViewSet`）
- 当解析失败时（例如 `include()` 模式或动态视图），两个字段均设为 `null`
- 在真实代码库中解析成功率通常超过 80%

#### scan-signals

发现 Django 与 Celery 信号定义及处理器。

```bash
# Basic usage
upcast scan-signals /path/to/project

# Save to file (supports JSON and YAML)
upcast scan-signals /path/to/project -o signals.yaml
upcast scan-signals /path/to/project -o signals.json --format json

# Filter signal files
upcast scan-signals /path/to/project --include "**/signals/**"
```

**输出格式：**

> 查看完整输出：[`example/scan-results/signals.yaml`](example/scan-results/signals.yaml)

```yaml
metadata:
  root_path: /path/to/project
  scanner_name: signal
summary:
  total_count: 5
  files_scanned: 3
  django_receivers: 4
  celery_receivers: 1
  custom_signals_defined: 2
  unused_custom_signals: 0
results:
  - signal: post_save
    type: django
    category: model_signals
    receivers:
      - handler: create_profile
        file: users/signals.py
        line: 25
        sender: User
        context:
          type: function
  - signal: user_logged_in
    type: django
    category: custom_signals
    receivers:
      - handler: log_login
        file: auth/handlers.py
        line: 42
    status: active
```

**核心特性：**

- 检测 Django 信号（`pre_save`、`post_save`、`m2m_changed` 等）
- 查找 Celery 任务信号（`task_success`、`task_failure` 等）
- 识别自定义信号定义
- 追踪信号接收器（receiver）与发送者（sender）
- 支持基于装饰器的连接方式（`@receiver`）
- 检测未使用的自定义信号
- 在摘要中提供全面的统计信息

#### scan-queue-usage

盘点进程内队列、任务队列、Redis、Kafka 和 RabbitMQ 队列的使用情况。报告包含队列参数，以及每个参数属于硬编码、配置项还是未解析状态。

```bash
# Basic usage
upcast scan-queue-usage /path/to/project

# Save JSON output
upcast scan-queue-usage /path/to/project --format json -o queue-usage.json
```

支持的 API 与输出字段请参阅[队列使用扫描器文档](docs/scanners/queue-usage.md)。

#### scan-offset-usage

查找可能生成偏移量分页（offset pagination）并在深分页时变慢的 Django ORM、Django REST Framework 及原生 SQL 语句。

```bash
# Basic usage
upcast scan-offset-usage /path/to/django/project

# Save JSON output
upcast scan-offset-usage /path/to/django/project --format json -o offset-usage.json

# Scan only application code
upcast scan-offset-usage /path/to/django/project --include "app/**" --exclude "tests/**"
```

支持的模式、参数证据与静态分析限制请参阅[偏移量使用扫描器文档](docs/scanners/offset-usage.md)。

#### scan-redis-usage

分析 Django 项目中的 Redis 使用模式，包括缓存后端、Celery 配置以及直接调用 `redis-py` 的情况。

```bash
# Basic usage
upcast scan-redis-usage /path/to/project

# Save to file
upcast scan-redis-usage /path/to/project -o redis-usage.yaml

# Filter specific directories
upcast scan-redis-usage /path/to/project --include "app/**" --include "core/**"
```

**输出示例：**

> 查看完整输出：[`example/scan-results/redis-usage.yaml`](example/scan-results/redis-usage.yaml)

```yaml
summary:
  total_count: 5
  total_usages: 5
  files_scanned: 3
  scan_duration_ms: 12096
  categories:
    celery_broker: 1
    celery_result: 1
    direct_client: 3
  warnings: []

results:
  celery_broker:
    - type: celery_broker
      file: settings/__init__.py
      line: 609
      library: redis
      config:
        location: settings.get('CELERY_BROKER_URL', REDIS_URL)
      statement: CELERY_BROKER_URL = "..."

  direct_client:
    - type: direct_client
      file: misc/metrics/workloads/deployment.py
      line: 40
      library: django_redis
      operation: get
      key: metrics:unavailable_deployments_total
      statement: cache.get(cache_key)
      has_ttl: null
      timeout: null
      is_pipeline: false

    - type: direct_client
      file: misc/metrics/workloads/deployment.py
      line: 67
      library: django_redis
      operation: set
      key: metrics:unavailable_deployments_total
      statement: cache.set(cache_key, gauge_family, timeout=60 * 5)
      has_ttl: true
      timeout: 300
      is_pipeline: false

    - type: direct_client
      file: svc-rabbitmq/tasks/management/commands/worker.py
      line: 59
      library: django_redis
      operation: get_or_set
      key: "..."
      statement: cache.get_or_set(settings.TASK_LEADER_KEY, ...)
      has_ttl: null
      timeout: null
      is_pipeline: false

  distributed_lock:
    - type: distributed_lock
      file: workers/tasks.py
      line: 45
      library: django_redis
      operation: lock
      key: task:...:lock
      statement: cache.lock(f"task:{task_id}:lock", timeout=60)
      timeout: 60
      pattern: cache_lock
      is_pipeline: false
```

**核心特性：**

- **配置检测：**

  - Django 缓存后端（`CACHES`、`django-redis`）
  - Celery broker 与 result backend 配置
  - Django Channels Redis 层配置
  - 基于 Redis 的 DRF 限流（throttling）

- **使用模式分析：**

  - Django 缓存 API（`cache.get()`、`cache.set()` 等）
  - 直接 `redis-py` 客户端操作
  - 分布式锁（`cache.lock()`）
  - 管道（Pipeline）操作追踪

- **智能键名推断：**

  - 尽可能提取字面量 Redis 键名
  - 对动态或无法解析的键使用 `...` 表示
  - 支持 f-string、`format()`、`%` 格式化
  - 解析作用域内的变量赋值

- **TTL 与超时追踪：**

  - 检测缓存操作中的 TTL 配置
  - 对缺少 TTL 的 `set` 操作发出告警
  - 从锁操作中提取 `timeout` 值
  - 识别未设置过期时间的操作

- **库类型识别：**
  - 区分 `django_redis`、`redis-py`、`channels_redis`
  - 追踪会话存储与限流配置
  - 识别自定义 Redis 客户端使用

**使用类型：**

- `cache_backend`：Django `CACHES` 配置
- `session_storage`：基于 Redis 的 `SESSION_ENGINE`
- `celery_broker`：Celery 消息代理
- `celery_result`：Celery 结果后端
- `channels`：Django Channels 层
- `rate_limiting`：DRF 限流
- `direct_client`：直接缓存/Redis API 调用
- `distributed_lock`：分布式锁模式

### 代码分析扫描器

#### scan-module-symbols

分析 Python 模块，提取导入信息以及变量、函数和类等符号定义及其元数据。

```bash
upcast scan-module-symbols /path/to/project
```

**功能特性：**

- 提取所有导入类型（`import`、`from...import`、`from...import *`）
- 追踪已导入符号的属性访问模式
- 提取模块级变量、函数和类
- 捕获装饰器、docstring 与函数签名
- 追踪符号定义上下文（`module`、`if`、`try`、`except` 代码块）
- 计算函数与类主体的 MD5 哈希值
- 过滤私有符号（可通过 `--include-private` 配置）

**输出示例：**

> 查看完整输出：[`example/scan-results/module-symbols.yaml`](example/scan-results/module-symbols.yaml)

```yaml
metadata:
  scanner_name: module_symbols

results:
  path/to/file.py:
    imported_modules:
      os:
        module_path: os
        attributes: ["path", "environ"]
        blocks: ["module"]
      django:
        module_path: django
        attributes: []
        blocks: ["module"]

    imported_symbols:
      Path:
        module_path: pathlib
        attributes: ["home"]
        blocks: ["module"]
      execute_from_command_line:
        module_path: django.core.management.execute_from_command_line
        attributes: []
        blocks: ["module"]

    star_imported: []

    variables:
      DEBUG:
        module_path: path.to.file
        attributes: []
        value: "True"
        statement: "DEBUG = True"
        blocks: ["module"]

    functions:
      helper:
        signature: "def helper(arg1: int, arg2: str) -> bool:"
        docstring: "A helper function."
        body_md5: "abc123..."
        attributes: []
        decorators:
          - name: decorator_name
            args: []
            kwargs: {}
        blocks: ["module"]

    classes:
      MyClass:
        docstring: "My class documentation"
        body_md5: "def456..."
        attributes: ["attr1", "attr2"]
        methods: ["method1", "method2"]
        bases: ["BaseClass"]
        decorators:
          - name: dataclass
            args: []
            kwargs: {}
        blocks: ["module"]
```

**选项：**

- `--include-private`：包含私有符号（以 `_` 开头）
- `--exclude`：排除指定文件模式
- `--format`：输出格式（`yaml` 或 `json`）

---

#### scan-concurrency-patterns

识别并发模式，包括 `async/await`、`threading` 和 `multiprocessing`，并提取详细的上下文和参数信息。

```bash
upcast scan-concurrency-patterns /path/to/project
```

**输出示例：**

> 查看完整输出：[`example/scan-results/concurrency-patterns.yaml`](example/scan-results/concurrency-patterns.yaml)

```yaml
summary:
  total_count: 15
  files_scanned: 8
  scan_duration_ms: 120
  by_category:
    threading: 6
    multiprocessing: 3
    asyncio: 6

results:
  threading:
    thread_creation:
      - file: workers/processor.py
        line: 78
        pattern: thread_creation
        function: start_worker
        class_name: WorkerManager
        details:
          target: process_batch
          name: worker-1
        statement: threading.Thread(target=process_batch, name="worker-1")

    thread_pool_executor:
      - file: tasks/parallel.py
        line: 45
        pattern: thread_pool_executor
        function: setup_executor
        details:
          max_workers: 4
        statement: ThreadPoolExecutor(max_workers=4)

    submit:
      - file: tasks/parallel.py
        line: 67
        pattern: executor_submit_thread
        function: process_items
        details:
          function: worker_function
        api_call: submit
        statement: executor.submit(worker_function, item)

  multiprocessing:
    process_creation:
      - file: compute/workers.py
        line: 123
        pattern: process_creation
        function: start_compute
        details:
          target: compute_intensive_task
        statement: multiprocessing.Process(target=compute_intensive_task)

    run_in_executor:
      - file: api/handlers.py
        line: 89
        pattern: run_in_executor_process
        function: async_handler
        details:
          executor_type: ProcessPoolExecutor
          function: cpu_intensive
        api_call: run_in_executor
        statement: await loop.run_in_executor(process_pool, cpu_intensive)

  asyncio:
    async_function:
      - file: api/client.py
        line: 45
        pattern: async_function
        function: fetch_data
        statement: async def fetch_data

    create_task:
      - file: api/client.py
        line: 78
        pattern: create_task
        function: fetch_all
        details:
          coroutine: fetch_data
        api_call: create_task
        statement: asyncio.create_task(fetch_data(url))

    run_in_executor:
      - file: api/handlers.py
        line: 56
        pattern: run_in_executor_thread
        function: async_handler
        details:
          executor_type: ThreadPoolExecutor
          function: io_operation
        api_call: run_in_executor
        statement: await loop.run_in_executor(thread_pool, io_operation)
```

**核心特性：**

- **模式精准识别**：区分线程创建、`ThreadPoolExecutor`、`submit()` 调用等
- **上下文提取**：捕获每个模式所在的外层函数名和类名
- **参数提取**：提取目标函数、`max_workers`、协程名称
- **执行器解析**：通过两遍扫描解析 `submit()` 和 `run_in_executor()` 中的执行器变量
- **API 调用追踪**：识别具体 API 方法（`create_task`、`submit`、`run_in_executor`）
- **智能过滤**：跳过无法解析协程的 `asyncio.create_task()` 以减少噪音

#### scan-blocking-operations

查找可能在异步代码中引发性能问题的阻塞操作。

```bash
upcast scan-blocking-operations /path/to/project
```

**输出示例：**

> 查看完整输出：[`example/scan-results/blocking-operations.yaml`](example/scan-results/blocking-operations.yaml)

```yaml
summary:
  total_operations: 8
  by_category:
    time_based: 3
    synchronization: 2
    subprocess: 3
  files_analyzed: 5

operations:
  time_based:
    - location: api/handlers.py:45:8
      type: time_based.sleep
      statement: time.sleep(5)
      duration: 5
      async_context: true
      function: async_handler

  synchronization:
    - location: cache/manager.py:67:12
      type: synchronization.lock_acquire
      statement: lock.acquire(timeout=10)
      timeout: 10
      async_context: true

  subprocess:
    - location: scripts/runner.py:23:15
      type: subprocess.run
      statement: subprocess.run(['ls', '-la'], timeout=30)
      timeout: 30
```

**核心特性：**

- 检测异步函数中的 `time.sleep()`
- 查找阻塞式锁操作
- 识别未使用异步包装的子进程调用
- 检测 Django ORM 的 `select_for_update()`
- 标记异步代码中的反模式

#### scan-unit-tests

分析单元测试文件并提取测试信息。

```bash
upcast scan-unit-tests /path/to/tests
```

**输出示例：**

> 查看完整输出：[`example/scan-results/unit-tests.yaml`](example/scan-results/unit-tests.yaml)

```yaml
tests/test_users.py:
  framework: pytest
  test_count: 15
  tests:
    - name: test_create_user
      line: 45
      type: function
      async: false
      fixtures:
        - db
        - user_factory
    - name: test_update_user_email
      line: 67
      type: function
      async: false
      markers:
        - slow
        - integration

tests/test_api.py:
  framework: unittest
  test_count: 8
  classes:
    - name: UserAPITestCase
      line: 12
      tests:
        - test_get_user
        - test_create_user
        - test_delete_user
```

**核心特性：**

- 检测 `pytest` 和 `unittest` 测试
- 提取测试函数/方法名称
- 识别异步测试
- 捕获 fixture 与 marker 标记
- 统计每个文件的测试数量

### 基础设施扫描器

#### scan-env-vars

扫描环境变量的使用情况，并提供高级类型推断。

```bash
upcast scan-env-vars /path/to/project
```

**输出示例：**

> 查看完整输出：[`example/scan-results/env-vars.yaml`](example/scan-results/env-vars.yaml)

```yaml
DATABASE_URL:
  types:
    - str
  defaults:
    - postgresql://localhost/db
  usages:
    - location: config/settings.py:15
      statement: os.getenv('DATABASE_URL', 'postgresql://localhost/db')
      type: str
      default: postgresql://localhost/db
      required: false
    - location: config/database.py:8
      statement: env.str('DATABASE_URL')
      type: str
      required: true
  required: true

API_TIMEOUT:
  types:
    - int
  defaults:
    - 30
  usages:
    - location: api/client.py:23
      statement: int(os.getenv('API_TIMEOUT', '30'))
      type: int
      default: 30
      required: false
  required: false
```

**核心特性：**

- 基于默认值和类型转换进行高级类型推断
- 检测 `os.getenv()`、`os.environ[]`、`os.environ.get()`
- 支持 `django-environ` 模式（`env.int()`、`env.bool()`）
- 区分必填变量与可选变量
- 按变量聚合所有使用位置

#### scan-prometheus-metrics

提取 Prometheus 指标定义及完整元数据。

```bash
upcast scan-prometheus-metrics /path/to/project
```

**输出示例：**

> 查看完整输出：[`example/scan-results/metrics.yaml`](example/scan-results/metrics.yaml)

```yaml
http_requests_total:
  type: counter
  help: Total HTTP requests
  labels:
    - method
    - path
    - status
  namespace: myapp
  subsystem: api
  usages:
    - location: api/metrics.py:15
      pattern: instantiation
      statement: Counter('http_requests_total', 'Total HTTP requests', ['method', 'path', 'status'])

request_duration_seconds:
  type: histogram
  help: Request duration in seconds
  labels:
    - endpoint
  buckets:
    - 0.1
    - 0.5
    - 1.0
    - 5.0
  usages:
    - location: middleware/metrics.py:23
      pattern: instantiation
      statement: Histogram('request_duration_seconds', ...)
```

**核心特性：**

- 检测 `Counter`、`Gauge`、`Histogram`、`Summary`
- 提取指标名称、帮助文本（help）与标签（labels）
- 捕获 `namespace` 与 `subsystem`
- 识别直方图分桶（buckets）
- 支持装饰器模式

### HTTP 与异常扫描器

#### scan-http-requests

在代码库中查找 HTTP 与 API 请求，并提供智能 URL 模式检测与过滤功能。

```bash
upcast scan-http-requests /path/to/project
```

**输出示例：**

> 查看完整输出：[`example/scan-results/http-requests.yaml`](example/scan-results/http-requests.yaml)

```yaml
"...":
  library: requests
  method: GET
  usages:
    - file: accessories/cloudapi/components/http.py
      line: 38
      method: REQUEST
      statement: requests.request(method, url, **kwargs)
      session_based: false
      is_async: false
      timeout: null
    - file: accessories/dev_sandbox/management/commands/renew_dev_sandbox_expired_at.py
      line: 56
      method: GET
      statement: requests.get(url)
      session_based: false
      is_async: false

https://api.example.com/users/...:
  method: GET
  library: requests
  usages:
    - file: api/client.py
      line: 45
      method: GET
      statement: requests.get(f"https://api.example.com/users/{user_id}")
      session_based: false
      is_async: false

https://api.example.com/api/v2/data:
  method: GET
  library: requests
  usages:
    - file: services/http.py
      line: 67
      method: GET
      statement: requests.get(BASE_URL + "/api/v2/data")
      timeout: 30
      session_based: false
      is_async: false
```

**核心特性：**

- **智能 URL 检测**：检测 `requests`、`httpx`、`urllib`、`aiohttp`
- **精准请求识别**：过滤非请求类（`RequestException`、`Response`、`Auth`、`Adapter` 等）
- **Request 构造函数支持**：正确处理带位置参数和关键字参数的 `requests.Request(method, url)`
- **上下文感知解析**：从同一作用域的变量赋值中推断变量值
- **模式保留**：保留静态 URL 部分，同时将动态片段替换为 `...`
  - `f"https://api.example.com/users/{user_id}"` → `https://api.example.com/users/...`
  - `f"{proto}://{host}/api/v1/path"` → `...://.../api/v1/path`
  - `BASE_URL + "/api/data"` → 若已定义 `BASE_URL` 则进行解析
  - `f"{a}{b}{c}{d}"` → `...`（将连续的 `...` 合并为一个）
- **提取 HTTP 方法**（`GET`、`POST`、`PUT`、`DELETE`、`REQUEST`）
- **识别 URL**：在可解析时提取 URL，并进行智能模式归一化
- **检查超时配置**
- **检测异步请求**与基于会话（session）的调用
- **提取请求参数**：`data`、`json_body`、`headers`、`params`

#### scan-logging

检测并分析 Python 代码库中的所有日志语句，支持多种日志库。

```bash
upcast scan-logging /path/to/project

# Use custom sensitive keywords
upcast scan-logging /path/to/project --sensitive-keywords password --sensitive-keywords api_key

# Combine with other options
upcast scan-logging /path/to/project --sensitive-keywords db_password --format json -o logs.json
```

**输出示例：**

> 查看完整输出：[`example/scan-results/logging.yaml`](example/scan-results/logging.yaml)

```yaml
metadata:
  scanner_name: logging

results:
  src/auth/login.py:
    logging:
      - logger_name: auth.login
        lineno: 45
        level: info
        message: "User {} logged in successfully"
        args: ["username"]
        type: fstring
        block: function
        sensitive_patterns: []
      - logger_name: auth.login
        lineno: 52
        level: warning
        message: "Failed login attempt for user %s"
        args: ["username"]
        type: percent
        block: if
        sensitive_patterns: []
      - logger_name: auth.login
        lineno: 67
        level: error
        message: "Password validation failed"
        args: []
        type: string
        block: except
        sensitive_patterns: ["password"]

    loguru:
      - logger_name: loguru
        lineno: 89
        level: info
        message: "Application started on port {}"
        args: ["port"]
        type: format
        block: module
        sensitive_patterns: []

    django: []
    structlog: []

  src/api/client.py:
    structlog:
      - logger_name: api.client
        lineno: 23
        level: info
        message: "API request completed"
        args: ["user_id", "status_code"]
        type: string
        block: function
        sensitive_patterns: []
      - logger_name: api.client
        lineno: 78
        level: error
        message: "API token expired: {}"
        args: ["token"]
        type: format
        block: except
        sensitive_patterns: ["token"]

    logging: []
    loguru: []
    django: []
```

**核心特性：**

- **多日志库支持**：检测 `logging`、`loguru`、`structlog` 和 Django 的日志调用
- **Logger 名称解析**：将 `getLogger(__name__)` 解析为实际模块路径
- **消息格式检测**：识别格式类型（字符串字面量、f-string、`%` 格式化、`.format()`）
- **参数提取**：捕获传递给日志调用的所有参数
- **代码块类型检测**：识别每条日志调用所在的代码块上下文
  - 支持检测代码块类型：`function`、`class`、`try`、`except`、`finally`、`for`、`while`、`if`、`else`、`with`、`module`
  - 帮助理解日志上下文与控制流
- **敏感数据检测**：自动标记日志中可能包含的敏感信息
  - **默认关键字**：`password`、`token`、`api_key`、`secret`、`ssn`、`credit_card`、`private_key` 等
  - **自定义关键字**：使用 `--sensitive-keywords` 指定自定义列表（可重复传入）
  - 识别 JWT 令牌（`eyJ...` 模式）
  - 列出匹配到的敏感模式以供审查
- **智能库识别**：利用导入分析准确归类日志调用

**CLI 选项：**

- `--sensitive-keywords KEYWORD`：添加自定义敏感关键字模式（可重复使用）
- `-o, --output FILE`：将结果保存到文件
- `--format FORMAT`：输出格式（`yaml` 或 `json`）
- `-v, --verbose`：启用详细日志

#### scan-exception-handlers

分析代码中的异常处理模式。

```bash
upcast scan-exception-handlers /path/to/project
```

**输出示例：**

> 查看完整输出：[`example/scan-results/exception-handlers.yaml`](example/scan-results/exception-handlers.yaml)

```yaml
handlers:
  - file: api/views.py
    lineno: 45
    end_lineno: 52
    type: try-except
    exceptions:
      - ValueError
      - KeyError
    has_bare_except: false
    reraises: false

  - file: services/processor.py
    lineno: 78
    end_lineno: 85
    type: try-except
    exceptions:
      - Exception
    has_bare_except: false
    reraises: true
    logs_error: true

  - file: legacy/old_code.py
    lineno: 123
    end_lineno: 127
    type: try-except
    has_bare_except: true
    warning: Bare except clause detected
```

**核心特性：**

- 检测 `try-except` 代码块
- 识别捕获的异常类型
- 标记裸 `except` 子句（反模式）
- 检查错误日志记录情况
- 检测异常重新抛出（re-raise）

### 代码质量扫描器

#### scan-complexity-patterns

分析圈复杂度（cyclomatic complexity），识别可能需要重构的函数。

```bash
upcast scan-complexity-patterns /path/to/project
```

**输出示例：**

> 查看完整输出：[`example/scan-results/complexity-patterns.yaml`](example/scan-results/complexity-patterns.yaml)

```yaml
summary:
  high_complexity_count: 12
  files_analyzed: 28
  by_severity:
    warning: 7 # 11-15
    high_risk: 4 # 16-20
    critical: 1 # >20

modules:
  app/services/user.py:
    - name: process_user_registration
      line: 45
      end_line: 98
      complexity: 14
      severity: warning
      message: "Complexity 14 exceeds threshold 11"
      description: "Validate user registration with multiple checks"
      signature: "def process_user_registration(data: dict, strict: bool = True) -> Result:"
      comment_lines: 8
      code_lines: 54
      code: |
        def process_user_registration(data: dict, strict: bool = True) -> Result:
            """Validate user registration with multiple checks."""
            # Check required fields
            if not data.get('email'):
                return Result.error('Email required')
            ...
```

**使用选项：**

```bash
# Scan with default threshold (11)
upcast scan-complexity-patterns /path/to/project

# Custom threshold
upcast scan-complexity-patterns . --threshold 15

# Include test files (excluded by default)
upcast scan-complexity-patterns . --include-tests

# Save to file
upcast scan-complexity-patterns . -o complexity-report.yaml

# JSON format
upcast scan-complexity-patterns . --format json
```

**严重程度分级：**

- **healthy** (≤5)：非常简洁，维护成本极低
- **acceptable** (6-10)：复杂度合理
- **warning** (11-15)：建议重构
- **high_risk** (16-20)：维护成本显著偏高
- **critical** (>20)：极可能存在设计问题

**核心特性：**

- **精确计算**：统计决策点（`if`/`elif`、循环、`except`、布尔运算符）
- **代码提取**：包含完整函数源码
- **注释统计**：使用 Python `tokenize` 精确统计注释行数
- **测试排除**：默认自动排除测试文件（可配置）
- **详细元数据**：包含函数签名、docstring 和行号
- **可操作输出**：按严重程度排序并提供明确建议

---

## 架构设计

### 数据模型

从 0.3.0 版本开始，Upcast 在 `upcast.models` 包中为所有扫描器输出提供标准化的 Pydantic 模型，从而为扫描器和未来的分析器提供类型安全的数据处理能力。

**基础模型：**

```python
from upcast.models import ScannerSummary, ScannerOutput

# All scanners extend these base classes
class MySummary(ScannerSummary):
    # Scanner-specific summary fields
    pass

class MyOutput(ScannerOutput[ResultType]):
    summary: MySummary
    results: ResultType
```

**可用模型：**

- **base**：`ScannerSummary`、`ScannerOutput` - 所有扫描器的基类
- **blocking_operations**：`BlockingOperation`、`BlockingOperationsSummary`、`BlockingOperationsOutput`
- **concurrency**：`ConcurrencyUsage`、`ConcurrencyPatternSummary`、`ConcurrencyPatternOutput`
- **complexity**：`ComplexityResult`、`ComplexitySummary`、`ComplexityOutput`
- **django_models**：`DjangoField`、`DjangoModel`、`DjangoModelSummary`、`DjangoModelOutput`
- **django_settings**：`SettingsUsage`、`SettingDefinition`、`DjangoSettingsSummary`、`DjangoSettings*Output`
- **django_urls**：`UrlPattern`、`DjangoUrlSummary`、`DjangoUrlOutput`
- **env_vars**：`EnvVarInfo`、`EnvVarSummary`、`EnvVarOutput`
- **exceptions**：`ExceptionHandler`、`ExceptionHandlerSummary`、`ExceptionHandlerOutput`
- **http_requests**：`HttpRequestInfo`、`HttpRequestSummary`、`HttpRequestOutput`
- **metrics**：`MetricInfo`、`PrometheusMetricSummary`、`PrometheusMetricOutput`
- **redis_usage**：`RedisUsage`、`RedisUsageSummary`、`RedisUsageOutput`
- **signals**：`SignalInfo`、`SignalSummary`、`SignalOutput`
- **unit_tests**：`UnitTestInfo`、`UnitTestSummary`、`UnitTestOutput`

**使用示例：**

```python
from upcast.models import EnvVarOutput, EnvVarInfo
from upcast.env_var_scanner import EnvironmentVariableScanner

# Type-safe scanner output
scanner = EnvironmentVariableScanner()
output: EnvVarOutput = scanner.scan(project_path)

# Access with full type hints
for var_name, var_info in output.results.items():
    var_info: EnvVarInfo
    print(f"{var_name}: required={var_info.required}")
    for location in var_info.locations:
        print(f"  {location.file}:{location.line}")
```

### 公共工具库

Upcast 使用共享工具包（`upcast.common`）以保证行为一致性：

- **file_utils**：文件发现、路径校验、包根目录检测
- **patterns**：支持可配置排除规则的 Glob 模式匹配
- **ast_utils**：基于 astroid 的统一 AST 分析
- **export**：统一的 YAML/JSON 输出格式化

优势：

- 减少 300+ 行重复代码
- 各扫描器行为保持一致
- 更清晰的错误提示
- 统一的文件过滤机制

## 核心特性

- **静态分析**：不执行代码——适用于任何代码库且安全可靠
- **18 个专用扫描器**：全面的项目分析能力
- **高级类型推断**：智能识别类型与代码模式
- **强大的文件过滤**：基于 Glob 的包含/排除模式
- **多种输出格式**：支持 YAML、JSON 以及多语言 Markdown 输出
- **聚合结果**：按变量/模型/指标名称分组汇总发现结果
- **跨平台**：支持 Windows、macOS 与 Linux
- **测试完善**：拥有高覆盖率的全面测试套件

## Markdown 渲染

Upcast 可通过 `--format markdown` 选项将扫描器输出直接渲染为 Markdown 格式，从而生成易读且支持多语言的文档。

### 基础用法

```bash
# Scan and output as markdown (English)
upcast scan-complexity-patterns . --format markdown -o report.md

# Scan and output as markdown (Chinese)
upcast scan-env-vars . --format markdown --markdown-language zh

# Specify custom title
upcast scan-django-models . --format markdown --markdown-title "Django Models Report"

# Output to stdout
upcast scan-http-requests . --format markdown
```

### 功能特性

- **多语言支持**：提供英文（`en`）和中文（`zh`）模板
- **全扫描器集成**：支持全部 18 个扫描器命令
- **结构化输出**：统一包含元数据、摘要与详细结果的结构
- **清晰表格**：以规范的 Markdown 表格展示字段详情
- **可定制**：支持自定义输出文件名、语言和文档标题

### Markdown 选项

所有扫描器命令均支持以下 Markdown 专用选项：

- `--format markdown`：输出格式（替代 `yaml` 或 `json`）
- `--markdown-language [en|zh]`：Markdown 输出语言（默认：`en`）
- `--markdown-title TEXT`：Markdown 文档的自定义标题

### 示例输出

渲染后的 Markdown 示例请参阅 [`example/markdown-examples/`](example/markdown-examples/)：

- **英文**：`http-requests-en.md`、`django-models-en.md`、`complexity-patterns-en.md`
- **中文**：`http-requests-zh.md`、`django-models-zh.md`、`complexity-patterns-zh.md`

### 编程式调用

你也可以通过编程方式使用渲染模块：

```python
from upcast.models.http_requests import HttpRequestOutput
from upcast.render import render_to_markdown, render_to_file

# Load scanner output
output = HttpRequestOutput(...)

# Render to string
markdown = render_to_markdown(output, language='en', title='HTTP Requests')

# Or render directly to file
render_to_file(output, 'output.md', language='en', title='HTTP Requests')
```

### 支持的扫描器类型

所有扫描器输出均可渲染为 Markdown：

- HTTP 请求（`HttpRequestOutput`）
- Django 模型（`DjangoModelOutput`）
- 代码复杂度（`ComplexityOutput`）
- 环境变量（`EnvVarOutput`）
- 信号使用（`SignalOutput`）
- 以及所有其他扫描器类型……

### 模板自定义

模板位于 `upcast/templates/{language}/`：

- `base.md.jinja2` - 所有扫描器的基础模板
- `http_requests.md.jinja2` - HTTP 请求分析模板
- `django_models.md.jinja2` - Django 模型分析模板
- `complexity.md.jinja2` - 复杂度分析模板
- 以及更多……

你可以通过添加新的语言目录及所需模板，为新语言创建自定义模板。

## 集成测试

Upcast 包含全面的集成测试，在真实的 Django 项目（`blueking-paas`）上验证所有扫描器。

### 运行集成测试

```bash
# Run all scanners on example project
make test-integration
```

该命令将：

- 使用全部 12 个扫描器扫描 `example/blueking-paas`
- 将结果输出到 `example/scan-results/*.yaml`
- 耗时约 1-2 分钟完成

### CI 校验

GitHub Actions 工作流会自动执行以下操作：

- 在每次 PR 时运行集成测试
- 使用 Git 将扫描结果与已提交版本进行比对
- 若扫描器输出出现非预期变化则判定失败
- 帮助及时发现扫描器行为回归

### 接受结果变更

当扫描器改进是有意变更输出时：

```bash
# 1. Run integration tests
make test-integration

# 2. Review the changes
git diff example/scan-results/

# 3. Commit updated results
git add example/scan-results/
git commit -m "Update scan results: [describe changes]"
```

**注意：** 全部 17 个扫描器均已在 [blueking-paas 项目](https://github.com/TencentBlueKing/blueking-paas) 上完成测试，结果位于 [`example/scan-results/`](example/scan-results/)。

## 贡献指南

欢迎贡献代码！详情请参阅我们的[贡献指南](CONTRIBUTING.md)。

## 许可证

本项目基于 MIT 许可证开源——详情请参阅 [LICENSE](LICENSE) 文件。
