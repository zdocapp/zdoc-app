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

# Go 코드 포맷팅

## 1 기능 설명
* `import` 섹션 포맷팅: 3단으로 구분되며 기본 순서는 `표준 라이브러리`, `서드파티 라이브러리`, `프로젝트 자체 라이브러리`입니다
* 한 줄 주석 포맷팅: `//주석 내용`인 경우 `//{공백}주석 내용`으로 조정합니다
* 기본적으로 git 프로젝트 저장소에서 수정된 파일만 포맷팅합니다
* 여러 줄의 copyright 주석을 한 줄 형식으로 변환하는 기능 지원(기본적으로는 조정하지 않음)
* 코드 단순화, 재작성 및 수정(더 이상 사용되지 않는 메서드를 권장되는 새 메서드로 교체)
* `struct` 할당 표현식에서 key 자동 완성
* 빈 줄 추가, 불필요한 빈 줄 제거

`import` 섹션의 경우:
> 1. `-mi` 매개변수를 사용하여 여러 `import` 섹션을 하나로 병합할지 제어할 수 있습니다(기본값은 아니요).  
> 2. 주석 처리된 `import` 경로는 실제 경로에 따라 그룹화 및 정렬에 참여합니다.   
> 3. 마지막 줄이 아닌 주석의 위치는 바로 아래에 있는 `import` 경로와 묶여 유지됩니다.  
> 4. 마지막 줄의 주석은 `import`의 맨 위에 배치됩니다.  
> 5. `import` 경로에는 상대 경로(`./` 및 `../` 등)를 사용하지 마세요.

현재 디렉터리 및 하위 디렉터리 아래의 `testdata` 및 `vendor` 디렉터리는 무시됩니다.  
필요한 경우 해당 디렉터리로 이동하여 이 명령을 실행할 수 있습니다.  

<details><summary><i>Example 1：struct key 보완</i></summary>

``` diff
- u2 := User{"hello", 12}
+ u2 := User{Name: "hello", Age: 12}
```
</details>

<details><summary><i>Example 2：주석 포맷팅</i></summary>

```diff
- //User 注释内容
+ // User 注释内容
type User struct{
```
</details>

<details><summary><i>Example 3：코드 단순화 및 재작성</i></summary>

1. 반복문 로직 단순화:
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

2. 조건문 로직 단순화:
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

3. `strings.Contains`를 사용하여 `strings.Count` 및 `strings.Index` 대체
```diff
- strings.Count(s, "a") == 0
+ !strings.Contains(s, "a")

- strings.Count(s, "a") > 0
+ strings.Contains(s, "a")

- strings.Count(s, "a") != 0
+ strings.Contains(s, "a")
```
`bytes.Count`는 `strings.Count`와 동일한 규칙을 따릅니다.

```diff
- strings.Index(s, "a") == -1
+ !strings.Contains(s, "a")

- strings.Index(s, "a") != -1
+ strings.Contains(s, "a")
```
`bytes.Index`는 `strings.Index`와 동일한 규칙을 따릅니다.

4. 문자열 비교:

`bytes.Equal`을 사용하여 `bytes.Compare` 대체:
```diff
- bytes.Compare(s,a) == 0
+ bytes.Equal(s, a)

- bytes.Compare(s,a) != 0
+ !bytes.Equal(s, a)
```

`==`를 사용하여 `strings.Compare` 대체:
```diff
- strings.Compare("abc","a") == 0
+ "abc" == "a"

- strings.Compare("abc","a") != 0
+ "abc" != "a"
```

5. 1 증가, 1 감소:
```diff
- i += 1
+ i++

- i -= 1
+ i--
```

6. `time.Since` 및 `time.Until`
`time.Since`로 `time.Now().Sub` 대체:
```diff
- time.Now().Sub( t1 )
+ time.Since( t1 )
```

`time.Until`로 `t.Sub( time.Now() )` 대체:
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

12. `os.IsExist` 등을 `errors.Is` 사용으로 대체
```diff
- os.IsExist(err)
+ errors.Is(err, fs.ErrExist)

- os.IsNotExist(err)
+ errors.Is(err, fs.ErrNotExist)

- os.IsPermission(err)
+ errors.Is(err, fs.ErrPermission)
```
추가일: 2025-09-02 v0.7.0


13. `append` 메서드를 `slice` 메서드로 대체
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

14. `if else`를 `min`/`max`로 단순화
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

<details><summary><i>Example 4：표현식 규칙 기반 코드 재작성</i></summary>
`-rr=false`를 사용하면 기본 내장 규칙이 적용되지 않도록 할 수 있습니다.

1. 더 이상 사용되지 않는 `ioutil` 함수 호출 대체:

```diff
import (
-	"io/ioutil"
+	"io
)

- buf, err := ioutil.ReadAll(f)
+ buf, err := io.ReadAll(f)
```
</details>

<details><summary><i>Example 5：불필요한 빈 줄 제거</i></summary>

1. `struct` 내부 앞뒤의 불필요한 빈 줄 제거:
```diff
type userfn91 struct{
-				
	name string
-				
}
```

2. `func` 내부 앞뒤의 불필요한 빈 줄 제거:
``` diff
fn1() {
-				
	println("hello")
-				
}

```

3. 빈 `func`를 한 줄로 변경:
```diff
- fn1() {
- }
+ fn1() {}
```
</details>

<details><summary><i>Example 6：빈 줄 추가</i></summary>
적절한 위치에 빈 줄을 추가하면 코드의 가독성이 높아집니다.

1. `struct`에서 문서화가 있는 필드 앞뒤에 줄 바꿈 추가:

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

2. `interface`에서 문서화가 있는 메서드 앞뒤에 줄 바꿈 추가:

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

3. 여러 정의 사이에 빈 줄 추가:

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

4. 전역에서 서로 다른 타입 정의 사이에 빈 줄 추가:

```diff
var a="hello"
var b="world" // after b
+				
const c01="say"
+ 				
var a0 = "a0"
```

</details>


<details><summary><i>Example 7：Array / Slice 포맷팅</i></summary>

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

## 2 설치 / 업데이트
```bash
export GO111MODULE=on
go env GOPROXY=https://goproxy.cn,direct

go install github.com/fsgo/go_fmt/cmd/gorgeous@latest
```
Go 버전을 업그레이드한 후에는 최신 버전의 Go로 `gorgeous`를 다시 설치/업데이트하세요.  
최소 Go 버전: go1.26

## 3 사용법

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
### 3.1 `git` 프로젝트에서 수정된 `.go` 파일 포맷팅
```bash
$ gorgeous
```

### 3.2 현재 디렉터리의 모든 `.go` 파일 포맷팅
```bash
$ gorgeous ./...
```

### 3.3 지정한 `.go` 파일 포맷팅
```bash
$ gorgeous abc.go
```

### 3.4 STDIN에서 코드를 읽어 STDOUT으로 출력
```bash
$ cat code.go|gorgeous stdin
```

## 4 git hooks
git 명령을 실행할 때 자동으로 포맷팅하거나 포맷팅 완료 여부를 확인합니다.

### 4.1 bin-auto-switcher를 사용하여 전역 Hooks 추가
[bin-auto-switcher](https://github.com/fsgo/bin-auto-switcher)를 사용하면 임의의 명령에 사전 및 사후 Hooks를 손쉽게 추가할 수 있습니다.

1. git 대체 명령 설치(설치 후 git 명령을 실행하면 실제로 이 명령이 실행되며 구성된 Hooks가 함께 실행됩니다):  
    `go install github.com/fsgo/bin-auto-switcher/git@latest`
2. 설정 파일 `~/.config/bas/git.toml` 편집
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

### 4.2 git hooks 사용

프로젝트의 `.git/hooks/pre-commit` 파일을 편집하여 `gorgeous` 명령을 추가합니다.

```bash
# 检查是否格式化
echo -e '\n gorgeous -d \n' >> $(git rev-parse --git-dir)/hooks/pre-commit

chmod 777 $(git rev-parse --git-dir)/hooks/pre-commit

# 或者：自动格式化
echo -e '\n gorgeous \n git add . \n' >> $(git rev-parse --git-dir)/hooks/pre-commit
```

전역 Hooks로도 설정할 수 있습니다:
> 이 방법을 사용하면 프로젝트 자체의 hooks가 비활성화됩니다.  
> 프로젝트에 자체 hooks가 있는 경우 전역으로 설정하지 말고 개별 프로젝트에 설정하세요.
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
1. goformat으로 설치:
```bash
go install github.com/fsgo/go_fmt/cmd/goformat@latest
```
2. `Go: Format Tool`을 "goformat"으로 설정:
```
  "go.formatTool": "goformat"
```

### 6.2 Run on Save
1. 먼저 플러그인 [Run on Save](https://marketplace.visualstudio.com/items?itemName=pucelle.run-on-save) 설치 <img src="https://github.com/pucelle/vscode-run-on-save/raw/master/images/logo.png" width="20px"/>

2. 파일을 저장할 때 포맷팅 명령을 실행하도록 플러그인 설정:
```json
  "runOnSave.commands": [
    {
        "match": "\\.go$",
        "command": "cd ${fileDirname} && gorgeous -rr ${fileBasename}",
        "runIn":"terminal"
    }
 ]
```
3. `Go: Format Tool`을 "default"로 설정:
```
  "go.formatTool": "default"
```
