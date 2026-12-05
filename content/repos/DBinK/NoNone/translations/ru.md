
<p align="center">
  <img src="https://github.com/user-attachments/assets/56512e74-7232-444f-9e0c-b5d8297b130e" style="width: 80%; height: auto;">
</p>

<div align="center">

# NoNone

**Скажите «нет» неявному None, выберите явную обработку ошибок в стиле Rust**

[![zread](https://img.shields.io/badge/Ask_Zread-_.svg?style=flat&color=00b0aa&labelColor=000000&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQuOTYxNTYgMS42MDAxSDIuMjQxNTZDMS44ODgxIDEuNjAwMSAxLjYwMTU2IDEuODg2NjQgMS42MDE1NiAyLjI0MDFWNC45NjAxQzEuNjAxNTYgNS4zMTM1NiAxLjg4ODEgNS42MDAxIDIuMjQxNTYgNS42MDAxSDQuOTYxNTZDNS4zMTUwMiA1LjYwMDEgNS42MDE1NiA1LjMxMzU2IDUuNjAxNTYgNC45NjAxVjIuMjQwMUM1LjYwMTU2IDEuODg2NjQgNS4zMTUwMiAxLjYwMDEgNC45NjE1NiAxLjYwMDFaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00Ljk2MTU2IDEwLjM5OTlIMi4yNDE1NkMxLjg4ODEgMTAuMzk5OSAxLjYwMTU2IDEwLjY4NjQgMS42MDE1NiAxMS4wMzk5VjEzLjc1OTlDMS42MDE1NiAxNC4xMTM0IDEuODg4MSAxNC4zOTk5IDIuMjQxNTYgMTQuMzk5OUg0Ljk2MTU2QzUuMzE1MDIgMTQuMzk5OSA1LjYwMTU2IDE0LjExMzQgNS42MDE1NiAxMy43NTk5VjExLjAzOTlDNS42MDE1NiAxMC42ODY0IDUuMzE1MDIgMTAuMzk5OSA0Ljk2MTU2IDEwLjM5OTlaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik0xMy43NTg0IDEuNjAwMUgxMS4wMzg0QzEwLjY4NSAxLjYwMDEgMTAuMzk4NCAxLjg4NjY0IDEwLjM5ODQgMi4yNDAxVjQuOTYwMUMxMC4zOTg0IDUuMzEzNTYgMTAuNjg1IDUuNjAwMSAxMS4wMzg0IDUuNjAwMUgxMy43NTg0QzE0LjExMTkgNS42MDAxIDE0LjM5ODQgNS4zMTM1NiAxNC4zOTg0IDQuOTYwMVYyLjI0MDFDMTQuMzk4NCAxLjg4NjY0IDE0LjExMTkgMS42MDAxIDEzLjc1ODQgMS42MDAxWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNCAxMkwxMiA0TDQgMTJaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00IDEyTDEyIDQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K&logoColor=ffffff)](https://zread.ai/DBinK/rose)
[![CI](https://img.shields.io/github/actions/workflow/status/DBinK/nonone/test_and_publish.yml?branch=main&logo=githubactions&logoColor=white)](https://github.com/DBinK/nonone/actions)
[![PyPI version](https://img.shields.io/pypi/v/nonone.svg)](https://pypi.org/project/nonone/)
[![Python versions](https://img.shields.io/pypi/pyversions/nonone.svg)](https://pypi.org/project/nonone/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

<!-- [Установка](#установка) • [Быстрый старт](#быстрый-старт) • [Справочник API](#продвинутое-использование-мощь-match-case) -->

</div>
<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.zdoc.app/DBinK/nonone?lang=en">English</a> | 
  <a href="https://www.zdoc.app/DBinK/nonone?lang=ja">日本語</a> | 
  <a href="https://www.zdoc.app/DBinK/nonone?lang=de">Deutsch</a> | 
  <a href="https://www.zdoc.app/DBinK/nonone?lang=es">Español</a> | 
  <a href="https://www.zdoc.app/DBinK/nonone?lang=fr">français</a> | 
  <a href="https://www.zdoc.app/DBinK/nonone?lang=ko">한국어</a> | 
  <a href="https://www.zdoc.app/DBinK/nonone?lang=pt">Português</a> | 
  <a href="https://www.zdoc.app/DBinK/nonone?lang=ru">Русский</a>
</div>

---

### Ключевые особенности

* 🦀 **Опыт Rust**: Приносит проверенный паттерн `Result[T, E]` в Python
* ⚡ **Удобство разработки**: Предоставляет `@catch` и `try_catch` для плавной миграции существующего кода
* 🛡️ **Типобезопасность**: Глубокая интеграция с аннотациями типов, поддержка `mypy` и `pyright`
* 🪶 **Лёгкость и эффективность**: Ноль зависимостей, оптимизация памяти с помощью `dataclass` и `__slots__`
* 🧩 **Сопоставление с образцом**: Специально оптимизировано под `match-case` в Python 3.10+

---


### Почему стоит выбрать NoNone? Попрощайтесь с тремя главными болями обработки ошибок в Python

В традиционной разработке на Python мы часто сталкиваемся со следующими проблемами:

#### Проблема 1: Отсутствие обработки ошибок и сбои во время выполнения

> 💡 **Полный код примера:** [`examples/01_painpoint1_error_handling.py`](examples/01_painpoint1_error_handling.py)

**❌ Традиционный подход — без явной обработки ошибок**
```python
def divide(a: float, b: float) -> float:
    return a / b
    # ✅ 极简，零开销
    # ❌ 除零时程序崩溃
    # 🎯 适用：确信 b!=0、快速原型、脚本

result = divide(10, 0)  # 💥 程序直接崩溃, 抛出 ZeroDivisionError
print(f"结果: {result}")
```

**❌ Традиционный подход — ранний возврат None при ошибке**
```python
def divide(a: float, b: float) -> float | None:
    if b == 0:
        return None
    return a / b

result = divide(10, 0)
print(result * 2)  # 💥 如果 result 是 None，这里会抛出 TypeError！
```

**✅ Подход NoNone — типобезопасность**
```python
from nonone import Result, ok, err, Ok, Err

def divide_safe(a: float, b: float) -> Result[float, str]:
    if b == 0:
        return err("除数不能为零")
    return ok(a / b)

result = divide_safe(10, 0)

# Python 解释器和 IDE 会强制你处理两种情况，无法忽略错误
match result:
    case Ok(value):
        print(f"结果: {value * 2}")  # ✅ 安全，value 一定存在
    case Err(msg):
        print(f"错误: {msg}")
```

---

#### Проблема 2: Громоздкая обработка исключений, о которой легко забыть

> 💡 **Полный код примера:** [`examples/02_painpoint2_exception_handling.py`](examples/02_painpoint2_exception_handling.py)

**❌ Традиционный подход — сложная обработка исключений с риском что-то упустить**
```python
def parse_and_calculate(input_str: str) -> float:
    try:
        num = float(input_str)
        if num <= 0:
            raise ValueError("数字必须大于0")
        return 100 / num
    except ValueError as e:
        # 需要手动处理每种异常类型
        print(f"解析失败: {e}")
        raise  # 或者返回默认值，但会丢失异常信息

def another_operation(data: str) -> float:
    try:
        # 一些复杂操作
        return float(data) * 2
    except ValueError as e:
        print(f"操作失败: {e}")
        raise

# 调用方需要嵌套 try-catch，代码冗长
try:
    result1 = parse_and_calculate("abc")
    result2 = another_operation("xyz")
    print(f"结果1: {result1}, 结果2: {result2}")
except ValueError as e:
    print(f"值错误: {e}")
except ZeroDivisionError as e:
    print(f"除零错误: {e}")
except Exception as e:
    print(f"未知错误: {e}")

# 问题：
# 1. 异常处理代码冗长，需要多层嵌套
# 2. 容易遗漏某些异常类型
# 3. 错误处理逻辑分散，难以统一管理
```

**✅ Подход NoNone — единая обработка ошибок**
```python
from nonone import catch, try_catch

# 方式 A: 使用装饰器 - 一键转换现有函数
@catch
def dangerous_divide(a: float, b: float) -> float:
    return a / b  # 可能抛出 ZeroDivisionError

result = dangerous_divide(10, 0)
# 自动包装为: Err(ZeroDivisionError(...))

# 方式 B: 临时调用 - 无需修改原函数定义
def parse_and_calculate_unsafe(input_str: str) -> float:
    num = float(input_str)
    if num <= 0:
        raise ValueError("数字必须大于0")
    return 100 / num

# 直接包装调用，立即获得 Result
result = try_catch(parse_and_calculate_unsafe, "abc")

match result:
    case Ok(value):
        print(f"计算成功: {value}")
    case Err(e):
        print(f"处理失败: {type(e).__name__}: {e}")
# ✅ 所有异常都被统一捕获并转换为 Err，不会遗漏
```


---

#### Проблема 3: Утомительные вложенные проверки на None

> 💡 **Полный код примера:** [`examples/03_painpoint3_nested_none.py`](examples/03_painpoint3_nested_none.py)

**❌ Традиционный подход — ад вложенности**
```python
def get_user(user_id: int) -> User | None:...

def get_score_record(user: User) -> ScoreRecord | None:...

def extract_score(record: ScoreRecord) -> float | None:...

def get_user_score_traditional(user_id: int) -> float | None:
    """获取用户分数，需要三层检查"""
    # 第1层: 检查用户是否存在
    user = get_user(user_id)
    if user is None:
        return None
    
    # 第2层: 检查用户是否有分数记录
    score_record = get_score_record(user)
    if score_record is None:
        return None
    
    # 第3层: 检查分数是否有效
    score = extract_score(score_record)
    if score is None:
        return None
    
    return score

# 使用时的嵌套判断
score = get_user_score_traditional(123)
if score is not None:
    print(f"用户分数: {score}")
else:
    print("无法获取用户分数")
```

**✅ Подход NoNone — плоские цепочки вызовов**
```python
from nonone import ok, err, Result, Ok, Err

def get_user_safe(user_id: int) -> Result[User, str]:...

def get_score_record_safe(user: User) -> Result[ScoreRecord, str]:...

def extract_score_safe(record: ScoreRecord) -> Result[float, str]:...

def get_user_score_nonone(user_id: int) -> Result[float, str]:
    """使用链式调用获取用户分数"""
    return (
        get_user_safe(user_id)            # 获取用户
        .and_then(get_score_record_safe)  # 获取分数记录
        .and_then(extract_score_safe)     # 提取分数
    )

# 使用时只需要一次 match
match get_user_score_nonone(123):
    case Ok(score):
        print(f"用户分数: {score}")          # ✅ 输出: 用户分数: 95.5
    case Err(msg):
        print(f"获取失败: {msg}")            # 任何一步出错都会到这里

```

---

### Установка

Установите **NoNone** с помощью `uv` (рекомендуется) или `pip`:

```bash
uv pip install nonone
```

или

```bash
pip install nonone
```

---

### Быстрый старт

#### 💡 Важная подсказка: заглавные и строчные буквы

NoNone предоставляет два набора API с разными задачами, которые легко запомнить:

| Сценарий | Использование | Пример |
|------|------|------|
| **Создание экземпляров** | Строчные `ok()` / `err()` | `return ok(42)` |
| **Сопоставление с образцом** | Заглавные `Ok` / `Err` | `case Ok(value):` |
| **Аннотации типов** | Заглавная `Result` | `-> Result[int, str]` |

**Простое правило**: 🏗️ **Создаём строчными** (функции), 🔍 **проверяем заглавными** (классы)

---

### Быстрый старт: познакомьтесь с NoNone за 5 минут

> 💡 **Полный код примера:** [`examples/04_quick_start.py`](examples/04_quick_start.py)

```python
# quick_start.py
from nonone import ok, err, Result, Ok, Err

# 1. 基本构造
result = ok(42)           # Ok(42)
error = err("出错了")     # Err("出错了")

# 2. 链式调用
def parse_number(s: str) -> Result[float, str]:
    try:
        return ok(float(s))
    except ValueError:
        return err(f"'{s}' 不是有效数字")

def validate_positive(num: float) -> Result[float, str]:
    if num <= 0:
        return err("数字必须大于0")
    return ok(num)

def calculate(num: float) -> Result[float, str]:
    return ok(num * 2)

# 组合多个操作
def process_input(input_str: str) -> Result[float, str]:
    return (
        parse_number(input_str)      # 解析字符串
        .and_then(validate_positive) # 验证正数
        .and_then(calculate)         # 计算
    )

# 3. 模式匹配处理结果
result = process_input("10")
match result:
    case Ok(value):
        print(f"✅ 结果: {value}")
    case Err(error):
        print(f"❌ 错误: {error}")
```

Вот и весь основной принцип работы NoNone: **Создание → Цепочка вызовов → Сопоставление с образцом**.

---

### Продвинутое использование: мощь match-case

> 💡 **Полный код примера:** [`examples/05_advanced_pattern_matching.py`](examples/05_advanced_pattern_matching.py)

NoNone построен на базе `dataclass`, что позволяет в полной мере использовать возможности сопоставления с образцом в Python.

#### 🎯 Использование гардов (условной фильтрации)

Добавляйте условия `if` в ветки `case` для более точного управления:

```python
from nonone import ok, err, Ok, Err

def divide(a: float, b: float):
    if b == 0:
        return err("除数不能为零")
    return ok(a / b)

result = divide(100, 2)

match result:
    case Ok(val) if val > 10:
        print(f"得到一个较大的数: {val}")     # ✅ 输出: 得到一个较大的数: 50.0
    case Ok(val):
        print(f"得到一个较小的数: {val}")
    case Err(msg):
        print(f"计算失败: {msg}")
```

#### 📦 Деструктуризация вложенных объектов

Если внутри `Ok` находится `dataclass`, его атрибуты можно деструктурировать прямо в `case`:

```python
from dataclasses import dataclass
from nonone import ok, err, Ok, Err, Result

@dataclass
class CalculationResult:
    value: float
    operation: str
    success: bool

def divide_with_info(a: float, b: float) -> Result[CalculationResult, str]:
    if b == 0:
        return err("除数不能为零")
    return ok(CalculationResult(
        value=a / b,
        operation="division",
        success=True
    ))

match divide_with_info(10, 2):
    # 直接解构内部对象的特定属性
    case Ok(CalculationResult(operation="division", value=result_value)):
        print(f"结果: {result_value}")           # ✅ 输出: 除法结果: 5.0
    case Ok(CalculationResult(value=result_value)):
        print(f"其他运算结果: {result_value}")
    case Err(error):
        print(f"计算失败: {error}")
```

Такая глубокая деструктуризация позволяет в одной строке выполнить **проверку типа + извлечение атрибутов + проверку условий** — невероятно элегантно!

---

## Справочник API

### Определение типа

```python
Result: TypeAlias = Ok[T, E] | Err[T, E]
```

### Конструкторы

#### `ok(value: T) -> Ok[T, Any]`
Создаёт успешный экземпляр `Result`.

**Параметры**
- `value`: Значение, возвращаемое при успехе

**Возвращаемое значение**
- `Ok[T, Any]` — Успешный `Result` с типом ошибки `Any`

**Пример**
```python
result = ok(42)        # Ok(42)
result = ok("success") # Ok("success")
```

#### `err(error: E) -> Err[Any, E]`
Создаёт неуспешный экземпляр `Result`.

**Параметры**
- `error`: Сообщение об ошибке или объект исключения

**Возвращаемое значение**
- `Err[Any, E]` — Неуспешный `Result` с типом успеха `Any`

**Пример**
```python
result = err("出错了")     # Err("出错了")
result = err(ValueError("无效值")) # Err(ValueError("无效值"))
```

### Декораторы и вспомогательные функции

#### `@catch`
Декоратор, который автоматически перехватывает исключения в функции и возвращает `Result`.

**Сценарии применения**
- Преобразование существующих функций в возвращающие `Result` в один шаг
- Унифицированная обработка исключений без риска пропустить какой-либо тип исключения

**Пример**
```python
@catch
def divide(a: float, b: float) -> float:
    return a / b

result = divide(10, 0)  # Err(ZeroDivisionError(...))
```

#### `try_catch(func: Callable[P, T], *args, **kwargs) -> Result[T, Exception]`
Немедленно вызывает функцию и возвращает `Result` без изменения исходного определения функции.

**Параметры**
- `func`: Вызываемая функция
- `*args`, `**kwargs`: Аргументы, передаваемые в функцию

**Возвращаемое значение**
- `Result[T, Exception]` — Результат выполнения

**Пример**
```python
def parse_number(s: str) -> float:
    return float(s)

result = try_catch(parse_number, "abc")  # Err(ValueError(...))
```

### Методы проверки состояния

#### `is_ok() -> bool`
Проверяет, является ли состояние успешным.

**Возвращаемое значение**
- `True` — Если это `Ok`
- `False` — Если это `Err`

**Пример**
```python
ok(42).is_ok()      # True
err("error").is_ok() # False
```

#### `is_err() -> bool`
Проверяет, является ли состояние ошибочным.

**Возвращаемое значение**
- `True` — Если это `Err`
- `False` — Если это `Ok`

**Пример**
```python
ok(42).is_err()      # False
err("error").is_err() # True
```

### Методы извлечения значений (использовать с осторожностью)

#### `unwrap() -> T`
Извлекает значение успеха или выбрасывает исключение `UnwrapError`, если это `Err`.

**Предупреждение**
- Используйте только тогда, когда уверены, что результат — `Ok`
- Для продакшен-кода рекомендуется использовать сопоставление с образцом или цепочки вызовов

**Пример**
```python
ok(42).unwrap()        # 42
err("error").unwrap()  # 抛出 UnwrapError
```

#### `unwrap_err() -> E`
Извлекает значение ошибки или выбрасывает исключение `UnwrapError`, если это `Ok`.

**Пример**
```python
err("error").unwrap_err() # "error"
ok(42).unwrap_err()      # 抛出 UnwrapError
```

#### `unwrap_or(default: T) -> T`
Возвращает значение успеха или значение по умолчанию.

**Параметры**
- `default`: Значение по умолчанию, возвращаемое при `Err`

**Пример**
```python
ok(42).unwrap_or(0)        # 42
err("error").unwrap_or(0)   # 0
```

#### `unwrap_or_else(op: Callable[[E], T]) -> T`
Возвращает значение успеха или результат вызова функции со значением ошибки.

**Параметры**
- `op`: Функция, принимающая значение ошибки и возвращающая значение по умолчанию

**Пример**
```python
ok(42).unwrap_or_else(str)           # 42
err("error").unwrap_or_else(len)      # 5 (字符串长度)
```

#### `expect(msg: str) -> T`
Возвращает значение успеха или выбрасывает `UnwrapError` с пользовательским сообщением, если это `Err`.

**Параметры**
- `msg`: Пользовательское сообщение об ошибке

**Пример**
```python
ok(42).expect("应该成功")        # 42
err("error").expect("应该成功")  # 抛出 UnwrapError("应该成功: error")
```

### Методы цепочки операций

#### `map(f: Callable[[T], U]) -> Result[U, E]`
Применяет функцию к значению успеха, сохраняя тип ошибки неизменным.

**Параметры**
- `f`: Функция, принимающая значение успеха и возвращающая новое значение

**Возвращаемое значение**
- `Ok(f(value))` — Если это `Ok`
- `Err(error)` — Если это `Err` (без изменений)

**Пример**
```python
ok(42).map(str)         # Ok("42")
err("error").map(str)   # Err("error")
```

#### `map_err(f: Callable[[E], F]) -> Result[T, F]`
Применяет функцию к значению ошибки, сохраняя тип успеха неизменным.

**Параметры**
- `f`: Функция, принимающая значение ошибки и возвращающая новое значение ошибки

**Возвращаемое значение**
- `Ok(value)` — Если это `Ok` (без изменений)
- `Err(f(error))` — Если это `Err`

**Пример**
```python
ok(42).map_err(str.upper)      # Ok(42)
err("error").map_err(str.upper) # Err("ERROR")
```

#### `and_then(f: Callable[[T], Result[U, E]]) -> Result[U, E]`
Цепочный вызов: передаёт значение успеха функции, возвращающей `Result`.

**Параметры**
- `f`: Функция, принимающая значение успеха и возвращающая новый `Result`

**Возвращаемое значение**
- `f(value)` — Если это `Ok`
- `Err(error)` — Если это `Err` (короткое замыкание, `f` не вызывается)

**Пример**
```python
def double(x: int) -> Result[int, str]:
    return ok(x * 2)

ok(42).and_then(double)        # Ok(84)
err("error").and_then(double)  # Err("error")
```

#### `try_and_then(f: Callable[[T], U]) -> Result[U, Exception | E]`
Безопасная цепочка вызовов, оборачивающая функцию, не возвращающую `Result`, в `Result`.

**Параметры**
- `f`: Функция, принимающая значение успеха и способная выбросить исключение

**Возвращаемое значение**
- `Ok(f(value))` — Если это `Ok` и функция завершилась успешно
- `Err(exception)` — Если это `Ok` и функция выбросила исключение
- `Err(error)` — Если это `Err` (без изменений)

**Пример**
```python
def risky_divide(x: int) -> float:
    return 100 / x

ok(2).try_and_then(risky_divide)      # Ok(50.0)
ok(0).try_and_then(risky_divide)      # Err(ZeroDivisionError(...))
err("error").try_and_then(risky_divide) # Err("error")
```

#### `or_else(f: Callable[[E], Result[T, F]]) -> Result[T, F]`
Восстановление после ошибки: вызывает функцию со значением ошибки для попытки восстановления.

**Параметры**
- `f`: Функция, принимающая значение ошибки и возвращающая новый `Result`

**Возвращаемое значение**
- `Ok(value)` — Если это `Ok` (без изменений)
- `f(error)` — Если это `Err`

**Пример**
```python
def recover(error: str) -> Result[int, str]:
    return ok(0)

ok(42).or_else(recover)        # Ok(42)
err("error").or_else(recover)  # Ok(0)
```

#### `inspect(func: Callable[[T | E], Any]) -> Result[T, E]`
Выполняет функцию с побочным эффектом и возвращает сам экземпляр; удобно для отладки и логирования.

**Параметры**
- `func`: Функция, выполняющая побочный эффект над значением

**Возвращаемое значение**
- Исходный экземпляр `Result`

**Пример**
```python
# 对成功值执行副作用
ok(42).inspect(print)  # 打印 42，返回 Ok(42)

# 对错误值执行副作用  
err("error").inspect(print)  # 打印 "error"，返回 Err("error")
```

### Класс исключения

#### `UnwrapError`
Исключение, выбрасываемое при вызове `unwrap()` или `unwrap_err()` в некорректном состоянии.

**Наследование**
- `RuntimeError`

---

### Лицензия

Этот проект распространяется с открытым исходным кодом под лицензией MIT License.
