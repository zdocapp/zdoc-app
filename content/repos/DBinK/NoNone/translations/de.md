
<p align="center">
  <img src="https://github.com/user-attachments/assets/56512e74-7232-444f-9e0c-b5d8297b130e" style="width: 80%; height: auto;">
</p>

<div align="center">

# NoNone

**Schluss mit implizitem None – explizite Fehlerbehandlung im Rust-Stil**

[![zread](https://img.shields.io/badge/Ask_Zread-_.svg?style=flat&color=00b0aa&labelColor=000000&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQuOTYxNTYgMS42MDAxSDIuMjQxNTZDMS44ODgxIDEuNjAwMSAxLjYwMTU2IDEuODg2NjQgMS42MDE1NiAyLjI0MDFWNC45NjAxQzEuNjAxNTYgNS4zMTM1NiAxLjg4ODEgNS42MDAxIDIuMjQxNTYgNS42MDAxSDQuOTYxNTZDNS4zMTUwMiA1LjYwMDEgNS42MDE1NiA1LjMxMzU2IDUuNjAxNTYgNC45NjAxVjIuMjQwMUM1LjYwMTU2IDEuODg2NjQgNS4zMTUwMiAxLjYwMDEgNC45NjE1NiAxLjYwMDFaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00Ljk2MTU2IDEwLjM5OTlIMi4yNDE1NkMxLjg4ODEgMTAuMzk5OSAxLjYwMTU2IDEwLjY4NjQgMS42MDE1NiAxMS4wMzk5VjEzLjc1OTlDMS42MDE1NiAxNC4xMTM0IDEuODg4MSAxNC4zOTk5IDIuMjQxNTYgMTQuMzk5OUg0Ljk2MTU2QzUuMzE1MDIgMTQuMzk5OSA1LjYwMTU2IDE0LjExMzQgNS42MDE1NiAxMy43NTk5VjExLjAzOTlDNS42MDE1NiAxMC42ODY0IDUuMzE1MDIgMTAuMzk5OSA0Ljk2MTU2IDEwLjM5OTlaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik0xMy43NTg0IDEuNjAwMUgxMS4wMzg0QzEwLjY4NSAxLjYwMDEgMTAuMzk4NCAxLjg4NjY0IDEwLjM5ODQgMi4yNDAxVjQuOTYwMUMxMC4zOTg0IDUuMzEzNTYgMTAuNjg1IDUuNjAwMSAxMS4wMzg0IDUuNjAwMUgxMy43NTg0QzE0LjExMTkgNS42MDAxIDE0LjM5ODQgNS4zMTM1NiAxNC4zOTg0IDQuOTYwMVYyLjI0MDFDMTQuMzk4NCAxLjg4NjY0IDE0LjExMTkgMS42MDAxIDEzLjc1ODQgMS42MDAxWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNCAxMkwxMiA0TDQgMTJaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00IDEyTDEyIDQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K&logoColor=ffffff)](https://zread.ai/DBinK/rose)
[![CI](https://img.shields.io/github/actions/workflow/status/DBinK/nonone/test_and_publish.yml?branch=main&logo=githubactions&logoColor=white)](https://github.com/DBinK/nonone/actions)
[![PyPI version](https://img.shields.io/pypi/v/nonone.svg)](https://pypi.org/project/nonone/)
[![Python versions](https://img.shields.io/pypi/pyversions/nonone.svg)](https://pypi.org/project/nonone/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

<!-- [Installation](#installation) • [Schnelleinstieg](#schnelleinstieg) • [API-Referenz](#fortgeschrittene-verwendung-leistungsstarkes-match-case) -->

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

### Kernfunktionen

* 🦀 **Rust-Erlebnis**: Bringt das bewährte `Result[T, E]`-Muster nach Python
* ⚡ **Entwicklererlebnis**: Bietet `@catch` und `try_catch` für die nahtlose Migration von Bestandscode
* 🛡️ **Typsicherheit**: Tief in Typannotationen integriert, mit Unterstützung für `mypy` und `pyright`
* 🪶 **Leichtgewichtig & Effizient**: Keine Abhängigkeiten, optimierter Speicherverbrauch durch `dataclass` und `__slots__`
* 🧩 **Pattern Matching**: Speziell für Python 3.10+ `match-case` optimiert

---


### Warum NoNone? Verabschieden Sie sich von den drei größten Problemen der Fehlerbehandlung in Python

In der traditionellen Python-Entwicklung stoßen wir häufig auf folgende Probleme:

#### Problem 1: Fehlende Fehlerbehandlung und Laufzeitabstürze

> 💡 **Vollständiger Beispielcode:** [`examples/01_painpoint1_error_handling.py`](examples/01_painpoint1_error_handling.py)

**❌ Traditionelle Schreibweise – Keine explizite Fehlerbehandlung**
```python
def divide(a: float, b: float) -> float:
    return a / b
    # ✅ 极简，零开销
    # ❌ 除零时程序崩溃
    # 🎯 适用：确信 b!=0、快速原型、脚本

result = divide(10, 0)  # 💥 程序直接崩溃, 抛出 ZeroDivisionError
print(f"结果: {result}")
```

**❌ Traditionelle Schreibweise – Vorzeitige Rückgabe von None bei Fehlern**
```python
def divide(a: float, b: float) -> float | None:
    if b == 0:
        return None
    return a / b

result = divide(10, 0)
print(result * 2)  # 💥 如果 result 是 None，这里会抛出 TypeError！
```

**✅ NoNone-Schreibweise – Typsicher**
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

#### Problem 2: Umständliche und leicht zu übersehende Ausnahmebehandlung

> 💡 **Vollständiger Beispielcode:** [`examples/02_painpoint2_exception_handling.py`](examples/02_painpoint2_exception_handling.py)

**❌ Traditionelle Schreibweise – Komplexe und fehleranfällige Ausnahmebehandlung**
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

**✅ NoNone-Schreibweise – Einheitliche Fehlerbehandlung**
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

#### Problem 3: Lästige verschachtelte None-Prüfungen

> 💡 **Vollständiger Beispielcode:** [`examples/03_painpoint3_nested_none.py`](examples/03_painpoint3_nested_none.py)

**❌ Traditionelle Schreibweise – Verschachtelungshölle**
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

**✅ NoNone-Schreibweise – Flache verkettete Aufrufe**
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

### Installation

Installieren Sie **NoNone** mit `uv` (empfohlen) oder `pip`:

```bash
uv pip install nonone
```

oder

```bash
pip install nonone
```

---

### Schnelleinstieg

#### 💡 Wichtiger Hinweis: Großschreibung vs. Kleinschreibung

NoNone bietet zwei API-Varianten mit unterschiedlichen Zwecken, die sich leicht merken lassen:

| Anwendungsfall | Verwendung | Beispiel |
|------|------|------|
| **Instanzen erstellen** | Kleinschreibung `ok()` / `err()` | `return ok(42)` |
| **Pattern Matching** | Großschreibung `Ok` / `Err` | `case Ok(value):` |
| **Typannotationen** | Großschreibung `Result` | `-> Result[int, str]` |

**Einfache Eselsbrücke**: 🏗️ **Beim Erstellen kleingeschrieben** (Funktionen), 🔍 **beim Prüfen großgeschrieben** (Klassen)

---

### Schnelleinstieg: NoNone in 5 Minuten kennenlernen

> 💡 **Vollständiger Beispielcode:** [`examples/04_quick_start.py`](examples/04_quick_start.py)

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

Das ist die Kernverwendung von NoNone: **Erstellen → Verketten → Pattern Matching**.

---

### Fortgeschrittene Verwendung: Leistungsstarkes match-case

> 💡 **Vollständiger Beispielcode:** [`examples/05_advanced_pattern_matching.py`](examples/05_advanced_pattern_matching.py)

NoNone basiert auf `dataclass` und nutzt die Stärken des Pattern Matchings in Python optimal aus.

#### 🎯 Guards verwenden (bedingte Filterung)

Fügen Sie `if`-Bedingungen in `case` hinzu, um eine präzisere Steuerung zu erreichen:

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

#### 📦 Destrukturierung verschachtelter Objekte

Wenn `Ok` eine `dataclass` umschließt, können deren Attribute direkt im `case` destrukturiert werden:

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

Diese tiefe Destrukturierung ermöglicht **Typprüfung + Attributextraktion + Bedingungsprüfung** in einer einzigen Codezeile – äußerst elegant!

---

## API-Referenz

### Typdefinition

```python
Result: TypeAlias = Ok[T, E] | Err[T, E]
```

### Konstruktoren

#### `ok(value: T) -> Ok[T, Any]`
Erstellt eine erfolgreiche `Result`-Instanz.

**Parameter**
- `value`: Der bei Erfolg zurückgegebene Wert

**Rückgabewert**
- `Ok[T, Any]` – Ein erfolgreiches `Result` mit Fehlertyp `Any`

**Beispiel**
```python
result = ok(42)        # Ok(42)
result = ok("success") # Ok("success")
```

#### `err(error: E) -> Err[Any, E]`
Erstellt eine fehlgeschlagene `Result`-Instanz.

**Parameter**
- `error`: Fehlermeldung oder Ausnahmeobjekt

**Rückgabewert**
- `Err[Any, E]` – Ein fehlgeschlagenes `Result` mit Erfolgstyp `Any`

**Beispiel**
```python
result = err("出错了")     # Err("出错了")
result = err(ValueError("无效值")) # Err(ValueError("无效值"))
```

### Dekoratoren und Hilfsfunktionen

#### `@catch`
Dekorator, der Ausnahmen in einer Funktion automatisch abfängt und ein `Result` zurückgibt.

**Anwendungsfälle**
- Bestehende Funktionen mit einer Zeile auf die Rückgabe von `Result` umstellen
- Einheitliche Ausnahmebehandlung ohne vergessene Ausnahmetypen

**Beispiel**
```python
@catch
def divide(a: float, b: float) -> float:
    return a / b

result = divide(10, 0)  # Err(ZeroDivisionError(...))
```

#### `try_catch(func: Callable[P, T], *args, **kwargs) -> Result[T, Exception]`
Führt eine Funktion sofort aus und gibt ein `Result` zurück, ohne die ursprüngliche Funktionsdefinition zu ändern.

**Parameter**
- `func`: Die auszuführende Funktion
- `*args`, `**kwargs`: Argumente für die Funktion

**Rückgabewert**
- `Result[T, Exception]` – Das Ausführungsergebnis

**Beispiel**
```python
def parse_number(s: str) -> float:
    return float(s)

result = try_catch(parse_number, "abc")  # Err(ValueError(...))
```

### Methoden zur Statusprüfung

#### `is_ok() -> bool`
Prüft, ob der Status erfolgreich ist.

**Rückgabewert**
- `True` – Wenn es sich um `Ok` handelt
- `False` – Wenn es sich um `Err` handelt

**Beispiel**
```python
ok(42).is_ok()      # True
err("error").is_ok() # False
```

#### `is_err() -> bool`
Prüft, ob ein Fehlerstatus vorliegt.

**Rückgabewert**
- `True` – Wenn es sich um `Err` handelt
- `False` – Wenn es sich um `Ok` handelt

**Beispiel**
```python
ok(42).is_err()      # False
err("error").is_err() # True
```

### Methoden zur Wertextraktion (mit Vorsicht verwenden)

#### `unwrap() -> T`
Extrahiert den Erfolgswert oder löst `UnwrapError` aus, wenn es `Err` ist.

**Warnung**
- Nur verwenden, wenn sicher ist, dass das Ergebnis `Ok` ist
- Für Produktivcode werden Pattern Matching oder verkettete Aufrufe empfohlen

**Beispiel**
```python
ok(42).unwrap()        # 42
err("error").unwrap()  # 抛出 UnwrapError
```

#### `unwrap_err() -> E`
Extrahiert den Fehlerwert oder löst `UnwrapError` aus, wenn es `Ok` ist.

**Beispiel**
```python
err("error").unwrap_err() # "error"
ok(42).unwrap_err()      # 抛出 UnwrapError
```

#### `unwrap_or(default: T) -> T`
Gibt den Erfolgswert oder einen Standardwert zurück.

**Parameter**
- `default`: Der Standardwert, der zurückgegeben wird, wenn das Ergebnis `Err` ist

**Beispiel**
```python
ok(42).unwrap_or(0)        # 42
err("error").unwrap_or(0)   # 0
```

#### `unwrap_or_else(op: Callable[[E], T]) -> T`
Gibt den Erfolgswert oder das Ergebnis des Funktionsaufrufs mit dem Fehlerwert zurück.

**Parameter**
- `op`: Eine Funktion, die den Fehlerwert entgegennimmt und einen Standardwert zurückgibt

**Beispiel**
```python
ok(42).unwrap_or_else(str)           # 42
err("error").unwrap_or_else(len)      # 5 (字符串长度)
```

#### `expect(msg: str) -> T`
Gibt den Erfolgswert zurück oder löst `UnwrapError` mit einer benutzerdefinierten Nachricht aus, wenn es `Err` ist.

**Parameter**
- `msg`: Benutzerdefinierte Fehlermeldung

**Beispiel**
```python
ok(42).expect("应该成功")        # 42
err("error").expect("应该成功")  # 抛出 UnwrapError("应该成功: error")
```

### Verkettungsmethoden

#### `map(f: Callable[[T], U]) -> Result[U, E]`
Wendet eine Funktion auf den Erfolgswert an und behält den Fehlertyp unverändert bei.

**Parameter**
- `f`: Eine Funktion, die den Erfolgswert entgegennimmt und einen neuen Wert zurückgibt

**Rückgabewert**
- `Ok(f(value))` – Wenn es sich um `Ok` handelt
- `Err(error)` – Wenn es sich um `Err` handelt (keine Operation)

**Beispiel**
```python
ok(42).map(str)         # Ok("42")
err("error").map(str)   # Err("error")
```

#### `map_err(f: Callable[[E], F]) -> Result[T, F]`
Wendet eine Funktion auf den Fehlerwert an und behält den Erfolgstyp unverändert bei.

**Parameter**
- `f`: Eine Funktion, die den Fehlerwert entgegennimmt und einen neuen Fehlerwert zurückgibt

**Rückgabewert**
- `Ok(value)` – Wenn es sich um `Ok` handelt (keine Operation)
- `Err(f(error))` – Wenn es sich um `Err` handelt

**Beispiel**
```python
ok(42).map_err(str.upper)      # Ok(42)
err("error").map_err(str.upper) # Err("ERROR")
```

#### `and_then(f: Callable[[T], Result[U, E]]) -> Result[U, E]`
Verketteter Aufruf, bei dem der Erfolgswert an eine Funktion übergeben wird, die ein `Result` zurückgibt.

**Parameter**
- `f`: Eine Funktion, die den Erfolgswert entgegennimmt und ein neues `Result` zurückgibt

**Rückgabewert**
- `f(value)` – Wenn es sich um `Ok` handelt
- `Err(error)` – Wenn es sich um `Err` handelt (Kurzschluss, `f` wird nicht aufgerufen)

**Beispiel**
```python
def double(x: int) -> Result[int, str]:
    return ok(x * 2)

ok(42).and_then(double)        # Ok(84)
err("error").and_then(double)  # Err("error")
```

#### `try_and_then(f: Callable[[T], U]) -> Result[U, Exception | E]`
Sichere Verkettung, die eine Funktion ohne `Result`-Rückgabe in ein `Result` verpackt.

**Parameter**
- `f`: Eine Funktion, die den Erfolgswert entgegennimmt und möglicherweise eine Ausnahme auslöst

**Rückgabewert**
- `Ok(f(value))` – Wenn es `Ok` ist und die Funktion erfolgreich ausgeführt wird
- `Err(exception)` – Wenn es `Ok` ist und die Funktion eine Ausnahme auslöst
- `Err(error)` – Wenn es `Err` ist (keine Operation)

**Beispiel**
```python
def risky_divide(x: int) -> float:
    return 100 / x

ok(2).try_and_then(risky_divide)      # Ok(50.0)
ok(0).try_and_then(risky_divide)      # Err(ZeroDivisionError(...))
err("error").try_and_then(risky_divide) # Err("error")
```

#### `or_else(f: Callable[[E], Result[T, F]]) -> Result[T, F]`
Fehlerbehebung durch Aufruf einer Funktion mit dem Fehlerwert zur Wiederherstellung.

**Parameter**
- `f`: Eine Funktion, die den Fehlerwert entgegennimmt und ein neues `Result` zurückgibt

**Rückgabewert**
- `Ok(value)` – Wenn es sich um `Ok` handelt (keine Operation)
- `f(error)` – Wenn es sich um `Err` handelt

**Beispiel**
```python
def recover(error: str) -> Result[int, str]:
    return ok(0)

ok(42).or_else(recover)        # Ok(42)
err("error").or_else(recover)  # Ok(0)
```

#### `inspect(func: Callable[[T | E], Any]) -> Result[T, E]`
Führt eine Seiteneffekt-Funktion aus und gibt sich selbst zurück – nützlich für Debugging und Logging.

**Parameter**
- `func`: Eine Funktion, die einen Seiteneffekt auf den Wert ausführt

**Rückgabewert**
- Die ursprüngliche `Result`-Instanz

**Beispiel**
```python
# 对成功值执行副作用
ok(42).inspect(print)  # 打印 42，返回 Ok(42)

# 对错误值执行副作用  
err("error").inspect(print)  # 打印 "error"，返回 Err("error")
```

### Ausnahmeklasse

#### `UnwrapError`
Ausnahme, die ausgelöst wird, wenn `unwrap()` oder `unwrap_err()` in einem ungültigen Zustand aufgerufen wird.

**Vererbung**
- `RuntimeError`

---

### Lizenz

Dieses Projekt ist Open Source unter der MIT License.
