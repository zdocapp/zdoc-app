
<p align="center">
  <img src="https://github.com/user-attachments/assets/56512e74-7232-444f-9e0c-b5d8297b130e" style="width: 80%; height: auto;">
</p>

<div align="center">

# NoNone

**Di adiós al None implícito y adopta el manejo explícito de errores al estilo Rust**

[![zread](https://img.shields.io/badge/Ask_Zread-_.svg?style=flat&color=00b0aa&labelColor=000000&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQuOTYxNTYgMS42MDAxSDIuMjQxNTZDMS44ODgxIDEuNjAwMSAxLjYwMTU2IDEuODg2NjQgMS42MDE1NiAyLjI0MDFWNC45NjAxQzEuNjAxNTYgNS4zMTM1NiAxLjg4ODEgNS42MDAxIDIuMjQxNTYgNS42MDAxSDQuOTYxNTZDNS4zMTUwMiA1LjYwMDEgNS42MDE1NiA1LjMxMzU2IDUuNjAxNTYgNC45NjAxVjIuMjQwMUM1LjYwMTU2IDEuODg2NjQgNS4zMTUwMiAxLjYwMDEgNC45NjE1NiAxLjYwMDFaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00Ljk2MTU2IDEwLjM5OTlIMi4yNDE1NkMxLjg4ODEgMTAuMzk5OSAxLjYwMTU2IDEwLjY4NjQgMS42MDE1NiAxMS4wMzk5VjEzLjc1OTlDMS42MDE1NiAxNC4xMTM0IDEuODg4MSAxNC4zOTk5IDIuMjQxNTYgMTQuMzk5OUg0Ljk2MTU2QzUuMzE1MDIgMTQuMzk5OSA1LjYwMTU2IDE0LjExMzQgNS42MDE1NiAxMy43NTk5VjExLjAzOTlDNS42MDE1NiAxMC42ODY0IDUuMzE1MDIgMTAuMzk5OSA0Ljk2MTU2IDEwLjM5OTlaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik0xMy43NTg0IDEuNjAwMUgxMS4wMzg0QzEwLjY4NSAxLjYwMDEgMTAuMzk4NCAxLjg4NjY0IDEwLjM5ODQgMi4yNDAxVjQuOTYwMUMxMC4zOTg0IDUuMzEzNTYgMTAuNjg1IDUuNjAwMSAxMS4wMzg0IDUuNjAwMUgxMy43NTg0QzE0LjExMTkgNS42MDAxIDE0LjM5ODQgNS4zMTM1NiAxNC4zOTg0IDQuOTYwMVYyLjI0MDFDMTQuMzk4NCAxLjg4NjY0IDE0LjExMTkgMS42MDAxIDEzLjc1ODQgMS42MDAxWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNCAxMkwxMiA0TDQgMTJaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00IDEyTDEyIDQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K&logoColor=ffffff)](https://zread.ai/DBinK/rose)
[![CI](https://img.shields.io/github/actions/workflow/status/DBinK/nonone/test_and_publish.yml?branch=main&logo=githubactions&logoColor=white)](https://github.com/DBinK/nonone/actions)
[![PyPI version](https://img.shields.io/pypi/v/nonone.svg)](https://pypi.org/project/nonone/)
[![Python versions](https://img.shields.io/pypi/pyversions/nonone.svg)](https://pypi.org/project/nonone/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

<!-- [Instalación](#instalación) • [Inicio rápido](#inicio-rápido) • [Referencia de la API](#uso-avanzado-potente-match-case) -->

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

### Características principales

* 🦀 **Experiencia Rust**: Lleva el probado patrón `Result[T, E]` a Python
* ⚡ **Experiencia de desarrollo**: Incluye `@catch` y `try_catch` para migrar código existente sin fricción
* 🛡️ **Seguridad de tipos**: Integración profunda con anotaciones de tipos, compatible con `mypy` y `pyright`
* 🪶 **Ligero y eficiente**: Cero dependencias, optimizado en memoria mediante `dataclass` y `__slots__`
* 🧩 **Coincidencia de patrones**: Optimizado especialmente para `match-case` de Python 3.10+

---


### ¿Por qué elegir NoNone? Despídete de los tres grandes problemas del manejo de errores en Python

En el desarrollo tradicional con Python, solemos enfrentarnos a los siguientes problemas:

#### Problema 1: Falta de manejo de errores y fallos en tiempo de ejecución

> 💡 **Código de ejemplo completo:** [`examples/01_painpoint1_error_handling.py`](examples/01_painpoint1_error_handling.py)

**❌ Enfoque tradicional: sin manejo explícito de errores**
```python
def divide(a: float, b: float) -> float:
    return a / b
    # ✅ 极简，零开销
    # ❌ 除零时程序崩溃
    # 🎯 适用：确信 b!=0、快速原型、脚本

result = divide(10, 0)  # 💥 程序直接崩溃, 抛出 ZeroDivisionError
print(f"结果: {result}")
```

**❌ Enfoque tradicional: devolver None anticipadamente en caso de error**
```python
def divide(a: float, b: float) -> float | None:
    if b == 0:
        return None
    return a / b

result = divide(10, 0)
print(result * 2)  # 💥 如果 result 是 None，这里会抛出 TypeError！
```

**✅ Enfoque NoNone: seguro en tipos**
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

#### Problema 2: Manejo de excepciones verboso y fácil de omitir

> 💡 **Código de ejemplo completo:** [`examples/02_painpoint2_exception_handling.py`](examples/02_painpoint2_exception_handling.py)

**❌ Enfoque tradicional: manejo de excepciones complejo y propenso a omisiones**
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

**✅ Enfoque NoNone: manejo unificado de errores**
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

#### Problema 3: Comprobaciones anidadas y tediosas de None

> 💡 **Código de ejemplo completo:** [`examples/03_painpoint3_nested_none.py`](examples/03_painpoint3_nested_none.py)

**❌ Enfoque tradicional: infierno de anidamiento**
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

**✅ Enfoque NoNone: llamadas encadenadas planas**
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

### Instalación

Instala **NoNone** usando `uv` (recomendado) o `pip`:

```bash
uv pip install nonone
```

o bien

```bash
pip install nonone
```

---

### Inicio rápido

#### 💡 Consejo importante: mayúsculas vs. minúsculas

NoNone ofrece dos conjuntos de API con propósitos distintos pero muy fáciles de recordar:

| Escenario | Usar | Ejemplo |
|------|------|------|
| **Construir instancias** | Minúsculas `ok()` / `err()` | `return ok(42)` |
| **Coincidencia de patrones** | Mayúsculas `Ok` / `Err` | `case Ok(value):` |
| **Anotaciones de tipo** | Mayúsculas `Result` | `-> Result[int, str]` |

**Regla mnemotécnica**: 🏗️ **Usa minúsculas al construir** (funciones), 🔍 **usa mayúsculas al inspeccionar** (clases)

---

### Inicio rápido: prueba NoNone en 5 minutos

> 💡 **Código de ejemplo completo:** [`examples/04_quick_start.py`](examples/04_quick_start.py)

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

Ese es el flujo esencial de NoNone: **Construir → Encadenar → Coincidencia de patrones**.

---

### Uso avanzado: potente match-case

> 💡 **Código de ejemplo completo:** [`examples/05_advanced_pattern_matching.py`](examples/05_advanced_pattern_matching.py)

NoNone está construido sobre `dataclass`, por lo que aprovecha al máximo la potencia de la coincidencia de patrones en Python.

#### 🎯 Usar Guards (filtrado condicional)

Agrega condiciones `if` dentro de `case` para lograr un control más preciso:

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

#### 📦 Desestructuración de objetos anidados

Si `Ok` envuelve una `dataclass`, puedes desestructurar sus atributos directamente dentro de `case`:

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

Esta desestructuración profunda te permite hacer **verificación de tipos + extracción de atributos + evaluación de condiciones** en una sola línea, de forma muy elegante.

---

## Referencia de la API

### Definición de tipo

```python
Result: TypeAlias = Ok[T, E] | Err[T, E]
```

### Constructores

#### `ok(value: T) -> Ok[T, Any]`
Crea una instancia de `Result` exitosa.

**Parámetros**
- `value`: Valor devuelto en caso de éxito

**Valor de retorno**
- `Ok[T, Any]` - Un `Result` exitoso con tipo de error `Any`

**Ejemplo**
```python
result = ok(42)        # Ok(42)
result = ok("success") # Ok("success")
```

#### `err(error: E) -> Err[Any, E]`
Crea una instancia de `Result` fallida.

**Parámetros**
- `error`: Mensaje de error u objeto de excepción

**Valor de retorno**
- `Err[Any, E]` - Un `Result` fallido con tipo de éxito `Any`

**Ejemplo**
```python
result = err("出错了")     # Err("出错了")
result = err(ValueError("无效值")) # Err(ValueError("无效值"))
```

### Decoradores y funciones de utilidad

#### `@catch`
Decorador que captura automáticamente las excepciones dentro de una función y devuelve un `Result`.

**Casos de uso**
- Convertir funciones existentes para que devuelvan `Result` en un solo paso
- Unificar el manejo de excepciones y evitar omitir tipos de excepción

**Ejemplo**
```python
@catch
def divide(a: float, b: float) -> float:
    return a / b

result = divide(10, 0)  # Err(ZeroDivisionError(...))
```

#### `try_catch(func: Callable[P, T], *args, **kwargs) -> Result[T, Exception]`
Ejecuta una función de inmediato y devuelve un `Result` sin modificar la definición original de la función.

**Parámetros**
- `func`: Función que se va a ejecutar
- `*args`, `**kwargs`: Argumentos que se pasan a la función

**Valor de retorno**
- `Result[T, Exception]` - Resultado de la ejecución

**Ejemplo**
```python
def parse_number(s: str) -> float:
    return float(s)

result = try_catch(parse_number, "abc")  # Err(ValueError(...))
```

### Métodos de comprobación de estado

#### `is_ok() -> bool`
Comprueba si el estado es exitoso.

**Valor de retorno**
- `True` - Si es `Ok`
- `False` - Si es `Err`

**Ejemplo**
```python
ok(42).is_ok()      # True
err("error").is_ok() # False
```

#### `is_err() -> bool`
Comprueba si el estado es de error.

**Valor de retorno**
- `True` - Si es `Err`
- `False` - Si es `Ok`

**Ejemplo**
```python
ok(42).is_err()      # False
err("error").is_err() # True
```

### Métodos de extracción de valores (usar con precaución)

#### `unwrap() -> T`
Extrae el valor exitoso o lanza la excepción `UnwrapError` si es `Err`.

**Advertencia**
- Úsalo solo cuando estés seguro de que el resultado es `Ok`
- En código de producción se recomienda usar coincidencia de patrones o llamadas encadenadas

**Ejemplo**
```python
ok(42).unwrap()        # 42
err("error").unwrap()  # 抛出 UnwrapError
```

#### `unwrap_err() -> E`
Extrae el valor de error o lanza la excepción `UnwrapError` si es `Ok`.

**Ejemplo**
```python
err("error").unwrap_err() # "error"
ok(42).unwrap_err()      # 抛出 UnwrapError
```

#### `unwrap_or(default: T) -> T`
Devuelve el valor exitoso o un valor predeterminado.

**Parámetros**
- `default`: Valor predeterminado que se devuelve cuando el resultado es `Err`

**Ejemplo**
```python
ok(42).unwrap_or(0)        # 42
err("error").unwrap_or(0)   # 0
```

#### `unwrap_or_else(op: Callable[[E], T]) -> T`
Devuelve el valor exitoso o el resultado de llamar a una función con el valor de error.

**Parámetros**
- `op`: Función que recibe el valor de error y devuelve un valor predeterminado

**Ejemplo**
```python
ok(42).unwrap_or_else(str)           # 42
err("error").unwrap_or_else(len)      # 5 (字符串长度)
```

#### `expect(msg: str) -> T`
Devuelve el valor exitoso o lanza `UnwrapError` con un mensaje personalizado si es `Err`.

**Parámetros**
- `msg`: Mensaje de error personalizado

**Ejemplo**
```python
ok(42).expect("应该成功")        # 42
err("error").expect("应该成功")  # 抛出 UnwrapError("应该成功: error")
```

### Métodos de encadenamiento

#### `map(f: Callable[[T], U]) -> Result[U, E]`
Aplica una función al valor exitoso manteniendo intacto el tipo de error.

**Parámetros**
- `f`: Función que recibe el valor exitoso y devuelve un nuevo valor

**Valor de retorno**
- `Ok(f(value))` - Si es `Ok`
- `Err(error)` - Si es `Err` (sin operación)

**Ejemplo**
```python
ok(42).map(str)         # Ok("42")
err("error").map(str)   # Err("error")
```

#### `map_err(f: Callable[[E], F]) -> Result[T, F]`
Aplica una función al valor de error manteniendo intacto el tipo de éxito.

**Parámetros**
- `f`: Función que recibe el valor de error y devuelve un nuevo valor de error

**Valor de retorno**
- `Ok(value)` - Si es `Ok` (sin operación)
- `Err(f(error))` - Si es `Err`

**Ejemplo**
```python
ok(42).map_err(str.upper)      # Ok(42)
err("error").map_err(str.upper) # Err("ERROR")
```

#### `and_then(f: Callable[[T], Result[U, E]]) -> Result[U, E]`
Encadena llamadas pasando el valor exitoso a una función que devuelve un `Result`.

**Parámetros**
- `f`: Función que recibe el valor exitoso y devuelve un nuevo `Result`

**Valor de retorno**
- `f(value)` - Si es `Ok`
- `Err(error)` - Si es `Err` (cortocircuita sin llamar a `f`)

**Ejemplo**
```python
def double(x: int) -> Result[int, str]:
    return ok(x * 2)

ok(42).and_then(double)        # Ok(84)
err("error").and_then(double)  # Err("error")
```

#### `try_and_then(f: Callable[[T], U]) -> Result[U, Exception | E]`
Encadenamiento seguro que envuelve en un `Result` una función que no devuelve `Result`.

**Parámetros**
- `f`: Función que recibe el valor exitoso y puede lanzar una excepción

**Valor de retorno**
- `Ok(f(value))` - Si es `Ok` y la función tiene éxito
- `Err(exception)` - Si es `Ok` y la función lanza una excepción
- `Err(error)` - Si es `Err` (sin operación)

**Ejemplo**
```python
def risky_divide(x: int) -> float:
    return 100 / x

ok(2).try_and_then(risky_divide)      # Ok(50.0)
ok(0).try_and_then(risky_divide)      # Err(ZeroDivisionError(...))
err("error").try_and_then(risky_divide) # Err("error")
```

#### `or_else(f: Callable[[E], Result[T, F]]) -> Result[T, F]`
Recuperación de errores llamando a una función con el valor de error para intentar recuperarse.

**Parámetros**
- `f`: Función que recibe el valor de error y devuelve un nuevo `Result`

**Valor de retorno**
- `Ok(value)` - Si es `Ok` (sin operación)
- `f(error)` - Si es `Err`

**Ejemplo**
```python
def recover(error: str) -> Result[int, str]:
    return ok(0)

ok(42).or_else(recover)        # Ok(42)
err("error").or_else(recover)  # Ok(0)
```

#### `inspect(func: Callable[[T | E], Any]) -> Result[T, E]`
Ejecuta una función con efecto secundario y devuelve la propia instancia; útil para depuración y registro.

**Parámetros**
- `func`: Función que ejecuta un efecto secundario sobre el valor

**Valor de retorno**
- La instancia original de `Result`

**Ejemplo**
```python
# 对成功值执行副作用
ok(42).inspect(print)  # 打印 42，返回 Ok(42)

# 对错误值执行副作用  
err("error").inspect(print)  # 打印 "error"，返回 Err("error")
```

### Clase de excepción

#### `UnwrapError`
Excepción que se lanza al llamar a `unwrap()` o `unwrap_err()` en un estado incorrecto.

**Herencia**
- `RuntimeError`

---

### Licencia

Este proyecto es de código abierto bajo la MIT License.
