# Final Review Agent

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme-hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/readme-hero-light.svg">
  <img alt="Final Review Agent: 강의 자료에서 출처가 있는 노트, 모의고사, 취약점 복습까지" src="docs/assets/readme-hero-light.svg" width="1200">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=9FDDBD&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91">
  <img alt="강의 자료를 출처가 있는 복습 노트로 정리합니다. 시험 핵심 포인트를 중심으로 모의고사를 생성합니다. 오답과 취약점을 추적하여 다음 복습의 방향을 더욱 명확하게 합니다." src="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=286B59&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91" width="720" height="48">
</picture>

[![Python 3.11+](https://img.shields.io/badge/Python-3.11%2B-3776AB?style=flat-square&logo=python&logoColor=white)](pyproject.toml)
[![LangGraph](https://img.shields.io/badge/LangGraph-%E6%99%BA%E8%83%BD%E5%B7%A5%E4%BD%9C%E6%B5%81-286B59?style=flat-square)](docs/architecture.md)
[![PostgreSQL + pgvector](https://img.shields.io/badge/PostgreSQL-pgvector-4169E1?style=flat-square&logo=postgresql&logoColor=white)](docs/local-postgres.md)
[![FastAPI](https://img.shields.io/badge/FastAPI-%E6%8E%A5%E5%8F%A3%E6%9C%8D%E5%8A%A1-009688?style=flat-square&logo=fastapi&logoColor=white)](src/final_review/api.py)
[![Docker Compose](https://img.shields.io/badge/Docker-%E5%AE%B9%E5%99%A8%E9%83%A8%E7%BD%B2-2496ED?style=flat-square&logo=docker&logoColor=white)](compose.yaml)

<!-- Keep these links. Translations will automatically update with the README. -->
[中文](README.md) |
[English](https://zdoc.app/en/lucianwhy/final-review) |
[Deutsch](https://zdoc.app/de/lucianwhy/final-review) |
[Español](https://zdoc.app/es/lucianwhy/final-review) |
[français](https://zdoc.app/fr/lucianwhy/final-review) |
[日本語](https://zdoc.app/ja/lucianwhy/final-review) |
[한국어](https://zdoc.app/ko/lucianwhy/final-review) |
[Português](https://zdoc.app/pt/lucianwhy/final-review) |
[Русский](https://zdoc.app/ru/lucianwhy/final-review)

<sub>다른 언어는 zdoc 자동 번역을 통해 확인할 수 있습니다.</sub>

[빠른 시작](#快速启动) · [기능 및 구현](#能力与实现) · [사용 예시](#跑通一次复习) · [테스트](#测试) · [아키텍처](docs/architecture.md)

**LangChain + LangGraph + PostgreSQL/pgvector** 기반의 기말고사 복습 Agent 백엔드입니다. 단독으로 실행하거나 학습 시스템의 한 Agent 모듈로 연동할 수 있습니다.

강의 자료를 입력받아 자료 색인, 출처 기반 질의응답, 모의고사 출제, 답안 채점 및 취약점 피드백을 수행합니다. 기존 [SKILL.md](SKILL.md)는 도메인 명세로 유지되며, [policy.py](src/final_review/policy.py)와 워크플로가 핵심 규칙을 코드로 구현합니다.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=dark">
  <img alt="기술 스택: Python, FastAPI, PostgreSQL, Docker, React, TypeScript, Vite, Git" src="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=light" width="448" height="48">
</picture>

## 기능 및 구현

| 기능 | 구현 |
| --- | --- |
| 자료 처리 | PDF/DOCX는 MarkItDown 사용; PPT/PPTX는 원본 텍스트를 유지하면서 페이지별로 PDF 변환 및 이미지 렌더링 후 한/영 OCR 보완; 구형 DOC는 LibreOffice로 변환; PNG/JPG/WebP는 OCR 처리; 이후 정제, 청킹, Embedding, 트랜잭션 적재 |
| RAG | 과목/단원 필터링 → PostgreSQL/pgvector 검색 → 관련성 임계값 → 출처 가중치 재순위화 |
| 인증 및 격리 | FastAPI 자체 Argon2id 비밀번호 관리, HttpOnly Session Cookie; 모든 비즈니스 쿼리는 Session의 `user_id`에 바인딩 |
| Tool Calling | 모델이 `search_course_material`을 호출해 실제 LangChain Retriever를 실행하고 `ToolMessage`를 수신; 최대 2라운드 |
| 구조화 출력 | ChatModel + PromptTemplate + Pydantic, 구조 오류 시 제한된 재시도 |
| 워크플로 | LangGraph `StateGraph`, 조건부 라우팅, 근거 검증 루프, 사용자 입력 인터럽트 |
| 복습 전략 | 기출문제 우선; 지식 포인트별 1~6문제 배정; 시험 문제 유형 및 문항 수 검증; 채점 해설 보존 |
| 피드백 루프 | 문제 출제 → 사용자 답안 제출 → 채점 → 세션 취약점 업데이트 → 다음 라운드 우선 반영 |
| 복구 | 커스텀 PostgreSQL Checkpointer로 그래프 상태, 부모 체크포인트, pending writes 저장 |
| 노트 검수 | '내 노트'에서 초안 다시 찾기, 시험 포인트별 Markdown 및 인용 편집, 차이 미리보기, 확정 보관 및 불변 공식 버전 이력 제공; [노트 편집 및 확정](docs/note-review.md) 참고 |
| 공식 시험지 초안 | 설정 확정 후 백그라운드 생성, 문제 유형/배점/인용 검증 및 문항별 검수; Quiz/Question revisions 영속화, 원래 대화 및 '모의고사'에서 정답과 출처 다시 찾기 및 미리보기; [시험지 초안 생성](docs/quiz-draft-generation.md) 참고 |
| 시험지 편집 및 정식 응시 | 초안 편집, 의미 검수, 확정 및 두 가지 인쇄용 버전; 확정 버전에서 온라인 응시, 채점, 문항별 보기 및 추가 질문. 로컬 엔지니어링 검수: 백엔드 전체 350건 통과, 격리 PostgreSQL 12건 통과, 브라우저 43건 통과; [M3 개발 보고서](docs/m3-development-report-2026-10-12.md) 참고 |
| 오답 관리(M4 1차) | 정식 채점 시 추적 가능한 오답 자동 생성; 과목, 시험, 단원, 지식 포인트, 문제 유형 및 숙달 상태 조합 필터링, 수동 태깅 및 기록이 남는 단일 문항 재연습 생성; [개발 보고서 및 수동 검수 체크리스트](docs/m4-round1-development-report-2026-10-21.md) 참고. 보고서와 계획은 후속 개발 대기 중입니다. |
| 제공 | FastAPI `/docs`, JSON 응답, 문제·정답 분리형 Markdown 내보내기, Docker Compose |

M3의 실제 검증 결과는 [전체 검수 기록](docs/m3-acceptance-2026-10-12.md)에서, 로컬 실행 및 전체 점검은 [M3 운영 매뉴얼](docs/m3-local-runbook.md)에서, 소스 코드 자습 순서는 [M3 소스 학습 경로](docs/m3-source-learning-route.md)에서 확인할 수 있습니다.

```mermaid
flowchart TD
    A[자료 업로드] --> B[MarkItDown / 정제 / 청킹]
    B --> C[Embedding → PostgreSQL / pgvector]
    D[사용자 요청] --> E[의도 라우팅]
    E -->|문제 출제| F[시험 정보 확인 / interrupt]
    E -->|질의응답| G[모델이 자료 검색 도구 호출]
    F --> G
    C --> G
    G --> H[질의응답 / 지식 포인트 및 문제 생성]
    H --> I[인용 및 내용 검증]
    I -->|실패 및 재시도 여유 있음| G
    I -->|질의응답 통과| J[출처 포함 답변 반환]
    I -->|출제 통과| K[답안 대기 / interrupt]
    K --> L[채점 → 취약점 업데이트]
    L --> M[해설 및 복습 제안 반환]
    L -.다음 라운드에서 상태 읽기.-> H
```

`FinalReviewAgent`는 단 하나뿐이며, 그림의 나머지 단계는 결정론적 노드 또는 모델 호출입니다. 구체적인 설계 판단은 [아키텍처 설명](docs/architecture.md)을 참고하세요.

## 빠른 시작

과목 및 시험 워크벤치에는 Python 3.11+, [uv](https://docs.astral.sh/uv/), Docker(또는 로컬 PostgreSQL + pgvector)가 필요합니다. AI 자료 질의응답과 생성에는 Tool Calling을 지원하는 채팅 모델과 Embedding 모델이 추가로 필요하며, 두 모델은 서로 다른 OpenAI 호환 공급자를 사용할 수 있습니다.

로컬에서 PPT/PPTX/DOC를 처리하려면 LibreOffice가, PPT 페이지 렌더링에는 Poppler의 `pdftoppm`이, 이미지 OCR에는 Tesseract 및 `chi_sim`, `eng` 언어 팩이 필요합니다. Docker Compose로 Agent를 실행하면 이 의존성들은 이미지에 포함됩니다. 도구나 언어 팩이 누락되면 업로드 시 명확한 실패 원인이 표시됩니다. PPT는 최대 80페이지까지 처리되며 검색 결과에 슬라이드 위치가 보존됩니다.

PPT/PPTX 시각 이해는 `MATERIAL_VISION_ENABLED=true`로 활성화합니다. `MATERIAL_VISION_MODEL_ID`는 기존 `CHAT_MODELS`의 공급자 ID를 선택하고, `MATERIAL_VISION_MODEL`은 해당 계정에서 사용할 수 있는 비전 모델(예: [Qwen3-VL](https://help.aliyun.com/zh/model-studio/qwen3-vl-plus))을 지정합니다. 이 설정은 자료 처리에만 영향을 주며 채팅 모델은 변경하지 않습니다. worker는 원본 텍스트, 강의자 노트, 원본 페이지 이미지에 각각 번호를 매겨 페이지 단위로 지식 블록을 정리하고 출처 발췌를 연결한 뒤, 블록별로 증거와 대조 검증합니다. 로컬 OCR은 보조 힌트만 제공하며 원천 사실로 사용하거나 직접 색인할 수 없습니다. 검증을 통과한 블록만 색인되며, 한 블록이 확인 대기 상태여도 같은 페이지의 다른 통과 내용은 유지되고 페이지는 '부분 통과'로 표시되며 미리보기에 각 블록의 상태, 출처 유형 및 문제가 나열됩니다. 정리 단계의 의문점은 검증 단계에서 명확히 해소되어야 하며, 목차 페이지는 별도 탐색 검증을 거쳐 검색에서 제외됩니다. 최종 청크는 유효한 코드 기호를 보존한 순수 텍스트입니다. 이 설정을 끄면 기존 추출 파이프라인을 사용하며 미리보기에 시각 검증이 되지 않았음이 명확히 표시됩니다.

모델 단일 요청 타임아웃은 `MATERIAL_VISION_TIMEOUT`, 복구 횟수는 `MATERIAL_VISION_REPAIRS`, 문서당 동시 처리 페이지 수(1~4)는 `MATERIAL_VISION_CONCURRENCY`로 제어합니다. 페이지 수준 캐시는 원본 업로드 파일과 같은 이름의 `.analysis` 디렉터리에 저장되며, 모델/프롬프트/원본이 변경되면 캐시가 무효화됩니다. 이미 검증된 페이지는 실패 재시도 시 재사용할 수 있으며, 모델 잔액 부족이나 채널 불가 시에는 원본 OCR 색인으로 폴백하지 않고 명확히 실패 처리됩니다.

기존 자료는 자동으로 변경되지 않습니다. `uv run python scripts/rebuild_materials.py --document-id DOCUMENT_ID --pages 6,7`로 후보 페이지를 점검할 수 있으며, 후보는 `.analysis/candidate.json`에 위치하고 부분 점검 결과는 게시할 수 없습니다. 전체 재구축은 `--publish`를 사용하며, 검증과 Embedding 완료 후 트랜잭션으로 색인을 교체하고 그사이 기존 버전을 유지합니다. 확인 대기 지식 블록은 검색에서 제외되며 과거 인용 조각은 별도로 보관됩니다. 일괄 재구축은 `uv run python scripts/rebuild_course_materials.py --course-id COURSE_ID --workers 2`를 사용합니다. 프로젝트 루트에서 이 명령들을 실행하고, 업데이트 후 자료 worker와 백엔드를 재시작해야 새 파이프라인과 원본 페이지 미리보기 API가 적용됩니다.

도구가 worker의 PATH에 추가되어 있지 않다면 프로젝트 `.env`에 실행 파일의 절대 경로를 설정할 수 있습니다: `POPPLER_EXECUTABLE`(pdftoppm), `LIBREOFFICE_EXECUTABLE`(soffice), `TESSERACT_EXECUTABLE`. `TESSDATA_PREFIX`는 `chi_sim.traineddata`와 `eng.traineddata`가 들어 있는 디렉터리를 가리킵니다. Windows 경로는 `/` 사용을 권장하며, 명시적 설정이 PATH보다 우선하고 설정이 잘못되면 해당 설정 항목을 보고합니다. 수정 후 프로젝트 루트에서 자료 처리 worker를 재시작한 뒤 실패한 자료의 '재시도'를 클릭하세요. 파일명과 원본 내용이 같은 중복 업로드는 기존 자료를 재사용하며 실패한 작업을 자동 재시도하지 않습니다.

```powershell
uv sync --frozen
Copy-Item .env.example .env
# 编辑 .env，填入 POSTGRES_PASSWORD 和 DATABASE_URL；使用 AI 功能时再配置模型
docker compose up -d postgres
uv run python -m final_review.migrations
uv run uvicorn final_review.api:create_app --factory --host 127.0.0.1 --port 8080 --workers 1
# 在另一个终端启动资料处理 worker
uv run python -m final_review.material_jobs
# 在第三个终端启动笔记生成 worker
uv run python -m final_review.note_jobs
# 在独立终端启动正式试卷生成 worker（使用用户选择的聊天模型）
uv run python -m final_review.quiz_jobs
# 首次使用 PDF 导出先安装 Chromium
uv run playwright install chromium
# 在第四个终端启动笔记导出 worker（无需模型 Key）
uv run python -m final_review.export_jobs
```

[API 문서](http://127.0.0.1:8080/docs)를 엽니다. 마이그레이션 명령은 `.env`에서 `DATABASE_URL`을 읽어 기존 데이터베이스도 업그레이드하며, Compose에서는 Agent가 시작 시 자동으로 마이그레이션을 실행합니다. 자세한 내용은 [로컬 PostgreSQL 배포](docs/local-postgres.md)를 참고하세요.

전체 Docker 실행:

```powershell
docker compose up --build -d
```

데이터베이스는 Compose 명명 볼륨에 기록됩니다. 기본적으로 로컬 포트만 매핑됩니다. 현재 구현은 단일 프로세스 세션 락을 사용하므로 **`--workers 1`을 유지하고 여러 백엔드 복제본을 실행하지 마세요**.

파일 업로드 `POST /knowledge/upload`는 원본 파일을 저장하고 즉시 `202`, `job_id`, `document_id`를 반환합니다. 독립 worker가 파싱/OCR, 정제 및 색인을 수행하며, 진행 상황은 `GET /api/courses/{course_id}/material-jobs/{job_id}`로 조회하고 실패 후에는 `POST .../retry`로 다시 대기열에 넣을 수 있습니다. 동일 업로드는 중복 등록 방지를 위해 `Idempotency-Key`를 포함할 수 있습니다. `/knowledge/ingest`의 직접 Markdown 적재 API는 여전히 동기식으로 실행됩니다.

AI 대화에서 노트를 생성할 때 사용자는 현재 과목에서 검색 가능한 자료를 최소 1개 명시적으로 선택해야 하며(단일, 다중 또는 전체 선택 가능), 작성 요구사항은 비워 둘 수 있습니다. 노트는 선택한 자료에서만 근거를 가져오며 모든 항목의 출처 조각을 보존합니다. 특정 단원을 요구했지만 선택한 자료에서 해당 내용을 찾지 못한 경우, 시스템은 자료나 요구사항을 수정하도록 안내하며 다른 단원으로 채우지 않습니다.
노트 모델이 간헐적으로 구조화 형식으로 응답하지 않으면 현재 작업 내에서 재시도하며, 특정 배치의 모델 응답 또는 출처 대조가 계속 실패할 경우 해당 배치는 선택한 자료의 원문 발췌로 초안을 생성하고 제목과 대화 응답에 '자료 발췌'라고 표시합니다. 선택한 자료에 사용 가능한 텍스트 조각이 전혀 없을 때만 노트를 생성할 수 없습니다.
대화 입력은 먼저 현재 선택된 모델이 백엔드에서 의도를 판별합니다. 암기용 자료나 시험 전 요약 노트 생성 요청은 노트 설정으로 이동하고, 일반 질문은 대화를 이어가며, 모호한 요청은 먼저 사용자에게 명확히 묻습니다. 대기 중이거나 생성 중인 노트는 상태 옆의 '생성 취소' 버튼 또는 '생성 취소' 명령 전송으로 취소할 수 있으며, 진행 중인 모델 호출은 현재 배치 끝까지 계속될 수 있으나 취소 성공 후에는 초안이 게시되지 않습니다. 초안이 이미 최종 저장 단계에 들어간 경우 취소 시 완료를 기다리도록 안내합니다.
노트 자료 선택 상자는 드래그 앤 드롭 또는 클릭 업로드를 지원합니다. 여기에서 업로드된 새 파일은 기본적으로 '외부 업로드'로 표시되며 제목은 기본 파일명, 단원은 선택 사항이고, '내 자료'의 기존 출처 선택은 유지됩니다. 업로드 처리가 완료되어 검색 가능해지면 자동으로 선택되지만 사용자는 여전히 '노트 생성'을 클릭해야 합니다. 동일 사용자와 과목 내에서는 파일명과 원본 내용이 모두 같을 때만 자료를 재사용하며, 다른 이름에 같은 내용이거나 같은 이름에 다른 내용이면 별도 자료로 보관됩니다. 처리 중이거나 실패한 선택 파일은 대기, 재시도 또는 제거해야 하며 조용히 무시되지 않습니다.
대화 입력창은 하나 이상의 파일을 직접 드래그하거나 '+'로 다중 선택해 추가할 수 있으며 파일은 현재 과목으로 자동 업로드됩니다. 입력창에 파일명과 처리 상태가 표시되며 처리가 끝나면 질문과 함께 보내거나 노트 생성에 사용할 수 있습니다. 첨부 제거는 이번 선택만 해제하며 자료는 '내 자료'에 남습니다. 일반 질의응답은 이번 첨부 파일의 정제된 텍스트를 사용하며(파일당 최대 12,000자, 합계 최대 60,000자), 초과 시 앞부분만 제공됨을 명확히 표시합니다.
노트 설정은 대화 입력창의 위치를 바꾸지 않고 별도 모달에서 완료하며, 노트 유형은 페이지와 동일한 선택 메뉴를 사용합니다. 생성 전에는 설정을 취소할 수 있으며 취소 기록은 대화에 남고 이전 노트 작업은 재개할 수 없으며 사용자는 같은 대화에서 다시 시작할 수 있습니다.

| 설정 | 의미 |
| --- | --- |
| LLM_API_KEY / LLM_BASE_URL / LLM_MODEL | 채팅 모델(Tool Calling 지원 필수) |
| NOTE_MODEL_TIMEOUT / NOTE_MODEL_MAX_RETRIES | 노트 worker 단일 모델 요청 타임아웃(기본 120초) 및 하위 재시도 횟수(기본 1); 웹 채팅의 `MODEL_TIMEOUT`과 독립적 |
| QUIZ_MAX_OUTPUT_TOKENS / QUIZ_CHOICE_BATCH_SIZE / QUIZ_WRITTEN_BATCH_SIZE | 단일 출력 예산(기본 16384 tokens), 객관식 배치 문항 수(기본 5), 주관식 배치 문항 수(기본 2); 공식 시험지는 최대 100문항 |
| QUIZ_MODEL_TIMEOUT / QUIZ_MAX_REPAIRS | 공식 시험지 단일 모델 요청 타임아웃(기본 120초) 및 제한된 복구 예산(기본 2); 배치별로 생성하며 검증된 진행 상황을 저장해 실패 시 이어서 생성 가능 |
| EXPORTS_DIR | 비공개 내보내기 파일 디렉터리(기본 `exports`); 백엔드와 내보내기 worker가 같은 디렉터리를 가리켜야 하며 정적 디렉터리로 공개 불가 |
| EXPORT_PANDOC_EXECUTABLE / EXPORT_CHROMIUM_EXECUTABLE | 선택적 변환기 절대 경로; 기본값으로 의존성과 함께 설치된 Pandoc 및 Playwright Chromium 사용 |
| EMBEDDING_API_KEY / EMBEDDING_BASE_URL / EMBEDDING_MODEL | Embedding 공급자 |
| EMBEDDING_DIMENSIONS | 실제 차원과 일치해야 하며 공급자 API가 `dimensions` 매개변수를 받아들여야 함 |
| DATABASE_URL | 로컬 PostgreSQL 연결 문자열 |
| AUTH_COOKIE_SECURE / AUTH_SESSION_DAYS | HTTPS Cookie 스위치 / Session 유효 기간(기본 30일) |
| API_TOKEN | 선택적 Bearer Token; 공유 배포 시 설정 |
| TOP_K / RETRIEVAL_CANDIDATES | 최종 컨텍스트 수 / 초기 검색 수, 기본 5 / 20 |
| MIN_SIMILARITY / MAX_REPAIRS | 관련성 임계값 / 검증 최대 복구 횟수, 기본 0.25 / 1 |

시작 시 데이터베이스 내의 Embedding 설정을 대조합니다. 모델, 차원 또는 공급자 URL을 변경할 때는 벡터 공간 혼용을 피하기 위해 새 데이터베이스에 다시 적재해야 합니다.

## 한 번의 복습 흐름 실행하기

```powershell
uv run python examples/demo.py
```

예제는 [강의 자료](examples/course.md)를 업로드하고 질의응답과 문제 출제를 실행한 뒤 터미널에서 답안을 입력받아 피드백을 반환합니다. 강의 자료는 **AI 보충 예시**이며 실제 수업 자료로 위장 표시하지 않습니다. 스크립트는 실제 백엔드와 모델을 사용하며, `API_TOKEN`을 활성화한 경우 스크립트 환경에도 함께 제공해야 합니다.

`/docs`에서 수동 데모:

1. `POST /knowledge/ingest`로 Markdown 업로드 또는 `/knowledge/upload`로 파일 업로드.
2. `POST /agent/invoke`로 질의응답 또는 출제 실행.
3. `needs_input` 반환 시 `/agent/resume`로 시험 정보 제출.
4. `awaiting_answers` 반환 시 `/assessment/evaluate`로 전체 답안 제출.
5. `GET /agent/export`로 Markdown 내보내기(모든 문제가 앞에, 정답과 해설이 뒤에 통합 배치).

자료 적재 요청:

```json
{
  "course_id": "network",
  "title": "TCP 教学示例",
  "source_type": "ai_supplement",
  "chapter": "TCP",
  "markdown": "TCP 三次握手用于同步双方初始序列号。"
}
```

출제 요청:

```json
{
  "course_id": "network",
  "session_id": "review-001",
  "intent": "quiz",
  "message": "围绕 TCP 三次握手出题，重点练习原因分析",
  "chapter": "TCP",
  "exam_profile": {
    "question_types": ["short_answer", "fill_blank"],
    "emphasis": ["三次握手"],
    "excluded_topics": []
  }
}
```

`intent`는 `auto` / `ask` / `quiz`를 지원합니다. `exam_profile`을 제공하지 않으면 출제 흐름이 일시 중지되어 사용자 확인을 기다립니다. 이후 같은 세션에서는 확인된 정보를 이어서 사용하거나 새 정보를 명시적으로 전달할 수 있습니다.

답안 제출 요청:

```json
{
  "course_id": "network",
  "session_id": "review-001",
  "answers": {
    "本轮返回的完整题目ID": "我的答案"
  }
}
```

`answers`의 키는 이번 라운드의 모든 문항 ID를 포함해야 합니다. ID는 라운드마다 독립적이므로 이전 답안이 새 문항에 잘못 적용되지 않습니다. 채점 응답에는 `assessment.score`, 문항별 피드백, 모범 답안, `weak_points`, `suggestions`가 포함됩니다. 같은 라운드에서 동일한 답안으로 재시도하면 기존 결과를 바로 반환합니다.

| 엔드포인트 | 용도 |
| --- | --- |
| GET /health | 프로세스 생존 확인(모델 가용 여부를 뜻하지는 않음) |
| POST /knowledge/ingest | Markdown 적재 |
| POST /knowledge/upload | 파일 변환 및 적재 |
| POST /agent/invoke | 질의응답 또는 평가 라운드 시작 |
| POST /agent/resume | 시험 정보 보완 후 인터럽트 재개 |
| POST /assessment/evaluate | 전체 답안 제출, 채점 및 피드백 |
| GET /agent/session?course_id=...&session_id=... | 공개 상태 조회 |
| POST /agent/recover?course_id=...&session_id=... | 장애 후 미완료 노드 복구 |
| GET /agent/export?course_id=...&session_id=... | 결과를 Markdown으로 내보내기 |

답안 대기 중에는 모범 답안, 채점 기준 또는 정답이 포함된 자료 본문을 반환하지 않습니다. 알 수 없는 세션은 `404`, 잘못된 작업 순서는 `409`, 유효하지 않은 입력은 `422`, 모델/데이터베이스 장애는 `502`/`503`을 반환합니다.

## 테스트

```powershell
uv run pytest -q
uv run ruff check src tests examples eval
uv run ruff format --check src tests examples eval
```

기본 테스트는 명시적 테스트 어댑터를 사용하므로 모델 키가 필요하지 않습니다. 실제 LangGraph 및 LangChain 요청 인코딩/디코딩을 다루지만 모델 정확도 평가는 아닙니다.

실제 모델 평가는 [eval/README.md](eval/README.md)를 참고하세요. 정확도나 검색 향상률은 미리 채워 두지 않습니다.

## 범위 및 제한 사항

- 단일 프로세스 백엔드이며 사용자는 이메일과 비밀번호로 가입하고, 데이터는 백엔드가 유효한 Session에서 가져온 `user_id`로 격리됩니다. 취약점은 같은 `session_id`에 누적됩니다.
- 검색은 데이터베이스 내 정확한 코사인 계산이며 HNSW, 하이브리드 검색 또는 학습된 Reranker가 아닙니다. 출처 가중치와 임계값은 휴리스틱이므로 실제 강의 데이터로 튜닝이 필요합니다.
- 인용 ID/원문 일치는 결정론적 검증이며 의미적 지지는 모델이 재확인합니다. 모델 검수, 출제 및 채점은 여전히 오류가 발생할 수 있으므로 형식 증명이나 공신력 있는 시험 성적으로 취급할 수 없습니다.
- 소규모 코퍼스에는 문자 청킹, 경량 정제 및 청크 중복 제거를 사용합니다. 스캔본은 먼저 OCR을 거치며 복잡한 수식과 레이아웃은 변환 결과를 표본 점검해야 합니다.
- 완료된 단계는 복구 가능하지만 실패 노드는 모델을 다시 호출해 비용이 발생할 수 있습니다. 분산 락, 체크포인트 자동 정리 및 작업 취소 API는 아직 없습니다.
- 백엔드는 JSON/Markdown을 출력하며 전체 HTML 상호작용 명세는 Skill에 남아 있고 현재 백엔드에는 HTML 페이지 생성기가 없습니다.

## 저장소 구조

```text
src/final_review/
  agent.py          # 图、状态、中断、反馈闭环
  llm.py            # LangChain 模型、工具循环、结构化输出
  rag.py            # 清洗、Embedding、Retriever、题源重排
  postgres.py       # PostgreSQL 事务、向量查询、按用户隔离的业务记录
  auth.py           # Argon2id 密码与服务端 Session
  checkpoints.py    # LangGraph Checkpointer
  schemas.py        # 请求、证据、知识点、题目、评分模型
  policy.py         # Skill 对应的可执行规则
  api.py            # FastAPI
  rendering.py      # 题答分离 Markdown
tests/              # 工作流、接口、模型协议、真实数据库测试
eval/               # 可运行的真实模型评测
examples/           # 教学资料与端到端演示
docs/               # 架构与取舍
SKILL.md            # 完整领域规范，可继续独立作为 Skill 使用
AGENTS.md           # 仓库长期复习规则
```

기술 참고: [LangGraph 영속화](https://docs.langchain.com/oss/python/langgraph/persistence), [사람 개입 인터럽트](https://docs.langchain.com/oss/python/langgraph/interrupts), [LangChain 모델](https://docs.langchain.com/oss/python/langchain/models).
