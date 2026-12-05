
<p align="center">
  <img src="https://github.com/user-attachments/assets/56512e74-7232-444f-9e0c-b5d8297b130e" style="width: 80%; height: auto;">
</p>

<div align="center">

# NoNone

**暗黙の None を排し、Rust スタイルの明示的なエラーハンドリングを取り入れよう**

[![zread](https://img.shields.io/badge/Ask_Zread-_.svg?style=flat&color=00b0aa&labelColor=000000&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQuOTYxNTYgMS42MDAxSDIuMjQxNTZDMS44ODgxIDEuNjAwMSAxLjYwMTU2IDEuODg2NjQgMS42MDE1NiAyLjI0MDFWNC45NjAxQzEuNjAxNTYgNS4zMTM1NiAxLjg4ODEgNS42MDAxIDIuMjQxNTYgNS42MDAxSDQuOTYxNTZDNS4zMTUwMiA1LjYwMDEgNS42MDE1NiA1LjMxMzU2IDUuNjAxNTYgNC45NjAxVjIuMjQwMUM1LjYwMTU2IDEuODg2NjQgNS4zMTUwMiAxLjYwMDEgNC45NjE1NiAxLjYwMDFaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00Ljk2MTU2IDEwLjM5OTlIMi4yNDE1NkMxLjg4ODEgMTAuMzk5OSAxLjYwMTU2IDEwLjY4NjQgMS42MDE1NiAxMS4wMzk5VjEzLjc1OTlDMS42MDE1NiAxNC4xMTM0IDEuODg4MSAxNC4zOTk5IDIuMjQxNTYgMTQuMzk5OUg0Ljk2MTU2QzUuMzE1MDIgMTQuMzk5OSA1LjYwMTU2IDE0LjExMzQgNS42MDE1NiAxMy43NTk5VjExLjAzOTlDNS42MDE1NiAxMC42ODY0IDUuMzE1MDIgMTAuMzk5OSA0Ljk2MTU2IDEwLjM5OTlaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik0xMy43NTg0IDEuNjAwMUgxMS4wMzg0QzEwLjY4NSAxLjYwMDEgMTAuMzk4NCAxLjg4NjY0IDEwLjM5ODQgMi4yNDAxVjQuOTYwMUMxMC4zOTg0IDUuMzEzNTYgMTAuNjg1IDUuNjAwMSAxMS4wMzg0IDUuNjAwMUgxMy43NTg0QzE0LjExMTkgNS42MDAxIDE0LjM5ODQgNS4zMTM1NiAxNC4zOTg0IDQuOTYwMVYyLjI0MDFDMTQuMzk4NCAxLjg4NjY0IDE0LjExMTkgMS42MDAxIDEzLjc1ODQgMS42MDAxWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNCAxMkwxMiA0TDQgMTJaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00IDEyTDEyIDQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K&logoColor=ffffff)](https://zread.ai/DBinK/rose)
[![CI](https://img.shields.io/github/actions/workflow/status/DBinK/nonone/test_and_publish.yml?branch=main&logo=githubactions&logoColor=white)](https://github.com/DBinK/nonone/actions)
[![PyPI version](https://img.shields.io/pypi/v/nonone.svg)](https://pypi.org/project/nonone/)
[![Python versions](https://img.shields.io/pypi/pyversions/nonone.svg)](https://pypi.org/project/nonone/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

<!-- [インストール](#インストール) • [クイックスタート](#クイックスタート) • [API リファレンス](#応用編強力な-match-case) -->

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

### 主な特徴

* 🦀 **Rust の体験**: 実績のある `Result[T, E]` パターンを Python に導入
* ⚡ **開発者体験**: 既存コードをシームレスに移行できる `@catch` と `try_catch` を提供
* 🛡️ **型安全性**: 型アノテーションと深く統合され、`mypy` や `pyright` をサポート
* 🪶 **軽量・高効率**: 依存関係ゼロ、`dataclass` と `__slots__` によりメモリ使用量を最適化
* 🧩 **パターンマッチング**: Python 3.10+ の `match-case` に最適化

---


### なぜ NoNone を選ぶのか？Python エラーハンドリングの 3 大ペインポイントに別れを告げる

従来の Python 開発では、以下のような課題に直面しがちです：

#### ペインポイント 1：エラーハンドリングの欠如と実行時クラッシュ

> 💡 **完全なサンプルコード:** [`examples/01_painpoint1_error_handling.py`](examples/01_painpoint1_error_handling.py)

**❌ 従来の書き方 - 明示的なエラーハンドリングなし**
```python
def divide(a: float, b: float) -> float:
    return a / b
    # ✅ 极简，零开销
    # ❌ 除零时程序崩溃
    # 🎯 适用：确信 b!=0、快速原型、脚本

result = divide(10, 0)  # 💥 程序直接崩溃, 抛出 ZeroDivisionError
print(f"结果: {result}")
```

**❌ 従来の書き方 - エラー時に早期に None を返す**
```python
def divide(a: float, b: float) -> float | None:
    if b == 0:
        return None
    return a / b

result = divide(10, 0)
print(result * 2)  # 💥 如果 result 是 None，这里会抛出 TypeError！
```

**✅ NoNone の書き方 - 型安全**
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

#### ペインポイント 2：冗長で見落としやすい例外処理

> 💡 **完全なサンプルコード:** [`examples/02_painpoint2_exception_handling.py`](examples/02_painpoint2_exception_handling.py)

**❌ 従来の書き方 - 複雑で見落としやすい例外処理**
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

**✅ NoNone の書き方 - 統一されたエラーハンドリング**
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

#### ペインポイント 3：煩雑なネストされた None 判定

> 💡 **完全なサンプルコード:** [`examples/03_painpoint3_nested_none.py`](examples/03_painpoint3_nested_none.py)

**❌ 従来の書き方 - ネスト地獄**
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

**✅ NoNone の書き方 - フラットなメソッドチェーン**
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

### インストール

`uv`（推奨）または `pip` を使用して **NoNone** をインストールします：

```bash
uv pip install nonone
```

または

```bash
pip install nonone
```

---

### クイックスタート

#### 💡 重要なヒント：大文字と小文字の使い分け

NoNone には用途の異なる 2 組の API がありますが、覚え方はとてもシンプルです：

| 用途 | 使用する API | 例 |
|------|------|------|
| **インスタンスの生成** | 小文字 `ok()` / `err()` | `return ok(42)` |
| **パターンマッチング** | 大文字 `Ok` / `Err` | `case Ok(value):` |
| **型アノテーション** | 大文字 `Result` | `-> Result[int, str]` |

**簡単な覚え方**：🏗️ **作るときは小文字**（関数）、🔍 **検査するときは大文字**（クラス）

---

### クイックスタート：5 分で体験する NoNone

> 💡 **完全なサンプルコード:** [`examples/04_quick_start.py`](examples/04_quick_start.py)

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

これが NoNone の基本スタイルです：**生成 → チェーン → パターンマッチング**。

---

### 応用編：強力な match-case

> 💡 **完全なサンプルコード:** [`examples/05_advanced_pattern_matching.py`](examples/05_advanced_pattern_matching.py)

NoNone は `dataclass` をベースに構築されており、Python のパターンマッチングの強力な機能を最大限に活用できます。

#### 🎯 ガード（条件フィルタリング）の使用

`case` に `if` 条件を追加して、よりきめ細かな制御を実現します：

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

#### 📦 ネストされたオブジェクトの分解（デストラクチャリング）

`Ok` の中に `dataclass` が包まれている場合、`case` 内でその属性を直接取り出せます：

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

この深い分解により、1 行のコードで **型チェック + 属性抽出 + 条件判定** をエレガントに完結できます！

---

## API リファレンス

### 型定義

```python
Result: TypeAlias = Ok[T, E] | Err[T, E]
```

### コンストラクタ

#### `ok(value: T) -> Ok[T, Any]`
成功を表す `Result` インスタンスを生成します。

**パラメータ**
- `value`: 成功時に返す値

**戻り値**
- `Ok[T, Any]` - エラー型が `Any` の成功 `Result`

**例**
```python
result = ok(42)        # Ok(42)
result = ok("success") # Ok("success")
```

#### `err(error: E) -> Err[Any, E]`
失敗を表す `Result` インスタンスを生成します。

**パラメータ**
- `error`: エラーメッセージまたは例外オブジェクト

**戻り値**
- `Err[Any, E]` - 成功型が `Any` の失敗 `Result`

**例**
```python
result = err("出错了")     # Err("出错了")
result = err(ValueError("无效值")) # Err(ValueError("无效值"))
```

### デコレータとユーティリティ関数

#### `@catch`
関数内の例外を自動的に捕捉し、`Result` を返すデコレータです。

**適用シーン**
- 既存の関数をワンタッチで `Result` を返す関数へ変換
- 例外処理を一元化し、例外型の捕捉漏れを防止

**例**
```python
@catch
def divide(a: float, b: float) -> float:
    return a / b

result = divide(10, 0)  # Err(ZeroDivisionError(...))
```

#### `try_catch(func: Callable[P, T], *args, **kwargs) -> Result[T, Exception]`
元の関数定義を変更せずに、関数を即座に実行して `Result` を返します。

**パラメータ**
- `func`: 実行する関数
- `*args`, `**kwargs`: 関数に渡す引数

**戻り値**
- `Result[T, Exception]` - 実行結果

**例**
```python
def parse_number(s: str) -> float:
    return float(s)

result = try_catch(parse_number, "abc")  # Err(ValueError(...))
```

### 状態チェックメソッド

#### `is_ok() -> bool`
成功状態かどうかを確認します。

**戻り値**
- `True` - `Ok` の場合
- `False` - `Err` の場合

**例**
```python
ok(42).is_ok()      # True
err("error").is_ok() # False
```

#### `is_err() -> bool`
エラー状態かどうかを確認します。

**戻り値**
- `True` - `Err` の場合
- `False` - `Ok` の場合

**例**
```python
ok(42).is_err()      # False
err("error").is_err() # True
```

### 値抽出メソッド（注意して使用してください）

#### `unwrap() -> T`
成功値を取り出します。`Err` の場合は `UnwrapError` 例外を送出します。

**警告**
- 結果が `Ok` であることが確実な場合にのみ使用してください
- 本番コードではパターンマッチングまたはメソッドチェーンの使用を推奨します

**例**
```python
ok(42).unwrap()        # 42
err("error").unwrap()  # 抛出 UnwrapError
```

#### `unwrap_err() -> E`
エラー値を取り出します。`Ok` の場合は `UnwrapError` 例外を送出します。

**例**
```python
err("error").unwrap_err() # "error"
ok(42).unwrap_err()      # 抛出 UnwrapError
```

#### `unwrap_or(default: T) -> T`
成功値またはデフォルト値を返します。

**パラメータ**
- `default`: 結果が `Err` のときに返すデフォルト値

**例**
```python
ok(42).unwrap_or(0)        # 42
err("error").unwrap_or(0)   # 0
```

#### `unwrap_or_else(op: Callable[[E], T]) -> T`
成功値、またはエラー値を引数に関数を呼び出した結果を返します。

**パラメータ**
- `op`: エラー値を受け取りデフォルト値を返す関数

**例**
```python
ok(42).unwrap_or_else(str)           # 42
err("error").unwrap_or_else(len)      # 5 (字符串长度)
```

#### `expect(msg: str) -> T`
成功値を返します。`Err` の場合はカスタムメッセージ付きの `UnwrapError` を送出します。

**パラメータ**
- `msg`: カスタムエラーメッセージ

**例**
```python
ok(42).expect("应该成功")        # 42
err("error").expect("应该成功")  # 抛出 UnwrapError("应该成功: error")
```

### チェーン操作メソッド

#### `map(f: Callable[[T], U]) -> Result[U, E]`
エラー型を保ったまま、成功値に関数を適用します。

**パラメータ**
- `f`: 成功値を受け取り新しい値を返す関数

**戻り値**
- `Ok(f(value))` - `Ok` の場合
- `Err(error)` - `Err` の場合（何もしない）

**例**
```python
ok(42).map(str)         # Ok("42")
err("error").map(str)   # Err("error")
```

#### `map_err(f: Callable[[E], F]) -> Result[T, F]`
成功型を保ったまま、エラー値に関数を適用します。

**パラメータ**
- `f`: エラー値を受け取り新しいエラー値を返す関数

**戻り値**
- `Ok(value)` - `Ok` の場合（何もしない）
- `Err(f(error))` - `Err` の場合

**例**
```python
ok(42).map_err(str.upper)      # Ok(42)
err("error").map_err(str.upper) # Err("ERROR")
```

#### `and_then(f: Callable[[T], Result[U, E]]) -> Result[U, E]`
成功値を `Result` を返す関数に渡してチェーン呼び出しを行います。

**パラメータ**
- `f`: 成功値を受け取り新しい `Result` を返す関数

**戻り値**
- `f(value)` - `Ok` の場合
- `Err(error)` - `Err` の場合（短絡し、`f` は呼ばれない）

**例**
```python
def double(x: int) -> Result[int, str]:
    return ok(x * 2)

ok(42).and_then(double)        # Ok(84)
err("error").and_then(double)  # Err("error")
```

#### `try_and_then(f: Callable[[T], U]) -> Result[U, Exception | E]`
`Result` を返さない関数を `Result` にラップする安全なチェーン呼び出しです。

**パラメータ**
- `f`: 成功値を受け取り、例外を送出する可能性のある関数

**戻り値**
- `Ok(f(value))` - `Ok` でかつ関数が成功した場合
- `Err(exception)` - `Ok` でかつ関数が例外を送出した場合
- `Err(error)` - `Err` の場合（何もしない）

**例**
```python
def risky_divide(x: int) -> float:
    return 100 / x

ok(2).try_and_then(risky_divide)      # Ok(50.0)
ok(0).try_and_then(risky_divide)      # Err(ZeroDivisionError(...))
err("error").try_and_then(risky_divide) # Err("error")
```

#### `or_else(f: Callable[[E], Result[T, F]]) -> Result[T, F]`
エラー値を使って回復用の関数を呼び出し、エラーからの回復を試みます。

**パラメータ**
- `f`: エラー値を受け取り新しい `Result` を返す関数

**戻り値**
- `Ok(value)` - `Ok` の場合（何もしない）
- `f(error)` - `Err` の場合

**例**
```python
def recover(error: str) -> Result[int, str]:
    return ok(0)

ok(42).or_else(recover)        # Ok(42)
err("error").or_else(recover)  # Ok(0)
```

#### `inspect(func: Callable[[T | E], Any]) -> Result[T, E]`
副作用のある関数を実行してから自身を返します。デバッグやログ出力に便利です。

**パラメータ**
- `func`: 値に対して副作用を実行する関数

**戻り値**
- 元の `Result` インスタンス

**例**
```python
# 对成功值执行副作用
ok(42).inspect(print)  # 打印 42，返回 Ok(42)

# 对错误值执行副作用  
err("error").inspect(print)  # 打印 "error"，返回 Err("error")
```

### 例外クラス

#### `UnwrapError`
無効な状態で `unwrap()` または `unwrap_err()` を呼び出したときに送出される例外です。

**継承元**
- `RuntimeError`

---

### ライセンス

本プロジェクトは MIT License のもとでオープンソースとして公開されています。
