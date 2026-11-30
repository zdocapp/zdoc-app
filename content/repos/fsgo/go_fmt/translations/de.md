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

# Go-Code-Formatierung

## 1 Funktionsbeschreibung
* Formatierung des `import`-Abschnitts: in 3 Abschnitte unterteilt, standardmäßig in der Reihenfolge `Standardbibliothek`, `Drittanbieter-Bibliotheken`, `eigene Projektbibliotheken`
* Formatierung einzeiliger Kommentare: `//Kommentarinhalt` wird zu `//{Leerzeichen}Kommentarinhalt` angepasst
* Standardmäßig werden nur geänderte Dateien im Git-Projekt-Repository formatiert
* Unterstützt das Umwandeln mehrzeiliger Copyright-Kommentare in ein einzeiliges Format (standardmäßig deaktiviert)
* Code vereinfachen, umschreiben und korrigieren (veraltete Methoden durch empfohlene neue Methoden ersetzen)
* Automatische Vervollständigung der Keys bei `struct`-Zuweisungsausdrücken
* Leerzeilen ergänzen, überflüssige Leerzeilen entfernen

Für den `import`-Abschnitt:
> 1. Mit dem Parameter `-mi` kann gesteuert werden, ob mehrere `import`-Abschnitte zu einem zusammengefasst werden (standardmäßig nein).  
> 2. Auskommentierte `import`-Pfade werden anhand ihres tatsächlichen Pfads gruppiert und sortiert.   
> 3. Kommentare, die nicht am Zeilenende stehen, bleiben an den direkt darunterliegenden `import`-Pfad gebunden.  
> 4. Kommentare am Zeilenende werden an den Anfang des `import`-Blocks verschoben.  
> 5. Für `import`-Pfade sollten keine relativen Pfade (wie `./` und `../`) verwendet werden.

Die Verzeichnisse `testdata` und `vendor` im aktuellen Verzeichnis sowie in Unterverzeichnissen werden ignoriert.  
Bei Bedarf können Sie direkt in das jeweilige Verzeichnis wechseln und den Befehl dort ausführen.  

<details><summary><i>Example 1：struct-Keys vervollständigen</i></summary>

``` diff
- u2 := User{"hello", 12}
+ u2 := User{Name: "hello", Age: 12}
```
</details>

<details><summary><i>Example 2：Kommentarformatierung</i></summary>

```diff
- //User 注释内容
+ // User 注释内容
type User struct{
```
</details>

<details><summary><i>Example 3：Code vereinfachen und umschreiben</i></summary>

1. Schleifenlogik vereinfachen:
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

2. Bedingungslogik vereinfachen:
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

3. `strings.Contains` als Ersatz für `strings.Count` und `strings.Index` verwenden
```diff
- strings.Count(s, "a") == 0
+ !strings.Contains(s, "a")

- strings.Count(s, "a") > 0
+ strings.Contains(s, "a")

- strings.Count(s, "a") != 0
+ strings.Contains(s, "a")
```
Für `bytes.Count` gelten dieselben Regeln wie für `strings.Count`.

```diff
- strings.Index(s, "a") == -1
+ !strings.Contains(s, "a")

- strings.Index(s, "a") != -1
+ strings.Contains(s, "a")
```
Für `bytes.Index` gelten dieselben Regeln wie für `strings.Index`.

4. String-Vergleiche:

`bytes.Equal` als Ersatz für `bytes.Compare` verwenden:
```diff
- bytes.Compare(s,a) == 0
+ bytes.Equal(s, a)

- bytes.Compare(s,a) != 0
+ !bytes.Equal(s, a)
```

`==` als Ersatz für `strings.Compare` verwenden:
```diff
- strings.Compare("abc","a") == 0
+ "abc" == "a"

- strings.Compare("abc","a") != 0
+ "abc" != "a"
```

5. Inkrement um 1, Dekrement um 1:
```diff
- i += 1
+ i++

- i -= 1
+ i--
```

6. `time.Since` und `time.Until`
`time.Since` ersetzt `time.Now().Sub`:
```diff
- time.Now().Sub( t1 )
+ time.Since( t1 )
```

`time.Until` ersetzt `t.Sub( time.Now() )`:
```diff
- t1.Sub( time.Now() )
+ time.Until( t1 )
```

7. Channel:
```diff
- _ = <-chan
+ <-done
```

8. Map:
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

10. Raw String:
```diff
- regexp.Compile("\\A(\\w+) profile: total \\d+\\n\\z")
+ regexp.Compile(`\A(\w+) profile: total \d+\n\z`)
```

11. sort:
```diff
- sort.Sort(sort.StringSlice(x))
+ sort.Strings(x)
```

12. `os.IsExist` usw. durch `errors.Is` ersetzen
```diff
- os.IsExist(err)
+ errors.Is(err, fs.ErrExist)

- os.IsNotExist(err)
+ errors.Is(err, fs.ErrNotExist)

- os.IsPermission(err)
+ errors.Is(err, fs.ErrPermission)
```
Hinzugefügt am: 2025-09-02 v0.7.0


13. `append`-Methoden durch `slice`-Methoden ersetzen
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

14. `if else` zu `min`/`max` vereinfachen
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

<details><summary><i>Example 4：Code basierend auf Ausdrucksregeln umschreiben</i></summary>
Mit `-rr=false` werden die standardmäßig integrierten Regeln deaktiviert.

1. Veraltete Funktionsaufrufe von `ioutil` ersetzen:

```diff
import (
-	"io/ioutil"
+	"io
)

- buf, err := ioutil.ReadAll(f)
+ buf, err := io.ReadAll(f)
```
</details>

<details><summary><i>Example 5：Überflüssige Leerzeilen entfernen</i></summary>

1. Überflüssige Leerzeilen am Anfang und Ende innerhalb eines `struct` entfernen:
```diff
type userfn91 struct{
-				
	name string
-				
}
```

2. Überflüssige Leerzeilen am Anfang und Ende innerhalb einer `func` entfernen:
``` diff
fn1() {
-				
	println("hello")
-				
}

```

3. Leere `func` zu einer Zeile zusammenfassen:
```diff
- fn1() {
- }
+ fn1() {}
```
</details>

<details><summary><i>Example 6：Leerzeilen ergänzen</i></summary>
Das Einfügen von Leerzeilen an geeigneten Stellen verbessert die Lesbarkeit des Codes.

1. Zeilenumbrüche vor und nach dokumentierten Feldern in einem `struct` hinzufügen:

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

2. Zeilenumbrüche vor und nach dokumentierten Methoden in einem `interface` hinzufügen:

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

3. Leerzeilen zwischen mehreren Definitionen hinzufügen:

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

4. Global Leerzeilen zwischen Definitionen unterschiedlicher Typen hinzufügen:

```diff
var a="hello"
var b="world" // after b
+				
const c01="say"
+ 				
var a0 = "a0"
```

</details>


<details><summary><i>Example 7：Array- / Slice-Formatierung</i></summary>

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

## 2 Installation / Aktualisierung
```bash
export GO111MODULE=on
go env GOPROXY=https://goproxy.cn,direct

go install github.com/fsgo/go_fmt/cmd/gorgeous@latest
```
Nach einem Upgrade der Go-Version installieren/aktualisieren Sie `gorgeous` bitte erneut mit der neuesten Go-Version.  
Mindestversion von Go: go1.26

## 3 Verwendung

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
### 3.1 Geänderte `.go`-Dateien im `git`-Projekt formatieren
```bash
$ gorgeous
```

### 3.2 Alle `.go`-Dateien im aktuellen Verzeichnis formatieren
```bash
$ gorgeous ./...
```

### 3.3 Bestimmte `.go`-Datei formatieren
```bash
$ gorgeous abc.go
```

### 3.4 Code von STDIN lesen und nach STDOUT ausgeben
```bash
$ cat code.go|gorgeous stdin
```

## 4 git hooks
Automatisch formatieren oder prüfen, ob die Formatierung abgeschlossen ist, wenn git-Befehle ausgeführt werden.

### 4.1 Globale Hooks mit bin-auto-switcher hinzufügen
[bin-auto-switcher](https://github.com/fsgo/bin-auto-switcher) ermöglicht das bequeme Hinzufügen von Pre- und Post-Hooks für beliebige Befehle.

1. Git-Ersatzbefehl installieren (nach der Installation wird beim Ausführen von git-Befehlen tatsächlich dieser Befehl ausgeführt und die konfigurierten Hooks werden abgearbeitet):  
    `go install github.com/fsgo/bin-auto-switcher/git@latest`
2. Konfigurationsdatei `~/.config/bas/git.toml` bearbeiten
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

### 4.2 Git Hooks verwenden

Bearbeiten Sie die Datei `.git/hooks/pre-commit` des Projekts und fügen Sie den Befehl `gorgeous` hinzu.

```bash
# 检查是否格式化
echo -e '\n gorgeous -d \n' >> $(git rev-parse --git-dir)/hooks/pre-commit

chmod 777 $(git rev-parse --git-dir)/hooks/pre-commit

# 或者：自动格式化
echo -e '\n gorgeous \n git add . \n' >> $(git rev-parse --git-dir)/hooks/pre-commit
```

Kann auch als globale Hooks konfiguriert werden:
> Dadurch werden die projekt-eigenen Hooks deaktiviert.  
> Wenn ein Projekt eigene Hooks hat, konfigurieren Sie diese nicht global, sondern pro einzelnem Projekt.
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
1. Als goformat installieren:
```bash
go install github.com/fsgo/go_fmt/cmd/goformat@latest
```
2. Konfigurieren Sie `Go: Format Tool` auf "goformat":
```
  "go.formatTool": "goformat"
```

### 6.2 Run on Save
1. Installieren Sie zunächst das Plugin [Run on Save](https://marketplace.visualstudio.com/items?itemName=pucelle.run-on-save) <img src="https://github.com/pucelle/vscode-run-on-save/raw/master/images/logo.png" width="20px"/>

2. Konfigurieren Sie das Plugin so, dass der Formatierungsbefehl beim Speichern einer Datei ausgeführt wird:
```json
  "runOnSave.commands": [
    {
        "match": "\\.go$",
        "command": "cd ${fileDirname} && gorgeous -rr ${fileBasename}",
        "runIn":"terminal"
    }
 ]
```
3. Konfigurieren Sie `Go: Format Tool` auf "default":
```
  "go.formatTool": "default"
```
