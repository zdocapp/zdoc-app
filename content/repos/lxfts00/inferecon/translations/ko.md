<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lxfts00/inferecon) | 
[English](https://zdoc.app/en/lxfts00/inferecon) | 
[Español](https://zdoc.app/es/lxfts00/inferecon) | 
[Français](https://zdoc.app/fr/lxfts00/inferecon) | 
[日本語](https://zdoc.app/ja/lxfts00/inferecon) | 
[한국어](https://zdoc.app/ko/lxfts00/inferecon) | 
[Português](https://zdoc.app/pt/lxfts00/inferecon) | 
[Русский](https://zdoc.app/ru/lxfts00/inferecon)
# Inferecon

추론형 정보 수집 도구 — 비정형 인텔리전스에서 정형화된 공격 대상 목록으로.

## 핵심 개념

기존 자산 정찰은 스캐닝과 무차별 대입을 통해 "이미 알려진 존재" 정보를 발견합니다. **추론형 수집**은 제3의 차원으로, 알려진 기술 스택에서 출발해 숨겨진 연관 자산을 추론합니다.

```
JD 文本 → LLM 结构化提取 → 规则引擎推断 → 可信度验证 → 攻击面清单
```

6가지 추론 모드: 존재성, 부재성, 명명 규칙, 인프라 귀속, 비정형-정형 추출, 시계열 추론.

Inferecon은 먼저 가장 실용적인 두 가지를 구현합니다: **LLM 구조화 추출** + **존재성 규칙 추론**.

## 빠른 시작

```bash
cd Projects/inferecon
pip install -e ".[dev]"

# 配置 API Key — 编辑项目根目录的 .env 文件
# DEEPSEEK_API_KEY=sk-your-key-here
# ANTHROPIC_API_KEY=sk-ant-your-key-here
# KIMI_API_KEY=sk-your-key-here
# GLM_API_KEY=your-key-here

# 分析一篇 JD
inferecon scan --jd-file job.txt --company "Acme Corp" --model deepseek

# 或直接用 python -m（不需要配置 PATH）
python -m src.cli.main scan --jd-file job.txt --model deepseek-reasoner

# 查看可用的 LLM provider
inferecon providers

# JSON 输出
inferecon scan --jd-file job.txt --output json --output-file result.json

# 验证推断出的目标（DNS/TCP 探测）
inferecon verify
```

## 멀티 모델 지원

내장된 Provider 추상화 계층을 통해 통합 인터페이스로 다양한 LLM에 라우팅합니다:

| 별칭 | 실제 모델 | API |
|------|---------|-----|
| `claude` | Claude Sonnet 4.5 | Anthropic 네이티브 |
| `claude-haiku` | Claude Haiku 4.5 | Anthropic 네이티브 |
| `kimi` | Moonshot v1 128k | OpenAI 호환 |
| `deepseek` | DeepSeek Chat | OpenAI 호환 |
| `deepseek-reasoner` | DeepSeek Reasoner | OpenAI 호환 |
| `glm` | GLM-4 Plus | OpenAI 호환 |
| `glm-4-flash` | GLM-4 Flash | OpenAI 호환 |

`deepseek/deepseek-chat`, `anthropic/claude-opus-4-8`과 같은 Provider 접두사 구문도 지원합니다.

## API Key 설정

세 가지 방법이 있으며, 우선순위가 높은 순서대로 적용됩니다:

1. **환경 변수** — `$env:DEEPSEEK_API_KEY = "sk-..."`
2. **프로젝트 .env 파일** — 프로젝트 루트 디렉터리의 `.env` 편집 (권장)
3. **사용자 수준 .env 파일** — `~/.inferecon.env` (프로젝트 간 공유)

```env
# 项目根目录 .env
DEEPSEEK_API_KEY=sk-your-deepseek-key-here
ANTHROPIC_API_KEY=sk-ant-your-key-here
KIMI_API_KEY=sk-your-key-here
GLM_API_KEY=your-key-here
```

`.gitignore`에 `.env`와 `*.db`가 무시되도록 이미 설정되어 있어 키가 커밋되지 않습니다.

## 출력 레이아웃 예시

```
╭────────────────╮
│ Inferecon Scan │
│ 目标: AcmeCorp │
╰────────────────╯

📋 提取结果（Acme Corp / Senior Backend Engineer）

  技术栈 (8):
    🟢 Docker        0.95  存在性推断: Docker Compose → Docker
    🟢 Kubernetes     1.00  从JD提取
    🟢 Kafka          0.95  从JD提取
    ...

  推断 (5):
    🟡 etcd           0.95  K8s 默认使用 etcd 作为后端存储
    🟡 Kafka:9092     0.81  Kafka 默认监听 9092 端口
    ...

════════════════════════════════════════════
✅ 提取 8 项 | 💡 推断 5 项 | 🔤 1234 tokens
════════════════════════════════════════════
```

## 프로젝트 구조

```
inferecon/
├── src/
│   ├── cli/
│   │   ├── main.py          # Click CLI 入口（scan / providers / verify）
│   │   └── output.py         # Rich 终端输出格式化
│   ├── extractors/
│   │   ├── base.py           # 提取器基类
│   │   └── jd_extractor.py   # 招聘 JD 提取器
│   ├── llm/
│   │   ├── client.py         # 多 Provider 统一接口（Anthropic + OpenAI 兼容）
│   │   ├── prompts.py        # 提示词模板
│   │   └── structured_output.py  # Pydantic 输出校验
│   ├── models/
│   │   ├── base.py           # SQLAlchemy Base
│   │   ├── entity.py         # 技术实体（technology/service/subdomain...）
│   │   ├── relationship.py   # 实体关系
│   │   ├── extraction.py     # 提取记录
│   │   └── inference_record.py   # 推断审计记录（Phase 2）
│   ├── store/
│   │   ├── database.py       # 异步 SQLite 连接管理
│   │   └── entity_store.py   # 实体 CRUD 操作
│   ├── inference/
│   │   └── existential.py    # 存在性推断引擎
│   └── verify/
│       └── verifier.py       # 推断验证器（DNS / TCP 探测）
├── config/
│   ├── default.yaml          # 默认配置（LLM fallback chain / 推断参数）
│   ├── prompts/
│   │   └── jd_extraction.yaml
│   └── rules/
│       ├── existential_rules.yaml  # 存在性推断规则（容器/数据库/CI/消息队列等）
│       └── web_apps.yaml           # Web 应用推断规则（网关/Swagger/认证等）
├── tests/
│   ├── test_llm/test_client.py           # LLM 路由和解析测试
│   ├── test_extractors/test_jd_extractor.py
│   └── test_inference/test_existential.py  # 推断引擎测试
├── pyproject.toml
├── .env.example              # （查看 .env 示例）
└── .gitignore
```

## Phase 2 기능

### 교차 소스 신뢰도 향상

동일한 기술이 여러 JD에 등장하면 신뢰도가 자동으로 상승합니다 (기본값 ×1.2, 상한 0.98).

### 추론 감사 추적

모든 추론은 `inference_records` 테이블에 기록되며 완전한 체인 관계를 포함합니다:
- 추론 유형 (existential / cross_source_boost)
- 원본 엔티티 → 대상 엔티티
- 기본 신뢰도 → 최종 신뢰도
- 추론 로직
- 검증 상태 (pending / verified / refuted)

### 모듈형 규칙 팩

규칙은 YAML 파일 형태로 `config/rules/` 디렉터리에 저장되며 모든 `*.yaml` 파일을 자동으로 로드합니다.
새 규칙을 추가하려면 코드를 수정할 필요 없이 새 YAML 파일만 생성하면 됩니다.

```yaml
# 规则格式示例
rules:
  - if_entity: {type: "technology", name: "Kubernetes"}
    then_entity: {type: "technology", name: "etcd"}
    confidence: 0.95
    logic: "K8s 默认使用 etcd 作为后端存储"
    additional:
      - {type: "service", name: "kube-apiserver:6443"}
```

### 추론 검증 (inferecon verify)

데이터베이스에서 검증되지 않은 추론을 읽어와 DNS 확인 및 TCP 연결을 통해 대상이 실제로 존재하는지 검증합니다.

```bash
inferecon verify              # 验证所有 pending 推断
inferecon verify --timeout 10 # 自定义超时
```

## CLI 명령어 참고

```
inferecon scan      扫描目标（从 JD 提取 + 推断）
  --jd TEXT          粘贴 JD 文本
  --jd-file PATH     从文件读取 JD
  --company TEXT     公司名称
  --job-title TEXT   岗位名称
  --model TEXT       LLM 模型 (claude / kimi / deepseek / glm)
  --provider TEXT    强制指定 provider
  --output TEXT      输出格式 (rich / json)
  --output-file PATH JSON 输出文件路径
  --db-path PATH     数据库文件路径
  --no-infer         跳过推断阶段
  --verbose          详细日志

inferecon providers  列出可用的 LLM provider 和状态

inferecon verify     验证推断目标
  --db-path PATH     数据库文件路径
  --timeout FLOAT    验证超时（秒）
  --output TEXT      输出格式 (rich / json)
```

## 테스트

```bash
pytest                              # 运行全部测试（41 tests）
ruff check src/ tests/              # 代码质量检查
```
