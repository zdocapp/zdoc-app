# Smartentry

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/smartentry) | 
[English](https://zdoc.app/en/gaoyifan/smartentry) | 
[Español](https://zdoc.app/es/gaoyifan/smartentry) | 
[français](https://zdoc.app/fr/gaoyifan/smartentry) | 
[日本語](https://zdoc.app/ja/gaoyifan/smartentry) | 
[한국어](https://zdoc.app/ko/gaoyifan/smartentry) | 
[Português](https://zdoc.app/pt/gaoyifan/smartentry) | 
[Русский](https://zdoc.app/ru/gaoyifan/smartentry) | 
[中文](https://zdoc.app/zh/gaoyifan/smartentry)

Smartentry é um entrypoint Docker genérico e completo implementado como um único script shell: `smartentry.sh`. Ele monta seu contêiner em tempo de execução a partir de um diretório "assets", com templating, patching, inicialização de volumes e reconciliação de permissões.

- Licença: MIT (veja `LICENSE`)
- Programa principal: `smartentry.sh`
- Auxiliar opcional de CI para mantenedores: `smartentry-build` (usado em `.github/workflows/build.yml`)

---

## O que o Smartentry faz

Na inicialização do contêiner, o Smartentry pode:
- Carregar variáveis de ambiente a partir de um arquivo `env` (com sobrescritas opcionais) e verificar as obrigatórias.
- Materializar um modelo `rootfs/` em `/`, com substituição de `{{VARNAME}}` a partir do ambiente.
- Aplicar arquivos `patch`/diff de `patch/` em tempo de build ou em tempo de execução.
- Inicializar volumes persistentes a partir de um arquivo na primeira execução e, opcionalmente, corrigir a propriedade.
- Reconciliar modos e propriedade de arquivos com base em um `chmod.list` capturado.
- Executar hooks opcionais antes do templating e antes de executar seu processo principal.
- Executar seu programa principal como um usuário específico ou UID/GID.

Tudo isso é controlado usando variáveis de ambiente (veja abaixo) e um diretório de assets (padrão `/opt/smartentry/HEAD`).

## Início rápido

Dockerfile mínimo:

```Dockerfile
FROM debian:bookworm
COPY smartentry.sh /sbin/smartentry.sh
ENV ASSETS_DIR=/opt/smartentry/HEAD
ENTRYPOINT ["/sbin/smartentry.sh"]
CMD ["run"]
```

Exemplo de assets montados ou incorporados à imagem:

```
/opt/smartentry/HEAD/
  env
  rootfs/
    etc/myapp/config.yaml   # may contain {{MYAPP_PORT}}
  run                       # executable main program
  pre-entry.sh              # optional
  pre-run                   # optional
  patch/                    # optional (runtime or build-time)
  volumes.list              # optional
```

Executar:

```bash
docker run --rm \
  -e MYAPP_PORT=8080 \
  -v $(pwd)/assets:/opt/smartentry/HEAD \
  smartentry/debian:bookworm
```

## Imagens pré-compiladas

Este repositório publica imagens pré-compiladas via GitHub Actions (veja `.github/workflows/build.yml`). As imagens recebem tags no formato `smartentry/<base>:<tag>` (por exemplo, `smartentry/debian:bookworm`) e são reconstruídas quando as tags upstream são atualizadas. Essas imagens incluem `smartentry.sh` como entrypoint e são adequadas para uso direto com um volume `ASSETS_DIR`.

## Estrutura do diretório de assets

- `env`: configuração de ambiente (veja as próximas seções)
- `rootfs/`: árvore de modelos copiada para `/` (com templating)
- `patch/`: arquivos diff unificados aplicados sobre `/` (build-time ou runtime)
- `pre-entry.sh`: carregado com `source` antes do templating
- `pre-run`: executado imediatamente antes do programa principal
- `run`: programa principal invocado por `CMD ["run"]`
- `volumes.list`: lista de caminhos separados por quebra de linha para arquivar/restaurar
- Gerados em tempo de build (opcional):
  - `checklist.md5`: lista de checksums usada para preservar edições do usuário
  - `chmod.list`: dados capturados de modo e propriedade de arquivos
  - `volumes.tar`: arquivo compactado dos volumes listados

O caminho base padrão é `ASSETS_DIR=/opt/smartentry/HEAD` (configurável).

## Fluxo de execução (modos build vs. run)

O Smartentry suporta dois modos de entrada:

- Modo build: `smartentry.sh build`
  - Opcionalmente gera `checklist.md5` a partir dos arquivos de destino existentes para preservar modificações do usuário
  - Captura `chmod.list` quando `ENABLE_CHMOD_AUTO_FIX=true`
  - Aplica patches em tempo de build (`PATCH_MODE=buildtime`)
  - Adiciona caminhos de `volumes.list` ao `volumes.tar`

- Modo run (padrão): `smartentry.sh run [args...]` ou `smartentry.sh <command>`
  - Detecta a primeira execução via `INITIALIZED_FLAG`
  - Carrega `pre-entry.sh` com `source`
  - Carrega/verifica `env`, aplica o modelo (`rootfs/`) e o patching em tempo de execução
  - Inicializa volumes e corrige a propriedade, se habilitado
  - Aplica correções de `chmod`/`chown` a partir de `chmod.list`
  - Executa `pre-run` (se habilitado) e então executa o programa principal ou o comando fornecido

## Hooks e scripts

- `BUILD_SCRIPT` (`$ASSETS_DIR/build`): script opcional executado no modo build antes das demais etapas.
- `PRE_ENTRY_SCRIPT` (`$ASSETS_DIR/pre-entry.sh`): carregado em tempo de execução antes do templating.
- `PRE_RUN_SCRIPT` (`$ASSETS_DIR/pre-run`): executado logo antes do programa principal.
- `RUN_SCRIPT` (`$ASSETS_DIR/run`): programa principal ao usar `CMD ["run"]`.

Habilite/desabilite com `ENABLE_PRE_RUN_SCRIPT`, etc. (veja as opções abaixo).

---

## Carregamento de ambiente e variáveis obrigatórias

- `ENV_FILE` tem como padrão `$ASSETS_DIR/env`.
- Linhas com `KEY=VALUE` exportam variáveis (a menos que `ENABLE_OVERRIDE_ENV=false` e a variável já esteja definida no ambiente).
- Linhas apenas com `KEY` declaram variáveis obrigatórias. Se `ENABLE_MANDATORY_CHECK_ENV=true`, o Smartentry encerra se alguma variável obrigatória estiver ausente.

Dica: você pode fornecer arquivos no estilo `.env` via bind mount para `$ASSETS_DIR/env`.

---

## Templating (`{{VAR}}`) e descoberta de variáveis

- Os arquivos copiados de `rootfs/` para `/` passam por substituição de strings: cada `{{VARNAME}}` é substituído pelo valor de `$VARNAME`.
- A substituição é literal para `/` para evitar quebrar caminhos.
- Variáveis sem valor são substituídas por uma string vazia.
- Um script auxiliar é fornecido para listar as variáveis referenciadas nos modelos:

  ```bash
  tools/get_template_variable.sh /path/to/rootfs
  ```

## Patching (tempo de build vs. tempo de execução)

- Armazene diffs compatíveis com GNU `patch` em `patch/`, usando caminhos de destino relativos a `/`. O Smartentry executa `patch <destination> <diff-file>` para cada arquivo, portanto o diff deve descrever como transformar o arquivo de destino existente.
- Escolha quando aplicar com `PATCH_MODE`:
  - `buildtime`: aplicado por `smartentry.sh build`
  - `runtime`: aplicado a cada inicialização do contêiner
- Exemplo de estrutura:

  ```
  patch/
    etc/myapp/config.yaml.diff
    usr/local/bin/tool.sh.patch
  ```

- Para criar um diff a partir de um arquivo modificado:

  ```bash
  diff -u /etc/myapp/config.yaml new-config.yaml > patch/etc/myapp/config.yaml.diff
  ```

## Preservar modificações do usuário (checksums)

- Quando `ENABLE_KEEP_USER_MODIFICATION=true` e `checklist.md5` existir, o Smartentry só sobrescreve um arquivo de destino se seu checksum ainda corresponder ao valor registrado (ou seja, o usuário não o modificou). Novos arquivos são sempre criados.
- Gere `checklist.md5` no modo build: para cada arquivo em `rootfs/`, registra o checksum do caminho de destino, se existir.

## Inicialização de volumes e permissões

- Liste os caminhos a persistir em `volumes.list`. O modo build adiciona cada um ao `volumes.tar`.
- Na primeira execução, se um caminho listado estiver vazio ou ausente (ou quando `ENABLE_FORCE_INIT_VOLUMES_DATA=true`), extrai de `volumes.tar`.
- Correções de propriedade para usuários não-root:
  - `ENABLE_FIX_OWNER_OF_VOLUMES=true` altera o proprietário do caminho de nível superior
  - `ENABLE_FIX_OWNER_OF_VOLUMES_DATA=true` altera a propriedade recursivamente

## Reconciliação de modos e propriedade de arquivos

- Se `ENABLE_CHMOD_AUTO_FIX=true` durante o modo build, o Smartentry captura modo, proprietário e grupo em `chmod.list` para todos os arquivos/diretórios em `rootfs/` que existam no destino.
- Em tempo de execução com `ENABLE_CHMOD_FIX=true`, aplica os modos e a propriedade registrados onde os caminhos existirem.

## Mapeamento de usuário e diretório home

Você pode executar o programa principal como:
- Um UID específico (`DOCKER_UID`): o Smartentry mapeia ou cria uma entrada no `passwd`.
- Um nome de usuário específico (`DOCKER_USER`): o Smartentry resolve UID/GID.
- Padrão: root (UID/GID 0).

`DOCKER_HOME` pode ser sobrescrito; o Smartentry atualiza `/etc/passwd` para refletir o novo diretório home do usuário escolhido.

## Endurecimento de ambiente (unset opcional)

Defina `ENABLE_UNSET_ENV_VARIBLES=true` para limpar o ambiente antes de executar o programa principal, preservando apenas `TERM`, `PATH`, `HOME` e `SHLVL`.

Use isso para reduzir vazamentos acidentais de segredos do tempo de build para o tempo de execução.

## Referência de configuração (tabelas)

### Caminhos base e arquivos

| Variável | Padrão |
|---|---|
| `ASSETS_DIR` | `/opt/smartentry/HEAD` |
| `ENV_FILE` | `$ASSETS_DIR/env` |
| `ROOTFS_DIR` | `$ASSETS_DIR/rootfs` |
| `PATCH_DIR` | `$ASSETS_DIR/patch` |
| `PATCH_MODE` | `buildtime` (ou `runtime`) |
| `CHECKLIST_FILE` | `$ASSETS_DIR/checklist.md5` |
| `CHMOD_FILE` | `$ASSETS_DIR/chmod.list` |
| `RUN_SCRIPT` | `$ASSETS_DIR/run` |
| `BUILD_SCRIPT` | `$ASSETS_DIR/build` |
| `PRE_ENTRY_SCRIPT` | `$ASSETS_DIR/pre-entry.sh` |
| `PRE_RUN_SCRIPT` | `$ASSETS_DIR/pre-run` |
| `VOLUMES_LIST` | `$ASSETS_DIR/volumes.list` |
| `VOLUMES_ARCHIVE` | `$ASSETS_DIR/volumes.tar` |
| `INITIALIZED_FLAG` | `/var/run/smartentry.initialized` |
| `DOCKER_SHELL` | `/bin/bash` |

### Alternadores de recursos

| Variável | Padrão |
|---|---|
| `ENABLE_OVERRIDE_ENV` | `false` |
| `ENABLE_KEEP_USER_MODIFICATION` | `true` |
| `ENABLE_CHMOD_AUTO_FIX` | `true` |
| `ENABLE_INIT_VOLUMES_DATA` | `true` |
| `ENABLE_ROOTFS` | `true` |
| `ENABLE_PATCH` | `true` |
| `ENABLE_CHMOD_FIX` | `true` |
| `ENABLE_UNSET_ENV_VARIBLES` | `true` |
| `ENABLE_PRE_RUN_SCRIPT` | `true` |
| `ENABLE_FORCE_INIT_VOLUMES_DATA` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES_DATA` | `false` |
| `ENABLE_MANDATORY_CHECK_ENV` | `true` |

### Seleção de usuário

| Variável |
|---|
| `DOCKER_UID` |
| `DOCKER_GID` |
| `DOCKER_USER` |
| `DOCKER_HOME` |

## Projetos de exemplo

- Explore usos reais de imagens Smartentry: [Busca no GitHub](https://github.com/search?q=%2F%5EFROM+smartentry%2F+path%3A**%2FDockerfile)

## Nota de manutenção: auxiliar de CI

Para mantenedores do repositório, um pequeno auxiliar em Python (`smartentry-build`) orquestra builds diferenciais multi-arquitetura em CI. Ele é usado pela GitHub Action definida em `.github/workflows/build.yml`. Usuários finais de `smartentry.sh` não precisam deste auxiliar.

## Licença

Licença MIT. Veja `LICENSE`.
