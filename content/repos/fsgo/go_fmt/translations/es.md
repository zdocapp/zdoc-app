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

# Formateo de código Go

## 1 Descripción de funciones
* Formateo de la sección `import`: dividida en 3 secciones, por defecto `biblioteca estándar`, `bibliotecas de terceros` y `bibliotecas propias del proyecto`
* Formateo de comentarios de una sola línea: si es `//contenido del comentario`, se ajusta a `//{espacio}contenido del comentario`
* Por defecto, solo formatea los archivos modificados en el repositorio git del proyecto
* Admite convertir comentarios de copyright multilínea en formato de una sola línea (desactivado por defecto)
* Simplificar código, reescribir y corregir (reemplazar métodos obsoletos por los nuevos métodos recomendados)
* Completar automáticamente las claves en expresiones de asignación de `struct`
* Añadir líneas en blanco y eliminar líneas en blanco innecesarias

Para la sección `import`:
> 1. Puede usar el parámetro `-mi` para controlar si se fusionan múltiples secciones `import` en una sola (por defecto no).  
> 2. Las rutas `import` comentadas participarán en la agrupación y ordenación según su ruta real.   
> 3. Los comentarios que no estén en la última línea quedarán vinculados a la ruta `import` inmediatamente inferior.  
> 4. Los comentarios en la última línea se colocarán al principio de la sección `import`.  
> 5. No utilice rutas relativas (como `./` y `../`) en las rutas `import`.

Ignorará los directorios `testdata` y `vendor` en el directorio actual y en los subdirectorios.  
Si es necesario, puede entrar en esos directorios y ejecutar el comando allí.  

<details><summary><i>Example 1：Completar claves de struct</i></summary>

``` diff
- u2 := User{"hello", 12}
+ u2 := User{Name: "hello", Age: 12}
```
</details>

<details><summary><i>Example 2：Formateo de comentarios</i></summary>

```diff
- //User 注释内容
+ // User 注释内容
type User struct{
```
</details>

<details><summary><i>Example 3：Simplificar y reescribir código</i></summary>

1. Simplificar lógica de bucles:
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

3. Usar `strings.Contains` para reemplazar `strings.Count` y `strings.Index`
```diff
- strings.Count(s, "a") == 0
+ !strings.Contains(s, "a")

- strings.Count(s, "a") > 0
+ strings.Contains(s, "a")

- strings.Count(s, "a") != 0
+ strings.Contains(s, "a")
```
`bytes.Count` sigue las mismas reglas que `strings.Count`.

```diff
- strings.Index(s, "a") == -1
+ !strings.Contains(s, "a")

- strings.Index(s, "a") != -1
+ strings.Contains(s, "a")
```
`bytes.Index` sigue las mismas reglas que `strings.Index`.

4. Comparación de cadenas:

Usar `bytes.Equal` para reemplazar `bytes.Compare`:
```diff
- bytes.Compare(s,a) == 0
+ bytes.Equal(s, a)

- bytes.Compare(s,a) != 0
+ !bytes.Equal(s, a)
```

Usar `==` para reemplazar `strings.Compare`:
```diff
- strings.Compare("abc","a") == 0
+ "abc" == "a"

- strings.Compare("abc","a") != 0
+ "abc" != "a"
```

5. Incremento en 1, decremento en 1:
```diff
- i += 1
+ i++

- i -= 1
+ i--
```

6. `time.Since` y `time.Until`
`time.Since` reemplaza a `time.Now().Sub`:
```diff
- time.Now().Sub( t1 )
+ time.Since( t1 )
```

`time.Until` reemplaza a `t.Sub( time.Now() )`:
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

12. Reemplazar `os.IsExist` etc. con `errors.Is`
```diff
- os.IsExist(err)
+ errors.Is(err, fs.ErrExist)

- os.IsNotExist(err)
+ errors.Is(err, fs.ErrNotExist)

- os.IsPermission(err)
+ errors.Is(err, fs.ErrPermission)
```
Añadido el: 2025-09-02 v0.7.0


13. Reemplazar métodos `append` por métodos de `slice`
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

14. Simplificar `if else` a `min`/`max`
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

<details><summary><i>Example 4：Reescribir código basado en reglas de expresiones</i></summary>
Use `-rr=false` para desactivar las reglas integradas por defecto.

1. Reemplazar llamadas a funciones obsoletas de `ioutil`:

```diff
import (
-	"io/ioutil"
+	"io
)

- buf, err := ioutil.ReadAll(f)
+ buf, err := io.ReadAll(f)
```
</details>

<details><summary><i>Example 5：Eliminar líneas en blanco innecesarias</i></summary>

1. Eliminar líneas en blanco innecesarias al principio y al final dentro de un `struct`:
```diff
type userfn91 struct{
-				
	name string
-				
}
```

2. Eliminar líneas en blanco innecesarias al principio y al final dentro de una `func`:
``` diff
fn1() {
-				
	println("hello")
-				
}

```

3. Convertir `func` vacía en una sola línea:
```diff
- fn1() {
- }
+ fn1() {}
```
</details>

<details><summary><i>Example 6：Añadir líneas en blanco</i></summary>
Añadir líneas en blanco en los lugares adecuados mejora la legibilidad del código.

1. Añadir saltos de línea antes y después de los campos documentados en un `struct`:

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

2. Añadir saltos de línea antes y después de los métodos documentados en una `interface`:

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

3. Añadir líneas en blanco entre múltiples definiciones:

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

4. Globalmente, añadir líneas en blanco entre definiciones de diferentes tipos:

```diff
var a="hello"
var b="world" // after b
+				
const c01="say"
+ 				
var a0 = "a0"
```

</details>


<details><summary><i>Example 7：Formateo de Array / Slice</i></summary>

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

## 2 Instalación / Actualización
```bash
export GO111MODULE=on
go env GOPROXY=https://goproxy.cn,direct

go install github.com/fsgo/go_fmt/cmd/gorgeous@latest
```
Después de actualizar la versión de Go, reinstale o actualice `gorgeous` con la versión más reciente de Go.  
Versión mínima de Go: go1.26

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
### 3.1 Formatear archivos `.go` modificados en un proyecto `git`
```bash
$ gorgeous
```

### 3.2 Formatear todos los archivos `.go` en el directorio actual
```bash
$ gorgeous ./...
```

### 3.3 Formatear un archivo `.go` específico
```bash
$ gorgeous abc.go
```

### 3.4 Leer código desde STDIN y mostrarlo en STDOUT
```bash
$ cat code.go|gorgeous stdin
```

## 4 git hooks
Formatea automáticamente o comprueba si el formateo ya se ha realizado al ejecutar comandos de git.

### 4.1 Añadir Hooks globales usando bin-auto-switcher
[bin-auto-switcher](https://github.com/fsgo/bin-auto-switcher) permite añadir fácilmente Hooks previos y posteriores a cualquier comando.

1. Instalar el comando de reemplazo de git (después de la instalación, al ejecutar comandos git, en realidad se ejecutará este comando y los Hooks configurados):  
    `go install github.com/fsgo/bin-auto-switcher/git@latest`
2. Editar el archivo de configuración `~/.config/bas/git.toml`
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

Edite el archivo `.git/hooks/pre-commit` del proyecto y añada el comando `gorgeous`.

```bash
# 检查是否格式化
echo -e '\n gorgeous -d \n' >> $(git rev-parse --git-dir)/hooks/pre-commit

chmod 777 $(git rev-parse --git-dir)/hooks/pre-commit

# 或者：自动格式化
echo -e '\n gorgeous \n git add . \n' >> $(git rev-parse --git-dir)/hooks/pre-commit
```

También puede configurarlo en los Hooks globales:
> Este método desactivará los hooks propios del proyecto.  
> Si el proyecto tiene sus propios hooks, no lo configure globalmente; configúrelo en cada proyecto individual.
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
1. Primero instale el plugin [Run on Save](https://marketplace.visualstudio.com/items?itemName=pucelle.run-on-save) <img src="https://github.com/pucelle/vscode-run-on-save/raw/master/images/logo.png" width="20px"/>

2. Configure el plugin para ejecutar el comando de formateo al guardar archivos:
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
