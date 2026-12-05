
<p align="center">
  <img src="https://github.com/user-attachments/assets/56512e74-7232-444f-9e0c-b5d8297b130e" style="width: 80%; height: auto;">
</p>

<div align="center">

# NoNone

**암묵적인 None은 이제 그만, Rust 스타일의 명시적 에러 처리를 만나보세요**

[![zread](https://img.shields.io/badge/Ask_Zread-_.svg?style=flat&color=00b0aa&labelColor=000000&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQuOTYxNTYgMS42MDAxSDIuMjQxNTZDMS44ODgxIDEuNjAwMSAxLjYwMTU2IDEuODg2NjQgMS42MDE1NiAyLjI0MDFWNC45NjAxQzEuNjAxNTYgNS4zMTM1NiAxLjg4ODEgNS42MDAxIDIuMjQxNTYgNS42MDAxSDQuOTYxNTZDNS4zMTUwMiA1LjYwMDEgNS42MDE1NiA1LjMxMzU2IDUuNjAxNTYgNC45NjAxVjIuMjQwMUM1LjYwMTU2IDEuODg2NjQgNS4zMTUwMiAxLjYwMDEgNC45NjE1NiAxLjYwMDFaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00Ljk2MTU2IDEwLjM5OTlIMi4yNDE1NkMxLjg4ODEgMTAuMzk5OSAxLjYwMTU2IDEwLjY4NjQgMS42MDE1NiAxMS4wMzk5VjEzLjc1OTlDMS42MDE1NiAxNC4xMTM0IDEuODg4MSAxNC4zOTk5IDIuMjQxNTYgMTQuMzk5OUg0Ljk2MTU2QzUuMzE1MDIgMTQuMzk5OSA1LjYwMTU2IDE0LjExMzQgNS42MDE1NiAxMy43NTk5VjExLjAzOTlDNS42MDE1NiAxMC42ODY0IDUuMzE1MDIgMTAuMzk5OSA0Ljk2MTU2IDEwLjM5OTlaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik0xMy43NTg0IDEuNjAwMUgxMS4wMzg0QzEwLjY4NSAxLjYwMDEgMTAuMzk4NCAxLjg4NjY0IDEwLjM5ODQgMi4yNDAxVjQuOTYwMUMxMC4zOTg0IDUuMzEzNTYgMTAuNjg1IDUuNjAwMSAxMS4wMzg0IDUuNjAwMUgxMy43NTg0QzE0LjExMTkgNS42MDAxIDE0LjM5ODQgNS4zMTM1NiAxNC4zOTg0IDQuOTYwMVYyLjI0MDFDMTQuMzk4NCAxLjg4NjY0IDE0LjExMTkgMS42MDAxIDEzLjc1ODQgMS42MDAxWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNCAxMkwxMiA0TDQgMTJaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00IDEyTDEyIDQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K&logoColor=ffffff)](https://zread.ai/DBinK/rose)
[![CI](https://img.shields.io/github/actions/workflow/status/DBinK/nonone/test_and_publish.yml?branch=main&logo=githubactions&logoColor=white)](https://github.com/DBinK/nonone/actions)
[![PyPI version](https://img.shields.io/pypi/v/nonone.svg)](https://pypi.org/project/nonone/)
[![Python versions](https://img.shields.io/pypi/pyversions/nonone.svg)](https://pypi.org/project/nonone/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

<!-- [설치](#설치) • [빠른 시작](#빠른-시작) • [API 레퍼런스](#고급-사용법-강력한-match-case) -->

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

### 핵심 기능

* 🦀 **Rust 경험**: 검증된 `Result[T, E]` 패턴을 Python에 도입
* ⚡ **개발 경험**: 기존 코드를 매끄럽게 마이그레이션할 수 있는 `@catch` 및 `try_catch` 제공
* 🛡️ **타입 안전성**: 타입 어노테이션과 깊이 통합되어 `mypy`와 `pyright` 지원
* 🪶 **가볍고 효율적**: 의존성 제로, `dataclass`와 `__slots__`를 통한 메모리 사용 최적화
* 🧩 **패턴 매칭**: Python 3.10+ `match-case`에 최적화

---


### 왜 NoNone인가요? Python 에러 처리의 3가지 고질적 문제와 작별하세요

전통적인 Python 개발에서는 다음과 같은 문제들을 자주 마주칩니다:

#### 문제 1: 에러 처리 누락과 런타임 크래시

> 💡 **전체 예제 코드:** [`examples/01_painpoint1_error_handling.py`](examples/01_painpoint1_error_handling.py)

**❌ 기존 방식 - 명시적 에러 처리 없음**
```python
def divide(a: float, b: float) -> float:
    return a / b
    # ✅ 极简，零开销
    # ❌ 除零时程序崩溃
    # 🎯 适用：确信 b!=0、快速原型、脚本

result = divide(10, 0)  # 💥 程序直接崩溃, 抛出 ZeroDivisionError
print(f"结果: {result}")
```

**❌ 기존 방식 - 에러 시 조기에 None 반환**
```python
def divide(a: float, b: float) -> float | None:
    if b == 0:
        return None
    return a / b

result = divide(10, 0)
print(result * 2)  # 💥 如果 result 是 None，这里会抛出 TypeError！
```

**✅ NoNone 방식 - 타입 안전**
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

#### 문제 2: 장황하고 놓치기 쉬운 예외 처리

> 💡 **전체 예제 코드:** [`examples/02_painpoint2_exception_handling.py`](examples/02_painpoint2_exception_handling.py)

**❌ 기존 방식 - 복잡하고 놓치기 쉬운 예외 처리**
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

**✅ NoNone 방식 - 통합된 에러 처리**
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

#### 문제 3: 번거로운 중첩 None 검사

> 💡 **전체 예제 코드:** [`examples/03_painpoint3_nested_none.py`](examples/03_painpoint3_nested_none.py)

**❌ 기존 방식 - 중첩 지옥**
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

**✅ NoNone 방식 - 평탄화된 체이닝 호출**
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

### 설치

`uv`(권장) 또는 `pip`를 사용하여 **NoNone**을 설치합니다:

```bash
uv pip install nonone
```

또는

```bash
pip install nonone
```

---

### 빠른 시작

#### 💡 중요 팁: 대문자 vs 소문자

NoNone은 목적이 서로 다른 두 가지 API 세트를 제공하며, 기억하기 매우 쉽습니다:

| 상황 | 사용 | 예시 |
|------|------|------|
| **인스턴스 생성** | 소문자 `ok()` / `err()` | `return ok(42)` |
| **패턴 매칭** | 대문자 `Ok` / `Err` | `case Ok(value):` |
| **타입 어노테이션** | 대문자 `Result` | `-> Result[int, str]` |

**간단한 암기법**: 🏗️ **만들 때는 소문자**(함수), 🔍 **검사할 때는 대문자**(클래스)

---

### 빠른 시작: 5분 만에 NoNone 체험하기

> 💡 **전체 예제 코드:** [`examples/04_quick_start.py`](examples/04_quick_start.py)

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

이것이 바로 NoNone의 핵심 사용법입니다: **생성 → 체이닝 → 패턴 매칭**.

---

### 고급 사용법: 강력한 match-case

> 💡 **전체 예제 코드:** [`examples/05_advanced_pattern_matching.py`](examples/05_advanced_pattern_matching.py)

NoNone은 `dataclass`를 기반으로 구축되어 Python 패턴 매칭의 강력한 기능을 온전히 활용할 수 있습니다.

#### 🎯 가드(조건 필터링) 사용하기

`case`에 `if` 조건을 추가하여 더욱 세밀한 제어를 구현하세요:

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

#### 📦 중첩 객체 구조 분해

`Ok` 안에 `dataclass`가 감싸져 있다면, `case` 문에서 해당 속성을 바로 구조 분해할 수 있습니다:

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

이러한 깊은 구조 분해를 통해 단 한 줄의 코드로 **타입 검사 + 속성 추출 + 조건 판별**을 매우 우아하게 처리할 수 있습니다!

---

## API 레퍼런스

### 타입 정의

```python
Result: TypeAlias = Ok[T, E] | Err[T, E]
```

### 생성자

#### `ok(value: T) -> Ok[T, Any]`
성공 상태의 `Result` 인스턴스를 생성합니다.

**매개변수**
- `value`: 성공 시 반환할 값

**반환값**
- `Ok[T, Any]` - 에러 타입이 `Any`인 성공 `Result`

**예시**
```python
result = ok(42)        # Ok(42)
result = ok("success") # Ok("success")
```

#### `err(error: E) -> Err[Any, E]`
실패 상태의 `Result` 인스턴스를 생성합니다.

**매개변수**
- `error`: 에러 메시지 또는 예외 객체

**반환값**
- `Err[Any, E]` - 성공 타입이 `Any`인 실패 `Result`

**예시**
```python
result = err("出错了")     # Err("出错了")
result = err(ValueError("无效值")) # Err(ValueError("无效值"))
```

### 데코레이터 및 유틸리티 함수

#### `@catch`
함수 내의 예외를 자동으로 포착하여 `Result`를 반환하는 데코레이터입니다.

**적용 사례**
- 기존 함수를 한 번에 `Result`를 반환하는 함수로 변환
- 예외 처리를 일원화하여 예외 타입 누락 방지

**예시**
```python
@catch
def divide(a: float, b: float) -> float:
    return a / b

result = divide(10, 0)  # Err(ZeroDivisionError(...))
```

#### `try_catch(func: Callable[P, T], *args, **kwargs) -> Result[T, Exception]`
원본 함수 정의를 수정하지 않고 함수를 즉시 실행하여 `Result`를 반환합니다.

**매개변수**
- `func`: 실행할 함수
- `*args`, `**kwargs`: 함수에 전달할 인자

**반환값**
- `Result[T, Exception]` - 실행 결과

**예시**
```python
def parse_number(s: str) -> float:
    return float(s)

result = try_catch(parse_number, "abc")  # Err(ValueError(...))
```

### 상태 확인 메서드

#### `is_ok() -> bool`
성공 상태인지 확인합니다.

**반환값**
- `True` - `Ok`인 경우
- `False` - `Err`인 경우

**예시**
```python
ok(42).is_ok()      # True
err("error").is_ok() # False
```

#### `is_err() -> bool`
에러 상태인지 확인합니다.

**반환값**
- `True` - `Err`인 경우
- `False` - `Ok`인 경우

**예시**
```python
ok(42).is_err()      # False
err("error").is_err() # True
```

### 값 추출 메서드 (주의해서 사용하세요)

#### `unwrap() -> T`
성공 값을 추출하며, `Err`인 경우 `UnwrapError` 예외를 발생시킵니다.

**경고**
- 결과가 `Ok`임이 확실할 때만 사용하세요
- 프로덕션 코드에서는 패턴 매칭 또는 체이닝 호출을 권장합니다

**예시**
```python
ok(42).unwrap()        # 42
err("error").unwrap()  # 抛出 UnwrapError
```

#### `unwrap_err() -> E`
에러 값을 추출하며, `Ok`인 경우 `UnwrapError` 예외를 발생시킵니다.

**예시**
```python
err("error").unwrap_err() # "error"
ok(42).unwrap_err()      # 抛出 UnwrapError
```

#### `unwrap_or(default: T) -> T`
성공 값 또는 기본값을 반환합니다.

**매개변수**
- `default`: 결과가 `Err`일 때 반환할 기본값

**예시**
```python
ok(42).unwrap_or(0)        # 42
err("error").unwrap_or(0)   # 0
```

#### `unwrap_or_else(op: Callable[[E], T]) -> T`
성공 값 또는 에러 값으로 함수를 호출한 결과를 반환합니다.

**매개변수**
- `op`: 에러 값을 받아 기본값을 반환하는 함수

**예시**
```python
ok(42).unwrap_or_else(str)           # 42
err("error").unwrap_or_else(len)      # 5 (字符串长度)
```

#### `expect(msg: str) -> T`
성공 값을 반환하며, `Err`인 경우 사용자 정의 메시지와 함께 `UnwrapError`를 발생시킵니다.

**매개변수**
- `msg`: 사용자 정의 에러 메시지

**예시**
```python
ok(42).expect("应该成功")        # 42
err("error").expect("应该成功")  # 抛出 UnwrapError("应该成功: error")
```

### 체이닝 연산 메서드

#### `map(f: Callable[[T], U]) -> Result[U, E]`
에러 타입은 그대로 유지한 채 성공 값에 함수를 적용합니다.

**매개변수**
- `f`: 성공 값을 받아 새로운 값을 반환하는 함수

**반환값**
- `Ok(f(value))` - `Ok`인 경우
- `Err(error)` - `Err`인 경우 (동작 없음)

**예시**
```python
ok(42).map(str)         # Ok("42")
err("error").map(str)   # Err("error")
```

#### `map_err(f: Callable[[E], F]) -> Result[T, F]`
성공 타입은 그대로 유지한 채 에러 값에 함수를 적용합니다.

**매개변수**
- `f`: 에러 값을 받아 새로운 에러 값을 반환하는 함수

**반환값**
- `Ok(value)` - `Ok`인 경우 (동작 없음)
- `Err(f(error))` - `Err`인 경우

**예시**
```python
ok(42).map_err(str.upper)      # Ok(42)
err("error").map_err(str.upper) # Err("ERROR")
```

#### `and_then(f: Callable[[T], Result[U, E]]) -> Result[U, E]`
체이닝 호출로, 성공 값을 `Result`를 반환하는 함수에 전달합니다.

**매개변수**
- `f`: 성공 값을 받아 새로운 `Result`를 반환하는 함수

**반환값**
- `f(value)` - `Ok`인 경우
- `Err(error)` - `Err`인 경우 (단락 평가로 `f`를 호출하지 않음)

**예시**
```python
def double(x: int) -> Result[int, str]:
    return ok(x * 2)

ok(42).and_then(double)        # Ok(84)
err("error").and_then(double)  # Err("error")
```

#### `try_and_then(f: Callable[[T], U]) -> Result[U, Exception | E]`
`Result`를 반환하지 않는 함수를 `Result`로 감싸는 안전한 체이닝 호출입니다.

**매개변수**
- `f`: 성공 값을 받아 예외를 발생시킬 수 있는 함수

**반환값**
- `Ok(f(value))` - `Ok`이고 함수가 성공한 경우
- `Err(exception)` - `Ok`이고 함수가 예외를 발생시킨 경우
- `Err(error)` - `Err`인 경우 (동작 없음)

**예시**
```python
def risky_divide(x: int) -> float:
    return 100 / x

ok(2).try_and_then(risky_divide)      # Ok(50.0)
ok(0).try_and_then(risky_divide)      # Err(ZeroDivisionError(...))
err("error").try_and_then(risky_divide) # Err("error")
```

#### `or_else(f: Callable[[E], Result[T, F]]) -> Result[T, F]`
에러 복구 메서드로, 에러 값으로 함수를 호출해 복구를 시도합니다.

**매개변수**
- `f`: 에러 값을 받아 새로운 `Result`를 반환하는 함수

**반환값**
- `Ok(value)` - `Ok`인 경우 (동작 없음)
- `f(error)` - `Err`인 경우

**예시**
```python
def recover(error: str) -> Result[int, str]:
    return ok(0)

ok(42).or_else(recover)        # Ok(42)
err("error").or_else(recover)  # Ok(0)
```

#### `inspect(func: Callable[[T | E], Any]) -> Result[T, E]`
부수 효과 함수를 실행한 뒤 자기 자신을 반환하며, 디버깅과 로깅에 유용합니다.

**매개변수**
- `func`: 값에 대해 부수 효과를 실행하는 함수

**반환값**
- 원래의 `Result` 인스턴스

**예시**
```python
# 对成功值执行副作用
ok(42).inspect(print)  # 打印 42，返回 Ok(42)

# 对错误值执行副作用  
err("error").inspect(print)  # 打印 "error"，返回 Err("error")
```

### 예외 클래스

#### `UnwrapError`
잘못된 상태에서 `unwrap()` 또는 `unwrap_err()`를 호출할 때 발생하는 예외입니다.

**상속**
- `RuntimeError`

---

### 라이선스

이 프로젝트는 MIT License 하에 오픈소스로 제공됩니다.
