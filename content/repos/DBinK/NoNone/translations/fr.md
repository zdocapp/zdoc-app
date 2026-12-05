
<p align="center">
  <img src="https://github.com/user-attachments/assets/56512e74-7232-444f-9e0c-b5d8297b130e" style="width: 80%; height: auto;">
</p>

<div align="center">

# NoNone

**Dites non au None implicite, adoptez la gestion explicite des erreurs à la Rust**

[![zread](https://img.shields.io/badge/Ask_Zread-_.svg?style=flat&color=00b0aa&labelColor=000000&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQuOTYxNTYgMS42MDAxSDIuMjQxNTZDMS44ODgxIDEuNjAwMSAxLjYwMTU2IDEuODg2NjQgMS42MDE1NiAyLjI0MDFWNC45NjAxQzEuNjAxNTYgNS4zMTM1NiAxLjg4ODEgNS42MDAxIDIuMjQxNTYgNS42MDAxSDQuOTYxNTZDNS4zMTUwMiA1LjYwMDEgNS42MDE1NiA1LjMxMzU2IDUuNjAxNTYgNC45NjAxVjIuMjQwMUM1LjYwMTU2IDEuODg2NjQgNS4zMTUwMiAxLjYwMDEgNC45NjE1NiAxLjYwMDFaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00Ljk2MTU2IDEwLjM5OTlIMi4yNDE1NkMxLjg4ODEgMTAuMzk5OSAxLjYwMTU2IDEwLjY4NjQgMS42MDE1NiAxMS4wMzk5VjEzLjc1OTlDMS42MDE1NiAxNC4xMTM0IDEuODg4MSAxNC4zOTk5IDIuMjQxNTYgMTQuMzk5OUg0Ljk2MTU2QzUuMzE1MDIgMTQuMzk5OSA1LjYwMTU2IDE0LjExMzQgNS42MDE1NiAxMy43NTk5VjExLjAzOTlDNS42MDE1NiAxMC42ODY0IDUuMzE1MDIgMTAuMzk5OSA0Ljk2MTU2IDEwLjM5OTlaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik0xMy43NTg0IDEuNjAwMUgxMS4wMzg0QzEwLjY4NSAxLjYwMDEgMTAuMzk4NCAxLjg4NjY0IDEwLjM5ODQgMi4yNDAxVjQuOTYwMUMxMC4zOTg0IDUuMzEzNTYgMTAuNjg1IDUuNjAwMSAxMS4wMzg0IDUuNjAwMUgxMy43NTg0QzE0LjExMTkgNS42MDAxIDE0LjM5ODQgNS4zMTM1NiAxNC4zOTg0IDQuOTYwMVYyLjI0MDFDMTQuMzk4NCAxLjg4NjY0IDE0LjExMTkgMS42MDAxIDEzLjc1ODQgMS42MDAxWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNCAxMkwxMiA0TDQgMTJaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00IDEyTDEyIDQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K&logoColor=ffffff)](https://zread.ai/DBinK/rose)
[![CI](https://img.shields.io/github/actions/workflow/status/DBinK/nonone/test_and_publish.yml?branch=main&logo=githubactions&logoColor=white)](https://github.com/DBinK/nonone/actions)
[![PyPI version](https://img.shields.io/pypi/v/nonone.svg)](https://pypi.org/project/nonone/)
[![Python versions](https://img.shields.io/pypi/pyversions/nonone.svg)](https://pypi.org/project/nonone/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

<!-- [Installation](#installation) • [Démarrage rapide](#démarrage-rapide) • [Référence API](#utilisation-avancée--la-puissance-de-match-case) -->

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

### Fonctionnalités principales

* 🦀 **Expérience Rust** : Apporte le modèle éprouvé `Result[T, E]` à Python
* ⚡ **Expérience développeur** : Fournit `@catch` et `try_catch` pour migrer le code existant sans friction
* 🛡️ **Sûreté de typage** : Intégration poussée avec les annotations de type, compatible avec `mypy` et `pyright`
* 🪶 **Léger et efficace** : Zéro dépendance, utilisation optimisée de la mémoire via `dataclass` et `__slots__`
* 🧩 **Filtrage par motif** : Optimisé tout particulièrement pour `match-case` de Python 3.10+

---


### Pourquoi choisir NoNone ? Dites adieu aux trois grands écueils de la gestion des erreurs en Python

Dans le développement Python traditionnel, nous sommes souvent confrontés aux problèmes suivants :

#### Problème 1 : Absence de gestion des erreurs et plantages à l'exécution

> 💡 **Code d'exemple complet :** [`examples/01_painpoint1_error_handling.py`](examples/01_painpoint1_error_handling.py)

**❌ Approche traditionnelle – Sans gestion explicite des erreurs**
```python
def divide(a: float, b: float) -> float:
    return a / b
    # ✅ 极简，零开销
    # ❌ 除零时程序崩溃
    # 🎯 适用：确信 b!=0、快速原型、脚本

result = divide(10, 0)  # 💥 程序直接崩溃, 抛出 ZeroDivisionError
print(f"结果: {result}")
```

**❌ Approche traditionnelle – Retourner None prématurément en cas d'erreur**
```python
def divide(a: float, b: float) -> float | None:
    if b == 0:
        return None
    return a / b

result = divide(10, 0)
print(result * 2)  # 💥 如果 result 是 None，这里会抛出 TypeError！
```

**✅ Approche NoNone – Typage sûr**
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

#### Problème 2 : Gestion des exceptions verbeuse et facile à oublier

> 💡 **Code d'exemple complet :** [`examples/02_painpoint2_exception_handling.py`](examples/02_painpoint2_exception_handling.py)

**❌ Approche traditionnelle – Gestion des exceptions complexe et source d'oublis**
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

**✅ Approche NoNone – Gestion unifiée des erreurs**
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

#### Problème 3 : Vérifications de None imbriquées et fastidieuses

> 💡 **Code d'exemple complet :** [`examples/03_painpoint3_nested_none.py`](examples/03_painpoint3_nested_none.py)

**❌ Approche traditionnelle – L'enfer de l'imbrication**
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

**✅ Approche NoNone – Appels chaînés à plat**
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

Installez **NoNone** avec `uv` (recommandé) ou `pip` :

```bash
uv pip install nonone
```

ou

```bash
pip install nonone
```

---

### Démarrage rapide

#### 💡 Conseil important : majuscules vs minuscules

NoNone propose deux ensembles d'API aux usages distincts, très simples à retenir :

| Cas d'usage | Utiliser | Exemple |
|------|------|------|
| **Construire une instance** | Minuscules `ok()` / `err()` | `return ok(42)` |
| **Filtrage par motif** | Majuscules `Ok` / `Err` | `case Ok(value):` |
| **Annotations de type** | Majuscules `Result` | `-> Result[int, str]` |

**Moyen mnémotechnique** : 🏗️ **En minuscules pour construire** (fonctions), 🔍 **en majuscules pour inspecter** (classes)

---

### Démarrage rapide : découvrir NoNone en 5 minutes

> 💡 **Code d'exemple complet :** [`examples/04_quick_start.py`](examples/04_quick_start.py)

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

C'est tout le principe de NoNone : **Construire → Chaîner → Filtrer par motif**.

---

### Utilisation avancée : la puissance de match-case

> 💡 **Code d'exemple complet :** [`examples/05_advanced_pattern_matching.py`](examples/05_advanced_pattern_matching.py)

Basé sur `dataclass`, NoNone tire pleinement parti de la puissance du filtrage par motif en Python.

#### 🎯 Utiliser des gardes (filtrage conditionnel)

Ajoutez des conditions `if` dans `case` pour un contrôle plus fin :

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

#### 📦 Déstructuration d'objets imbriqués

Si `Ok` encapsule une `dataclass`, vous pouvez déstructurer ses attributs directement dans `case` :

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

Cette déstructuration en profondeur permet d'effectuer **vérification de type + extraction d'attributs + test conditionnel** en une seule ligne, avec beaucoup d'élégance !

---

## Référence API

### Définition de type

```python
Result: TypeAlias = Ok[T, E] | Err[T, E]
```

### Constructeurs

#### `ok(value: T) -> Ok[T, Any]`
Crée une instance `Result` réussie.

**Paramètres**
- `value` : Valeur retournée en cas de succès

**Valeur de retour**
- `Ok[T, Any]` - Un `Result` réussi avec type d'erreur `Any`

**Exemple**
```python
result = ok(42)        # Ok(42)
result = ok("success") # Ok("success")
```

#### `err(error: E) -> Err[Any, E]`
Crée une instance `Result` en échec.

**Paramètres**
- `error` : Message d'erreur ou objet d'exception

**Valeur de retour**
- `Err[Any, E]` - Un `Result` en échec avec type de succès `Any`

**Exemple**
```python
result = err("出错了")     # Err("出错了")
result = err(ValueError("无效值")) # Err(ValueError("无效值"))
```

### Décorateurs et fonctions utilitaires

#### `@catch`
Décorateur qui capture automatiquement les exceptions d'une fonction et retourne un `Result`.

**Cas d'usage**
- Convertir en une fois des fonctions existantes pour qu'elles retournent `Result`
- Unifier la gestion des exceptions afin d'éviter d'en oublier

**Exemple**
```python
@catch
def divide(a: float, b: float) -> float:
    return a / b

result = divide(10, 0)  # Err(ZeroDivisionError(...))
```

#### `try_catch(func: Callable[P, T], *args, **kwargs) -> Result[T, Exception]`
Exécute immédiatement une fonction et retourne un `Result`, sans modifier la définition d'origine de la fonction.

**Paramètres**
- `func` : Fonction à exécuter
- `*args`, `**kwargs` : Arguments passés à la fonction

**Valeur de retour**
- `Result[T, Exception]` - Résultat de l'exécution

**Exemple**
```python
def parse_number(s: str) -> float:
    return float(s)

result = try_catch(parse_number, "abc")  # Err(ValueError(...))
```

### Méthodes de vérification d'état

#### `is_ok() -> bool`
Vérifie si l'état est un succès.

**Valeur de retour**
- `True` - S'il s'agit de `Ok`
- `False` - S'il s'agit de `Err`

**Exemple**
```python
ok(42).is_ok()      # True
err("error").is_ok() # False
```

#### `is_err() -> bool`
Vérifie si l'état est une erreur.

**Valeur de retour**
- `True` - S'il s'agit de `Err`
- `False` - S'il s'agit de `Ok`

**Exemple**
```python
ok(42).is_err()      # False
err("error").is_err() # True
```

### Méthodes d'extraction de valeur (à utiliser avec prudence)

#### `unwrap() -> T`
Extrait la valeur de succès ou lève l'exception `UnwrapError` s'il s'agit de `Err`.

**Avertissement**
- À n'utiliser que lorsque vous êtes certain que le résultat est `Ok`
- En production, privilégiez le filtrage par motif ou les appels chaînés

**Exemple**
```python
ok(42).unwrap()        # 42
err("error").unwrap()  # 抛出 UnwrapError
```

#### `unwrap_err() -> E`
Extrait la valeur d'erreur ou lève l'exception `UnwrapError` s'il s'agit de `Ok`.

**Exemple**
```python
err("error").unwrap_err() # "error"
ok(42).unwrap_err()      # 抛出 UnwrapError
```

#### `unwrap_or(default: T) -> T`
Retourne la valeur de succès ou une valeur par défaut.

**Paramètres**
- `default` : Valeur par défaut retournée lorsque le résultat est `Err`

**Exemple**
```python
ok(42).unwrap_or(0)        # 42
err("error").unwrap_or(0)   # 0
```

#### `unwrap_or_else(op: Callable[[E], T]) -> T`
Retourne la valeur de succès ou le résultat de l'appel à une fonction avec la valeur d'erreur.

**Paramètres**
- `op` : Fonction recevant la valeur d'erreur et retournant une valeur par défaut

**Exemple**
```python
ok(42).unwrap_or_else(str)           # 42
err("error").unwrap_or_else(len)      # 5 (字符串长度)
```

#### `expect(msg: str) -> T`
Retourne la valeur de succès ou lève `UnwrapError` avec un message personnalisé s'il s'agit de `Err`.

**Paramètres**
- `msg` : Message d'erreur personnalisé

**Exemple**
```python
ok(42).expect("应该成功")        # 42
err("error").expect("应该成功")  # 抛出 UnwrapError("应该成功: error")
```

### Méthodes de chaînage

#### `map(f: Callable[[T], U]) -> Result[U, E]`
Applique une fonction à la valeur de succès tout en conservant le type d'erreur inchangé.

**Paramètres**
- `f` : Fonction recevant la valeur de succès et retournant une nouvelle valeur

**Valeur de retour**
- `Ok(f(value))` - S'il s'agit de `Ok`
- `Err(error)` - S'il s'agit de `Err` (aucune opération)

**Exemple**
```python
ok(42).map(str)         # Ok("42")
err("error").map(str)   # Err("error")
```

#### `map_err(f: Callable[[E], F]) -> Result[T, F]`
Applique une fonction à la valeur d'erreur tout en conservant le type de succès inchangé.

**Paramètres**
- `f` : Fonction recevant la valeur d'erreur et retournant une nouvelle valeur d'erreur

**Valeur de retour**
- `Ok(value)` - S'il s'agit de `Ok` (aucune opération)
- `Err(f(error))` - S'il s'agit de `Err`

**Exemple**
```python
ok(42).map_err(str.upper)      # Ok(42)
err("error").map_err(str.upper) # Err("ERROR")
```

#### `and_then(f: Callable[[T], Result[U, E]]) -> Result[U, E]`
Appel chaîné qui passe la valeur de succès à une fonction retournant un `Result`.

**Paramètres**
- `f` : Fonction recevant la valeur de succès et retournant un nouveau `Result`

**Valeur de retour**
- `f(value)` - S'il s'agit de `Ok`
- `Err(error)` - S'il s'agit de `Err` (court-circuit, `f` n'est pas appelée)

**Exemple**
```python
def double(x: int) -> Result[int, str]:
    return ok(x * 2)

ok(42).and_then(double)        # Ok(84)
err("error").and_then(double)  # Err("error")
```

#### `try_and_then(f: Callable[[T], U]) -> Result[U, Exception | E]`
Chaînage sûr qui encapsule dans un `Result` une fonction ne retournant pas `Result`.

**Paramètres**
- `f` : Fonction recevant la valeur de succès et susceptible de lever une exception

**Valeur de retour**
- `Ok(f(value))` - S'il s'agit de `Ok` et que la fonction réussit
- `Err(exception)` - S'il s'agit de `Ok` et que la fonction lève une exception
- `Err(error)` - S'il s'agit de `Err` (aucune opération)

**Exemple**
```python
def risky_divide(x: int) -> float:
    return 100 / x

ok(2).try_and_then(risky_divide)      # Ok(50.0)
ok(0).try_and_then(risky_divide)      # Err(ZeroDivisionError(...))
err("error").try_and_then(risky_divide) # Err("error")
```

#### `or_else(f: Callable[[E], Result[T, F]]) -> Result[T, F]`
Récupération d'erreur en appelant une fonction avec la valeur d'erreur pour tenter de récupérer.

**Paramètres**
- `f` : Fonction recevant la valeur d'erreur et retournant un nouveau `Result`

**Valeur de retour**
- `Ok(value)` - S'il s'agit de `Ok` (aucune opération)
- `f(error)` - S'il s'agit de `Err`

**Exemple**
```python
def recover(error: str) -> Result[int, str]:
    return ok(0)

ok(42).or_else(recover)        # Ok(42)
err("error").or_else(recover)  # Ok(0)
```

#### `inspect(func: Callable[[T | E], Any]) -> Result[T, E]`
Exécute une fonction à effet de bord puis retourne l'instance elle-même ; utile pour le débogage et la journalisation.

**Paramètres**
- `func` : Fonction exécutant un effet de bord sur la valeur

**Valeur de retour**
- L'instance `Result` d'origine

**Exemple**
```python
# 对成功值执行副作用
ok(42).inspect(print)  # 打印 42，返回 Ok(42)

# 对错误值执行副作用  
err("error").inspect(print)  # 打印 "error"，返回 Err("error")
```

### Classe d'exception

#### `UnwrapError`
Exception levée lors de l'appel à `unwrap()` ou `unwrap_err()` dans un état invalide.

**Héritage**
- `RuntimeError`

---

### Licence

Ce projet est open source sous licence MIT License.
