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


Uma CLI para criação de modelos e importação de configurações do Nacos. Atualmente compatível com:
- Descoberta/mesclagem de configurações (usuário/projeto/explícita) e substituição parcial por variáveis de ambiente
- Renderização `render` (Tera + compatível com sintaxe `${VAR}`)
- Saída direta de arquivo único com `--stdout` + `--print`, ou saída para diretório com `-o`
- `init` (entrada de diretório/zip) com substituição baseada em regras e geração de `variables.example.yaml`
- Fluxos básicos para `apply` (publicação via OpenAPI) e `package` (empacotamento zip)
- `diff-remote` (comparação remota `same`/`changed`/`added` + diff unificado opcional)

<p align="center">
  <img src="https://count.getloli.com/get/@jiqinga.nacos-tpl?theme=rule34" alt="Visitors">
</p>

## Instalação e Download (GitHub Release) 📦

Você pode baixar diretamente os binários pré-compilados para cada plataforma na página [Release](https://github.com/jiqinga/nacos-tpl/releases):


Exemplo de instalação rápida:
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


### Compilar a partir do código-fonte (opcional) 🛠️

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

## Estilo de diff e destaque de cores 🌈
- Diff unificado (padrão, removido=vermelho, adicionado=verde, inalterado=cinza):
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed`
- Comparação lado a lado (side-by-side, esquerda=remoto, direita=local, ambos coloridos):
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed --diff-style side-by-side`
- Controlar contexto: `--context 5` (padrão 3)
- Para imprimir apenas a lista (sem exibir diferenças): `--no-show-changed`

Dica: `-s` aceita endereços sem protocolo (como `127.0.0.1:8848`), completando automaticamente para `http://...`; a ferramenta faz login automaticamente para obter o `accessToken` e o anexa às requisições seguintes. 🔐

## Arquivo de regras Validate (`-r`/`--rules`) 🧭
`--rules` serve para declarar chaves que "devem ser explicitamente fornecidas nas variáveis", ajudando a validar os campos obrigatórios antes da renderização (complementando `--strict`).

Exemplo de `rules.yaml`:
```yaml
required:
  - DB_HOST
  - DB_PORT
  - REDIS_URL
  - SPRING_PROFILES_ACTIVE
```

Como os nomes das chaves de variáveis são gerados (regra de achatamento):
- Junta o caminho hierárquico do YAML com sublinhados e converte para maiúsculas: `db.host` -> `DB_HOST`, `spring.profiles.active` -> `SPRING_PROFILES_ACTIVE`.
- Arrays são convertidos em strings JSON para armazenamento, mantendo o nome da chave gerado pela regra acima.
- Variáveis de ambiente com o mesmo nome (em maiúsculas) sobrescrevem as chaves correspondentes no arquivo de variáveis. ✅

Comandos comuns:
- Validação básica + regras: `cargo run -- validate -t ./templates -v ./vars/dev.yaml -r ./rules.yaml`
- Validação estrita + relatório JSON: `cargo run -- validate -t ./templates -v ./vars/prod.yaml -r ./rules.yaml --strict --json --report ./build/validate_report.json`

## Perguntas Frequentes (FAQ) ❓
- Por que `diff-remote` retorna 403?
  - Na maioria das vezes é por falta do `accessToken`. Esta ferramenta faz login primeiro para obter o token e o anexa automaticamente às requisições. Confirme se `-u/-p` estão corretos ou forneça `token` na configuração.
- Por que mostra apenas "same/changed/added", sem exibir o conteúdo alterado?
  - A exibição de diferenças está ativada por padrão (`--show-changed`). Para desativar, adicione `--no-show-changed`. Também é possível usar `--diff-style side-by-side` para alternar para comparação lado a lado.
- Exibição de cores anormal?
  - Alguns terminais exigem ativar o suporte ANSI; ou as cores são removidas pelo terminal ao redirecionar logs. Pode-se considerar oferecer `--no-color` (em versão futura).
- Erro de "parâmetro inválido" ao executar `--help`?
  - Corrigido; agora usa `Cli::parse()` tratado nativamente pelo clap, e `--help/--version` encerram normalmente com código 0. ✅

Consulte os documentos de design e planejamento no diretório `plan/`. 📂

## Exemplo mínimo executável (Início rápido local) 🚀

Os exemplos abaixo usam os modelos e arquivos de variáveis de exemplo do repositório, com saídas e logs em chinês:

1) Renderizar para um diretório (e gerar `manifest.yaml`)
```
cargo run -- render -t examples/template -v examples/vars.yaml -o build/dev --write-manifest
```

2) Renderizar um único arquivo para a saída padrão (seleção por caminho relativo)
```
cargo run -- render -t examples/template -v examples/vars.yaml --print DEFAULT_GROUP/app.yaml --stdout
```

3) Validação estrita (falha se ainda houver marcadores de posição)
```
cargo run -- validate -t examples/template -v examples/vars.yaml --strict
```

4) Empacotar como zip importável (incluindo `manifest.yaml`)
```
cargo run -- package -t examples/template -v examples/vars.yaml -o dist/dev.zip
```

5) Comparação remota (requer Nacos local/remoto disponível)
```
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 3
```

6) Publicar no remoto (requer Nacos e namespace válidos)
```
cargo run -- apply -s http://127.0.0.1:8848 -n public -d build/dev \
  --skip-unchanged --retries 3 --concurrency 5 --timeout-ms 10000 \
  --normalize-lf --max-bytes 1048576 \
  --json --report dist/apply-report.json
```

Dicas:
- Tolerância a falhas com múltiplos servidores: `--server` aceita vários endereços separados por vírgula com fallback automático em rodízio. 🧩
- Códigos de saída: parâmetro=1, renderização/validação=2, IO/análise=3, rede/autenticação=4. 🧭
- Tudo em chinês: logs, erros e saídas não-JSON são exibidos em chinês. 🈶️
- Opções de qualidade: `--normalize-lf` padroniza quebras de linha, `--max-bytes` limita o tamanho individual dos itens (em bytes). 📏
- Aprimoramento de relatório: `--include-md5` inclui `localMd5` e `sizeBytes` nas entradas do relatório JSON. 🧮


## Variáveis de ambiente (precedência de sobrescrita) 🔧
- Cadeia de precedência: linha de comando > variáveis de ambiente (esta seção) > configuração do projeto > configuração do usuário > padrões integrados
- Variáveis comuns:
  - `NACOS_TPL_PROFILE`: nome do perfil ativo (sobrescreve `active_profile` da configuração).
  - `NACOS_TPL_SERVER`: endereço de servidor único, como `http://127.0.0.1:8848`.
  - `NACOS_TPL_SERVERS`: múltiplos endereços de servidor separados por vírgula para tolerância a falhas, como `https://a,https://b`.
  - `NACOS_TPL_NAMESPACE`: ID do namespace (tenant).
  - `NACOS_TPL_USERNAME` / `NACOS_TPL_PASSWORD`: usuário/senha de login (usados para obter `accessToken`).
  - `NACOS_TPL_ACCESS_KEY` / `NACOS_TPL_SECRET_KEY` / `NACOS_TPL_TOKEN`: conjunto opcional de credenciais (conforme capacidade do servidor).
  - `NACOS_TPL_TIMEOUT_MS`: tempo limite da requisição em milissegundos.
  - `NACOS_TPL_TLS_INSECURE`: `true|false` para ignorar verificação TLS.
  - `NACOS_TPL_TLS_CA_CERT`: caminho do certificado CA personalizado.
  - `NACOS_TPL_RENDER_VARIABLES_FILE`: caminho padrão do arquivo de variáveis para `render`.
  - `NACOS_TPL_RENDER_STDOUT`: saída padrão para stdout na renderização de arquivo único (`true|false`).
  - `NACOS_TPL_INIT_EXAMPLE_FILE`: nome do arquivo de variáveis de exemplo gerado por `init`.

## Regras locais de filtragem de upload/comparação (`.metadata.yml`) 🧩
- Localização: raiz do diretório de saída renderizado (por exemplo, `build/dev/.metadata.yml`).
- Escopo: `apply` e `diff-remote` reutilizam o mesmo módulo unificado de "filtragem de upload", aplicando a mesma lógica de seleção ao mesmo conjunto de arquivos.
- Estrutura básica (exemplo):

```
metadata:
  - dataId: application-nocprodrun.yml
    group: euoap
    type: yaml        # 可选，供 apply 作为类型提示；未指定时按扩展名推断
    tenant: public    # 可选，仅用于辅助推断命名空间
    desc: "某环境专用配置"  # 可选，仅用于说明
```

- Comportamento:
  - Se `.metadata.yml` for detectado e contiver uma lista `metadata`, apenas as entradas `(group, dataId)` listadas nela serão processadas (lista de permissões). ✅
  - Arquivos de controle são sempre ignorados: `.metadata.yml/.yaml`, `manifest.yml/.yaml`. 🚫
  - Além de seguir a lista de permissões acima, `diff-remote` pode sobrepor `--include/--exclude` para filtragem secundária (glob relativo ao diretório). 🎯
