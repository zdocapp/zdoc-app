[![RustFS](https://repository-images.githubusercontent.com/722597620/0fa936a2-8164-4f53-867f-def4beb64b21)](https://rustfs.com)

<p align="center">RustFS는 Rust로 구축된 고성능 분산 오브젝트 스토리지 시스템입니다.</p>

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
  <a href="https://docs.rustfs.com/en/installation">시작하기</a>
  · <a href="https://docs.rustfs.com/">문서</a>
  · <a href="https://github.com/rustfs/rustfs/issues">버그 제보</a>
  · <a href="https://github.com/rustfs/rustfs/discussions">토론</a>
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

RustFS는 전 세계에서 가장 사랑받는 프로그래밍 언어 중 하나인 Rust로 제작된 고성능 분산 오브젝트 스토리지 시스템입니다. MinIO의 간결함과 Rust의 메모리 안전성 및 압도적인 성능을 결합했습니다. 지원 기능 전반에 대해 폭넓은 S3 API 호환성을 제공하며, 완전한 오픈소스이고 데이터 레이크, AI 및 빅데이터 워크로드에 최적화되어 있습니다.

다른 스토리지 시스템과 달리 RustFS는 관대한 Apache 2.0 라이선스로 배포되어 AGPL의 제약을 피할 수 있습니다. Rust를 기반으로 구축된 RustFS는 차세대 오브젝트 스토리지를 위한 탁월한 속도와 안전한 분산 기능을 제공합니다.

## 기능 및 상태

- **고성능**: Rust로 구축되어 최고의 속도와 리소스 효율을 보장합니다.
- **분산 아키텍처**: 대규모 배포에 적합한 확장 가능하고 내결함성 있는 설계를 제공합니다.
- **S3 호환성**: 주요 S3 호환 애플리케이션 및 도구와 매끄럽게 연동되며, 현재 지원 범위는 [S3 호환성 매트릭스](docs/architecture/s3-compatibility-matrix.md)에서 확인할 수 있습니다.
- **OpenStack Swift API**: Keystone 인증을 포함한 Swift 프로토콜을 네이티브로 지원합니다.
- **OpenStack Keystone 연동**: `X-Auth-Token` 헤더 기반의 OpenStack Keystone 인증을 네이티브로 지원합니다.
- **데이터 레이크 지원**: 고처리량 빅데이터 및 AI 워크로드에 최적화되어 있습니다.
- **오픈소스**: Apache 2.0 라이선스로 자유로운 커뮤니티 기여와 상업적 활용을 장려합니다.
- **사용자 친화적**: 단순함을 염두에 두고 설계되어 배포와 관리가 간편합니다.

상태 범례: ✅ 사용 가능 — 정식 제공되며 CI 게이트로 검증됨; 🧪 프리뷰 — 옵트인 플래그로 활성화되거나 제한된 호환성 범위로 제공됨; 🧬 알파 — 변경될 수 있는 초기 기능.

| 기능                             | 상태        | 기능                               | 상태        |
| :------------------------------- | :---------- | :--------------------------------- | :---------- |
| **S3 핵심 기능**                 | ✅ 사용 가능 | **분산 모드**                      | ✅ 사용 가능 |
| **업로드 / 다운로드**            | ✅ 사용 가능 | **단일 노드 모드**                 | ✅ 사용 가능 |
| **버전 관리**                    | ✅ 사용 가능 | **비트롯 보호**                    | ✅ 사용 가능 |
| **Object Lock (WORM)**           | ✅ 사용 가능 | **복구 및 스캐너**                 | ✅ 사용 가능 |
| **서버 측 암호화**               | ✅ 사용 가능 | **풀 확장 / 제거**                 | ✅ 사용 가능 |
| **RustFS KMS**                   | ✅ 사용 가능 | **버킷 복제**                      | ✅ 사용 가능 |
| **수명 주기 관리 (ILM)**         | ✅ 사용 가능 | **사이트 복제**                    | ✅ 사용 가능 |
| **ILM 티어링 (원격 S3)**         | ✅ 사용 가능 | **버킷 할당량**                    | ✅ 사용 가능 |
| **S3 Select**                    | ✅ 사용 가능 | **이벤트 알림**                    | ✅ 사용 가능 |
| **S3 Tables (Iceberg REST)**     | ✅ 사용 가능 | **감사 로깅**                      | ✅ 사용 가능 |
| **IAM / 정책**                   | ✅ 사용 가능 | **로깅 및 관측성**                 | ✅ 사용 가능 |
| **OIDC / SSO**                   | ✅ 사용 가능 | **웹 콘솔**                        | ✅ 사용 가능 |
| **Keystone 인증**                | ✅ 사용 가능 | **K8s Helm Charts**                | ✅ 사용 가능 |
| **Swift API**                    | ✅ 사용 가능 | **FTPS / WebDAV**                  | ✅ 사용 가능 |
| **멀티 테넌시**                  | ✅ 사용 가능 | **SFTP**                           | ✅ 사용 가능 |
| **MinIO 마이그레이션**           | ✅ 사용 가능 | **무중단 확장**                    | ✅ 사용 가능 |
| **S3 Over RDMA**                 | 🧬 알파     | **KV 버킷**                        | 🧬 알파     |
| **S3 Vector**                    | 🧬 알파     | **이레이저 코딩**                  | ✅ 사용 가능 |
| **네이티브 CLI(rc)**             | ✅ 사용 가능 |                                    |             |

참고:

- **RustFS KMS**: 프로덕션 환경에서는 Vault (KV2 / Transit) 및 AWS KMS 백엔드를 지원합니다. `Local` 및 `Static` 백엔드는 개발과 테스트 전용입니다. 자세한 내용은 [KMS 백엔드 보안 특성](docs/operations/kms-backend-security.md)을 참고하세요.
- **Swift API / SFTP**: 선택적 Cargo 피처(`--features swift`, `--features sftp` 또는 `full`)로 활성화합니다. FTPS와 WebDAV는 기본 빌드에 포함되어 있습니다.
- **S3 Tables**: PyIceberg와 DuckDB 자동 검증이 포함된 Iceberg REST Catalog로 제공되며, 기타 엔진 및 벤더 프로필의 지원 범위는 [S3 Tables 지원 매트릭스](docs/architecture/s3-tables-support-matrix.md)에 명시되어 있습니다.
- **MinIO 마이그레이션**: 기본 빌드는 암호화되지 않은 MinIO `xl.meta`(meta_ver 1–3)를 읽고 `.minio.sys` 버킷 메타데이터와 평문 또는 루트 자격 증명으로 암호화된 IAM 레코드를 `.rustfs.sys`로 단방향 가져오며, MinIO로 암호화된 오브젝트에 대해서는 fail-closed로 동작합니다. `--features m-compatible`을 활성화한 소스 빌드(`default`, `full` 및 릴리스 바이너리/이미지에는 미포함)는 MinIO 내장 정적 KMS(공유 마스터 키를 사용하는 `SSE-S3` / `SSE-KMS`) 및 `SSE-C` 오브젝트와 정적 KMS IAM 레코드도 추가로 읽을 수 있으며, KES / MinKMS로 봉인된 오브젝트는 모든 빌드에서 지원되지 않습니다. 자세한 내용은 [MinIO 파일 형식 상호운용성](docs/architecture/minio-file-format-compat.md)을 참고하세요.

## RustFS vs MinIO 성능

**부하 테스트 환경:**

| 항목     | 사양     | 비고                                                     |
| -------- | -------- | -------------------------------------------------------- |
| CPU      | 2 Core   | Intel Xeon (Sapphire Rapids) Platinum 8475B, 2.7/3.2 GHz |
| 메모리   | 4GB      |                                                          |
| 네트워크 | 15Gbps   |                                                          |
| 드라이브 | 40GB x 4 | IOPS 3800 / 드라이브                                     |

<https://github.com/user-attachments/assets/2e4979b5-260c-4f2c-ac12-c87fd558072a>

### RustFS vs 기타 오브젝트 스토리지

| 항목               | RustFS                                                                                                                                      | 기타 오브젝트 스토리지                                                          |
| :----------------- | :------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------ |
| **콘솔 경험**      | **강력한 콘솔**<br>포괄적인 관리 인터페이스 제공.                                                                                           | **기본 / 제한적 콘솔**<br>지나치게 단순하거나 핵심 기능이 부족한 경우가 많음.   |
| **언어 및 안전성** | **Rust 기반**<br>설계 단계부터 메모리 안전성 보장.                                                                                          | **Go 또는 C 기반**<br>GC 일시 중지 또는 메모리 누수 가능성.                     |
| **데이터 주권**    | **텔레메트리 없음 / 완전 준수**<br>무단 국외 데이터 유출 방지. GDPR (EU/UK), CCPA (미국), APPI (일본) 준수.                                 | **잠재적 위험**<br>법적 노출 및 원치 않는 데이터 텔레메트리 가능성.             |
| **라이선스**       | **관대한 Apache 2.0**<br>비즈니스 친화적이며 독소 조항 없음.                                                                                | **제한적인 AGPL v3**<br>라이선스 함정 및 지식재산권 오염 위험.                  |
| **호환성**         | **S3 호환 코어**<br>주요 S3 호환 클라이언트와 동작하며 호환성 매트릭스로 범위 관리.                                                         | **가변적인 호환성**<br>특정 클라우드 벤더나 API 지원이 부족할 수 있음.          |
| **엣지 및 IoT**    | **강력한 엣지 지원**<br>안전하고 혁신적인 엣지 디바이스에 이상적.                                                                           | **취약한 엣지 지원**<br>엣지 게이트웨이에는 지나치게 무거운 경우가 많음.        |
| **리스크 프로필**  | **엔터프라이즈 리스크 완화**<br>명확한 IP 권리로 상업적 사용에 안전.                                                                        | **법적 리스크**<br>지식재산권 모호성 및 사용 제약.                              |

## 최신 소식 받기

GitHub에서 RustFS에 스타를 남기면 새 릴리스 소식을 즉시 받아볼 수 있습니다.

<img src="https://github.com/user-attachments/assets/7ee40bb4-3e46-4eac-b0d0-5fbeb85ff8f3" />

## 빠른 시작

> [!IMPORTANT]
> **풀 확장 안내:**
>
> - 단일 노드 단일 드라이브(SNSD) 배포는 독립된 로컬 경로로만 지원됩니다. 제자리에서 확장하거나 풀로 추가할 수 없습니다. 멀티 드라이브 토폴로지로 전환하려면 새 배포를 생성하고 S3를 통해 데이터를 마이그레이션하세요.
> - 기존 멀티 드라이브 풀의 엔드포인트와 Erasure Set 너비는 그대로 유지하고, 새 풀을 추가하는 방식으로 확장하세요. 말줄임표(`...`) 기반 확장 시 모든 풀 인자에는 말줄임표 표현식이 포함되어야 하며 최소 두 개 이상의 드라이브 엔드포인트로 확장되어야 합니다.
> - 단일 노드 멀티 드라이브 풀과 노드당 1개 드라이브를 갖는 멀티 노드 풀은 유효한 Erasure Set 구성 및 EC 설정을 충족하는 경우 허용되지만, 허용된다고 해서 호스트 장애 허용성이 보장되는 것은 아닙니다.
>
> 이 토폴로지 규칙은 MinIO를 따르지만 자동 패리티 선택 방식은 두 프로젝트 간에 다릅니다. 배포를 확장하기 전에 [풀 레이아웃 호환성 및 회귀 테스트](docs/testing/pool-layout-compatibility.md)를 확인하세요.

RustFS를 시작하려면 다음 단계를 따르세요:

### 1. 원클릭 설치 (옵션 1)

```bash
curl -O https://rustfs.com/install_rustfs.sh && bash install_rustfs.sh
```

### 2. Docker 빠른 시작 (옵션 2)

RustFS 컨테이너는 비루트 사용자 `rustfs`(UID/GID `10001:10001`)로 실행됩니다. Docker 또는 Compose에서 호스트 디렉터리를 바인드 마운트할 경우, 마운트된 모든 경로에 해당 사용자의 쓰기 권한이 있어야 하며 그렇지 않으면 권한 거부 오류로 시작에 실패할 수 있습니다. 이는 데이터 디렉터리, 로그 디렉터리, 그리고 `RUSTFS_TLS_PATH` 활성화 시 TLS 인증서 디렉터리 모두에 적용됩니다.

**기존 데이터 볼륨 업그레이드:** 일부 구버전 이미지는 root로 실행되었습니다. 이미지를 교체해도 마운트된 파일의 소유권은 바뀌지 않습니다. 비루트 이미지로 업그레이드하기 전에 해당 볼륨을 사용하는 인스턴스를 중지하고, 실제 호스트 마운트 경로와 런타임 UID/GID를 확인한 뒤 모든 기존 데이터 및 로그 디렉터리에 해당 권한을 부여하세요. 기본 UID/GID를 사용하는 일반 Docker 바인드 마운트에서는 호스트에서 `sudo chown -R 10001:10001 /actual/data /actual/logs`를 실행합니다. 각 데이터 마운트마다 반복하되 무관한 공유 디렉터리에는 재귀 적용하지 마세요. Kubernetes, NFS, ACL 및 rootless UID 매핑 환경에서는 별도의 소유권 또는 접근 제어 조정이 필요할 수 있습니다.

RustFS는 로컬 디스크를 열 때 각 데이터 루트와 고정 내부 메타데이터 디렉터리에서 작은 임시 파일의 생성, 쓰기, 삭제를 검사합니다. 검사에 실패하면 기존 시작/쿼럼 규칙에 따라 해당 디스크가 거부되고 파일시스템 오류가 기록됩니다(Unix 권한 진단에는 런타임 UID/GID와 경로 소유자가 포함됩니다). 이는 기존 버킷이나 오브젝트에 대한 재귀 스캔이 아니므로 내부 콘텐츠에 대한 접근 권한도 함께 보장되어야 합니다. RustFS는 소유권을 자동으로 변경하지 않습니다. 마이그레이션 후에는 정상 헬스 엔드포인트만 믿지 말고 업로드, 다운로드, 삭제를 직접 검증하세요.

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

현재 릴리스 파이프라인으로 배포되는 공식 릴리스 이미지는 Cosign 키리스 서명 방식으로 다이제스트 기준 서명되며, SLSA 프로비넌스(provenance)와 CycloneDX SBOM 증명(attestation)을 포함합니다. 배포 전에 릴리스 노트의 정확한 이미지 다이제스트를 검증하세요:

```bash
IMAGE="docker.io/rustfs/rustfs@sha256:<index-digest>"
IMAGE_IDENTITY="https://github.com/rustfs/rustfs/.github/workflows/release-publish.yml@refs/heads/main"
cosign verify --certificate-identity "$IMAGE_IDENTITY" --certificate-oidc-issuer https://token.actions.githubusercontent.com "$IMAGE"
gh attestation verify "oci://$IMAGE" --repo rustfs/rustfs --cert-identity "$IMAGE_IDENTITY"
```

프로비넌스, SBOM 및 릴리스 에셋 검증 명령은 [릴리스 검증](docs/operations/release-pipeline.md#verify-a-published-release)을 참고하세요.

Docker 대신 [podman](https://github.com/containers/podman)을 사용하는 경우 아래 명령으로 RustFS를 실행할 수 있습니다:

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

바인드 마운트된 인증서 디렉터리로 TLS를 활성화하는 경우에도 동일하게 준비하세요:

```bash
mkdir -p certs
chown -R 10001:10001 certs
```

루트 디렉터리의 `docker-compose-simple.yml` 파일로 Docker Compose를 사용할 수도 있습니다:

```bash
docker compose -f docker-compose-simple.yml up -d
```

로컬 Console은 `http://127.0.0.1:9001/rustfs/console/`에서 엽니다. 브라우저는 S3 및 STS에 `http://127.0.0.1:9000`을 사용합니다. `localhost`는 브라우저에서 서로 다른 출처(origin)로 취급되므로 일관되게 `127.0.0.1`을 사용하세요. `docker-compose.yml`의 `dev` 프로필은 추가 인스턴스에 9011 및 9010 포트를 사용합니다. 선택 사항인 `proxy` 프로필은 S3, STS 및 Console 에셋을 제공합니다. 전체 Console 및 Admin V5에는 제한된 관리 포트를 사용하세요.

Compose 예제는 S3를 호스트에 게시하고 관리를 호스트 루프백에 바인딩합니다. `docker-compose-simple.yml`에서는 `RUSTFS_CONSOLE_PORT`가 호스트 관리 포트를 설정하며 컨테이너는 여전히 9001에서 수신합니다. 원격 관리 클라이언트가 접근해야 하는 경우 `RUSTFS_MANAGEMENT_HOST_IP`를 명시적인 사설 호스트 주소로 설정하세요. 제한된 컨테이너 네트워크의 프록시는 호스트 관리 포트 매핑 없이 `rustfs:9001`에 접근할 수 있습니다.

TLS 또는 원격 브라우저 환경에서는 `RUSTFS_CONSOLE_S3_ENDPOINT` 및 `RUSTFS_CONSOLE_STS_ENDPOINT`를 [브라우저에서 접근 가능한 URL](crates/config/README.md#browser-endpoints-for-the-embedded-console)로 재정의하고, `RUSTFS_CORS_ALLOWED_ORIGINS`를 비표준 포트를 포함한 정확한 Console 출처(origin)로 설정하세요. 신뢰할 수 있는 동일 출처 프록시가 이미 S3와 STS를 라우팅하고 있다면, 세 가지 Compose 변수를 모두 빈 문자열로 설정해 로컬 기본값을 비활성화하세요.

디커미션 예제는 RustFS S3 API를 `http://127.0.0.1:9100`에, 관리를 `http://127.0.0.1:9101`에 게시합니다. 관측성 예제는 각각 `http://127.0.0.1:9000`과 `http://127.0.0.1:9001`에 게시합니다. 두 예제 모두 컨테이너 포트 9000과 9001을 사용합니다. [사이트 복제 예제](.docker/test/site-replication/README.md#ports)는 사이트별로 해당 컨테이너 포트를 별도로 매핑합니다.

릴리스 및 소스 개발 이미지는 자동 게시(`-P`)를 위해 S3 포트만 광고합니다. 호스트에서 접근해야 하는 경우 `-p 127.0.0.1:9001:9001`로 관리를 명시적으로 게시하세요. `RUSTFS_CONSOLE_ENABLE=false`는 관리 리스너를 유지하면서 웹 UI를 비활성화합니다. 호스트 네트워킹을 사용하는 경우 컨테이너가 호스트 네트워크에 직접 바인딩되므로 `RUSTFS_CONSOLE_ADDRESS`를 루프백 또는 사설 호스트 주소로 설정하세요. 공유 컨테이너 또는 Pod 네트워크에서는 포트 9001에 대한 접근을 제한하세요.

게시된 주소나 포트를 변경한 후에는 `compose up -d`로 컨테이너를 다시 생성하세요. 롤백하려면 이전 이미지 다이제스트와 Compose 구성을 복원한 다음 기존 데이터 마운트로 컨테이너를 다시 생성하세요.

호스트 바인드 마운트로 Compose를 실행하기 전에:

- 마운트된 모든 호스트 경로가 `10001:10001`로 쓰기 가능한지 확인하세요.
- TLS를 활성화하는 경우 `/opt/tls`용 인증서 마운트도 `10001:10001`로 읽기 가능한지 확인하세요.
- 호스트 소유권을 맞추기 어려운 경우 대신 `rustfs` 서비스를 `user: "<host-uid>:<host-gid>"`로 실행하세요.
- `docker-compose-simple.yml`에는 이름 지정 볼륨용 `volume-permission-helper` 서비스가 포함되어 있습니다. 호스트 바인드 마운트 경로는 사용자가 사전에 준비해야 합니다.

마찬가지로 podman으로도 실행할 수 있습니다:

```bash
podman compose -f docker-compose-simple.yml up -d
```

Webhook 알림 빠른 시작 (Docker):

```bash
docker run -d --name rustfs -p 9000:9000 \
  -e RUSTFS_NOTIFY_ENABLE=true \
  -e RUSTFS_NOTIFY_WEBHOOK_ENABLE_PRIMARY=on \
  -e RUSTFS_NOTIFY_WEBHOOK_ENDPOINT_PRIMARY=http://<host-ip>:3020/webhook \
  -e RUSTFS_NOTIFY_WEBHOOK_QUEUE_DIR_PRIMARY=/tmp/rustfs-events \
  -e RUSTFS_OUTBOUND_ALLOW_ORIGINS=http://<host-ip>:3020 \
  rustfs/rustfs:latest
```

참고:
- `RUSTFS_NOTIFY_ENABLE=true`는 전역 알림 모듈 스위치를 활성화합니다.
- ARN `arn:rustfs:sqs::primary:webhook`에는 `_PRIMARY` 접미사가 붙은 인스턴스별 환경 변수를 사용합니다.
- 큐 디렉터리를 생략하면 공식 이미지는 `/opt/rustfs/events`를 영구 `/data` 볼륨에 매핑하므로 런타임 사용자가 쓸 수 있고 대기 중인 이벤트도 컨테이너 재생성 후 유지됩니다. 다른 배포 구조를 쓰는 경우 `queue_dir`을 재정의하거나 `RUSTFS_TARGET_STORE_DIR`을 설정해 모든 기본 큐 경로를 옮기세요(네이티브 Windows 기본값은 `%ProgramData%\RustFS`). 자세한 내용은 [Target queue storage](docs/operations/target-queue-storage.md)를 참고하세요.
- `RUSTFS_NOTIFY_WEBHOOK_SKIP_TLS_VERIFY_PRIMARY`의 기본값은 `false`입니다. 활성화하면 Webhook TLS 인증서 검증을 건너뛰어 MITM 공격에 노출되며 시작 시 경고가 출력됩니다. 사설 CA에는 `RUSTFS_NOTIFY_WEBHOOK_CLIENT_CA_PRIMARY` 사용을 권장합니다.
- `1.0.0-beta.11`부터 사설 네트워크나 컨테이너 네트워크의 Webhook 엔드포인트(`Docker Compose service names`, `host.docker.internal`, RFC 1918 주소)는 정확한 오리진 `scheme://host:port`(경로 제외)가 `RUSTFS_OUTBOUND_ALLOW_ORIGINS`에 등록되어 있지 않으면 차단됩니다. 자세한 내용은 [Outbound Connection Policy](docs/operations/outbound-connection-policy.md)를 참고하세요.

**참고**: 실행 전에 `docker-compose.yml` 파일을 검토하는 것을 권장합니다. 여기에는 RustFS 관측성에 유용한 Grafana, Prometheus, Jaeger 등의 서비스가 정의되어 있습니다. Redis나 Nginx 컨테이너를 실행하려면 해당 프로파일을 지정하세요.

### 3\. 소스에서 빌드 (옵션 3) – 고급 사용자

멀티 아키텍처 지원과 함께 소스에서 RustFS Docker 이미지를 직접 빌드하려는 개발자용 안내입니다:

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

`docker-buildx.sh` 스크립트는 다음을 지원합니다:

- **멀티 아키텍처 빌드**: `linux/amd64`, `linux/arm64`
- **자동 버전 감지**: Git 태그 또는 커밋 해시 사용
- **유연한 레지스트리 지원**: Docker Hub, GitHub Container Registry 등 지원
- **빌드 최적화**: 캐싱 및 병렬 빌드 포함

편의를 위해 Make 타깃도 사용할 수 있습니다:

```bash
make docker-buildx                    # Build locally
make docker-buildx-push               # Build and push
make docker-buildx-version VERSION=1.0.5  # Build specific version
make help-docker                      # Show all Docker-related commands
```

> **주의 (macOS 크로스 컴파일)**: macOS는 기본 `ulimit -n` 값이 256으로 유지되므로 Linux 타깃으로 `cargo zigbuild`나 `./build-rustfs.sh --platform ...`을 실행할 때 `ProcessFdQuotaExceeded` 오류가 발생할 수 있습니다. 빌드 스크립트가 자동으로 한도를 높이려 시도하지만 경고가 계속 표시되면 빌드 전에 셸에서 `ulimit -n 4096`(이상)을 실행하세요.

### 4\. Helm Chart로 배포 (옵션 4) – 클라우드 네이티브

Kubernetes 클러스터에 RustFS를 설치하려면 [Helm Chart README](https://charts.rustfs.com/)의 안내를 따르세요.

스캐너 속도 조절, 사이클 예산, 비트롯 주기, 수명 주기 전환 상태 및 단일 노드 단일 디스크 유휴 CPU 튜닝은 [Scanner Runtime Controls](docs/operations/scanner-runtime-controls.md)를 참고하세요. 재현 가능한 스캐너 부하 검증은 [Scanner Benchmark Runbook](docs/operations/scanner-benchmark-runbook.md)을, 느린 스토리지에서의 드라이브 타임아웃 조정(대규모 프리픽스 `ListObjects`의 워크 지연 예산 포함)은 [Drive Timeout Tuning](docs/operations/drive-timeout-tuning.md)을 확인하세요.

### 5\. Nix Flake (옵션 5)

[Flakes가 활성화된 Nix](https://nixos.wiki/wiki/Flakes#Enable_flakes)를 사용하는 경우:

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

이 Flake는 NixOS 모듈과 RustFS `rc` 클라이언트도 함께 제공합니다. 두 모듈이 모두 사용 가능한 경우 Flake의 모듈이 내장 NixOS RustFS 모듈을 대체합니다.

시크릿이 Nix 스토어에 저장되지 않도록 런타임 파일(예: `sops-nix` 또는 `agenix`)을 통해 인증 정보를 제공하세요:

```nix
imports = [ inputs.rustfs.nixosModules.rustfs ];

services.rustfs = {
  enable = true;
  accessKeyFile = "/run/secrets/rustfs-access-key";
  secretKeyFile = "/run/secrets/rustfs-secret-key";
  volumes = [ "/var/lib/rustfs" ];
};
```

S3 호환 클라이언트는 `nix profile install github:rustfs/rustfs#rustfs-client`(실행 파일 이름은 `rc`)로 설치하거나, 시스템 구성에서 `inputs.rustfs.packages.${pkgs.system}.rustfs-client`를 사용하세요.

### 6\. X-CMD (옵션 6)

[x-cmd](https://www.x-cmd.com/install/rustfs) 사용자라면 다음 명령을 사용할 수 있습니다:

```bash
# Run directly without installing
x rustfs

# Download the binary and install it to the global environment
x env use rustfs
rustfs --help
```

### 7\. SwarmCLI 차트를 이용한 Docker Swarm (옵션 7)

오픈소스 [SwarmCLI `rustfs` 차트](https://github.com/Eldara-Tech/swarmcli-charts/tree/main/charts/rustfs)를 사용해 Docker Swarm에서 RustFS를 단일 노드 서비스나 노드당 피어 1개의 분산 이레이저 코딩 클러스터로 실행하려면 [SwarmCLI 차트 가이드](https://docs.rustfs.com/en/installation/cloud-native/swarmcli-chart)를 따르세요. 이 차트는 루트 자격 증명을 Docker secrets에 저장하며 기본 `rustfsadmin` 키를 거부하고, 버전별 릴리스로 업그레이드 및 롤백을 지원하며 Traefik을 통해 HTTPS로 S3 API를 제공할 수 있습니다. 콘솔은 사용자가 활성화할 때까지 꺼져 있습니다. 이 차트와 [SwarmCLI](https://github.com/Eldara-Tech/swarmcli)는 RustFS 프로젝트가 아닌 Eldara Tech에서 유지 관리합니다.

---

### RustFS 접속하기

1. 위의 로컬 컨테이너 예시에서는 `http://127.0.0.1:9001/rustfs/console/`에서 **Console을 엽니다**. 다른 배포 환경에서는 설정된 관리 URL을 사용하세요.
    - 기본 자격 증명: `rustfsadmin` / `rustfsadmin`
2. **버킷 생성**: 콘솔에서 오브젝트를 저장할 새 버킷을 생성합니다.
3. **오브젝트 업로드**: 콘솔에서 직접 파일을 업로드하거나 S3 호환 API/클라이언트를 사용해 RustFS 인스턴스와 상호작용할 수 있습니다.

**참고**: `https`로 RustFS 인스턴스에 접속하려면 [TLS 구성 문서](https://docs.rustfs.com/integration/tls-configured)를 참고하세요.

### OIDC Roles Claim (Microsoft Entra ID)

RustFS는 역할 값이 포함된 OIDC 클레임을 기존 인가 파이프라인에 매핑할 수 있습니다. `roles_claim` 설정은 **선택 사항**이며, 미설정 또는 빈 값일 때는 기존 RustFS 버전과 동일하게 `groups` 클레임만 인가에 반영됩니다. Microsoft Entra ID 앱 역할의 경우 `roles_claim=roles`로 설정하면 콘솔 관리자 확인과 버킷 IAM 정책 모두에서 해당 역할을 평가할 수 있습니다.

환경 변수 설정 예시 (역할 클레임 선택 활성화):

```bash
RUSTFS_IDENTITY_OPENID_ENABLE=on
RUSTFS_IDENTITY_OPENID_CONFIG_URL="https://login.microsoftonline.com/<tenant-id>/v2.0/.well-known/openid-configuration"
RUSTFS_IDENTITY_OPENID_CLIENT_ID="<client-id>"
RUSTFS_IDENTITY_OPENID_CLIENT_SECRET="<client-secret>"
RUSTFS_IDENTITY_OPENID_SCOPES="openid,profile,email"
RUSTFS_IDENTITY_OPENID_GROUPS_CLAIM="groups"
RUSTFS_IDENTITY_OPENID_ROLES_CLAIM="roles"
```

정책 조건 예시 (`jwt:roles`로 앱 역할을 직접 평가하며, `roles_claim`이 설정된 경우 RustFS는 기존 정책과의 하위 호환성을 위해 해당 값을 `jwt:groups`에도 병합합니다):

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

## 문서

구성 옵션, API 레퍼런스 및 고급 활용법을 포함한 자세한 내용은 [공식 문서](https://docs.rustfs.com)에서 확인하세요.

## 도움 받기

질문이 있거나 지원이 필요한 경우:

- 자주 묻는 질문과 해결책은 [FAQ](https://github.com/rustfs/rustfs/discussions/categories/q-a)를 확인하세요.
- 질문과 경험 공유는 [GitHub Discussions](https://github.com/rustfs/rustfs/discussions)에 참여해 주세요.
- 버그 제보나 기능 요청은 [GitHub Issues](https://github.com/rustfs/rustfs/issues)에 이슈를 등록해 주세요.

## 링크

- [Documentation](https://docs.rustfs.com) - 꼭 읽어봐야 할 매뉴얼
- [Changelog](https://github.com/rustfs/rustfs/releases) - 변경 및 수정 내역
- [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA) - RustFS 커뮤니티와 채팅

## 연락처

- **버그 제보**: [GitHub Issues](https://github.com/rustfs/rustfs/issues)
- **비즈니스**: [hello@rustfs.com](mailto:hello@rustfs.com)
- **채용**: [jobs@rustfs.com](mailto:jobs@rustfs.com)
- **Slack 채널**: [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA)
- **기여하기**: [CONTRIBUTING.md](CONTRIBUTING.md)

## 기여자

RustFS는 커뮤니티 주도의 프로젝트이며 모든 기여에 감사드립니다. RustFS를 더 나은 프로젝트로 만들어 준 훌륭한 분들은 [Contributors](https://github.com/rustfs/rustfs/graphs/contributors) 페이지에서 확인하실 수 있습니다.

<a href="https://github.com/rustfs/rustfs/graphs/contributors">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-light.svg" alt="RustFS 기여자">
</picture>
</a>

## 스타 히스토리

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-light.svg" alt="RustFS 스타 히스토리 차트">
</picture>

## 라이선스

[Apache 2.0](https://opensource.org/licenses/Apache-2.0)

**RustFS**는 RustFS, Inc.의 상표입니다. 기타 모든 상표는 각 소유자의 자산입니다.
