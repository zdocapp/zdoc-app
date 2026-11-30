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

# Форматирование кода Go

## 1 Описание функций
* Форматирование секции `import`: разделена на 3 части, по умолчанию в порядке `стандартная библиотека`, `сторонние библиотеки`, `собственные библиотеки проекта`
* Форматирование однострочных комментариев: `//текст комментария` преобразуется в `//{пробел}текст комментария`
* По умолчанию форматируются только измененные файлы в git-репозитории проекта
* Поддержка преобразования многострочных комментариев copyright в однострочный формат (по умолчанию отключено)
* Упрощение кода, переписывание и исправление (замена устаревших методов рекомендуемыми новыми методами)
* Автоматическое дополнение ключей в выражениях присваивания `struct`
* Добавление пустых строк, удаление лишних пустых строк

Для секции `import`:
> 1. Можно использовать параметр `-mi` для управления объединением нескольких секций `import` в одну (по умолчанию нет).  
> 2. Закомментированные пути `import` участвуют в группировке и сортировке согласно их фактическому пути.   
> 3. Комментарии не на последней строке остаются привязанными к следующему сразу за ними пути `import`.  
> 4. Комментарии на последней строке помещаются в начало секции `import`.  
> 5. Не используйте относительные пути (такие как `./` и `../`) в путях `import`.

Каталоги `testdata` и `vendor` в текущем каталоге и подкаталогах игнорируются.  
При необходимости можно перейти в соответствующий каталог и выполнить команду там.  

<details><summary><i>Example 1：Дополнение ключей struct</i></summary>

``` diff
- u2 := User{"hello", 12}
+ u2 := User{Name: "hello", Age: 12}
```
</details>

<details><summary><i>Example 2：Форматирование комментариев</i></summary>

```diff
- //User 注释内容
+ // User 注释内容
type User struct{
```
</details>

<details><summary><i>Example 3：Упрощение и переписывание кода</i></summary>

1. Упрощение логики циклов:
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

2. Упрощение условной логики:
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

3. Замена `strings.Count` и `strings.Index` на `strings.Contains`
```diff
- strings.Count(s, "a") == 0
+ !strings.Contains(s, "a")

- strings.Count(s, "a") > 0
+ strings.Contains(s, "a")

- strings.Count(s, "a") != 0
+ strings.Contains(s, "a")
```
`bytes.Count` следует тем же правилам, что и `strings.Count`.

```diff
- strings.Index(s, "a") == -1
+ !strings.Contains(s, "a")

- strings.Index(s, "a") != -1
+ strings.Contains(s, "a")
```
`bytes.Index` следует тем же правилам, что и `strings.Index`.

4. Сравнение строк:

Замена `bytes.Compare` на `bytes.Equal`:
```diff
- bytes.Compare(s,a) == 0
+ bytes.Equal(s, a)

- bytes.Compare(s,a) != 0
+ !bytes.Equal(s, a)
```

Замена `strings.Compare` на `==`:
```diff
- strings.Compare("abc","a") == 0
+ "abc" == "a"

- strings.Compare("abc","a") != 0
+ "abc" != "a"
```

5. Инкремент на 1, декремент на 1:
```diff
- i += 1
+ i++

- i -= 1
+ i--
```

6. `time.Since` и `time.Until`
`time.Since` заменяет `time.Now().Sub`:
```diff
- time.Now().Sub( t1 )
+ time.Since( t1 )
```

`time.Until` заменяет `t.Sub( time.Now() )`:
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

12. Замена `os.IsExist` и др. на использование `errors.Is`
```diff
- os.IsExist(err)
+ errors.Is(err, fs.ErrExist)

- os.IsNotExist(err)
+ errors.Is(err, fs.ErrNotExist)

- os.IsPermission(err)
+ errors.Is(err, fs.ErrPermission)
```
Добавлено: 2025-09-02 v0.7.0


13. Замена методов `append` на методы из `slice`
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

14. Упрощение `if else` до `min`/`max`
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

<details><summary><i>Example 4：Переписывание кода на основе правил выражений</i></summary>
С помощью `-rr=false` можно отключить встроенные правила по умолчанию.

1. Замена устаревших вызовов функций `ioutil`:

```diff
import (
-	"io/ioutil"
+	"io
)

- buf, err := ioutil.ReadAll(f)
+ buf, err := io.ReadAll(f)
```
</details>

<details><summary><i>Example 5：Удаление лишних пустых строк</i></summary>

1. Удаление лишних пустых строк в начале и в конце внутри `struct`:
```diff
type userfn91 struct{
-				
	name string
-				
}
```

2. Удаление лишних пустых строк в начале и в конце внутри `func`:
``` diff
fn1() {
-				
	println("hello")
-				
}

```

3. Преобразование пустой `func` в одну строку:
```diff
- fn1() {
- }
+ fn1() {}
```
</details>

<details><summary><i>Example 6：Добавление пустых строк</i></summary>
Добавление пустых строк в нужных местах повышает читаемость кода.

1. Добавление переносов строк до и после документированных полей `struct`:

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

2. Добавление переносов строк до и после документированных методов `interface`:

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

3. Добавление пустых строк между несколькими определениями:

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

4. Глобальное добавление пустых строк между определениями разных типов:

```diff
var a="hello"
var b="world" // after b
+				
const c01="say"
+ 				
var a0 = "a0"
```

</details>


<details><summary><i>Example 7：Форматирование Array / Slice</i></summary>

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

## 2 Установка / Обновление
```bash
export GO111MODULE=on
go env GOPROXY=https://goproxy.cn,direct

go install github.com/fsgo/go_fmt/cmd/gorgeous@latest
```
После обновления версии Go переустановите или обновите `gorgeous` с помощью последней версии Go.  
Минимальная версия Go: go1.26

## 3 Использование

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
### 3.1 Форматирование измененных `.go` файлов в `git`-проекте
```bash
$ gorgeous
```

### 3.2 Форматирование всех `.go` файлов в текущем каталоге
```bash
$ gorgeous ./...
```

### 3.3 Форматирование указанного `.go` файла
```bash
$ gorgeous abc.go
```

### 3.4 Чтение кода из STDIN и вывод в STDOUT
```bash
$ cat code.go|gorgeous stdin
```

## 4 git hooks
Автоматическое форматирование или проверка завершенности форматирования при выполнении команд git.

### 4.1 Добавление глобальных Hooks с помощью bin-auto-switcher
[bin-auto-switcher](https://github.com/fsgo/bin-auto-switcher) позволяет удобно добавлять предварительные и последующие Hooks для любой команды.

1. Установите команду замены git (после установки при выполнении команд git фактически будет запускаться эта команда и настроенные Hooks):  
    `go install github.com/fsgo/bin-auto-switcher/git@latest`
2. Отредактируйте файл конфигурации `~/.config/bas/git.toml`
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

### 4.2 Использование git hooks

Отредактируйте файл `.git/hooks/pre-commit` проекта и добавьте команду `gorgeous`.

```bash
# 检查是否格式化
echo -e '\n gorgeous -d \n' >> $(git rev-parse --git-dir)/hooks/pre-commit

chmod 777 $(git rev-parse --git-dir)/hooks/pre-commit

# 或者：自动格式化
echo -e '\n gorgeous \n git add . \n' >> $(git rev-parse --git-dir)/hooks/pre-commit
```

Также можно настроить глобальные Hooks:
> Этот способ отключит собственные hooks проекта.  
> Если у проекта есть собственные hooks, не настраивайте их глобально, а настройте для отдельного проекта.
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
1. Установите как goformat:
```bash
go install github.com/fsgo/go_fmt/cmd/goformat@latest
```
2. Настройте `Go: Format Tool`, указав "goformat":
```
  "go.formatTool": "goformat"
```

### 6.2 Run on Save
1. Сначала установите плагин [Run on Save](https://marketplace.visualstudio.com/items?itemName=pucelle.run-on-save) <img src="https://github.com/pucelle/vscode-run-on-save/raw/master/images/logo.png" width="20px"/>

2. Настройте плагин для выполнения команды форматирования при сохранении файла:
```json
  "runOnSave.commands": [
    {
        "match": "\\.go$",
        "command": "cd ${fileDirname} && gorgeous -rr ${fileBasename}",
        "runIn":"terminal"
    }
 ]
```
3. Настройте `Go: Format Tool`, указав "default":
```
  "go.formatTool": "default"
```
