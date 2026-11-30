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

# Go コードフォーマット

## 1 機能説明
* `import` 部分のフォーマット：3つのセクションに分割され、デフォルトでは `標準ライブラリ`、`サードパーティライブラリ`、`プロジェクト自身のライブラリ` の順になります
* 単一行コメントのフォーマット：`//コメント内容` の場合、`//{スペース}コメント内容` に調整します
* デフォルトでは、git リポジトリ内で変更されたファイルのみをフォーマットします
* 複数行の copyright コメントを単一行形式に変換する機能をサポート（デフォルトでは調整しません）
* コードの簡略化、書き換え・修正（非推奨メソッドを推奨される新しいメソッドに置換）
* `struct` 代入式のキーを自動補完
* 空行の追加、不要な空行の削除

`import` 部分について：
> 1. `-mi` パラメータを使用して、複数の `import` セクションを1つに統合するかどうかを制御できます（デフォルトはいいえ）。  
> 2. コメントアウトされた `import` パスは、実際のパスに従ってグループ化およびソートされます。   
> 3. 最終行以外のコメントは、そのすぐ下にある `import` パスと結合されたままになります。  
> 4. 最終行のコメントは `import` の先頭に配置されます。  
> 5. `import` パスには相対パス（`./` や `../` など）を使用しないでください。

カレントディレクトリおよびサブディレクトリ配下の `testdata` と `vendor` ディレクトリは無視されます。  
必要に応じて、該当ディレクトリに入ってからコマンドを実行できます。  

<details><summary><i>Example 1：struct キーの補完</i></summary>

``` diff
- u2 := User{"hello", 12}
+ u2 := User{Name: "hello", Age: 12}
```
</details>

<details><summary><i>Example 2：コメントのフォーマット</i></summary>

```diff
- //User 注释内容
+ // User 注释内容
type User struct{
```
</details>

<details><summary><i>Example 3：コードの簡略化・書き換え</i></summary>

1. ループ処理の簡略化：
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

2. 条件分岐ロジックの簡略化：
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

3. `strings.Contains` を使用して `strings.Count` および `strings.Index` を置換
```diff
- strings.Count(s, "a") == 0
+ !strings.Contains(s, "a")

- strings.Count(s, "a") > 0
+ strings.Contains(s, "a")

- strings.Count(s, "a") != 0
+ strings.Contains(s, "a")
```
`bytes.Count` も `strings.Count` と同じルールを持ちます。

```diff
- strings.Index(s, "a") == -1
+ !strings.Contains(s, "a")

- strings.Index(s, "a") != -1
+ strings.Contains(s, "a")
```
`bytes.Index` も `strings.Index` と同じルールを持ちます。

4. 文字列の比較：

`bytes.Equal` を使用して `bytes.Compare` を置換：
```diff
- bytes.Compare(s,a) == 0
+ bytes.Equal(s, a)

- bytes.Compare(s,a) != 0
+ !bytes.Equal(s, a)
```

`==` を使用して `strings.Compare` を置換：
```diff
- strings.Compare("abc","a") == 0
+ "abc" == "a"

- strings.Compare("abc","a") != 0
+ "abc" != "a"
```

5. 1 ずつインクリメント、1 ずつデクリメント：
```diff
- i += 1
+ i++

- i -= 1
+ i--
```

6. `time.Since` と `time.Until`
`time.Since` で `time.Now().Sub` を置換：
```diff
- time.Now().Sub( t1 )
+ time.Since( t1 )
```

`time.Until` で `t.Sub( time.Now() )` を置換：
```diff
- t1.Sub( time.Now() )
+ time.Until( t1 )
```

7. channel：
```diff
- _ = <-chan
+ <-done
```

8. map：
```diff
- x, _ := someMap["key"]
+ x := someMap["key"]
```

9. fmt：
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

10. raw string：
```diff
- regexp.Compile("\\A(\\w+) profile: total \\d+\\n\\z")
+ regexp.Compile(`\A(\w+) profile: total \d+\n\z`)
```

11. sort：
```diff
- sort.Sort(sort.StringSlice(x))
+ sort.Strings(x)
```

12. `os.IsExist` などを `errors.Is` の使用に置換
```diff
- os.IsExist(err)
+ errors.Is(err, fs.ErrExist)

- os.IsNotExist(err)
+ errors.Is(err, fs.ErrNotExist)

- os.IsPermission(err)
+ errors.Is(err, fs.ErrPermission)
```
追加日：2025-09-02 v0.7.0


13. `append` メソッドを `slice` 内のメソッドに置換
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

14. `if else` を `min`/`max` に簡略化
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

<details><summary><i>Example 4：式ルールに基づくコードの書き換え</i></summary>
`-rr=false` を使用すると、デフォルトの組み込みルールを無効にできます。

1. 非推奨の `ioutil` 関数呼び出しを置換：

```diff
import (
-	"io/ioutil"
+	"io
)

- buf, err := ioutil.ReadAll(f)
+ buf, err := io.ReadAll(f)
```
</details>

<details><summary><i>Example 5：不要な空行の削除</i></summary>

1. `struct` 内部の前後の不要な空行を削除：
```diff
type userfn91 struct{
-				
	name string
-				
}
```

2. `func` 内部の前後の不要な空行を削除：
``` diff
fn1() {
-				
	println("hello")
-				
}

```

3. 空の `func` を1行に変換：
```diff
- fn1() {
- }
+ fn1() {}
```
</details>

<details><summary><i>Example 6：空行の追加</i></summary>
適切な位置に空行を追加することで、コードの可読性が向上します。

1. `struct` のドキュメント付きフィールドの前後に改行を追加：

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

2. `interface` のドキュメント付きメソッドの前後に改行を追加：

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

3. 複数の定義間に空行を追加：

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

4. グローバルな異なる型の定義間に空行を追加：

```diff
var a="hello"
var b="world" // after b
+				
const c01="say"
+ 				
var a0 = "a0"
```

</details>


<details><summary><i>Example 7：Array / Slice フォーマット</i></summary>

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

## 2 インストール / 更新
```bash
export GO111MODULE=on
go env GOPROXY=https://goproxy.cn,direct

go install github.com/fsgo/go_fmt/cmd/gorgeous@latest
```
Go のバージョンをアップグレードした後は、最新バージョンの Go で `gorgeous` を再インストール/更新してください。  
最低 Go バージョン：go1.26

## 3 使用方法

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
### 3.1 `git` プロジェクト内の変更された `.go` ファイルをフォーマット
```bash
$ gorgeous
```

### 3.2 カレントディレクトリのすべての `.go` ファイルをフォーマット
```bash
$ gorgeous ./...
```

### 3.3 指定した `.go` ファイルをフォーマット
```bash
$ gorgeous abc.go
```

### 3.4 STDIN からコードを読み込み STDOUT に出力
```bash
$ cat code.go|gorgeous stdin
```

## 4 git hooks
git コマンド実行時に自動でフォーマット、またはフォーマット済みかをチェックします。

### 4.1 bin-auto-switcher を使用してグローバル Hooks を追加
[bin-auto-switcher](https://github.com/fsgo/bin-auto-switcher) を使用すると、任意のコマンドに事前および事後 Hooks を簡単に追加できます。

1. git 置換コマンドをインストール（インストール後、git コマンドを実行すると実際にはこのコマンドが実行され、設定された Hooks が実行されます）：  
    `go install github.com/fsgo/bin-auto-switcher/git@latest`
2. 設定ファイル `~/.config/bas/git.toml` を編集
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

### 4.2 git hooks の使用

プロジェクトの `.git/hooks/pre-commit` ファイルを編集し、`gorgeous` コマンドを追加します。

```bash
# 检查是否格式化
echo -e '\n gorgeous -d \n' >> $(git rev-parse --git-dir)/hooks/pre-commit

chmod 777 $(git rev-parse --git-dir)/hooks/pre-commit

# 或者：自动格式化
echo -e '\n gorgeous \n git add . \n' >> $(git rev-parse --git-dir)/hooks/pre-commit
```

グローバル Hooks として設定することもできます：
> この方法ではプロジェクト独自の hooks が無効になります。  
> プロジェクトに独自の hooks がある場合は、グローバルに設定せず、個別のプロジェクトに設定してください。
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
1. goformat としてインストール：
```bash
go install github.com/fsgo/go_fmt/cmd/goformat@latest
```
2. `Go: Format Tool` を "goformat" に設定：
```
  "go.formatTool": "goformat"
```

### 6.2 Run on Save
1. まずプラグイン [Run on Save](https://marketplace.visualstudio.com/items?itemName=pucelle.run-on-save) をインストール <img src="https://github.com/pucelle/vscode-run-on-save/raw/master/images/logo.png" width="20px"/>

2. ファイルを保存する際にフォーマットコマンドを実行するようプラグインを設定：
```json
  "runOnSave.commands": [
    {
        "match": "\\.go$",
        "command": "cd ${fileDirname} && gorgeous -rr ${fileBasename}",
        "runIn":"terminal"
    }
 ]
```
3. `Go: Format Tool` を "default" に設定：
```
  "go.formatTool": "default"
```
