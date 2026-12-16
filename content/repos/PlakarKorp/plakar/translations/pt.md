<div align="center">

<img src="./docs/banner.png" alt="Plakar: motor de backup de código aberto" />

# Plakar: motor de backup de código aberto

**Criptografado, deduplicado, verificável e escalável.**

Faça backup de qualquer coisa, armazene em qualquer lugar, restaure em todo lugar, com criptografia zero-trust e sem aprisionamento a fornecedores.

[![Join our Discord community](https://img.shields.io/badge/Discord-Join%20Us-purple?logo=discord&logoColor=white&style=for-the-badge)](https://discord.gg/uuegtnF2Q5)
[![Subscribe on YouTube](https://img.shields.io/badge/YouTube-Subscribe-red?logo=youtube&logoColor=white&style=for-the-badge)](https://www.youtube.com/@PlakarKorp)
[![Join our Subreddit](https://img.shields.io/badge/Reddit-Join%20r%2Fplakar-orange?logo=reddit&logoColor=white&style=for-the-badge)](https://www.reddit.com/r/plakar/)

[Deutsch](https://www.readme-i18n.com/PlakarKorp/plakar?lang=de) |
[Español](https://www.readme-i18n.com/PlakarKorp/plakar?lang=es) |
[français](https://www.readme-i18n.com/PlakarKorp/plakar?lang=fr) |
[日本語](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ja) |
[한국어](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ko) |
[Português](https://www.readme-i18n.com/PlakarKorp/plakar?lang=pt) |
[Русский](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ru) |
[中文](https://www.readme-i18n.com/PlakarKorp/plakar?lang=zh)

</div>

## O que é o Plakar?

O Plakar é uma solução de backup de código aberto alimentada por [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store) e [ptar](https://www.plakar.io/posts/2025-06-27/it-doesnt-make-sense-to-wrap-modern-data-in-a-1979-format-introducing-.ptar/). Ele cria snapshots dos seus dados, armazena-os em um repositório criptografado e deduplicado, e permite inspecioná-los, verificá-los e restaurá-los mais tarde.

O Plakar é desenvolvido de forma aberta desde março de 2021. As versões estão listadas na [página de releases](https://github.com/PlakarKorp/plakar/releases), com notas em [CHANGELOG.md](./CHANGELOG.md).

O Plakar armazena backups em um [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store), um armazenamento de dados imutável de código aberto que viabiliza a implementação de cenários avançados de proteção de dados.

Por meio de [integrações](https://www.plakar.io/integrations), o Plakar pode fazer backup e restaurar bancos de dados, cargas de trabalho Kubernetes, armazenamentos de objetos e outras fontes além de arquivos comuns.

O que diferencia o Plakar:

- os snapshots são navegáveis: você pode inspecionar seu conteúdo, comparar dois snapshots ou restaurar um único arquivo sem tocar no restante;
- cada snapshot é verificável de forma independente, sem restaurar nada;
- os backups são deduplicados e compactados, de modo que manter muitos snapshots não multiplica os custos de armazenamento;
- a criptografia cobre tanto os dados quanto os metadados, com uma [implementação criptográfica auditada](https://www.plakar.io/posts/2025-02-28/audit-of-plakar-cryptography/);
- o Plakar é extensível por meio de integrações para fontes adicionais, backends de armazenamento e destinos.

O Plakar pode ser usado pela linha de comando ou por meio de sua interface web integrada.

## Início Rápido

```sh
# Install (macOS, Linux)
brew install plakar

# Create a local repository
plakar at /var/backups create

# Back up a directory
plakar at /var/backups backup /etc

# List snapshots
plakar at /var/backups ls

# Restore a snapshot
plakar at /var/backups restore -to /tmp/restore <snapshot-id>

# Open the web UI
plakar at /var/backups ui
```

Binários pré-compilados e um repositório apt Debian/Ubuntu também estão disponíveis: veja [Instalação](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/). Para um guia completo passo a passo, consulte o [guia de início rápido](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup).

## Backup para S3

Um repositório pode ficar diretamente em qualquer bucket compatível com S3:

```sh
plakar pkg add s3
plakar store add mybucket location=s3://<endpoint>/<bucket> access_key=<key-id> secret_access_key=<secret>
plakar at @mybucket create
plakar at @mybucket backup /etc
```

Pacotes pré-compilados exigem `plakar login`. Sem uma conta, `plakar pkg build s3` compila a integração de código aberto a partir do código-fonte. Veja a [página de integração S3](https://www.plakar.io/docs/community/v1.1.0/integrations/s3/).

## Instalação

### Homebrew

```sh
brew install plakar
```

### Debian e Ubuntu

O Plakar publica um repositório apt. Veja o [guia de instalação](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/) para os comandos de configuração.

### Binários pré-compilados

Baixe um binário para sua plataforma: https://www.plakar.io/download

### Compilar a partir do código-fonte

O Plakar requer Go 1.23.3 ou superior.

```sh
go install github.com/PlakarKorp/plakar@latest
```

`@latest` instala o lançamento mais recente, que inclui a interface web. Uma compilação da branch `main` não inclui: com `go install github.com/PlakarKorp/plakar@main`, ou `make` em um clone, `plakar ui` serve a API e uma página explicando como obter a interface. Para compilar a interface em um clone, execute `make ui` antes de `make`; isso requer Node.js e pnpm.

## Mais com o Plakar

**Arquivos.** Você pode exportar um ou mais snapshots como um arquivo `.ptar` usando `plakar ptar`. Um arquivo `.ptar` é um arquivo autossuficiente, deduplicado, compactado e criptografado.

**Integrações.** O Plakar oferece suporte a fontes de backup e backends de armazenamento adicionais por meio de seu gerenciador de pacotes. As integrações disponíveis incluem PostgreSQL, MySQL, etcd, Kubernetes, armazenamentos de objetos compatíveis com S3 e muito mais.

```sh
plakar pkg add <integration>
```

**Armazenamentos distribuídos.** Os armazenamentos Kloset podem ser sincronizados entre locais para implementar estratégias de backup 3-2-1 ou fluxos de trabalho mais avançados de push, pull e sync em ambientes heterogêneos.

```sh
plakar at /var/backups sync to @s3
```

**Retenção.** `plakar at @mybucket prune -days 7 -per-day 1 -months 12 -per-month 1` mantém um snapshot por dia durante uma semana e um por mês durante um ano. Ele apenas exibe o que excluiria até você adicionar `-apply`. Em seguida, `plakar maintenance` libera o espaço após um período de espera de 7 dias.

**Backups agendados.** O Plakar não roda como um daemon. Para fazer backup em um cronograma, execute `plakar backup` a partir de um timer do systemd ou cron. Veja [Agendamento de backups](https://www.plakar.io/docs/community/v1.1.0/guides/setup-scheduler-daily-backups/).

```sh
0 2 * * * /usr/local/bin/plakar at /var/backups backup /etc
```

**Onde os arquivos restaurados vão parar.** `restore -to` grava o conteúdo do caminho salvo diretamente no diretório de destino. Se o snapshot foi feito de `/etc`, `plakar at /var/backups restore -to /tmp/restore <id>` gera `/tmp/restore/hosts`, não `/tmp/restore/etc/hosts`. Para restaurar um diretório ou arquivo, adicione seu caminho ao ID do snapshot: `<id>:/etc/ssh`.

Consulte a [documentação](https://www.plakar.io/docs/community) para a lista completa de fluxos de trabalho suportados.

## Documentação

https://www.plakar.io/docs/community

A documentação é versionada por lançamento menor: as páginas sob `v1.1.0` cobrem todas as versões 1.1.x, incluindo a mais recente.

- [Início Rápido](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup)
- [Referência de comandos](https://www.plakar.io/docs/community/v1.1.0/references/commands)
- [Integrações](https://www.plakar.io/integrations)

## Contribuindo e relatando problemas

Por favor, leia as [diretrizes de contribuição](./CONTRIBUTING.md) e o [código de conduta](./CODE_OF_CONDUCT.md) antes de abrir um pull request.

Se encontrar um bug ou quiser solicitar uma alteração, abra uma issue:

https://github.com/PlakarKorp/plakar/issues

## Lançamentos

Tags de lançamento carregam a interface web compilada; `main` não. Lançamentos são feitos a partir de uma branch `release/vX.Y`: crie-a a partir da `main` para uma nova versão menor e reutilize-a para seus lançamentos de correção. Para lançar `vX.Y.Z`:

```sh
git switch release/vX.Y        # for vX.Y.0: git switch -c release/vX.Y main
# set version to "vX.Y.Z" in utils/utils.go
make release-ui
git commit -am "release vX.Y.Z"
git tag vX.Y.Z
git push origin release/vX.Y vX.Y.Z
```

Execute `make release-ui` para cada lançamento, incluindo lançamentos de correção: a branch já carrega a interface do lançamento anterior, e o fluxo de lançamento recusa uma tag cuja interface não tenha sido compilada a partir do seu próprio `ui/web/src`.

## Comunidade

- [Discord](https://discord.gg/A2yvjS6r2C)
- [Reddit](https://www.reddit.com/r/plakar/)
- [YouTube](https://www.youtube.com/@PlakarKorp)

## Registro de alterações

Veja [CHANGELOG.md](./CHANGELOG.md) para notas de lançamento e histórico de versões.
