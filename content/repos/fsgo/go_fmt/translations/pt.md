<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/fsgo/go_fmt) | 
[English](https://zdoc.app/en/fsgo/go_fmt) | 
[Español](https://zdoc.app/es/fsgo/go_fmt) | 
[français](https://zdoc.app/fr/fsgo/go_fmt) | 
[日本語](https://zdoc.app/ja/fsgo/go_fmt) | 
[한국어](https://zdoc.app/ko/fsgo/go_fmt) | 
[Português](https://zdoc.app/pt/fsgo/go_fmt) | 
[Русский](https://zdoc.app/ru/fsgo/go_fmt) | 
[中文](https://zdoc.app/zh/fsgo/go_fmt)

# Formatação de código Go

## 1 Descrição de recursos
* Formatação da seção `import`: dividida em 3 partes, por padrão `biblioteca padrão`, `bibliotecas de terceiros`, `bibliotecas próprias do projeto`
* Formatação de comentários de linha única: se for `//conteúdo do comentário`, ajusta para `//{espaço}conteúdo do comentário`
* Por padrão, formata apenas os arquivos modificados no repositório git do projeto
* Suporta converter comentários de copyright multilinha para formato de linha única (desativado por padrão)
* Simplificar código, reescrever e corrigir (substituir métodos obsoletos pelos novos métodos recomendados)
* Preenchimento automático de chaves em expressões de atribuição de `struct`
* Adicionar linhas em branco, remover linhas em branco desnecessárias

Para a seção `import`:
> 1. Você pode usar o parâmetro `-mi` para controlar se várias seções `import` devem ser mescladas em uma só (por padrão, não).  
> 2. Para caminhos `import` comentados, eles participarão do agrupamento e da ordenação de acordo com seu caminho real.   
> 3. Comentários que não estejam na última linha permanecerão vinculados ao caminho `import` imediatamente abaixo deles.  
> 4. Comentários na última linha serão colocados no início da seção `import`.  
> 5. Não use caminhos relativos (como `./` e `../`) nos caminhos `import`.

Os diretórios `testdata` e `vendor` no diretório atual e nos subdiretórios serão ignorados.  
Se necessário, você pode entrar nesses diretórios e executar o comando lá.  

<details><summary><i>Example 1：Preencher chaves de struct</i></summary>

``` diff
- u2 := User{"hello", 12}
+ u2 := User{Name: "hello", Age: 12}
```
</details>

<details><summary><i>Example 2：Formatação de comentários</i></summary>

```diff
- //User 注释内容
+ // User 注释内容
type User struct{
```
</details>

<details><summary><i>Example 3：Simplificar e reescrever código</i></summary>

1. Simplificar lógica de laços:
```diff
- s[a:len(s)]
+ s[a:]

- for x, _ = range v {...}
+ for x = range v {...}

- for _ = range v {...}
+ for range v {...}

- for {
+ for ok{
-   if !ok {
-     break
-   }
   // do something
 }
```

2. Simplificar lógica condicional:
```diff
- if b == true {
+ if b { 

- if b == false {
+ if !b {

- if b != true {
+ if !b {

- if b != false {
+ if b {

- for b == true {
+ for b {

- _ = 1 == index
+ _ = index == 1

- _ = 1 < index
+ _ = index > 1

 func ok() bool {
- 	if a > b {
- 		return true
- 	}else{
- 		return false
+ 	return a > b
} 

func ok() bool {
- 	if a > b {
- 		return true
- 	return false
+ 	return a > b
} 

- if val!=nil && len(val)!=0 {
+ if len(val)!=0 {
   // do something
}

```

3. Usar `strings.Contains` para substituir `strings.Count` e `strings.Index`
```diff
- strings.Count(s, "a") == 0
+ !strings.Contains(s, "a")

- strings.Count(s, "a") > 0
+ strings.Contains(s, "a")

- strings.Count(s, "a") != 0
+ strings.Contains(s, "a")
```
`bytes.Count` segue as mesmas regras que `strings.Count`.

```diff
- strings.Index(s, "a") == -1
+ !strings.Contains(s, "a")

- strings.Index(s, "a") != -1
+ strings.Contains(s, "a")
```
`bytes.Index` segue as mesmas regras que `strings.Index`.

4. Comparação de strings:

Usar `bytes.Equal` para substituir `bytes.Compare`:
```diff
- bytes.Compare(s,a) == 0
+ bytes.Equal(s, a)

- bytes.Compare(s,a) != 0
+ !bytes.Equal(s, a)
```

Usar `==` para substituir `strings.Compare`:
```diff
- strings.Compare("abc","a") == 0
+ "abc" == "a"

- strings.Compare("abc","a") != 0
+ "abc" != "a"
```

5. Incremento de 1, decremento de 1:
```diff
- i += 1
+ i++

- i -= 1
+ i--
```

6. `time.Since` e `time.Until`
`time.Since` substitui `time.Now().Sub`:
```diff
- time.Now().Sub( t1 )
+ time.Since( t1 )
```

`time.Until` substitui `t.Sub( time.Now() )`:
```diff
- t1.Sub( time.Now() )
+ time.Until( t1 )
```

7. channel:
```diff
- _ = <-chan
+ <-done
```

8. map:
```diff
- x, _ := someMap["key"]
+ x := someMap["key"]
```

9. fmt:
```diff
- fmt.Errorf("hello")
+ errors.New("hello")

- fmt.Printf("abc")
+ fmt.Print("abc")

- log.Printf("abc")
+ log.Print("abc")

- _ = errors.New(fmt.Sprintf("hello"))
+ _ = errors.New("hello")

- _ = errors.New(fmt.Sprintf("hello %s", "world"))
+ _ = fmt.Errorf("hello %s", "world")

- bf.Write([]byte(fmt.Sprintf("hello %d", 1)))
+ fmt.Fprintf(bf,"hello %d",1)

- fmt.Sprintf("%d",123)  // 性能  1
+ strconv.Atoi(123)      // 性能  3

- fmt.Sprintf("%v",123)
+ strconv.Atoi(123)   

- fmt.Sprintf("%d",int32Num)
+ strconv.FormatInt(int64(int32Num), 10)

- fmt.Sprintf("%d",uint32Num)
+ strconv.FormatUint(uint64(uint32Num), 10)
```

10. raw string:
```diff
- regexp.Compile("\\A(\\w+) profile: total \\d+\\n\\z")
+ regexp.Compile(`\A(\w+) profile: total \d+\n\z`)
```

11. sort:
```diff
- sort.Sort(sort.StringSlice(x))
+ sort.Strings(x)
```

12. Substituir `os.IsExist` etc. pelo uso de `errors.Is`
```diff
- os.IsExist(err)
+ errors.Is(err, fs.ErrExist)

- os.IsNotExist(err)
+ errors.Is(err, fs.ErrNotExist)

- os.IsPermission(err)
+ errors.Is(err, fs.ErrPermission)
```
Adicionado em: 2025-09-02 v0.7.0


13. Substituir métodos `append` por métodos de `slice`
```diff
- append([]T(nil), a...)
+ slices.Clone(a)

- append([]byte(nil), b...)
+ bytes.Clone(b)

- x[:len(x):len(x)]
+ slices.Clip(x)

- append(slices.Clip(a), b...) 
+ slices.Concat(a, b)
```

14. Simplificar `if else` para `min`/`max`
```diff
- if a < b { return a }else{ return b }
+ return min(a, b)

- if a < b { return b }else{ return a }
+ return max(a, b)

- if a > b { return a }else{ return b }
+ return max(a, b)

- if a > b { return b }else{ return a }
+ return min(a, b)

```

</details>

<details><summary><i>Example 4：Reescrever código com base em regras de expressão</i></summary>
Use `-rr=false` para desativar as regras integradas por padrão.

1. Substituir chamadas de função obsoletas de `ioutil`:

```diff
import (
-	"io/ioutil"
+	"io
)

- buf, err := ioutil.ReadAll(f)
+ buf, err := io.ReadAll(f)
```
</details>

<details><summary><i>Example 5：Remover linhas em branco desnecessárias</i></summary>

1. Remover linhas em branco desnecessárias no início e no fim dentro de um `struct`:
```diff
type userfn91 struct{
-				
	name string
-				
}
```

2. Remover linhas em branco desnecessárias no início e no fim dentro de uma `func`:
``` diff
fn1() {
-				
	println("hello")
-				
}

```

3. Transformar `func` vazia em uma linha:
```diff
- fn1() {
- }
+ fn1() {}
```
</details>

<details><summary><i>Example 6：Adicionar linhas em branco</i></summary>
Adicionar linhas em branco nos lugares apropriados aumenta a legibilidade do código.

1. Adicionar quebras de linha antes e depois de campos documentados em um `struct`:

```diff
type User1 struct {
-				
	// on Name
	Name string
+				
	// on Age
	Age int
+				
	Grade int
	Class int

	Address string // 前面有空行，会保持
}
```

2. Adicionar quebras de linha antes e depois de métodos documentados em uma `interface`:

```diff
type Group1 interface {
-				
	// Register 注册延迟函数
	Register(fn func())
+				
	Add()
+				
	// on Delete
	Delete()
+				
	Fn1()

	Fn2() // 前面有空行，会保持
-				
}
```

3. Adicionar linhas em branco entre múltiplas definições:

```diff
type (
	User1 struct {
		name string
	}
+				
	User1 struct {
-				
		name string
	}
)
```

4. Globalmente, adicionar linhas em branco entre definições de tipos diferentes:

```diff
var a="hello"
var b="world" // after b
+				
const c01="say"
+ 				
var a0 = "a0"
```

</details>


<details><summary><i>Example 7：Formatação de Array / Slice</i></summary>

```diff
- var _ = []int{
-	1, 2, 
-	3, 4, 5}
// 当代码是如上这种 3 行格式的时候（这 3 行内不能有注释），会格式化为下面这样。
// 上面第一行是 2 个元素，所以按照每行 2 个元素格式化对齐。

+	var _ = []int{
+	 1, 2,
+	 3, 4,
+	 5,
+	 }
```
</details>

## 2 Instalação / Atualização
```bash
export GO111MODULE=on
go env GOPROXY=https://goproxy.cn,direct

go install github.com/fsgo/go_fmt/cmd/gorgeous@latest
```
Após atualizar a versão do Go, reinstale/atualize o `gorgeous` com a versão mais recente do Go.  
Versão mínima do Go: go1.26

## 3 Uso

### 3.0 help
> gorgeous -help

```bash
usage: gorgeous [flags] [path ...]
  -d	display diffs instead of rewriting files
  -df string
    	display diffs format, support: text, json (default "text")
  -e	enable extra rules (default true)
  -ig string
    	import groups sort rule,
    	stc: Go Standard package, Third Party package, Current package
    	sct: Go Standard package, Current package, Third Party package
    	 (default "stc")
  -local string
    	current package path, will put imports beginning with this string as 3rd-party packages.
    	by default, it will got from 'go.mod' file.
    	 (default "auto")
  -mi
    	merge imports into one section.
    	with env 'GORGEOUS_MI=false' to set default value as false (default true)
  -r value
    	rewrite rule (e.g., 'a[b:len(a)] -> a[b:]')
    	or a file path for rewrite rules (like -rr)

  -rr
    	rewrite with build in rules:
    	a[b:len(a)] -> a[b:]
    	interface{} -> any                    // go1.18
    	io/#ioutil.NopCloser -> io.NopCloser  // go1.16
    	io/#ioutil.ReadAll   -> io.ReadAll    // go1.16
    	io/#ioutil.ReadFile  -> os.ReadFile   // go1.16
    	io/#ioutil.TempFile  -> os.CreateTemp // go1.16
    	io/#ioutil.TempDir   -> os.MkdirTemp  // go1.16
    	io/#ioutil.WriteFile -> os.WriteFile  // go1.16
    	io/#ioutil.Discard   -> io.Discard    // go1.16
    	x[:len(x):len(x)]         -> slices.Clip(x)          // go1.21
        append(s[:i], s[j:]...)   -> slices.Delete(s, i, j)  // go1.21
        append([]byte(nil), b...) -> bytes.Clone(b)          // go1.21

    	with env 'GORGEOUS_RR=false' to set default value as false
    	 (default true)
  -s	simplify code (default true)
  -slcr
    	multiline copyright to single-line
    	with env 'GORGEOUS_SLCR=true' to set default value as true (default true)
  -trace
    	show trace messages
  -w	write result to (source) file instead of stdout (default true)
```
### 3.1 Formatar arquivos `.go` modificados em um projeto `git`
```bash
$ gorgeous
```

### 3.2 Formatar todos os arquivos `.go` no diretório atual
```bash
$ gorgeous ./...
```

### 3.3 Formatar um arquivo `.go` específico
```bash
$ gorgeous abc.go
```

### 3.4 Ler código do STDIN e imprimir no STDOUT
```bash
$ cat code.go|gorgeous stdin
```

## 4 git hooks
Formatar automaticamente ou verificar se a formatação foi concluída ao executar comandos git.

### 4.1 Adicionar Hooks globais usando bin-auto-switcher
[bin-auto-switcher](https://github.com/fsgo/bin-auto-switcher) facilita a adição de Hooks pré e pós-execução para qualquer comando.

1. Instale o comando substituto do git (após a instalação, ao executar comandos git, este comando será executado de fato junto com os Hooks configurados):  
    `go install github.com/fsgo/bin-auto-switcher/git@latest`
2. Edite o arquivo de configuração `~/.config/bas/git.toml`
```toml
[[Rules]]
Cmd = "/usr/local/bin/git" # 替换为实际 git 命令的地址

[[Rules.Pre]]
Match = "^add\\s"  # 在执行 git add 命令前执行
Trace = true       # 打印日志
#Cond  = ["in_dir /home/work/goapps"]
Cond  = ["go_module"]
Cmd   = "gorgeous"

# 在 go.mod 文件所在目录下执行 gorgeous 命令
#Cmd  = "inner:find-exec"
#Args  = ["-name","go.mod","-dir_not","testdata","gorgeous"]
```

### 4.2 Usar git hooks

Edite o arquivo `.git/hooks/pre-commit` do projeto e adicione o comando `gorgeous`.

```bash
# 检查是否格式化
echo -e '\n gorgeous -d \n' >> $(git rev-parse --git-dir)/hooks/pre-commit

chmod 777 $(git rev-parse --git-dir)/hooks/pre-commit

# 或者：自动格式化
echo -e '\n gorgeous \n git add . \n' >> $(git rev-parse --git-dir)/hooks/pre-commit
```

Também pode ser configurado em Hooks globais:
> Esse método desativará os hooks próprios do projeto.  
> Se o projeto tiver seus próprios hooks, não configure globalmente; configure em cada projeto individualmente.
```bash
mkdir -p ~/.git_config/hooks/
git config --global core.hooksPath ~/.git_config/hooks/

echo -e '\n gorgeous -d\n' >>  ~/.git_config/hooks/pre-commit
chmod 777 ~/.git_config/hooks/pre-commit
```

## 5 GitHub Actions
```yml
- name: Set up Go
  uses: actions/setup-go@v4
  with:
    go-version: 1.27

- name: gorgeous style check 
  # gorgeous 添加 “-d” 参数后，只检查代码风格，不重写文件，会在终端输出需要格式化的文件信息，退出码为非 0
  run: go install github.com/fsgo/go_fmt/cmd/gorgeous@latest && gorgeous -d ./...
```

## 6 Visual Studio Code

### 6.1 As goformat
1. Instalar como goformat:
```bash
go install github.com/fsgo/go_fmt/cmd/goformat@latest
```
2. Configure `Go: Format Tool` como "goformat":
```
  "go.formatTool": "goformat"
```

### 6.2 Run on Save
1. Primeiro instale o plugin [Run on Save](https://marketplace.visualstudio.com/items?itemName=pucelle.run-on-save) <img src="https://github.com/pucelle/vscode-run-on-save/raw/master/images/logo.png" width="20px"/>

2. Configure o plugin para executar o comando de formatação ao salvar arquivos:
```json
  "runOnSave.commands": [
    {
        "match": "\\.go$",
        "command": "cd ${fileDirname} && gorgeous -rr ${fileBasename}",
        "runIn":"terminal"
    }
 ]
```
3. Configure `Go: Format Tool` como "default":
```
  "go.formatTool": "default"
```
