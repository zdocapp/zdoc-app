# nacos-tpl

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/jiqinga/nacos-tpl) | 
[English](https://zdoc.app/en/jiqinga/nacos-tpl) | 
[Español](https://zdoc.app/es/jiqinga/nacos-tpl) | 
[français](https://zdoc.app/fr/jiqinga/nacos-tpl) | 
[日本語](https://zdoc.app/ja/jiqinga/nacos-tpl) | 
[한국어](https://zdoc.app/ko/jiqinga/nacos-tpl) | 
[Português](https://zdoc.app/pt/jiqinga/nacos-tpl) | 
[Русский](https://zdoc.app/ru/jiqinga/nacos-tpl) | 
[中文](https://zdoc.app/zh/jiqinga/nacos-tpl)


Une CLI pour la mise en modèle et l'importation de configurations Nacos. Fonctionnalités actuellement prises en charge :
- Découverte/fusion de configurations (utilisateur/projet/explicite) et surcharge partielle par variables d'environnement
- Rendu `render` (Tera + compatible avec la syntaxe `${VAR}`)
- Sortie directe d'un seul fichier via `--stdout` + `--print`, ou sortie vers un répertoire via `-o`
- `init` (entrée répertoire/zip) avec remplacement basé sur des règles et génération de `variables.example.yaml`
- Flux de base pour `apply` (publication OpenAPI) et `package` (empaquetage zip)
- `diff-remote` (comparaison distante `same`/`changed`/`added` + diff unifié optionnel)

<p align="center">
  <img src="https://count.getloli.com/get/@jiqinga.nacos-tpl?theme=rule34" alt="Visitors">
</p>

## Installation et téléchargement (GitHub Release) 📦

Vous pouvez télécharger directement les binaires précompilés pour chaque plateforme depuis la page [Release](https://github.com/jiqinga/nacos-tpl/releases) :


Exemple d'installation rapide :
nacos-tpl-v0.1.0-x86_64-pc-windows-msvc.zip
```bash
# Linux (glibc)
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu.tar.gz
mkdir -p ~/bin 
tar -C /tmp/ -xzf nacos-tpl.tar.gz
mv /tmp/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl ~/bin
chmod +x ~/bin/nacos-tpl && export PATH=~/bin:$PATH
nacos-tpl --help

# Linux (musl 静态, x86_64) —— 更便于分发
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-unknown-linux-musl.tar.gz
mkdir -p ~/bin 
tar -C /tmp/ -xzf nacos-tpl.tar.gz
mv /tmp/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl ~/bin
chmod +x ~/bin/nacos-tpl && export PATH=~/bin:$PATH
nacos-tpl --help

# macOS（ aarch64 或 x86_64）
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-apple-darwin.tar.gz
sudo tar -C /tmp/ -xzf nacos-tpl.tar.gz
sudo mv  nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl /usr/local/bin
sudo chmod +x /usr/local/bin/nacos-tpl
nacos-tpl --help
```


### Compiler depuis les sources (optionnel) 🛠️

```bash
cargo build --release
# 生成的二进制：target/release/nacos-tpl
```



## Build & Run
```
cargo run -- render -t examples/template -v examples/vars.yaml --print app.yaml --stdout

# 将单文件渲染到指定路径 📄➡️📁
cargo run -- render -t examples/template -v examples/vars.yaml --print app.yaml --output-file build/app.yaml

# 按 dataId 渲染单个文件（模板目录需包含 manifest.yaml）🆔
cargo run -- render -t template -v variables.yaml --print-id app.yaml --stdout
cargo run -- render -t template -v variables.yaml --print-id app.yaml --group DEFAULT_GROUP --output-file build/app.yaml
# 若缺少 manifest.yaml，则 print-id 回退到文件 YAML 头部（--- dataId/group ---）📜

# 通过通配符选择子集（目录输出）🗂️
cargo run -- render -t template -v variables.yaml -o build/dev --include "**/*.yml,**/*.properties" --exclude "**/test/**"

# 目录渲染后写出 manifest.yaml（供后续按 dataId 选择）📝
cargo run -- render -t template -v variables.yaml -o build/dev --write-manifest

# diff-remote：对比本地与远端（文本级）🔍
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --json --report dist/diff-report.json
# JSON 报告包含 overall 计数、按组汇总（groups）以及按组的 changed/added 明细（groups_detail）

# diff-remote 支持 include/exclude 过滤器 🔎
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --include "**/*.yml" --exclude "**/test/**"

# 展示统一 diff 的变更项 📘
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 5

# 仅输出变更/新增（省略汇总）📝
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --only-changed

# 仅输出新增项 ➕
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --only-added

# 按组列出清单 📂
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --grouped

# 初始化（目录或 zip 输入）🧭
cargo run -- init -i examples/export_dir -o template/ -r mapping.rules.yaml
cargo run -- init -i export.zip -o template/ -r mapping.rules.yaml

# 规则（JSON/YAML/properties 路径替换 + properties 正则）📐
# 匹配示例（YAML）：
# - when:
#     ext: yaml
#     path_glob: "**/application*.yml"
#   replace:
#     spring.datasource.url: "${DB_URL}"
# 匹配示例（properties + 正则）：
# - when:
#     ext: properties
#   replace:
#     kafka.bootstrap.servers: "${KAFKA_BOOTSTRAP}"
#   regex_replace:
#     - pattern: "(?i)password=([^;&\n]+)"
#       to: "password=${DB_PASS}"
# JSON 也支持 regex_replace（整体文本层面）：
# - when:
#     ext: json
#   regex_replace:
#     - pattern: "(?i)\"password\"\s*:\s*\"[^\"]+\""
#       to: "\"password\": \"${DB_PASS}\""
# 掩码关键字（可在 rules 顶层配置 mask_keywords）命中时，示例变量值将写为 ******
# 说明：示例变量会自动生成；带敏感关键词（PASSWORD/SECRET/TOKEN/AK/SK/KEY）的变量将被掩码为 ******。

# 打包为 zip（控制台导入）📦
cargo run -- package -t template/ -v examples/vars.yaml -o dist/dev.zip

# 通过 OpenAPI 执行发布（重试/超时/并发 + JSON 报告）🚀
cargo run -- apply -d build/dev -s http://127.0.0.1:8848 -n public \
  --skip-unchanged --retries 3 --timeout-ms 10000 --concurrency 5 \
  --json --report dist/apply-report.json --report-mode overwrite --fail-on-error
  # 追加或时间戳模式：
  # --report dist/apply-report.json --report-mode append
  # --report dist/apply-report.json --report-mode timestamp
  # 使用 --dry-run 仅计算变更、不实际发布 🧪
  # 示例：nacos-tpl apply ... --dry-run

# 非 JSON 输出：显示按组汇总与失败清单 📊

# 校验（严格模式 + 必填）✅
cargo run -- validate -t template/ -v variables.dev.yaml --strict -r mapping.rules.yaml

# 校验并生成 JSON 报告 🧾
cargo run -- validate -t template/ -v variables.dev.yaml --json --report dist/validate-report.json
```

## Style de diff et coloration syntaxique 🌈
- Diff unifié (par défaut : supprimé=rouge, ajouté=vert, inchangé=gris) :
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed`
- Comparaison côte à côte (side-by-side : gauche=distant, droite=local, tous deux colorés) :
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed --diff-style side-by-side`
- Contrôler le contexte : `--context 5` (par défaut 3)
- Pour afficher uniquement la liste (sans montrer les différences) : `--no-show-changed`

Astuce : `-s` prend en charge les adresses sans protocole (comme `127.0.0.1:8848`), en les complétant automatiquement en `http://...` ; l'outil se connecte automatiquement pour obtenir un `accessToken` et l'ajoute aux requêtes suivantes. 🔐

## Fichier de règles Validate (`-r`/`--rules`) 🧭
`--rules` sert à déclarer les clés qui « doivent être explicitement fournies dans les variables », aidant à contrôler les champs obligatoires avant le rendu (en complément de `--strict`).

Exemple de `rules.yaml` :
```yaml
required:
  - DB_HOST
  - DB_PORT
  - REDIS_URL
  - SPRING_PROFILES_ACTIVE
```

Comment les noms de clés de variables sont générés (règle d'aplatissement) :
- Concaténer le chemin hiérarchique YAML avec des tirets bas et convertir en majuscules : `db.host` -> `DB_HOST`, `spring.profiles.active` -> `SPRING_PROFILES_ACTIVE`.
- Les tableaux sont convertis en chaînes JSON pour le stockage, le nom de clé restant généré selon la règle ci-dessus.
- Les variables d'environnement portant le même nom (en majuscules) remplacent les clés homonymes dans le fichier de variables. ✅

Commandes courantes :
- Validation de base + règles : `cargo run -- validate -t ./templates -v ./vars/dev.yaml -r ./rules.yaml`
- Validation stricte + rapport JSON : `cargo run -- validate -t ./templates -v ./vars/prod.yaml -r ./rules.yaml --strict --json --report ./build/validate_report.json`

## Foire aux questions (FAQ) ❓
- Pourquoi `diff-remote` renvoie-t-il 403 ?
  - Le plus souvent à cause de l'absence d'`accessToken`. Cet outil se connecte d'abord pour obtenir un jeton et l'ajoute automatiquement aux requêtes. Veuillez vérifier que `-u/-p` sont corrects, ou fournir `token` dans la configuration.
- Pourquoi n'affiche-t-il que « same/changed/added » sans montrer le contenu modifié ?
  - L'affichage des différences est activé par défaut (`--show-changed`). Pour le désactiver, ajoutez `--no-show-changed`. Vous pouvez aussi utiliser `--diff-style side-by-side` pour passer à la comparaison côte à côte.
- Affichage des couleurs anormal ?
  - Certains terminaux nécessitent d'activer la prise en charge ANSI ; ou les couleurs sont supprimées par le terminal lors de la redirection des journaux. L'ajout de `--no-color` pourra être envisagé (dans une future version).
- Erreur de paramètre lors de l'exécution de `--help` ?
  - Corrigé ; `Cli::parse()` est désormais géré nativement par clap, et `--help/--version` quittent normalement avec le code 0. ✅

Consultez les documents de conception et de planification dans le répertoire `plan/`. 📂

## Exemple minimal exécutable (Démarrage rapide local) 🚀

Les exemples suivants utilisent les modèles et fichiers de variables d'exemple du dépôt, avec des sorties et journaux en chinois :

1) Rendre vers un répertoire (et générer `manifest.yaml`)
```
cargo run -- render -t examples/template -v examples/vars.yaml -o build/dev --write-manifest
```

2) Rendre un seul fichier vers la sortie standard (sélection par chemin relatif)
```
cargo run -- render -t examples/template -v examples/vars.yaml --print DEFAULT_GROUP/app.yaml --stdout
```

3) Validation stricte (échoue s'il reste des espaces réservés)
```
cargo run -- validate -t examples/template -v examples/vars.yaml --strict
```

4) Empaqueter en archive zip importable (incluant `manifest.yaml`)
```
cargo run -- package -t examples/template -v examples/vars.yaml -o dist/dev.zip
```

5) Comparaison distante (nécessite une instance Nacos locale/distante disponible)
```
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 3
```

6) Publier vers le serveur distant (nécessite une instance Nacos et un espace de noms valides)
```
cargo run -- apply -s http://127.0.0.1:8848 -n public -d build/dev \
  --skip-unchanged --retries 3 --concurrency 5 --timeout-ms 10000 \
  --normalize-lf --max-bytes 1048576 \
  --json --report dist/apply-report.json
```

Conseils :
- Tolérance aux pannes multi-serveurs : `--server` prend en charge plusieurs adresses séparées par des virgules avec bascule automatique en tourniquet. 🧩
- Codes de sortie : paramètre=1, rendu/validation=2, E/S/analyse=3, réseau/authentification=4. 🧭
- Entièrement en chinois : les journaux, erreurs et sorties non-JSON sont formulés en chinois. 🈶️
- Options de qualité : `--normalize-lf` unifie les fins de ligne, `--max-bytes` limite la taille de chaque élément (en octets). 📏
- Enrichissement du rapport : `--include-md5` inclut `localMd5` et `sizeBytes` dans les entrées du rapport JSON. 🧮


## Variables d'environnement (priorité de surcharge) 🔧
- Chaîne de priorité : ligne de commande > variables d'environnement (cette section) > configuration du projet > configuration utilisateur > valeurs par défaut intégrées
- Variables courantes :
  - `NACOS_TPL_PROFILE` : nom du profil actif (remplace `active_profile` dans la configuration).
  - `NACOS_TPL_SERVER` : adresse d'un serveur unique, par exemple `http://127.0.0.1:8848`.
  - `NACOS_TPL_SERVERS` : plusieurs adresses de serveurs séparées par des virgules pour la tolérance aux pannes, par exemple `https://a,https://b`.
  - `NACOS_TPL_NAMESPACE` : identifiant d'espace de noms (tenant).
  - `NACOS_TPL_USERNAME` / `NACOS_TPL_PASSWORD` : nom d'utilisateur/mot de passe de connexion (utilisés pour obtenir `accessToken`).
  - `NACOS_TPL_ACCESS_KEY` / `NACOS_TPL_SECRET_KEY` / `NACOS_TPL_TOKEN` : jeu d'identifiants optionnel (selon les capacités du serveur).
  - `NACOS_TPL_TIMEOUT_MS` : délai d'expiration des requêtes en millisecondes.
  - `NACOS_TPL_TLS_INSECURE` : `true|false` indiquant s'il faut ignorer la vérification TLS.
  - `NACOS_TPL_TLS_CA_CERT` : chemin vers un certificat CA personnalisé.
  - `NACOS_TPL_RENDER_VARIABLES_FILE` : chemin par défaut du fichier de variables pour `render`.
  - `NACOS_TPL_RENDER_STDOUT` : sortie par défaut vers stdout lors du rendu d'un seul fichier (`true|false`).
  - `NACOS_TPL_INIT_EXAMPLE_FILE` : nom du fichier de variables d'exemple généré par `init`.

## Règles locales de filtrage de téléversement/comparaison (`.metadata.yml`) 🧩
- Emplacement : racine du répertoire de sortie rendu (par exemple `build/dev/.metadata.yml`).
- Portée : `apply` et `diff-remote` réutilisent le même module de « filtrage de téléversement », appliquant la même logique de sélection au même ensemble de fichiers.
- Structure de base (exemple) :

```
metadata:
  - dataId: application-nocprodrun.yml
    group: euoap
    type: yaml        # 可选，供 apply 作为类型提示；未指定时按扩展名推断
    tenant: public    # 可选，仅用于辅助推断命名空间
    desc: "某环境专用配置"  # 可选，仅用于说明
```

- Comportement :
  - Si `.metadata.yml` est détecté et contient une liste `metadata`, seules les entrées `(group, dataId)` qui y figurent sont traitées (liste blanche). ✅
  - Les fichiers de contrôle sont toujours ignorés : `.metadata.yml/.yaml`, `manifest.yml/.yaml`. 🚫
  - En plus de suivre cette liste blanche, `diff-remote` peut superposer `--include/--exclude` pour un filtrage secondaire (glob relatif au répertoire). 🎯
