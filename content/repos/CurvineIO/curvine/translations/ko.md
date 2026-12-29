<div align=center>
<img src="https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/static/img/curvine_logo.svg",  width="180" height="200">
</div>

![curvine-font-dark](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/static/img/curvine_font_dark.svg#gh-light-mode-only)
![curvine-font-light](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/static/img/curvine_font_white.svg#gh-dark-mode-only)
<p align="center">
  English |
  <a href="https://github.com/CurvineIO/curvine/blob/main/README_zh.md">简体中文</a> |
  <a href="https://github.com/CurvineIO/curvine/blob/main/README_tr.md">Türkçe</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=de">Deutsch</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=es">Español</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=fr">français</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=ja">日本語</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=ko">한국어</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=pt">Português</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=ru">Русский</a>
</p>

<p align="center">
  <a href="https://www.cncf.io/projects/curvine/"><img src="https://img.shields.io/badge/CNCF-Sandbox-0086FF?logo=cncf&logoColor=white" alt="CNCF Sandbox"></a>
  <a href="https://landscape.cncf.io/?item=runtime--cloud-native-storage--curvine"><img src="https://img.shields.io/badge/CNCF%20Landscape-5699C6" alt="CNCF Landscape"></a>
  <a href="https://github.com/CurvineIO/curvine/releases"><img src="https://img.shields.io/github/v/release/CurvineIO/curvine?include_prereleases" alt="Release"></a>
  <a href="https://opensource.org/licenses/Apache-2.0"><img src="https://img.shields.io/badge/License-Apache%202.0-blue.svg" alt="License"></a>
  <a href="https://www.rust-lang.org"><img src="https://img.shields.io/badge/Rust-1.86%2B-orange" alt="Rust"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/CurvineIO/curvine"><img src="https://api.scorecard.dev/projects/github.com/CurvineIO/curvine/badge" alt="OpenSSF Scorecard"></a>
  <a href="https://www.bestpractices.dev/projects/18082"><img src="https://www.bestpractices.dev/projects/18082/badge" alt="OpenSSF Best Practices"></a>
  <a href="https://app.fossa.com/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine?ref=badge_shield"><img src="https://app.fossa.com/api/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine.svg?type=shield" alt="FOSSA Status"></a>
</p>

<p align="center">
  <a href="https://inviter.co/cncf"><img src="https://img.shields.io/badge/Slack-Join%20our%20community-4A154B?style=for-the-badge&logo=slack&logoColor=white" alt="Join our Slack"></a><br>
  CNCF Slack에 참여한 뒤 <code>#curvine</code> 채널에 참여하세요.
</p>

<p align="center">
  <b>AI 네이티브, 클라우드 네이티브 파일 시스템.</b><br>
  객체 스토리지 위에서 완전한 POSIX 시맨틱을 제공하며, 다계층 분산 캐시가 내장되어 있습니다.<br>
  AI 학습, 추론 및 AI 에이전트 플랫폼을 위해 Rust로 구축되었습니다.
</p>

<p align="center">
  <a href="#-quick-start">빠른 시작</a> ·
  <a href="https://curvineio.github.io/docs/">문서</a> ·
  <a href="#-performance">벤치마크</a> ·
  <a href="#-community">커뮤니티</a>
</p>

---

## ✨ Curvine을 선택하는 이유

객체 스토리지는 저렴하고 내구성이 뛰어나지만, AI 워크로드는 빠른 로컬 파일 시스템을 기대합니다. Curvine은 그 사이에 위치합니다. 데이터는 S3(또는 호환되는 모든 스토리지)에 유지되고, 애플리케이션은 메모리, SSD, HDD 캐시로 뒷받침되는 POSIX 파일 시스템을 보게 됩니다.

- **GPU에 충분한 속도.** 동일한 AWS 인스턴스 유형에서 진행한 [MLPerf Storage v2.0 비교](https://curvineio.github.io/blog/2026/09/07/mlperf-storage-curvine-vs-alluxio) 에서 오픈소스 Curvine은 8번의 실행 중 6번에서 가속기 활용률 면에서 Alluxio Enterprise AI가 제출한 결과를 앞섰습니다.
- **진정한 POSIX 호환성.** FUSE 마운트는 [Linux Test Project(LTP) 파일 시스템 테스트 1,129개를 오류 없이 통과](https://curvineio.github.io/blog/2026/08/11/curvine-ltp-compatibility) 했으므로 `git`, Vite, `inotify` 같은 도구가 수정 없이 동작합니다.
- **대규모 에이전트를 위한 설계.** 단일 클러스터가 50억 개의 파일을 수용합니다. Kubernetes에서는 새 볼륨이 단순한 `mkdir` 이므로 볼륨별 클라우드 API 호출 없이 [EKS에서 10,000개 이상의 상태 저장 에이전트 Pod를 실행](https://curvineio.github.io/blog/2026/07/07/ai-agent-storage-curvine-eks) 할 수 있습니다.
- **LLM 추론에서 입증됨.** AWS는 [Amazon SageMaker HyperPod에서 Curvine을 활용한 계층형 KV 캐시](https://aws.amazon.com/blogs/machine-learning/tiered-kv-cache-for-large-llms-on-amazon-sagemaker-hyperpod-with-curvine/) 레퍼런스 아키텍처를 공개했습니다.
- **벤더 종속 없음.** 파일은 S3의 객체 경로에 1:1로 매핑됩니다. 버킷에 영속화된 데이터는 Curvine이 중지된 상태에서도 일반 객체로 읽을 수 있습니다.

## 🚀 빠른 시작

### Docker로 체험하기

한 줄의 명령으로 단일 노드 데모 클러스터(master 1개, worker 1개)를 시작합니다:

```bash
curl -fsSL https://curvineio.github.io/install.sh | bash
```

스크립트는 웹 UI 주소와 컨테이너 확인 및 제거 명령을 출력합니다.

### Kubernetes에 배포하기

```bash
helm repo add curvineio https://curvineio.github.io/helm-charts
helm repo update

# Curvine 클러스터
helm upgrade --install curvine curvineio/curvine -n curvine --create-namespace

# 클러스터에 연결 가능해진 후 CSI 드라이버 설치
helm upgrade --install curvine-csi curvineio/curvine-csi -n curvine-system --create-namespace
```

구성은 [Helm 차트](https://github.com/CurvineIO/curvine-helm) 를, `StorageClass` 생성 방법은 [CSI 드라이버 가이드](https://curvineio.github.io/docs/User-Manuals/K8S-CSI-Driver/) 를 참고하세요.

### 소스에서 빌드 및 실행

[빌드 안내](https://curvineio.github.io/docs/Deploy/build-instructions/) 를 따라 `build/dist` 에 패키지를 생성한 뒤 다음을 실행합니다:

```bash
cd build/dist
export CURVINE_MASTER_HOSTNAME=localhost
./bin/curvine-master.sh start
./bin/curvine-worker.sh start
./bin/curvine-fuse.sh start   # /curvine-fuse 에 마운트

bin/cv report                 # 클러스터 상태 확인
bin/cv fs mkdir /hello
ls /curvine-fuse
```

중지하려면 역순으로 `stop` 인자를 주어 동일한 스크립트를 실행하세요: `curvine-fuse.sh`, `curvine-worker.sh`, `curvine-master.sh`.

웹 UI: master는 `http://<host>:9001` , worker는 `http://<host>:9002` .

각 단계의 자세한 내용은 [빠른 시작 가이드](https://curvineio.github.io/docs/Deploy/quick-start/) 에서 확인할 수 있습니다.

## 📈 활용 사례

![use_case](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/docs/1-Overview/img/curvine-scene.png)

| 활용 사례 | Curvine의 역할 |
| --- | --- |
| **AI 에이전트 플랫폼 스토리지** | 수만 개의 상태 저장 에이전트 Pod에 노드당 볼륨 수 제한 없이 밀리초 단위로 프로비저닝되는 전용 POSIX 워크스페이스를 제공합니다. |
| **LLM 학습** | 데이터셋과 체크포인트를 GPU 노드 옆에 캐싱하여 학습이 I/O 대기 시간을 줄이도록 합니다. |
| **모델 배포** | 모든 노드에서 객체 스토리지로부터 내려받는 대신 캐시를 통해 리전 간 모델 가중치를 배포합니다. |
| **멀티모달 데이터 레이크** | 이미지, 비디오, Lance 데이터셋을 로컬 디스크로 복사하지 않고 POSIX를 통해 제공합니다. |
| **OLAP 가속** | StarRocks와 같은 컴퓨팅-스토리지 분리 엔진을 위해 핫 데이터를 캐싱합니다. |
| **빅데이터 처리** | Apache Celeborn을 사용하는 Spark 작업에 원격 셔플 스토리지를 제공합니다. |
| **멀티 클라우드 캐싱** | 서로 다른 클라우드 제공업체의 객체 스토리지 앞단에 단일 캐시 계층을 배치합니다. |

<details>
<summary><b>각 활용 사례 동작 보기</b></summary>

**AI 에이전트 플랫폼 스토리지**

<img src="images/use-cases/01-ai-agent-platform-storage.gif" alt="AI agent platform storage" width="720">

**LLM 학습**

<img src="images/use-cases/02-llm-training-acceleration.gif" alt="LLM training acceleration" width="720">

**모델 배포**

<img src="images/use-cases/03-llm-model-distribution.gif" alt="LLM model distribution" width="720">

**멀티모달 데이터 레이크**

<img src="images/use-cases/04-multimodal-data-lake.gif" alt="Multimodal data lake access" width="720">

**OLAP 가속**

<img src="images/use-cases/05-olap-query-acceleration.gif" alt="OLAP query acceleration" width="720">

**멀티 클라우드 캐싱**

<img src="images/use-cases/06-multi-cloud-data-caching.gif" alt="Multi-cloud data caching" width="720">

</details>

## 🏗️ 아키텍처

![Curvine 아키텍처: 액세스 계층, 프로토콜 계층, 클러스터 코어 및 스토리지 계층](images/curvine-architecture.png)

Curvine은 위 다이어그램에서 색상으로 구분된 4개 계층으로 구성됩니다:

- **접근 계층 (Access layer).** 최상위 워크로드: AI 에이전트 Pod, 학습 및 추론 작업, OLAP 및 빅데이터 엔진, `cv` CLI.
- **프로토콜 계층 (Protocol layer).** 기존 도구가 코드 변경 없이 POSIX(FUSE), S3 호환 게이트웨이, Hadoop FileSystem API, Java/Python/Rust SDK 또는 Kubernetes CSI 드라이버를 통해 연결됩니다.
- **클러스터 코어 (Cluster core).**
  - *제어 평면* 은 메타데이터, 네임스페이스, 스케줄링 및 클러스터 조정을 담당하는 Raft 복제 기반 **master** 입니다. 웹 UI와 메트릭도 제공합니다.
  - *데이터 평면* 은 메모리 → SSD → HDD 캐시에서 데이터를 제공하고 핫 데이터를 자동으로 승격하며 콜드 데이터를 퇴출하는 **worker** 집합입니다.
- **스토리지 계층 (Storage layer).** 객체 스토리지가 영속 사본을 보관합니다: AWS S3, Azure Blob Storage, Google Cloud Storage, Alibaba Cloud OSS, MinIO, 기타 S3 호환 스토리지 또는 HDFS.

메타데이터 요청은 RPC를 통해 master로 전달됩니다. 데이터는 클라이언트와 worker 사이에서 직접 흐릅니다. 캐시 미스 시 worker가 객체 스토리지에서 읽어 오며, 쓰기는 객체 스토리지에 영속화됩니다. Kubernetes에서는 CSI 드라이버가 FUSE 마운트를 PVC로 노출하므로 볼륨 생성이 디렉터리 생성만으로 끝나며 밀리초 단위로 완료됩니다.

## 🧩 기능

| 영역 | 세부 사항 |
| --- | --- |
| **접근 방식** | FUSE 기반 POSIX(`open`, `read`, `write`, `seek`, `rename`, `list`), S3 게이트웨이, Hadoop FileSystem API, Java/Python/Rust SDK |
| **Kubernetes** | 동적 프로비저닝 및 `Immediate` 바인딩을 지원하는 CSI 드라이버, 클러스터용 Helm 차트 |
| **스토리지 백엔드** | AWS S3, Azure Blob Storage, Google Cloud Storage, Alibaba Cloud OSS, MinIO 및 기타 S3 호환 스토리지, HDFS |
| **캐싱** | 메모리 → SSD → HDD 계층, 핫 데이터 자동 승격, 퇴출 및 복제 |
| **성능** | Rust 및 Tokio 비동기 I/O, 제로 카피 데이터 경로, 가비지 컬렉터 없음; 약 100 µs 지연 시간 및 100K QPS 이상 지속 처리 |
| **확장성** | 단일 클러스터에서 최대 50억 개 파일 수용 |
| **신뢰성** | Raft 복제 메타데이터; 파일이 객체 경로에 1:1 매핑되어 객체 스토리지에서 직접 읽기 가능 |
| **관측성** | 모든 구성 요소에 내장된 메트릭 및 웹 UI |

## 📊 성능

### 메타데이터 연산

40개 동시 클라이언트 기준. JuiceFS 및 OSS 수치는 [JuiceFS가 공개한 벤치마크](https://juicefs.com/en/blog/engineering/meta-perf-hdfs-oss-jfs) 에서 가져왔습니다.

| 연산 | Curvine (QPS) | JuiceFS (QPS) | OSS (QPS) |
| --- | --- | --- | --- |
| create | 19,985 | 16,000 | 2,000 |
| open | 60,376 | 50,000 | 3,900 |
| rename | 43,009 | 21,000 | 200 |
| delete | 39,013 | 41,000 | 1,900 |

### Alluxio 대비 읽기 처리량

동일한 하드웨어에서 256 KB 읽기 기준. Alluxio 수치는 [Alluxio 자체 공개 비교 자료](https://www.alluxio.com.cn/alluxio-enterprise-vs-open-source/) 에서 가져왔습니다. "N/A"는 해당 스레드 수에 대해 Alluxio가 결과를 공개하지 않았음을 의미합니다.

| 스레드 | 순차: Curvine (GiB/s) | 순차: Alluxio OSS (GiB/s) | 무작위: Curvine (GiB/s) | 무작위: Alluxio OSS (GiB/s) |
| --- | --- | --- | --- | --- |
| 1 | 2.2 | 0.6 | 0.3 | 0.0 |
| 2 | 3.7 | 1.1 | 0.7 | 0.1 |
| 4 | 6.8 | 2.3 | 1.4 | 0.1 |
| 8 | 8.9 | 4.5 | 2.8 | 0.2 |
| 16 | 9.2 | 7.9 | 5.2 | 0.4 |
| 32 | 9.5 | 8.8 | 7.8 | 0.3 |
| 64 | 9.2 | N/A | 8.7 | N/A |
| 128 | 9.2 | N/A | 9.0 | N/A |

### 리소스 사용량

프로덕션 빅데이터 셔플 워크로드에서 Curvine은 Alluxio보다 메모리를 90% 이상, CPU를 50% 이상 적게 사용했습니다.

FIO 및 작은 파일 읽기를 포함한 더 많은 결과는 [벤치마크 문서](https://curvineio.github.io/docs/Benchmark/) 에 있습니다.

## 📚 더 알아보기

- [문서](https://curvineio.github.io/docs/)
- [아키텍처 심층 분석](https://curvineio.github.io/docs/Architecture/)
- [모범 사례](https://curvineio.github.io/docs/User-Manuals/best-practices/)
- [DeepWiki: 코드베이스에 대해 질문하기](https://deepwiki.com/CurvineIO/curvine)
- [블로그](https://curvineio.github.io/blog)

## 💬 커뮤니티

- **채팅:** [CNCF Slack](https://inviter.co/cncf)에 참여한 뒤 `#curvine` 채널을 검색해 참여하거나, [Discord](https://discord.gg/xfxMQKv3)에서 대화할 수 있습니다.
- **질문 및 아이디어:** [GitHub Discussions](https://github.com/CurvineIO/curvine/discussions)
- **버그 및 기능 요청:** [GitHub Issues](https://github.com/CurvineIO/curvine/issues)
- **Curvine을 사용 중이신가요?** [ADOPTERS.md](ADOPTERS.md) 에 회사를 추가해 주세요.
- **프로젝트 방향성:** [로드맵](ROADMAP.md) 과 [거버넌스](GOVERNANCE.md) 를 확인하세요.

## 🤝 기여하기

기여를 환영합니다. [기여 가이드](CONTRIBUTING.md) 를 읽고 시작하며, [`good first issue`](https://github.com/CurvineIO/curvine/labels/good%20first%20issue) 라벨이 붙은 이슈를 살펴보세요.

<a href="https://github.com/CurvineIO/curvine/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=CurvineIO/curvine" alt="Contributors" />
</a>

[contrib.rocks](https://contrib.rocks/) 로 제작되었습니다.

## 🪐 이름의 유래

"Curvine"은 류츠신의 SF 소설 *삼체* (*The Three-Body Problem*) 에 등장하는 초광속 추진 장치인 *곡률 엔진(curvature engine)* 에서 유래했습니다. 데이터 접근을 가능한 한 빠르게 만든다는 프로젝트의 목표를 담아 이름을 지었습니다.

## ☁️ CNCF

Curvine은 [Cloud Native Computing Foundation](https://www.cncf.io/) 샌드박스 프로젝트입니다.

<p align="center">
  <img src="https://raw.githubusercontent.com/cncf/artwork/main/other/cncf/horizontal/color/cncf-color.svg" width="300" alt="CNCF logo">
</p>

## 📜 라이선스

Curvine은 [Apache License 2.0](LICENSE) 으로 라이선스됩니다.

[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine.svg?type=large)](https://app.fossa.com/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine?ref=badge_large)
