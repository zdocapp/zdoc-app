[![RustFS](https://repository-images.githubusercontent.com/722597620/0fa936a2-8164-4f53-867f-def4beb64b21)](https://rustfs.com)

<p align="center">O RustFS é um sistema distribuído de armazenamento de objetos de alto desempenho desenvolvido em Rust.</p>

<p align="center">
  <a href="https://github.com/rustfs/rustfs/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/rustfs/rustfs/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/rustfs/rustfs/actions/workflows/docker.yml"><img alt="Build and Push Docker Images" src="https://github.com/rustfs/rustfs/actions/workflows/docker.yml/badge.svg" /></a>
  <a href="https://www.bestpractices.dev/projects/17421"><img alt="OpenSSF Best Practices" src="https://www.bestpractices.dev/projects/17421/badge" /></a>
  <img alt="GitHub commit activity" src="https://img.shields.io/github/commit-activity/m/rustfs/rustfs"/>
  <img alt="Github Last Commit" src="https://img.shields.io/github/last-commit/rustfs/rustfs"/>
  <a href="https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA"><img alt="Slack" src="https://img.shields.io/badge/Slack-Join%20Chat-4A154B?logo=slack&logoColor=white" /></a>
  <a href="https://hellogithub.com/repository/rustfs/rustfs" target="_blank"><img src="https://abroad.hellogithub.com/v1/widgets/recommend.svg?rid=b95bcb72bdc340b68f16fdf6790b7d5b&claim_uid=MsbvjYeLDKAH457&theme=small" alt="Featured｜HelloGitHub" /></a>
</p>

<p align="center">
<a href="https://trendshift.io/repositories/14181" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14181" alt="rustfs%2Frustfs | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://docs.rustfs.com/en/installation">Primeiros passos</a>
  · <a href="https://docs.rustfs.com/">Documentação</a>
  · <a href="https://github.com/rustfs/rustfs/issues">Reportar bugs</a>
  · <a href="https://github.com/rustfs/rustfs/discussions">Discussões</a>
</p>

<p align="center">
English | <a href="https://github.com/rustfs/rustfs/blob/main/README_ZH.md">简体中文</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=de">Deutsch</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=es">Español</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=fr">français</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ja">日本語</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ko">한국어</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=pt">Portuguese</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ru">Русский</a>
</p>

O RustFS é um sistema distribuído de armazenamento de objetos de alto desempenho escrito em Rust — uma das linguagens de programação mais admiradas do mundo. O RustFS combina a simplicidade do MinIO com a segurança de memória e o desempenho bruto do Rust. Ele oferece ampla compatibilidade com a API S3 nos recursos suportados, é totalmente de código aberto e foi otimizado para data lakes, IA e cargas de trabalho de big data.

Ao contrário de outros sistemas de armazenamento, o RustFS é distribuído sob a licença permissiva Apache 2.0, evitando as restrições da AGPL. Com o Rust como base, o RustFS entrega velocidade superior e recursos distribuídos seguros para a próxima geração de armazenamento de objetos.

## Recursos e status

- **Alto desempenho**: Desenvolvido em Rust para garantir velocidade máxima e eficiência de recursos.
- **Arquitetura distribuída**: Design escalável e tolerante a falhas, adequado para implantações em larga escala.
- **Compatibilidade com S3**: Integração contínua com aplicativos e ferramentas compatíveis com S3; a cobertura atual é acompanhada na [matriz de compatibilidade S3](docs/architecture/s3-compatibility-matrix.md).
- **OpenStack Swift API**: Suporte nativo ao protocolo Swift com autenticação Keystone.
- **Integração com OpenStack Keystone**: Suporte nativo à autenticação OpenStack Keystone com cabeçalhos `X-Auth-Token`.
- **Suporte a Data Lake**: Otimizado para cargas de trabalho de big data e IA de alto throughput.
- **Código aberto**: Licenciado sob Apache 2.0, incentivando contribuições da comunidade e uso comercial sem restrições.
- **Fácil de usar**: Projetado com foco na simplicidade para facilitar a implantação e a administração.

Legenda de status: ✅ Disponível — lançado e coberto por verificações de CI; 🧪 Prévia — disponível mediante flag opcional ou com garantia de compatibilidade delimitada; 🧬 Alpha — funcionalidade inicial que pode mudar.

| Recurso                           | Status        | Recurso                            | Status        |
| :-------------------------------- | :------------ | :--------------------------------- | :------------ |
| **Recursos principais S3**        | ✅ Disponível | **Modo distribuído**               | ✅ Disponível |
| **Upload / Download**             | ✅ Disponível | **Modo de nó único**               | ✅ Disponível |
| **Versionamento**                 | ✅ Disponível | **Proteção contra bitrot**         | ✅ Disponível |
| **Object Lock (WORM)**            | ✅ Disponível | **Reparo e scanner**               | ✅ Disponível |
| **Criptografia no servidor**      | ✅ Disponível | **Expansão / descomissionamento de pool** | ✅ Disponível |
| **RustFS KMS**                    | ✅ Disponível | **Replicação de buckets**          | ✅ Disponível |
| **Gerenciamento de ciclo de vida (ILM)** | ✅ Disponível | **Replicação entre sites**   | ✅ Disponível |
| **ILM Tiering (S3 remoto)**       | ✅ Disponível | **Cota de bucket**                 | ✅ Disponível |
| **S3 Select**                     | ✅ Disponível | **Notificações de eventos**        | ✅ Disponível |
| **S3 Tables (Iceberg REST)**      | ✅ Disponível | **Logs de auditoria**              | ✅ Disponível |
| **IAM / Políticas**               | ✅ Disponível | **Logging e observabilidade**      | ✅ Disponível |
| **OIDC / SSO**                    | ✅ Disponível | **Console Web**                    | ✅ Disponível |
| **Autenticação Keystone**         | ✅ Disponível | **K8s Helm Charts**                | ✅ Disponível |
| **Swift API**                     | ✅ Disponível | **FTPS / WebDAV**                  | ✅ Disponível |
| **Multilocação (Multi-Tenancy)**  | ✅ Disponível | **SFTP**                           | ✅ Disponível |
| **Migração do MinIO**             | ✅ Disponível | **Expansão sem tempo de inatividade** | ✅ Disponível |
| **S3 sobre RDMA**                 | 🧬 Alpha      | **KV Bucket**                      | 🧬 Alpha      |
| **S3 Vector**                     | 🧬 Alpha      | **Erasure Code**                   | ✅ Disponível |
| **CLI nativa (rc)**               | ✅ Disponível |                                    |               |

Notas:

- **RustFS KMS**: Os backends Vault (KV2 / Transit) e AWS KMS são suportados para produção. Os backends `Local` e `Static` destinam-se apenas a desenvolvimento e testes. Veja [propriedades de segurança dos backends KMS](docs/operations/kms-backend-security.md).
- **Swift API / SFTP**: recursos opcionais do Cargo (`--features swift`, `--features sftp` ou `full`). FTPS e WebDAV vêm habilitados na compilação padrão.
- **S3 Tables**: distribuído como um Iceberg REST Catalog com cobertura automatizada de PyIceberg e DuckDB; outros motores e perfis de fornecedores possuem garantias delimitadas listadas na [matriz de suporte a S3 Tables](docs/architecture/s3-tables-support-matrix.md).
- **Migração do MinIO**: as compilações padrão leem arquivos `xl.meta` não criptografados do MinIO (meta_ver 1–3) e importam unidirecionalmente para `.rustfs.sys` os metadados de buckets de `.minio.sys` e registros IAM em texto simples ou criptografados com credenciais root, falhando de modo fechado (fail-closed) em objetos criptografados pelo MinIO. Compilações a partir do código-fonte com `--features m-compatible` (ausente em `default`, `full` e binários/imagens de release) leem adicionalmente objetos com KMS estático integrado do MinIO (`SSE-S3` / `SSE-KMS` com chave mestra compartilhada), objetos `SSE-C` e registros IAM com KMS estático; objetos selados com KES / MinKMS não são suportados em nenhuma compilação. Veja [interoperabilidade de formato de arquivo MinIO](docs/architecture/minio-file-format-compat.md).

## Desempenho: RustFS vs MinIO

**Ambiente de teste de estresse:**

| Tipo    | Parâmetro | Observação                                               |
| ------- | --------- | -------------------------------------------------------- |
| CPU     | 2 Core    | Intel Xeon (Sapphire Rapids) Platinum 8475B, 2.7/3.2 GHz |
| Memória | 4GB       |                                                          |
| Rede    | 15Gbps    |                                                          |
| Disco   | 40GB x 4  | IOPS 3800 / Disco                                        |

<https://github.com/user-attachments/assets/2e4979b5-260c-4f2c-ac12-c87fd558072a>

### RustFS vs outros armazenamentos de objetos

| Recurso                 | RustFS                                                                                                                                               | Outros armazenamentos de objetos                                                         |
| :---------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| **Experiência de console** | **Console poderoso**<br>Interface de administração abrangente.                                                                                    | **Console básico / limitado**<br>Muitas vezes simples demais ou sem recursos essenciais. |
| **Linguagem e segurança** | **Baseado em Rust**<br>Segurança de memória por design.                                                                                            | **Baseado em Go ou C**<br>Possíveis pausas de GC ou vazamentos de memória.               |
| **Soberania de dados**  | **Sem telemetria / conformidade total**<br>Protege contra saída transfronteiriça não autorizada de dados. Conforme GDPR (UE/UK), CCPA (EUA) e APPI (Japão). | **Risco potencial**<br>Possível exposição jurídica e telemetria indesejada.             |
| **Licenciamento**       | **Apache 2.0 permissiva**<br>Amigável para empresas, sem cláusulas armadilha.                                                                        | **AGPL v3 restritiva**<br>Risco de armadilhas de licença e contaminação de PI.           |
| **Compatibilidade**     | **Núcleo compatível com S3**<br>Funciona com clientes S3 comuns, com cobertura registrada na matriz de compatibilidade.                              | **Compatibilidade variável**<br>Pode faltar suporte a provedores locais ou APIs específicas. |
| **Edge e IoT**          | **Forte suporte a Edge**<br>Ideal para dispositivos Edge seguros e inovadores.                                                                       | **Suporte fraco a Edge**<br>Geralmente pesado demais para gateways Edge.                 |
| **Perfil de risco**     | **Mitigação de riscos corporativos**<br>Direitos de PI claros e seguro para uso comercial.                                                           | **Riscos jurídicos**<br>Ambiguidade de propriedade intelectual e restrições de uso.      |

## Fique por dentro

Dê uma estrela ao RustFS no GitHub para ser notificado instantaneamente sobre novos lançamentos.

<img src="https://github.com/user-attachments/assets/7ee40bb4-3e46-4eac-b0d0-5fbeb85ff8f3" />

## Início rápido

> [!IMPORTANT]
> **Aviso sobre expansão de pools:**
>
> - Uma implantação de nó único e disco único (SNSD) é suportada apenas como um caminho local independente. Ela não pode ser expandida no local nem adicionada como Pool. Para migrar para uma topologia multidisco, crie uma nova implantação e migre os dados via S3.
> - Mantenha inalterados os endpoints e a largura do Erasure Set de um Pool multidisco existente; expanda adicionando um novo Pool. Na expansão baseada em reticências (`...`), cada argumento de Pool deve conter uma expressão de reticências e expandir-se para pelo menos dois endpoints de disco.
> - Pools multidisco em nó único e Pools multinó com um disco por nó são permitidos, desde que possuam geometria de Erasure Set e configurações de EC válidas; a aceitação não garante tolerância a falhas de host.
>
> Essas regras de topologia seguem o MinIO, mas a seleção automática de paridade difere entre os dois projetos. Consulte [compatibilidade de layout de pool e testes de regressão](docs/testing/pool-layout-compatibility.md) antes de expandir uma implantação.

Para começar com o RustFS, siga estes passos:

### 1. Instalação em um clique (Opção 1)

```bash
curl -O https://rustfs.com/install_rustfs.sh && bash install_rustfs.sh
```

### 2. Início rápido com Docker (Opção 2)

O contêiner do RustFS é executado como o usuário não root `rustfs` (UID/GID `10001:10001`). Ao montar diretórios do host com bind-mount no Docker ou Compose, todos os caminhos montados precisam ser graváveis por esse usuário; caso contrário, a inicialização pode falhar com erros de permissão negada. Isso vale para diretórios de dados, diretórios de logs e diretórios de certificados TLS quando `RUSTFS_TLS_PATH` estiver habilitado.

**Atualização de um volume de dados existente:** algumas imagens mais antigas rodavam como root. Substituir a imagem não altera a propriedade dos arquivos montados. Antes de atualizar para uma imagem não root, pare as instâncias que usam o volume, confirme os caminhos reais de montagem no host e o UID/GID em execução e conceda acesso a essa identidade em todos os diretórios de dados e logs existentes. Para bind-mounts comuns do Docker usando a identidade padrão, execute `sudo chown -R 10001:10001 /actual/data /actual/logs` no host. Repita para cada montagem de dados; não aplique recursivamente a diretórios compartilhados não relacionados. Kubernetes, NFS, ACLs e mapeamentos de UID rootless podem exigir ajustes diferentes de propriedade ou controle de acesso.

Ao abrir um disco local, o RustFS testa a criação, escrita e exclusão de um pequeno arquivo temporário em cada raiz de dados e nos diretórios internos fixos de metadados. Uma falha nessa verificação rejeita o disco segundo as regras existentes de inicialização e quórum e registra o erro do sistema de arquivos; o diagnóstico de permissões no Unix inclui o UID/GID em execução e o proprietário do caminho. Isso não é uma varredura recursiva dos buckets ou objetos existentes: as permissões também devem permitir acesso ao conteúdo deles. O RustFS não altera a propriedade automaticamente. Após a migração, verifique upload, download e exclusão em vez de confiar apenas em um endpoint de saúde verde.

```bash
# Create data and logs directories
mkdir -p data logs

# Change the owner of these directories
chown -R 10001:10001 data logs

# Using latest version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data" -v "$(pwd)/logs:/logs" rustfs/rustfs:latest

# Using specific version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 -v $(pwd)/data:/data -v $(pwd)/logs:/logs rustfs/rustfs:1.0.5
```

As imagens oficiais de release publicadas com o pipeline de release atual são assinadas por digest com assinatura sem chave do Cosign e incluem atestações de proveniência SLSA e SBOM CycloneDX. Verifique o digest exato da imagem nas notas de release antes de fazer o deploy:

```bash
IMAGE="docker.io/rustfs/rustfs@sha256:<index-digest>"
IMAGE_IDENTITY="https://github.com/rustfs/rustfs/.github/workflows/release-publish.yml@refs/heads/main"
cosign verify --certificate-identity "$IMAGE_IDENTITY" --certificate-oidc-issuer https://token.actions.githubusercontent.com "$IMAGE"
gh attestation verify "oci://$IMAGE" --repo rustfs/rustfs --cert-identity "$IMAGE_IDENTITY"
```

Consulte a [verificação de releases](docs/operations/release-pipeline.md#verify-a-published-release) para os comandos de verificação de proveniência, SBOM e artefatos de release.

Se você utiliza [podman](https://github.com/containers/podman) em vez de Docker, pode executar o RustFS com o comando abaixo:

```bash
# Create data and logs directories
mkdir -p data logs

# Run the container (podman will automatically set the folders ownership)
podman run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data:Z,U" -v "$(pwd)/logs:/logs:Z,U" rustfs/rustfs:latest
```

Se você habilitar TLS com um diretório de certificados em bind-mount, prepare-o da mesma maneira:

```bash
mkdir -p certs
chown -R 10001:10001 certs
```

Você também pode usar Docker Compose com o arquivo `docker-compose-simple.yml` no diretório raiz:

```bash
docker compose -f docker-compose-simple.yml up -d
```

Abra o Console local em `http://127.0.0.1:9001/rustfs/console/`. O navegador usa `http://127.0.0.1:9000` para S3 e STS. Use `127.0.0.1` de forma consistente, pois `localhost` é uma origem de navegador diferente. O perfil `dev` em `docker-compose.yml` usa as portas 9011 e 9010 para sua instância adicional. O perfil opcional `proxy` serve S3, STS e os ativos do Console. Use a porta de gerenciamento restrita para o Console completo e o Admin V5.

Os exemplos do Compose publicam o S3 no host e vinculam o gerenciamento ao loopback do host. Com `docker-compose-simple.yml`, `RUSTFS_CONSOLE_PORT` define a porta de gerenciamento do host enquanto o contêiner continua escutando em 9001. Defina `RUSTFS_MANAGEMENT_HOST_IP` como um endereço privado explícito do host quando um cliente de gerenciamento remoto precisar de acesso. Um proxy em uma rede de contêineres restrita pode alcançar `rustfs:9001` sem mapeamento de porta de gerenciamento no host.

Para TLS ou navegadores remotos, sobrescreva `RUSTFS_CONSOLE_S3_ENDPOINT` e `RUSTFS_CONSOLE_STS_ENDPOINT` com [URLs acessíveis pelo navegador](crates/config/README.md#browser-endpoints-for-the-embedded-console) e defina `RUSTFS_CORS_ALLOWED_ORIGINS` com a origem exata do Console, incluindo qualquer porta não padrão. Se um proxy confiável de mesma origem já roteia S3 e STS, defina as três variáveis do Compose como strings vazias para desativar os padrões locais.

O exemplo de descomissionamento publica a API S3 do RustFS em `http://127.0.0.1:9100` e o gerenciamento em `http://127.0.0.1:9101`. O exemplo de observabilidade os publica em `http://127.0.0.1:9000` e `http://127.0.0.1:9001`. Ambos usam as portas de contêiner 9000 e 9001. O [exemplo de replicação entre sites](.docker/test/site-replication/README.md#ports) mapeia essas portas de contêiner separadamente para cada site.

As imagens de release e de desenvolvimento a partir do código-fonte anunciam apenas a porta S3 para publicação automática (`-P`). Publique o gerenciamento explicitamente com `-p 127.0.0.1:9001:9001` quando o host precisar de acesso. `RUSTFS_CONSOLE_ENABLE=false` desativa a interface web enquanto preserva o listener de gerenciamento. Com rede do host, defina `RUSTFS_CONSOLE_ADDRESS` como um endereço de loopback ou privado do host, pois o contêiner se vincula diretamente à rede do host. Limite o acesso à porta 9001 em redes de contêineres ou Pods compartilhadas.

Recrie os contêineres com `compose up -d` após alterar um endereço ou porta publicados. Para fazer rollback, restaure o digest da imagem e a configuração do Compose anteriores e, em seguida, recrie os contêineres com as montagens de dados existentes.

Antes de executar o Compose com bind-mounts do host:

- Garanta que todos os caminhos montados do host tenham permissão de escrita para `10001:10001`.
- Se habilitar TLS, garanta que a montagem de certificados para `/opt/tls` também seja legível por `10001:10001`.
- Se não for viável alinhar a propriedade no host, execute o serviço `rustfs` com `user: "<host-uid>:<host-gid>"`.
- `docker-compose-simple.yml` inclui um serviço `volume-permission-helper` para volumes nomeados. Para caminhos em bind-mount do host, `docker-compose-simple.yml` espera que você prepare as permissões antecipadamente.

Da mesma forma, você pode executar o comando com podman:

```bash
podman compose -f docker-compose-simple.yml up -d
```

Início rápido de notificações por webhook (Docker):

```bash
docker run -d --name rustfs -p 9000:9000 \
  -e RUSTFS_NOTIFY_ENABLE=true \
  -e RUSTFS_NOTIFY_WEBHOOK_ENABLE_PRIMARY=on \
  -e RUSTFS_NOTIFY_WEBHOOK_ENDPOINT_PRIMARY=http://<host-ip>:3020/webhook \
  -e RUSTFS_NOTIFY_WEBHOOK_QUEUE_DIR_PRIMARY=/tmp/rustfs-events \
  -e RUSTFS_OUTBOUND_ALLOW_ORIGINS=http://<host-ip>:3020 \
  rustfs/rustfs:latest
```

Notas:
- `RUSTFS_NOTIFY_ENABLE=true` ativa o interruptor global do módulo de notificações.
- Para o ARN `arn:rustfs:sqs::primary:webhook`, use variáveis de ambiente específicas da instância com `_PRIMARY`.
- Se o diretório de fila for omitido, a imagem oficial mapeia `/opt/rustfs/events` para o volume persistente `/data`, garantindo permissão de escrita para o usuário de execução e preservando eventos pendentes após recriação do contêiner. Sobrescreva `queue_dir` em outros layouts de implantação ou defina `RUSTFS_TARGET_STORE_DIR` para mover todas as filas padrão; no Windows nativo o padrão é `%ProgramData%\RustFS`. Veja [Target queue storage](docs/operations/target-queue-storage.md).
- `RUSTFS_NOTIFY_WEBHOOK_SKIP_TLS_VERIFY_PRIMARY` tem valor padrão `false`; habilitá-lo ignora a verificação de certificado TLS do webhook, permite ataques MITM e emite um aviso na inicialização. Prefira `RUSTFS_NOTIFY_WEBHOOK_CLIENT_CA_PRIMARY` para CAs privadas.
- Desde `1.0.0-beta.11`, endpoints de webhook em redes privadas ou de contêineres (`Docker Compose service names`, `host.docker.internal`, endereços RFC 1918) são bloqueados a menos que sua origem exata `scheme://host:port` conste em `RUSTFS_OUTBOUND_ALLOW_ORIGINS` (apenas a origem, sem o caminho). Veja [Política de conexões de saída](docs/operations/outbound-connection-policy.md).

**NOTA**: Recomendamos revisar o arquivo `docker-compose.yml` antes de executá-lo. Ele define vários serviços como Grafana, Prometheus e Jaeger, úteis para a observabilidade do RustFS. Se desejar iniciar contêineres Redis ou Nginx, especifique os perfis correspondentes.

### 3\. Compilar a partir do código-fonte (Opção 3) – Usuários avançados

Para desenvolvedores que desejam compilar imagens Docker do RustFS a partir do código-fonte com suporte multiarquitetura:

```bash
# Build multi-architecture images locally
./docker-buildx.sh

# Build a single-platform image locally
./docker-buildx.sh -p linux/amd64

# Build and push to registry
./docker-buildx.sh --push

# Build specific version
./docker-buildx.sh --release 1.0.5 --push

# Build for custom registry
./docker-buildx.sh --registry your-registry.com --namespace yourname --push
```

O script `docker-buildx.sh` oferece suporte a:

- **Builds multiarquitetura**: `linux/amd64`, `linux/arm64`
- **Detecção automática de versão**: Usa tags do Git ou hashes de commit
- **Flexibilidade de registro**: Compatível com Docker Hub, GitHub Container Registry etc.
- **Otimização de build**: Inclui cache e compilações paralelas

Você também pode usar alvos do Make para maior praticidade:

```bash
make docker-buildx                    # Build locally
make docker-buildx-push               # Build and push
make docker-buildx-version VERSION=1.0.5  # Build specific version
make help-docker                      # Show all Docker-related commands
```

> **Aviso (compilação cruzada no macOS)**: O macOS mantém o `ulimit -n` padrão em 256, portanto `cargo zigbuild` ou `./build-rustfs.sh --platform ...` podem falhar com `ProcessFdQuotaExceeded` ao compilar para Linux. O script tenta elevar o limite automaticamente, mas se o aviso persistir, execute `ulimit -n 4096` (ou superior) no shell antes de compilar.

### 4\. Implantar com Helm Chart (Opção 4) – Cloud Native

Siga as instruções do [Helm Chart README](https://charts.rustfs.com/) para instalar o RustFS em um cluster Kubernetes.

Para controle de ritmo do scanner, orçamentos de ciclo, cadência de bitrot, status de transição de ciclo de vida e ajuste de CPU ociosa em nó único e disco único, consulte [Scanner Runtime Controls](docs/operations/scanner-runtime-controls.md). Para validação reproduzível de pressão do scanner, consulte [Scanner Benchmark Runbook](docs/operations/scanner-benchmark-runbook.md). Para ajustes de timeout de disco em armazenamento lento — incluindo o limite de estagnação de varredura que rege `ListObjects` em prefixos grandes — consulte [Drive Timeout Tuning](docs/operations/drive-timeout-tuning.md).

### 5\. Nix Flake (Opção 5)

Se você usa [Nix com flakes habilitados](https://nixos.wiki/wiki/Flakes#Enable_flakes):

```bash
# Run directly without installing
nix run github:rustfs/rustfs

# Build the binary
nix build github:rustfs/rustfs
./result/bin/rustfs --help

# Or from a local checkout
nix build
nix run
```

O flake também exporta um módulo NixOS e o cliente `rc` do RustFS. O módulo do flake substitui o módulo RustFS integrado do NixOS quando ambos estão disponíveis.

Forneça credenciais por meio de arquivos em tempo de execução, por exemplo com `sops-nix` ou `agenix`, para manter os segredos fora do Nix store:

```nix
imports = [ inputs.rustfs.nixosModules.rustfs ];

services.rustfs = {
  enable = true;
  accessKeyFile = "/run/secrets/rustfs-access-key";
  secretKeyFile = "/run/secrets/rustfs-secret-key";
  volumes = [ "/var/lib/rustfs" ];
};
```

Instale o cliente compatível com S3 usando `nix profile install github:rustfs/rustfs#rustfs-client` (o executável chama-se `rc`), ou utilize `inputs.rustfs.packages.${pkgs.system}.rustfs-client` em uma configuração do sistema.

### 6\. X-CMD (Opção 6)

Se você usa [x-cmd](https://www.x-cmd.com/install/rustfs):

```bash
# Run directly without installing
x rustfs

# Download the binary and install it to the global environment
x env use rustfs
rustfs --help
```

### 7\. Docker Swarm com o chart SwarmCLI (Opção 7)

Siga o [guia do chart SwarmCLI](https://docs.rustfs.com/en/installation/cloud-native/swarmcli-chart) para executar o RustFS no Docker Swarm — como serviço de nó único ou como cluster distribuído com erasure coding e um par por nó — usando o [chart `rustfs` do SwarmCLI](https://github.com/Eldara-Tech/swarmcli-charts/tree/main/charts/rustfs) de código aberto. O chart armazena as credenciais root em Docker secrets e recusa as chaves padrão `rustfsadmin`, realiza upgrades e rollbacks como releases versionados e pode expor a API S3 via HTTPS usando Traefik. Seu console permanece desativado até que você o habilite. O chart e o [SwarmCLI](https://github.com/Eldara-Tech/swarmcli) são mantidos pela Eldara Tech, e não pelo projeto RustFS.

---

### Acessando o RustFS

1. **Abra o Console** em `http://127.0.0.1:9001/rustfs/console/` para os exemplos de contêineres locais acima. Para outras implantações, use a URL de gerenciamento configurada.
    - Credenciais padrão: `rustfsadmin` / `rustfsadmin`
2. **Criar um bucket**: Use o console para criar um novo bucket para seus objetos.
3. **Enviar objetos**: Você pode enviar arquivos diretamente pelo console ou usar APIs/clientes compatíveis com S3 para interagir com sua instância do RustFS.

**NOTA**: Para acessar a instância do RustFS via `https`, consulte a [documentação de configuração TLS](https://docs.rustfs.com/integration/tls-configured).

### OIDC Roles Claim (Microsoft Entra ID)

O RustFS suporta mapear um claim OIDC com valores de função no pipeline de autorização existente. A configuração `roles_claim` é **opcional**: quando não definida ou vazia, apenas o claim `groups` contribui para a autorização (como em versões anteriores do RustFS). Para funções de aplicativo do Microsoft Entra ID, defina `roles_claim=roles` para que tanto as verificações de administrador do console quanto as políticas IAM de bucket avaliem essas funções.

Exemplo de configuração de ambiente (claim de funções opcional):

```bash
RUSTFS_IDENTITY_OPENID_ENABLE=on
RUSTFS_IDENTITY_OPENID_CONFIG_URL="https://login.microsoftonline.com/<tenant-id>/v2.0/.well-known/openid-configuration"
RUSTFS_IDENTITY_OPENID_CLIENT_ID="<client-id>"
RUSTFS_IDENTITY_OPENID_CLIENT_SECRET="<client-secret>"
RUSTFS_IDENTITY_OPENID_SCOPES="openid,profile,email"
RUSTFS_IDENTITY_OPENID_GROUPS_CLAIM="groups"
RUSTFS_IDENTITY_OPENID_ROLES_CLAIM="roles"
```

Exemplo de condição de política (avalia funções de aplicativo diretamente com `jwt:roles`; quando `roles_claim` está configurado, o RustFS também mescla esses valores em `jwt:groups` para manter compatibilidade retroativa com políticas antigas):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["admin:*"],
      "Resource": ["arn:aws:s3:::*"],
      "Condition": {
        "ForAnyValue:StringEquals": {
          "jwt:roles": ["RustFS.ConsoleAdmin"]
        }
      }
    }
  ]
}
```

## Documentação

Para documentação detalhada — incluindo opções de configuração, referências de API e uso avançado — visite nossa [Documentação](https://docs.rustfs.com).

## Obtendo ajuda

Se tiver dúvidas ou precisar de assistência:

- Consulte as [FAQ](https://github.com/rustfs/rustfs/discussions/categories/q-a) para dúvidas e soluções comuns.
- Participe das nossas [GitHub Discussions](https://github.com/rustfs/rustfs/discussions) para fazer perguntas e compartilhar experiências.
- Abra uma issue em [GitHub Issues](https://github.com/rustfs/rustfs/issues) para relatar bugs ou sugerir recursos.

## Links

- [Documentação](https://docs.rustfs.com) - O manual que você deve ler
- [Changelog](https://github.com/rustfs/rustfs/releases) - O que mudamos e corrigimos
- [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA) - Converse com a comunidade RustFS

## Contato

- **Bugs**: [GitHub Issues](https://github.com/rustfs/rustfs/issues)
- **Comercial**: [hello@rustfs.com](mailto:hello@rustfs.com)
- **Vagas**: [jobs@rustfs.com](mailto:jobs@rustfs.com)
- **Canal Slack**: [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA)
- **Contribuir**: [CONTRIBUTING.md](CONTRIBUTING.md)

## Colaboradores

O RustFS é um projeto conduzido pela comunidade e valorizamos todas as contribuições. Confira a página de [Colaboradores](https://github.com/rustfs/rustfs/graphs/contributors) para ver as pessoas incríveis que ajudaram a tornar o RustFS melhor.

<a href="https://github.com/rustfs/rustfs/graphs/contributors">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-light.svg" alt="Colaboradores do RustFS">
</picture>
</a>

## Histórico de estrelas

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-light.svg" alt="Gráfico de histórico de estrelas do RustFS">
</picture>

## Licença

[Apache 2.0](https://opensource.org/licenses/Apache-2.0)

**RustFS** é uma marca registrada da RustFS, Inc. Todas as outras marcas pertencem aos seus respectivos proprietários.
