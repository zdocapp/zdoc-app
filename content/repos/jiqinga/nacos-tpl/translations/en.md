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


A CLI for Nacos configuration templating and importing. Currently supported:
- Configuration discovery/merging (user/project/explicit) and partial environment variable overrides
- `render` rendering (Tera + compatible with `${VAR}` syntax)
- `--stdout` + `--print` for single-file output, or `-o` for directory output
- `init` (directory/zip input) rule-based replacement and `variables.example.yaml` generation
- Basic workflows for `apply` (OpenAPI publishing) and `package` (zip packaging)
- `diff-remote` (remote comparison `same`/`changed`/`added` + optional unified diff)

<p align="center">
  <img src="https://count.getloli.com/get/@jiqinga.nacos-tpl?theme=rule34" alt="Visitors">
</p>

## Installation & Download (GitHub Release) 📦

You can download pre-built binaries for each platform directly from the [Release](https://github.com/jiqinga/nacos-tpl/releases) page:


Quick install example:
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


### Build from Source (Optional) 🛠️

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

## Diff Style & Color Highlighting 🌈
- Unified diff (default, deleted=red, added=green, unchanged=gray):
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed`
- Side-by-side comparison (left=remote, right=local, both colored):
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed --diff-style side-by-side`
- Control context: `--context 5` (default 3)
- To print only the list (without showing differences): `--no-show-changed`

Tip: `-s` supports addresses without a protocol (such as `127.0.0.1:8848`), automatically completing them to `http://...`; the tool automatically logs in to obtain an `accessToken` and attaches it to subsequent requests. 🔐

## Validate Rules File (-r/--rules) 🧭
`--rules` is used to declare keys that "must be explicitly provided in variables", helping enforce required fields before rendering (complementing `--strict`).

Example `rules.yaml`:
```yaml
required:
  - DB_HOST
  - DB_PORT
  - REDIS_URL
  - SPRING_PROFILES_ACTIVE
```

How variable key names are generated (flattening rule):
- Join the YAML hierarchical path with underscores and convert to uppercase: `db.host` -> `DB_HOST`, `spring.profiles.active` -> `SPRING_PROFILES_ACTIVE`.
- Arrays are converted to JSON strings for storage, with key names still generated according to the rule above.
- Environment variables with the same name (uppercase) override keys of the same name in the variables file. ✅

Common commands:
- Basic validation + rules: `cargo run -- validate -t ./templates -v ./vars/dev.yaml -r ./rules.yaml`
- Strict validation + JSON report: `cargo run -- validate -t ./templates -v ./vars/prod.yaml -r ./rules.yaml --strict --json --report ./build/validate_report.json`

## FAQ ❓
- Why does `diff-remote` return 403?
  - Usually because `accessToken` is missing. This tool logs in first to obtain a token and automatically attaches it to requests. Please confirm `-u/-p` are correct, or provide `token` in the configuration.
- Why does it only show "same/changed/added" without showing the changed content?
  - Showing change diffs is enabled by default (`--show-changed`). To turn it off, add `--no-show-changed`. You can also use `--diff-style side-by-side` to switch to side-by-side comparison.
- Abnormal color display?
  - Some terminals require enabling ANSI support; or colors are stripped by the terminal when logs are redirected. Providing `--no-color` may be considered (in a future version).
- "Argument error" when running `--help`?
  - Fixed; `Cli::parse()` is now handled built-in by clap, and `--help/--version` exit cleanly with 0. ✅

See the `plan/` directory for design and planning documents. 📂

## Minimal Runnable Example (Local Quick Start) 🚀

The following examples use the repository's sample templates and variable files, with output and logs in Chinese:

1) Render to a directory (and generate `manifest.yaml`)
```
cargo run -- render -t examples/template -v examples/vars.yaml -o build/dev --write-manifest
```

2) Render a single file to stdout (selected by relative path)
```
cargo run -- render -t examples/template -v examples/vars.yaml --print DEFAULT_GROUP/app.yaml --stdout
```

3) Strict validation (fails if placeholders still remain)
```
cargo run -- validate -t examples/template -v examples/vars.yaml --strict
```

4) Package as an importable zip (including `manifest.yaml`)
```
cargo run -- package -t examples/template -v examples/vars.yaml -o dist/dev.zip
```

5) Remote diff (requires an available local/remote Nacos instance)
```
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 3
```

6) Publish to remote (requires a valid Nacos instance and namespace)
```
cargo run -- apply -s http://127.0.0.1:8848 -n public -d build/dev \
  --skip-unchanged --retries 3 --concurrency 5 --timeout-ms 10000 \
  --normalize-lf --max-bytes 1048576 \
  --json --report dist/apply-report.json
```

Tips:
- Multi-server fault tolerance: `--server` supports comma-separated addresses with automatic round-robin fallback. 🧩
- Exit codes: argument=1, render/validate=2, IO/parse=3, network/auth=4. 🧭
- Full Chinese output: logs, errors, and non-JSON outputs are all phrased in Chinese. 🈶️
- Quality options: `--normalize-lf` unifies line endings, `--max-bytes` limits individual item size (in bytes). 📏
- Report enhancements: `--include-md5` includes `localMd5` and `sizeBytes` in JSON report entries. 🧮


## Environment Variables (Override Precedence) 🔧
- Precedence chain: CLI arguments > environment variables (this section) > project config > user config > built-in defaults
- Common variables:
  - `NACOS_TPL_PROFILE`: active profile name (overrides `active_profile` in config).
  - `NACOS_TPL_SERVER`: single server address, such as `http://127.0.0.1:8848`.
  - `NACOS_TPL_SERVERS`: comma-separated multiple server addresses for fault tolerance, such as `https://a,https://b`.
  - `NACOS_TPL_NAMESPACE`: namespace (tenant) ID.
  - `NACOS_TPL_USERNAME` / `NACOS_TPL_PASSWORD`: login username/password (used to exchange for `accessToken`).
  - `NACOS_TPL_ACCESS_KEY` / `NACOS_TPL_SECRET_KEY` / `NACOS_TPL_TOKEN`: optional credential set (depending on server capabilities).
  - `NACOS_TPL_TIMEOUT_MS`: request timeout in milliseconds.
  - `NACOS_TPL_TLS_INSECURE`: `true|false` whether to skip TLS verification.
  - `NACOS_TPL_TLS_CA_CERT`: custom CA certificate path.
  - `NACOS_TPL_RENDER_VARIABLES_FILE`: default variable file path for `render`.
  - `NACOS_TPL_RENDER_STDOUT`: default single-file rendering output to stdout (`true|false`).
  - `NACOS_TPL_INIT_EXAMPLE_FILE`: filename of the example variables generated by `init`.

## Local Upload/Diff Filtering Rules (`.metadata.yml`) 🧩
- Location: root of the rendered output directory (e.g. `build/dev/.metadata.yml`).
- Scope: `apply` and `diff-remote` share the same "upload filtering" module, applying identical selection logic to the same set of files.
- Basic structure (example):

```
metadata:
  - dataId: application-nocprodrun.yml
    group: euoap
    type: yaml        # 可选，供 apply 作为类型提示；未指定时按扩展名推断
    tenant: public    # 可选，仅用于辅助推断命名空间
    desc: "某环境专用配置"  # 可选，仅用于说明
```

- Behavior:
  - If `.metadata.yml` is detected and contains a `metadata` list, only the `(group, dataId)` entries listed in it are processed (allowlist). ✅
  - Control files are always skipped: `.metadata.yml/.yaml`, `manifest.yml/.yaml`. 🚫
  - In addition to following the allowlist above, `diff-remote` can further layer `--include/--exclude` for secondary filtering (glob relative to directory). 🎯
