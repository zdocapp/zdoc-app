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

# Formatage de code Go

## 1 Description des fonctionnalités
* Formatage de la section `import` : divisée en 3 parties, par défaut `bibliothèque standard`, `bibliothèques tierces`, `bibliothèques propres au projet`
* Formatage des commentaires sur une seule ligne : si `//contenu du commentaire`, ajusté en `//{espace}contenu du commentaire`
* Par défaut, formate uniquement les fichiers modifiés dans le dépôt git du projet
* Prend en charge la conversion des commentaires de copyright multilignes en format monoligne (désactivé par défaut)
* Simplification du code, réécriture et correction (remplacement des méthodes obsolètes par les nouvelles méthodes recommandées)
* Complétion automatique des clés dans les expressions d'affectation de `struct`
* Ajout de lignes vides, suppression des lignes vides superflues

Pour la section `import` :
> 1. Vous pouvez utiliser l'option `-mi` pour contrôler si plusieurs sections `import` doivent être fusionnées en une seule (non par défaut).  
> 2. Les chemins `import` commentés participent au regroupement et au tri selon leur chemin réel.   
> 3. Les commentaires qui ne sont pas sur la dernière ligne restent liés au chemin `import` situé juste en dessous.  
> 4. Les commentaires sur la dernière ligne sont placés en haut de la section `import`.  
> 5. N'utilisez pas de chemins relatifs (tels que `./` et `../`) pour les chemins `import`.

Les répertoires `testdata` et `vendor` dans le répertoire courant et les sous-répertoires sont ignorés.  
Si nécessaire, vous pouvez entrer dans ces répertoires et y exécuter la commande.  

<details><summary><i>Example 1：Compléter les clés de struct</i></summary>

``` diff
- u2 := User{"hello", 12}
+ u2 := User{Name: "hello", Age: 12}
```
</details>

<details><summary><i>Example 2：Formatage des commentaires</i></summary>

```diff
- //User 注释内容
+ // User 注释内容
type User struct{
```
</details>

<details><summary><i>Example 3：Simplifier et réécrire le code</i></summary>

1. Simplifier la logique des boucles :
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

2. Simplifier la logique conditionnelle :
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

3. Utiliser `strings.Contains` pour remplacer `strings.Count` et `strings.Index`
```diff
- strings.Count(s, "a") == 0
+ !strings.Contains(s, "a")

- strings.Count(s, "a") > 0
+ strings.Contains(s, "a")

- strings.Count(s, "a") != 0
+ strings.Contains(s, "a")
```
`bytes.Count` suit les mêmes règles que `strings.Count`.

```diff
- strings.Index(s, "a") == -1
+ !strings.Contains(s, "a")

- strings.Index(s, "a") != -1
+ strings.Contains(s, "a")
```
`bytes.Index` suit les mêmes règles que `strings.Index`.

4. Comparaison de chaînes :

Utiliser `bytes.Equal` pour remplacer `bytes.Compare` :
```diff
- bytes.Compare(s,a) == 0
+ bytes.Equal(s, a)

- bytes.Compare(s,a) != 0
+ !bytes.Equal(s, a)
```

Utiliser `==` pour remplacer `strings.Compare` :
```diff
- strings.Compare("abc","a") == 0
+ "abc" == "a"

- strings.Compare("abc","a") != 0
+ "abc" != "a"
```

5. Incrémenter de 1, décrémenter de 1 :
```diff
- i += 1
+ i++

- i -= 1
+ i--
```

6. `time.Since` et `time.Until`
`time.Since` remplace `time.Now().Sub` :
```diff
- time.Now().Sub( t1 )
+ time.Since( t1 )
```

`time.Until` remplace `t.Sub( time.Now() )` :
```diff
- t1.Sub( time.Now() )
+ time.Until( t1 )
```

7. channel :
```diff
- _ = <-chan
+ <-done
```

8. map :
```diff
- x, _ := someMap["key"]
+ x := someMap["key"]
```

9. fmt :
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

10. raw string :
```diff
- regexp.Compile("\\A(\\w+) profile: total \\d+\\n\\z")
+ regexp.Compile(`\A(\w+) profile: total \d+\n\z`)
```

11. sort :
```diff
- sort.Sort(sort.StringSlice(x))
+ sort.Strings(x)
```

12. Remplacer `os.IsExist`, etc. par `errors.Is`
```diff
- os.IsExist(err)
+ errors.Is(err, fs.ErrExist)

- os.IsNotExist(err)
+ errors.Is(err, fs.ErrNotExist)

- os.IsPermission(err)
+ errors.Is(err, fs.ErrPermission)
```
Ajouté le : 2025-09-02 v0.7.0


13. Remplacer les méthodes `append` par des méthodes `slice`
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

14. Simplifier `if else` en `min`/`max`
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

<details><summary><i>Example 4：Réécrire le code selon des règles d'expressions</i></summary>
Utilisez `-rr=false` pour désactiver les règles intégrées par défaut.

1. Remplacer les appels de fonctions obsolètes de `ioutil` :

```diff
import (
-	"io/ioutil"
+	"io
)

- buf, err := ioutil.ReadAll(f)
+ buf, err := io.ReadAll(f)
```
</details>

<details><summary><i>Example 5：Supprimer les lignes vides superflues</i></summary>

1. Supprimer les lignes vides superflues au début et à la fin d'un `struct` :
```diff
type userfn91 struct{
-				
	name string
-				
}
```

2. Supprimer les lignes vides superflues au début et à la fin d'une `func` :
``` diff
fn1() {
-				
	println("hello")
-				
}

```

3. Réduire une `func` vide à une seule ligne :
```diff
- fn1() {
- }
+ fn1() {}
```
</details>

<details><summary><i>Example 6：Ajouter des lignes vides</i></summary>
L'ajout de lignes vides aux endroits appropriés améliore la lisibilité du code.

1. Ajouter des sauts de ligne avant et après les champs documentés d'un `struct` :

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

2. Ajouter des sauts de ligne avant et après les méthodes documentées d'une `interface` :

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

3. Ajouter des lignes vides entre plusieurs définitions :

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

4. Globalement, ajouter des lignes vides entre des définitions de types différents :

```diff
var a="hello"
var b="world" // after b
+				
const c01="say"
+ 				
var a0 = "a0"
```

</details>


<details><summary><i>Example 7：Formatage Array / Slice</i></summary>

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

## 2 Installation / Mise à jour
```bash
export GO111MODULE=on
go env GOPROXY=https://goproxy.cn,direct

go install github.com/fsgo/go_fmt/cmd/gorgeous@latest
```
Après la mise à niveau de la version de Go, veuillez réinstaller/mettre à jour `gorgeous` avec la dernière version de Go.  
Version minimale de Go : go1.26

## 3 Utilisation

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
### 3.1 Formater les fichiers `.go` modifiés dans un projet `git`
```bash
$ gorgeous
```

### 3.2 Formater tous les fichiers `.go` du répertoire courant
```bash
$ gorgeous ./...
```

### 3.3 Formater un fichier `.go` spécifique
```bash
$ gorgeous abc.go
```

### 3.4 Lire le code depuis STDIN et l'afficher sur STDOUT
```bash
$ cat code.go|gorgeous stdin
```

## 4 git hooks
Formater automatiquement ou vérifier que le formatage est effectué lors de l'exécution des commandes git.

### 4.1 Ajouter des hooks globaux avec bin-auto-switcher
[bin-auto-switcher](https://github.com/fsgo/bin-auto-switcher) permet d'ajouter facilement des hooks pré- et post-exécution à n'importe quelle commande.

1. Installer la commande de remplacement git (après installation, l'exécution des commandes git exécutera en réalité cette commande et les hooks configurés) :  
    `go install github.com/fsgo/bin-auto-switcher/git@latest`
2. Modifier le fichier de configuration `~/.config/bas/git.toml`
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

### 4.2 Utiliser les hooks git

Modifiez le fichier `.git/hooks/pre-commit` du projet et ajoutez la commande `gorgeous`.

```bash
# 检查是否格式化
echo -e '\n gorgeous -d \n' >> $(git rev-parse --git-dir)/hooks/pre-commit

chmod 777 $(git rev-parse --git-dir)/hooks/pre-commit

# 或者：自动格式化
echo -e '\n gorgeous \n git add . \n' >> $(git rev-parse --git-dir)/hooks/pre-commit
```

Vous pouvez également les configurer comme hooks globaux :
> Cette méthode désactivera les hooks propres au projet.  
> Si un projet possède ses propres hooks, ne configurez pas de hooks globaux mais configurez-les par projet.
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
1. Installer en tant que goformat :
```bash
go install github.com/fsgo/go_fmt/cmd/goformat@latest
```
2. Configurez `Go: Format Tool` sur "goformat" :
```
  "go.formatTool": "goformat"
```

### 6.2 Run on Save
1. Installez d'abord l'extension [Run on Save](https://marketplace.visualstudio.com/items?itemName=pucelle.run-on-save) <img src="https://github.com/pucelle/vscode-run-on-save/raw/master/images/logo.png" width="20px"/>

2. Configurez l'extension pour exécuter la commande de formatage lors de l'enregistrement des fichiers :
```json
  "runOnSave.commands": [
    {
        "match": "\\.go$",
        "command": "cd ${fileDirname} && gorgeous -rr ${fileBasename}",
        "runIn":"terminal"
    }
 ]
```
3. Configurez `Go: Format Tool` sur "default" :
```
  "go.formatTool": "default"
```
