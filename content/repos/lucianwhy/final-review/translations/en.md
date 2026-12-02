# Final Review Agent

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme-hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/readme-hero-light.svg">
  <img alt="Final Review Agent: From course materials to sourced notes, mock quizzes, and weak-point review" src="docs/assets/readme-hero-light.svg" width="1200">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=9FDDBD&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91">
  <img alt="Organize course materials into sourced review notes. Generate mock quizzes around exam priorities. Track mistakes and weak points to make your next review more focused." src="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=286B59&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91" width="720" height="48">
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

<sub>Other languages are available via zdoc automatic translations.</sub>

[Quick Start](#快速启动) · [Capabilities & Implementation](#能力与实现) · [Usage Example](#跑通一次复习) · [Testing](#测试) · [Architecture](docs/architecture.md)

A final-exam review Agent backend built on **LangChain + LangGraph + PostgreSQL/pgvector**. It can run standalone or serve as an Agent module inside a learning system.

It ingests course materials and handles material indexing, sourced Q&A, mock quiz generation, answer grading, and weak-point feedback. The original [SKILL.md](SKILL.md) is preserved as the domain specification; [policy.py](src/final_review/policy.py) and the workflow enforce the key rules in code.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=dark">
  <img alt="Tech stack: Python, FastAPI, PostgreSQL, Docker, React, TypeScript, Vite, Git" src="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=light" width="448" height="48">
</picture>

## Capabilities & Implementation

| Capability | Implementation |
| --- | --- |
| Material Processing | PDF/DOCX via MarkItDown; PPT/PPTX preserve native text and render page-by-page PDF and images for supplementary Chinese/English OCR; legacy DOC converted via LibreOffice; PNG/JPG/WebP via OCR; followed by cleaning, chunking, embedding, and transactional ingestion |
| RAG | Course/chapter filtering → PostgreSQL/pgvector retrieval → relevance threshold → source-weighted reranking |
| Auth & Isolation | FastAPI-managed Argon2id passwords, HttpOnly session cookies; all business queries bound to the session's `user_id` |
| Tool Calling | Model invokes `search_course_material`, actually executes the LangChain Retriever, and receives `ToolMessage`; up to two rounds |
| Structured Output | ChatModel + PromptTemplate + Pydantic with bounded retries on schema errors |
| Workflow | LangGraph `StateGraph`, conditional routing, evidence verification loop, human-in-the-loop interrupt |
| Review Strategy | Prioritizes past exam questions; allocates 1–6 questions per knowledge point; validates exam question types and counts; preserves scoring explanations |
| Feedback Loop | Question generation → user answers → grading → update session weak points → prioritize in the next round |
| Recovery | Custom PostgreSQL Checkpointer storing graph state, parent checkpoint, and pending writes |
| Note Review | Retrieve drafts in "My Notes", edit Markdown and citations by exam point, diff preview, confirm archiving, and immutable official version history; see [Note Editing & Confirmation](docs/note-review.md) |
| Official Quiz Drafts | Background generation after config confirmation, validates question types/points/citations and reviews item-by-item; persists Quiz/Question revisions, retrieves and previews answers and sources in the original chat and "Mock Quizzes"; see [Quiz Draft Generation](docs/quiz-draft-generation.md) |
| Quiz Editing & Formal Taking | Draft editing, semantic review, confirmation, and two print layouts; online quiz-taking from confirmed versions, grading, per-question inspection, and follow-up Q&A. Local engineering acceptance: 350 backend tests passed, 12 isolated PostgreSQL tests passed, 43 browser tests passed; see [M3 Development Report](docs/m3-development-report-2026-10-12.md) |
| Mistake Management (M4 Round 1) | Formal grading automatically generates traceable mistake records; combined filtering by course, exam, chapter, knowledge point, question type, and mastery status; manual tagging and creation of recorded single-question practice; see [Development Report & Manual Acceptance Checklist](docs/m4-round1-development-report-2026-10-21.md). Reports and plans remain pending further development. |
| Delivery | FastAPI `/docs`, JSON responses, question-answer separated Markdown export, Docker Compose |

Actual M3 verification results are in the [Full Acceptance Record](docs/m3-acceptance-2026-10-12.md); local startup and end-to-end checks are in the [M3 Local Runbook](docs/m3-local-runbook.md); the source-code self-study order is in the [M3 Source Learning Route](docs/m3-source-learning-route.md).

```mermaid
flowchart TD
    A[Material Upload] --> B[MarkItDown / Cleaning / Chunking]
    B --> C[Embedding → PostgreSQL / pgvector]
    D[User Request] --> E[Intent Routing]
    E -->|Quiz| F[Exam Info Confirmation / interrupt]
    E -->|Q&A| G[Model Calls Material Retrieval Tool]
    F --> G
    C --> G
    G --> H[Q&A / Knowledge Points & Question Generation]
    H --> I[Citation & Content Verification]
    I -->|Failed & Retries Remaining| G
    I -->|Q&A Passed| J[Return Sourced Answer]
    I -->|Quiz Passed| K[Await Answers / interrupt]
    K --> L[Grading → Update Weak Points]
    L --> M[Return Explanations & Review Advice]
    L -.Read State Next Round.-> H
```

There is only one `FinalReviewAgent`; the other steps in the diagram are deterministic nodes or model calls. See [Architecture](docs/architecture.md) for specific trade-offs.

## Quick Start

The course and exam workbench requires Python 3.11+, [uv](https://docs.astral.sh/uv/), and Docker (or local PostgreSQL + pgvector). AI material Q&A and generation also require a chat model supporting Tool Calling and an Embedding model; the two models can come from different OpenAI-compatible providers.

Local PPT/PPTX/DOC processing requires LibreOffice; PPT page rendering requires Poppler's `pdftoppm`; image OCR requires Tesseract with `chi_sim` and `eng` language packs. When running the Agent via Docker Compose, these dependencies are pre-installed in the image. If tools or language packs are missing, uploads display a clear failure reason. PPTs are processed up to 80 pages, and search results preserve slide positions.

Visual understanding for PPT/PPTX is enabled via `MATERIAL_VISION_ENABLED=true`. `MATERIAL_VISION_MODEL_ID` selects an existing provider ID in `CHAT_MODELS`; `MATERIAL_VISION_MODEL` specifies the vision model available on that account, such as [Qwen3-VL](https://help.aliyun.com/zh/model-studio/qwen3-vl-plus). This setting only affects material processing and does not change the chat model. The worker numbers native text, speaker notes, and original page images separately, organizes knowledge blocks page-by-page with bound source excerpts, and verifies each block against evidence; local OCR provides auxiliary hints only and cannot serve as raw fact or be ingested directly. Only verified blocks are indexed; when one block needs review, other passed content on the same page is retained, the page is marked "Partially Passed", and the preview lists each block's status, source type, and issues. Doubts raised during organization must be explicitly resolved during verification; table-of-contents pages undergo separate navigation verification and are excluded from retrieval. Final chunks are plain text preserving valid code symbols. Disabling this setting falls back to the legacy extraction pipeline, and the preview clearly indicates it has not been visually verified.

Per-request model timeout is controlled by `MATERIAL_VISION_TIMEOUT`, repair attempts by `MATERIAL_VISION_REPAIRS`, and up to `MATERIAL_VISION_CONCURRENCY` pages (1–4) are processed concurrently per document. Page-level cache resides in a `.analysis` directory named after the original uploaded file; changes to model, prompt, or source invalidate the cache. Verified pages can be reused on failure retries; insufficient balance or unavailable channels fail explicitly without falling back to raw OCR ingestion.

Existing materials are not modified automatically. Use `uv run python scripts/rebuild_materials.py --document-id DOCUMENT_ID --pages 6,7` to inspect candidate pages; candidates reside in `.analysis/candidate.json`, and partial checks cannot be published. Full rebuild uses `--publish`, transactionally replacing the index after verification and embedding while preserving the old version in the meantime; blocks pending review are excluded from retrieval, and historical citation snippets are retained separately. Batch rebuild uses `uv run python scripts/rebuild_course_materials.py --course-id COURSE_ID --workers 2`. Run these commands from the project root, then restart the material worker and backend so the new pipeline and original-page preview endpoint take effect.

If tools are not on the worker's PATH, configure absolute executable paths in the project `.env`: `POPPLER_EXECUTABLE` (`pdftoppm`), `LIBREOFFICE_EXECUTABLE` (`soffice`), `TESSERACT_EXECUTABLE`. `TESSDATA_PREFIX` points to the directory containing `chi_sim.traineddata` and `eng.traineddata`. Use `/` for Windows paths; explicit configuration takes precedence over PATH, and invalid configs report the corresponding setting. After changes, restart the material processing worker from the project root and click "Retry" on failed materials. Duplicate uploads with identical filename and content reuse the existing material and do not automatically retry failed jobs.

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

Open the [API Docs](http://127.0.0.1:8080/docs). The migration command reads `DATABASE_URL` from `.env`, so existing databases are upgraded as well; in Compose, the Agent runs migrations automatically on startup. See [Local PostgreSQL Deployment](docs/local-postgres.md) for details.

Full Docker startup:

```powershell
docker compose up --build -d
```

The database writes to a Compose named volume. Only localhost ports are mapped by default. The current implementation uses a single-process session lock—**keep `--workers 1` and do not run multiple backend replicas**.

File upload `POST /knowledge/upload` saves the original file and immediately returns `202`, `job_id`, and `document_id`. A separate worker performs parsing/OCR, cleaning, and indexing; progress can be polled via `GET /api/courses/{course_id}/material-jobs/{job_id}`, and failed jobs can be re-queued via `POST .../retry`. Identical uploads can carry an `Idempotency-Key` to prevent duplicate records. Direct Markdown ingestion via `/knowledge/ingest` still executes synchronously.

When generating notes in AI chat, the user must explicitly select at least one searchable material from the current course (single, multiple, or all); writing instructions can be left blank. Notes draw evidence solely from the selected materials and preserve the source snippet for every item. If specific chapters are requested but cannot be found in the selected materials, the system prompts to adjust the materials or instructions rather than padding with other chapters.
If the note model occasionally fails to respond in structured format, the system retries within the current job; if a batch's model response or source verification still fails, that batch generates a draft from verbatim excerpts of the selected materials and labels it "Material Excerpt" in the title and chat reply. Only when the selected materials contain no usable text snippets can notes not be generated.
Chat input is first classified for intent on the backend by the currently selected model; requests to generate memorizable study sheets or pre-exam notes enter note configuration, regular questions continue chatting, and ambiguous requests ask the user to clarify first. Queued or generating notes can be canceled via the "Cancel Generation" button next to the status or by sending a "Cancel Generation" command; an in-flight model call may continue until the end of the current batch, but no draft is published after a successful cancel. Once a draft enters the final saving stage, cancellation prompts to wait for completion.
The note material selector supports drag-and-drop or click-to-upload. New files uploaded there are labeled "External Upload" by default, with filename as default title and optional chapter; existing source selection in "My Materials" remains unchanged. Uploaded files are automatically selected once processed and searchable, though the user must still click "Generate Notes". Within the same user and course, a material is reused only when both filename and original content match; different names with identical content or identical names with different content remain separate materials. Selected files that are processing or failed must be waited on, retried, or removed and cannot be silently ignored.
The chat input box supports dragging and dropping one or more files directly, or multi-selecting via "+", automatically uploading files to the current course. The input box displays filenames and processing status; once processed, they can be sent with questions or used to generate notes; removing an attachment only clears the current selection while keeping the material in "My Materials". Regular Q&A uses the cleaned text of the current attachments, up to 12,000 characters per file and 60,000 characters total, clearly marking when only the beginning portion is provided upon exceeding the limit.
Note configuration is completed in a separate modal without changing the chat input box's position; note types use the same selection menu as the page. Configuration can be canceled before generation; the cancellation record remains in the chat, the old note job can no longer be resumed, and the user can start anew in the same conversation.

| Config | Meaning |
| --- | --- |
| LLM_API_KEY / LLM_BASE_URL / LLM_MODEL | Chat model; must support tool calling |
| NOTE_MODEL_TIMEOUT / NOTE_MODEL_MAX_RETRIES | Note worker per-request model timeout (default 120s) and underlying retry count (default 1); independent of web chat's `MODEL_TIMEOUT` |
| QUIZ_MAX_OUTPUT_TOKENS / QUIZ_CHOICE_BATCH_SIZE / QUIZ_WRITTEN_BATCH_SIZE | Per-call output budget (default 16384 tokens), objective batch size (default 5), subjective batch size (default 2); official quizzes up to 100 questions |
| QUIZ_MODEL_TIMEOUT / QUIZ_MAX_REPAIRS | Official quiz per-request model timeout (default 120s) and bounded repair budget (default 2); batch generation saving verified progress, resumable on failure |
| EXPORTS_DIR | Private export directory (default `exports`); backend and export worker must point to the same directory and must not be exposed as static files |
| EXPORT_PANDOC_EXECUTABLE / EXPORT_CHROMIUM_EXECUTABLE | Optional absolute converter paths; defaults to Pandoc and Playwright Chromium installed with dependencies |
| EMBEDDING_API_KEY / EMBEDDING_BASE_URL / EMBEDDING_MODEL | Embedding provider |
| EMBEDDING_DIMENSIONS | Must match actual dimensions; provider API must accept the `dimensions` parameter |
| DATABASE_URL | Local PostgreSQL connection string |
| AUTH_COOKIE_SECURE / AUTH_SESSION_DAYS | HTTPS Cookie toggle / Session validity period (default 30 days) |
| API_TOKEN | Optional Bearer Token; configure for shared deployments |
| TOP_K / RETRIEVAL_CANDIDATES | Final context count / initial recall count, default 5 / 20 |
| MIN_SIMILARITY / MAX_REPAIRS | Relevance threshold / max verification repair attempts, default 0.25 / 1 |

On startup, the system checks the Embedding configuration in the database. When changing the model, dimensions, or provider URL, re-ingest into a new database to avoid mixing vector spaces.

## Run Through a Review Session

```powershell
uv run python examples/demo.py
```

The demo uploads [teaching materials](examples/course.md), runs Q&A and quiz generation, then accepts answers in the terminal and returns feedback. The teaching materials are **AI-supplemented examples** and are not misrepresented as real lecture materials. The script uses the real backend and model; if `API_TOKEN` is enabled, provide it in the script environment as well.

Manual demo in `/docs`:

1. `POST /knowledge/ingest` to upload Markdown; or `/knowledge/upload` to upload a file.
2. `POST /agent/invoke` for Q&A or quiz generation.
3. When `needs_input` is returned, submit exam info via `/agent/resume`.
4. When `awaiting_answers` is returned, submit all answers via `/assessment/evaluate`.
5. `GET /agent/export` exports Markdown with all questions first, followed by answers and explanations.

Material ingestion request:

```json
{
  "course_id": "network",
  "title": "TCP 教学示例",
  "source_type": "ai_supplement",
  "chapter": "TCP",
  "markdown": "TCP 三次握手用于同步双方初始序列号。"
}
```

Quiz generation request:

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

`intent` supports `auto` / `ask` / `quiz`. When `exam_profile` is omitted, the quiz flow pauses and waits for user confirmation. Subsequent turns in the same session reuse confirmed info or accept explicit updates.

Answer submission request:

```json
{
  "course_id": "network",
  "session_id": "review-001",
  "answers": {
    "本轮返回的完整题目ID": "我的答案"
  }
}
```

Keys in `answers` must cover all question IDs from the current round. IDs are independent per round so old answers cannot be misapplied to new questions. The grading response includes `assessment.score`, per-question feedback, reference answers, `weak_points`, and `suggestions`. Retrying with the same answers in the same round directly returns the existing result.

| Endpoint | Purpose |
| --- | --- |
| GET /health | Process liveness check; does not indicate model availability |
| POST /knowledge/ingest | Markdown ingestion |
| POST /knowledge/upload | File conversion and ingestion |
| POST /agent/invoke | Start a Q&A or assessment round |
| POST /agent/resume | Supplement exam info and resume interrupt |
| POST /assessment/evaluate | Submit complete answers, grade, and provide feedback |
| GET /agent/session?course_id=...&session_id=... | Read public state |
| POST /agent/recover?course_id=...&session_id=... | Recover incomplete nodes after a failure |
| GET /agent/export?course_id=...&session_id=... | Export results as Markdown |

While awaiting answers, reference answers, grading rubrics, and answer-containing source text are withheld. Unknown sessions return `404`, invalid operation order returns `409`, invalid input returns `422`, and model/database failures return `502`/`503`.

## Testing

```powershell
uv run pytest -q
uv run ruff check src tests examples eval
uv run ruff format --check src tests examples eval
```

Default tests use an explicit test adapter and require no model API key. They cover real LangGraph and LangChain request encoding/decoding, though this is not a model accuracy benchmark.

For real-model evaluation, see [eval/README.md](eval/README.md). Accuracy or retrieval gain percentages are not pre-filled.

## Scope & Limitations

- Single-process backend; users register with email and password, and data is isolated by the `user_id` obtained from a valid session on the backend. Weak points accumulate within the same `session_id`.
- Retrieval uses exact cosine similarity in the database, not HNSW, hybrid search, or a trained reranker. Source weights and thresholds are heuristics requiring tuning on real course data.
- Citation ID/verbatim matching is deterministic verification; semantic support is reviewed by the model. Model review, question generation, and grading can still make mistakes and should not be treated as formal proofs or authoritative exam scores.
- Small corpora use character chunking, lightweight cleaning, and chunk deduplication. Scanned files undergo OCR first; complex formulas and layouts should be spot-checked after conversion.
- Completed steps are recoverable; failed nodes may re-invoke models and incur costs. Distributed locks, automatic checkpoint cleanup, and a job cancellation endpoint are not yet implemented.
- The backend outputs JSON/Markdown; the full HTML interaction specification remains in the Skill, and the current backend has no HTML page generator.

## Repository Structure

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

Technical references: [LangGraph Persistence](https://docs.langchain.com/oss/python/langgraph/persistence), [Human-in-the-loop Interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts), [LangChain Models](https://docs.langchain.com/oss/python/langchain/models).
