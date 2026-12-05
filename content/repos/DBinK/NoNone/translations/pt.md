
<p align="center">
  <img src="https://github.com/user-attachments/assets/56512e74-7232-444f-9e0c-b5d8297b130e" style="width: 80%; height: auto;">
</p>

<div align="center">

# NoNone

**Diga adeus ao None implícito, adote o tratamento explícito de erros no estilo Rust**

[![zread](https://img.shields.io/badge/Ask_Zread-_.svg?style=flat&color=00b0aa&labelColor=000000&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQuOTYxNTYgMS42MDAxSDIuMjQxNTZDMS44ODgxIDEuNjAwMSAxLjYwMTU2IDEuODg2NjQgMS42MDE1NiAyLjI0MDFWNC45NjAxQzEuNjAxNTYgNS4zMTM1NiAxLjg4ODEgNS42MDAxIDIuMjQxNTYgNS42MDAxSDQuOTYxNTZDNS4zMTUwMiA1LjYwMDEgNS42MDE1NiA1LjMxMzU2IDUuNjAxNTYgNC45NjAxVjIuMjQwMUM1LjYwMTU2IDEuODg2NjQgNS4zMTUwMiAxLjYwMDEgNC45NjE1NiAxLjYwMDFaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00Ljk2MTU2IDEwLjM5OTlIMi4yNDE1NkMxLjg4ODEgMTAuMzk5OSAxLjYwMTU2IDEwLjY4NjQgMS42MDE1NiAxMS4wMzk5VjEzLjc1OTlDMS42MDE1NiAxNC4xMTM0IDEuODg4MSAxNC4zOTk5IDIuMjQxNTYgMTQuMzk5OUg0Ljk2MTU2QzUuMzE1MDIgMTQuMzk5OSA1LjYwMTU2IDE0LjExMzQgNS42MDE1NiAxMy43NTk5VjExLjAzOTlDNS42MDE1NiAxMC42ODY0IDUuMzE1MDIgMTAuMzk5OSA0Ljk2MTU2IDEwLjM5OTlaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik0xMy43NTg0IDEuNjAwMUgxMS4wMzg0QzEwLjY4NSAxLjYwMDEgMTAuMzk4NCAxLjg4NjY0IDEwLjM5ODQgMi4yNDAxVjQuOTYwMUMxMC4zOTg0IDUuMzEzNTYgMTAuNjg1IDUuNjAwMSAxMS4wMzg0IDUuNjAwMUgxMy43NTg0QzE0LjExMTkgNS42MDAxIDE0LjM5ODQgNS4zMTM1NiAxNC4zOTg0IDQuOTYwMVYyLjI0MDFDMTQuMzk4NCAxLjg4NjY0IDE0LjExMTkgMS42MDAxIDEzLjc1ODQgMS42MDAxWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNCAxMkwxMiA0TDQgMTJaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00IDEyTDEyIDQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K&logoColor=ffffff)](https://zread.ai/DBinK/rose)
[![CI](https://img.shields.io/github/actions/workflow/status/DBinK/nonone/test_and_publish.yml?branch=main&logo=githubactions&logoColor=white)](https://github.com/DBinK/nonone/actions)
[![PyPI version](https://img.shields.io/pypi/v/nonone.svg)](https://pypi.org/project/nonone/)
[![Python versions](https://img.shields.io/pypi/pyversions/nonone.svg)](https://pypi.org/project/nonone/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

<!-- [Instalação](#instalação) • [Início rápido](#início-rápido) • [Referência da API](#uso-avançado-poderoso-match-case) -->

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

### Recursos principais

* 🦀 **Experiência Rust**: Traz o consagrado padrão `Result[T, E]` para o Python
* ⚡ **Experiência de desenvolvimento**: Oferece `@catch` e `try_catch` para migrar código legado sem atrito
* 🛡️ **Segurança de tipos**: Integração profunda com anotações de tipo, com suporte a `mypy` e `pyright`
* 🪶 **Leve e eficiente**: Zero dependências, otimizado em memória com `dataclass` e `__slots__`
* 🧩 **Pattern Matching**: Otimizado especialmente para o `match-case` do Python 3.10+

---


### Por que escolher o NoNone? Dê adeus às três maiores dores do tratamento de erros em Python

No desenvolvimento tradicional em Python, frequentemente enfrentamos os seguintes problemas:

#### Problema 1: Falta de tratamento de erros e falhas em tempo de execução

> 💡 **Código de exemplo completo:** [`examples/01_painpoint1_error_handling.py`](examples/01_painpoint1_error_handling.py)

**❌ Abordagem tradicional - Sem tratamento explícito de erros**
```python
def divide(a: float, b: float) -> float:
    return a / b
    # ✅ 极简，零开销
    # ❌ 除零时程序崩溃
    # 🎯 适用：确信 b!=0、快速原型、脚本

result = divide(10, 0)  # 💥 程序直接崩溃, 抛出 ZeroDivisionError
print(f"结果: {result}")
```

**❌ Abordagem tradicional - Retornar None antecipadamente em caso de erro**
```python
def divide(a: float, b: float) -> float | None:
    if b == 0:
        return None
    return a / b

result = divide(10, 0)
print(result * 2)  # 💥 如果 result 是 None，这里会抛出 TypeError！
```

**✅ Abordagem NoNone - Segurança de tipos**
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

#### Problema 2: Tratamento de exceções verboso e fácil de esquecer

> 💡 **Código de exemplo completo:** [`examples/02_painpoint2_exception_handling.py`](examples/02_painpoint2_exception_handling.py)

**❌ Abordagem tradicional - Tratamento de exceções complexo e sujeito a omissões**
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

**✅ Abordagem NoNone - Tratamento unificado de erros**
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

#### Problema 3: Verificações aninhadas e tediosas de None

> 💡 **Código de exemplo completo:** [`examples/03_painpoint3_nested_none.py`](examples/03_painpoint3_nested_none.py)

**❌ Abordagem tradicional - Inferno de aninhamento**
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

**✅ Abordagem NoNone - Chamadas encadeadas planas**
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

### Instalação

Instale o **NoNone** usando `uv` (recomendado) ou `pip`:

```bash
uv pip install nonone
```

ou

```bash
pip install nonone
```

---

### Início rápido

#### 💡 Dica importante: maiúsculas vs. minúsculas

O NoNone oferece dois conjuntos de APIs com finalidades distintas e fáceis de lembrar:

| Cenário | Usar | Exemplo |
|------|------|------|
| **Construir instâncias** | Minúsculas `ok()` / `err()` | `return ok(42)` |
| **Pattern Matching** | Maiúsculas `Ok` / `Err` | `case Ok(value):` |
| **Anotações de tipo** | Maiúsculas `Result` | `-> Result[int, str]` |

**Regra prática**: 🏗️ **Use minúsculas ao construir** (funções), 🔍 **use maiúsculas ao inspecionar** (classes)

---

### Início rápido: experimente o NoNone em 5 minutos

> 💡 **Código de exemplo completo:** [`examples/04_quick_start.py`](examples/04_quick_start.py)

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

Esse é o fluxo essencial do NoNone: **Construir → Encadear → Pattern Matching**.

---

### Uso avançado: poderoso match-case

> 💡 **Código de exemplo completo:** [`examples/05_advanced_pattern_matching.py`](examples/05_advanced_pattern_matching.py)

Construído sobre `dataclass`, o NoNone aproveita ao máximo o poder do pattern matching em Python.

#### 🎯 Usando Guards (filtragem condicional)

Adicione condições `if` no `case` para obter um controle mais refinado:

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

#### 📦 Desestruturação de objetos aninhados

Se `Ok` envolve uma `dataclass`, você pode desestruturar seus atributos diretamente no `case`:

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

Essa desestruturação profunda permite realizar **verificação de tipo + extração de atributos + avaliação condicional** em uma única linha, com muita elegância!

---

## Referência da API

### Definição de tipo

```python
Result: TypeAlias = Ok[T, E] | Err[T, E]
```

### Construtores

#### `ok(value: T) -> Ok[T, Any]`
Cria uma instância `Result` bem-sucedida.

**Parâmetros**
- `value`: Valor retornado em caso de sucesso

**Retorno**
- `Ok[T, Any]` - Um `Result` bem-sucedido com tipo de erro `Any`

**Exemplo**
```python
result = ok(42)        # Ok(42)
result = ok("success") # Ok("success")
```

#### `err(error: E) -> Err[Any, E]`
Cria uma instância `Result` de falha.

**Parâmetros**
- `error`: Mensagem de erro ou objeto de exceção

**Retorno**
- `Err[Any, E]` - Um `Result` de falha com tipo de sucesso `Any`

**Exemplo**
```python
result = err("出错了")     # Err("出错了")
result = err(ValueError("无效值")) # Err(ValueError("无效值"))
```

### Decoradores e funções utilitárias

#### `@catch`
Decorador que captura automaticamente exceções em uma função e retorna um `Result`.

**Casos de uso**
- Converter funções existentes para retornar `Result` em um só passo
- Centralizar o tratamento de exceções sem deixar tipos de exceção passarem despercebidos

**Exemplo**
```python
@catch
def divide(a: float, b: float) -> float:
    return a / b

result = divide(10, 0)  # Err(ZeroDivisionError(...))
```

#### `try_catch(func: Callable[P, T], *args, **kwargs) -> Result[T, Exception]`
Executa imediatamente uma função e retorna um `Result`, sem modificar a definição original da função.

**Parâmetros**
- `func`: Função a ser executada
- `*args`, `**kwargs`: Argumentos passados à função

**Retorno**
- `Result[T, Exception]` - Resultado da execução

**Exemplo**
```python
def parse_number(s: str) -> float:
    return float(s)

result = try_catch(parse_number, "abc")  # Err(ValueError(...))
```

### Métodos de verificação de estado

#### `is_ok() -> bool`
Verifica se o estado é de sucesso.

**Retorno**
- `True` - Se for `Ok`
- `False` - Se for `Err`

**Exemplo**
```python
ok(42).is_ok()      # True
err("error").is_ok() # False
```

#### `is_err() -> bool`
Verifica se o estado é de erro.

**Retorno**
- `True` - Se for `Err`
- `False` - Se for `Ok`

**Exemplo**
```python
ok(42).is_err()      # False
err("error").is_err() # True
```

### Métodos de extração de valor (use com cautela)

#### `unwrap() -> T`
Extrai o valor de sucesso ou lança a exceção `UnwrapError` se for `Err`.

**Aviso**
- Use apenas quando tiver certeza de que o resultado é `Ok`
- Em código de produção, recomenda-se usar pattern matching ou chamadas encadeadas

**Exemplo**
```python
ok(42).unwrap()        # 42
err("error").unwrap()  # 抛出 UnwrapError
```

#### `unwrap_err() -> E`
Extrai o valor de erro ou lança a exceção `UnwrapError` se for `Ok`.

**Exemplo**
```python
err("error").unwrap_err() # "error"
ok(42).unwrap_err()      # 抛出 UnwrapError
```

#### `unwrap_or(default: T) -> T`
Retorna o valor de sucesso ou um valor padrão.

**Parâmetros**
- `default`: Valor padrão retornado quando o resultado é `Err`

**Exemplo**
```python
ok(42).unwrap_or(0)        # 42
err("error").unwrap_or(0)   # 0
```

#### `unwrap_or_else(op: Callable[[E], T]) -> T`
Retorna o valor de sucesso ou o resultado da chamada de uma função com o valor de erro.

**Parâmetros**
- `op`: Função que recebe o valor de erro e retorna um valor padrão

**Exemplo**
```python
ok(42).unwrap_or_else(str)           # 42
err("error").unwrap_or_else(len)      # 5 (字符串长度)
```

#### `expect(msg: str) -> T`
Retorna o valor de sucesso ou lança `UnwrapError` com uma mensagem personalizada se for `Err`.

**Parâmetros**
- `msg`: Mensagem de erro personalizada

**Exemplo**
```python
ok(42).expect("应该成功")        # 42
err("error").expect("应该成功")  # 抛出 UnwrapError("应该成功: error")
```

### Métodos de encadeamento

#### `map(f: Callable[[T], U]) -> Result[U, E]`
Aplica uma função ao valor de sucesso, mantendo o tipo de erro inalterado.

**Parâmetros**
- `f`: Função que recebe o valor de sucesso e retorna um novo valor

**Retorno**
- `Ok(f(value))` - Se for `Ok`
- `Err(error)` - Se for `Err` (sem operação)

**Exemplo**
```python
ok(42).map(str)         # Ok("42")
err("error").map(str)   # Err("error")
```

#### `map_err(f: Callable[[E], F]) -> Result[T, F]`
Aplica uma função ao valor de erro, mantendo o tipo de sucesso inalterado.

**Parâmetros**
- `f`: Função que recebe o valor de erro e retorna um novo valor de erro

**Retorno**
- `Ok(value)` - Se for `Ok` (sem operação)
- `Err(f(error))` - Se for `Err`

**Exemplo**
```python
ok(42).map_err(str.upper)      # Ok(42)
err("error").map_err(str.upper) # Err("ERROR")
```

#### `and_then(f: Callable[[T], Result[U, E]]) -> Result[U, E]`
Chamada encadeada que passa o valor de sucesso para uma função que retorna `Result`.

**Parâmetros**
- `f`: Função que recebe o valor de sucesso e retorna um novo `Result`

**Retorno**
- `f(value)` - Se for `Ok`
- `Err(error)` - Se for `Err` (curto-circuito, não chama `f`)

**Exemplo**
```python
def double(x: int) -> Result[int, str]:
    return ok(x * 2)

ok(42).and_then(double)        # Ok(84)
err("error").and_then(double)  # Err("error")
```

#### `try_and_then(f: Callable[[T], U]) -> Result[U, Exception | E]`
Encadeamento seguro que envolve em um `Result` uma função que não retorna `Result`.

**Parâmetros**
- `f`: Função que recebe o valor de sucesso e pode lançar uma exceção

**Retorno**
- `Ok(f(value))` - Se for `Ok` e a função obtiver sucesso
- `Err(exception)` - Se for `Ok` e a função lançar uma exceção
- `Err(error)` - Se for `Err` (sem operação)

**Exemplo**
```python
def risky_divide(x: int) -> float:
    return 100 / x

ok(2).try_and_then(risky_divide)      # Ok(50.0)
ok(0).try_and_then(risky_divide)      # Err(ZeroDivisionError(...))
err("error").try_and_then(risky_divide) # Err("error")
```

#### `or_else(f: Callable[[E], Result[T, F]]) -> Result[T, F]`
Recuperação de erro, chamando uma função com o valor de erro para tentar recuperar.

**Parâmetros**
- `f`: Função que recebe o valor de erro e retorna um novo `Result`

**Retorno**
- `Ok(value)` - Se for `Ok` (sem operação)
- `f(error)` - Se for `Err`

**Exemplo**
```python
def recover(error: str) -> Result[int, str]:
    return ok(0)

ok(42).or_else(recover)        # Ok(42)
err("error").or_else(recover)  # Ok(0)
```

#### `inspect(func: Callable[[T | E], Any]) -> Result[T, E]`
Executa uma função de efeito colateral e retorna a própria instância; útil para depuração e registro de logs.

**Parâmetros**
- `func`: Função que executa um efeito colateral sobre o valor

**Retorno**
- A instância original de `Result`

**Exemplo**
```python
# 对成功值执行副作用
ok(42).inspect(print)  # 打印 42，返回 Ok(42)

# 对错误值执行副作用  
err("error").inspect(print)  # 打印 "error"，返回 Err("error")
```

### Classe de exceção

#### `UnwrapError`
Exceção lançada ao chamar `unwrap()` ou `unwrap_err()` em um estado inválido.

**Herança**
- `RuntimeError`

---

### Licença

Este projeto é de código aberto sob a MIT License.
