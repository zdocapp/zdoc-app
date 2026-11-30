# CloudPaste 📋

<div align="center">
    <p>
    <a href="README_CN.md">中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ 다중 스토리지 통합, 30종 이상 파일 형식 온라인 미리보기, WebDAV 마운트를 지원하는 서버리스 파일 관리 및 Markdown 공유 도구</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ling-drag0n/CloudPaste"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ling-drag0n/CloudPaste/stargazers"><img src="https://img.shields.io/github/stars/ling-drag0n/CloudPaste.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/dragon730/cloudpaste-backend"><img src="https://img.shields.io/docker/pulls/dragon730/cloudpaste-backend.svg" alt="Docker Pulls"></a>
</div>

<p align="center">
  <a href="#-showcase">📸 쇼케이스</a> •
  <a href="#-features">✨ 기능</a> •
  <a href="#-deployment-guide">🚀 배포 가이드</a> •
  <a href="#-tech-stack">🔧 기술 스택</a> •
  <a href="#-development">💻 개발</a> •
  <a href="#-license">📄 라이선스</a>
</p>

## 📸 쇼케이스

<table align="center">
  <tr>
    <td><img src="./images/image-1.png" width="400"/></td>
    <td><img src="./images/image-2.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-3.png" width="400"/></td>
    <td><img src="./images/image-4.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-5.png" width="400"/></td>
    <td><img src="./images/image-en1.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-mount1.png" width="400"/></td>
    <td><img src="./images/image-mount2.png" width="400"/></td>
  </tr>
</table>

## ✨ 핵심 기능

### Cloudflare 네이티브 아키텍처

- **엣지 컴퓨팅**: Cloudflare Workers, WorkFlow 및 D1 데이터베이스를 기반으로 전 세계 300개 이상의 노드에서 근접 응답 제공
- **무관리(Zero Maintenance)**: 서버 관리 불필요, 자동 확장, 요청당 과금
- **통합 배포**: 프론트엔드와 백엔드를 동일한 Worker에 패키징하여 시간과 노력을 절감
- **분리 배포**: 선택적 프론트엔드-백엔드 분리로 개인 요구사항에 맞게 유연하게 구성 가능

### 다중 스토리지 지원

- **S3 호환**: Cloudflare R2, Backblaze B2, AWS S3, Alibaba Cloud OSS, Tencent Cloud COS, MinIO 등
- **클라우드 스토리지 연동**: WebDAV, OneDrive, Google Drive, Telegram, Discord Bot, HuggingFace Database, GitHub API/Releases(읽기 전용) 등
- **로컬 스토리지**: Docker 배포 시 로컬 파일 시스템 지원
- **스마트 업로드**: 프론트엔드 사전 서명 직접 업로드 + 스트리밍 업로드 + 청크 이어올리기, 실시간 진행률 표시로 CF 제한 최소화
- **파일 미리보기**: 30종 이상 형식(이미지, 동영상, 오디오, PDF, Office, 코드, 전자책 등) 직접 미리보기 지원, 기타 형식은 외부 IFrame 임베딩 [KKFileview](https://github.com/kekingcn/kkFileView)로 미리보기 가능
- **예약 작업**: 업로드 세션 정리, 스토리지 동기화, 검색 인덱스 재구축 등 자동화 작업 지원
- **통합 관리**: 다중 스토리지 시각적 구성 및 기본 스토리지 소스의 유연한 전환

### 강력한 Markdown 에디터

- **Vditor 통합**: GitHub 스타일 Markdown, 수식, 순서도, 마인드맵 지원
- **실시간 미리보기**: WYSIWYG 편집 경험
- **다중 형식 내보내기**: PDF, HTML, PNG, Word로 원클릭 내보내기
- **안전한 공유**: 비밀번호 보호, 만료 시간, 접근 횟수 제한
- **Raw 직접 링크**: GitHub Raw와 유사하며 설정 파일 호스팅에 적합

### WebDAV 프로토콜 지원

- **표준 프로토콜**: 모든 WebDAV 클라이언트에서 네트워크 드라이브로 마운트 지원
- **완전한 작업**: 디렉터리 생성, 파일 업로드, 삭제, 이름 변경, 이동
- **권한 제어**: API 키 인증, 세분화된 접근 제어
- **캐시 최적화**: 설정 가능한 TTL로 업스트림 요청 감소

### 유연한 권한 관리

- **API 키**: 특정 스토리지 경로에 바인딩된 다중 권한 읽기/쓰기 키 생성
- **시간 제어**: 사용자 지정 유효 기간, 자동 만료 및 수동 폐기
- **JWT 인증**: 안전한 관리자 인증 시스템
- **PWA 지원**: 데스크톱 앱으로 설치 가능, 오프라인 사용 가능

### 다양한 배포 방식

- **자동 배포**: GitHub Actions를 통한 원클릭 배포, 자동 트리거 지원
- **수동 배포**: Wrangler CLI 배포, 유연하고 제어 가능
- **Docker 배포**: 프론트엔드 및 백엔드 이미지 + Docker Compose 원클릭 실행
- **멀티 플랫폼**: Cloudflare, Vercel, ClawCloud, HuggingFace 등 지원

## 🚀 배포 가이드

### 사전 준비 사항

배포를 시작하기 전에 다음 항목이 준비되어 있는지 확인하세요:

- [ ] [Cloudflare](https://dash.cloudflare.com) 계정 (필수)
- [ ] R2 사용 시: **Cloudflare R2** 서비스 활성화 및 버킷 생성 (결제 수단 필요)
- [ ] Vercel 사용 시: [Vercel](https://vercel.com) 계정 등록
- [ ] 기타 S3 스토리지 서비스 설정 정보:
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**아래 튜토리얼은 최신 내용이 아닐 수 있습니다. 자세한 내용은 [Cloudpaste 온라인 배포 문서](https://doc.cloudpaste.qzz.io) 를 참고하세요.**

<details>
<summary><b>👉 전체 배포 가이드 보기</b></summary>

### 📑 목차

- [Action Automated Deployment](#Action-Automated-Deployment)
    - [Deployment Architecture Selection](#Deployment-Architecture-Selection)
    - [Configure GitHub Repository](#Configure-GitHub-Repository)
    - [Unified Deployment Tutorial (Recommended)](#Unified-Deployment-Tutorial-Recommended)
    - [Separated Deployment Tutorial](#Separated-Deployment-Tutorial)
- [Manual Deployment](#Manual-Deployment)
    - [Unified Manual Deployment (Recommended)](#Unified-Manual-Deployment-Recommended)
    - [Separated Manual Deployment](#Separated-Manual-Deployment)
- [ClawCloud CloudPaste Deployment Tutorial](#ClawCloud-CloudPaste-Deployment-Tutorial)

---

## Action 자동 배포

GitHub Actions를 사용하면 코드를 푸시한 후 애플리케이션을 자동으로 배포할 수 있습니다. CloudPaste는 선택 가능한 두 가지 배포 아키텍처를 제공합니다.

### 배포 아키텍처 선택

#### 🔄 통합 배포 (권장)

**프론트엔드와 백엔드를 동일한 Cloudflare Worker에 배포**

✨ **장점:**
- **동일 출처(Same Origin)** - CORS 문제가 없으며 설정이 더 간단함
- **낮은 비용** - 탐색 요청이 무료여서 분리 배포 대비 비용 60% 이상 절감
- **간편한 배포** - 프론트엔드와 백엔드를 한 번에 배포하며 여러 서비스를 관리할 필요 없음
- **더 나은 성능** - 프론트엔드와 백엔드가 같은 Worker에 있어 응답 시간이 더 빠름

#### 🔀 분리 배포

**백엔드는 Cloudflare Workers에 배포, 프론트엔드는 Cloudflare Pages에 배포**

✨ **장점:**
- **유연한 관리** - 독립 배포로 상호 간섭 없음
- **팀 협업** - 프론트엔드와 백엔드를 서로 다른 팀이 유지보수 가능
- **확장성** - 프론트엔드를 다른 플랫폼(예: Vercel)으로 쉽게 전환 가능

---

### GitHub 저장소 구성

#### 1️⃣ 저장소 포크 또는 클론

저장소를 방문해 포크하세요: [https://github.com/ling-drag0n/CloudPaste](https://github.com/ling-drag0n/CloudPaste)

#### 2️⃣ GitHub Secrets 구성

GitHub 저장소 설정으로 이동하세요: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

다음 Secrets를 추가하세요:

| Secret 이름             | 필수     | 용도                                                                               |
| ----------------------- | -------- | ------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | ✅       | Cloudflare API 토큰 (Workers, D1, Pages 권한 필요)                                      |
| `CLOUDFLARE_ACCOUNT_ID` | ✅       | Cloudflare 계정 ID                                                                                   |
| `ENCRYPTION_SECRET`     | ❌       | 민감한 데이터 암호화 키 (제공하지 않으면 자동 생성됨)                              |
| `ACTIONS_VAR_TOKEN`     | ✅       | 배포 제어판용 GitHub 토큰 (제어판을 사용할 때만 필요하며, 그렇지 않으면 건너뜀) |

#### 3️⃣ Cloudflare API 토큰 발급

**API 토큰 발급:**

1. [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens) 방문
2. **Create Token** 클릭
3. **Edit Cloudflare Workers** 템플릿 선택
4. **추가 권한 부여**:
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit** (분리 배포 사용 시)
5. **Continue to summary** → **Create Token** 클릭
6. **토큰을 복사**하여 GitHub Secrets에 저장

![D1 Permission](./images/D1.png)

**Account ID 확인:**

1. [Cloudflare Dashboard](https://dash.cloudflare.com) 방문
2. 오른쪽 사이드바에서 **Account ID** 찾기
3. 클릭하여 복사하고 GitHub Secrets에 저장

#### 4️⃣ (선택 사항) 배포 제어판 구성

시각적 제어판으로 자동 배포 스위치를 관리하려면 추가 구성이 필요합니다:

**GitHub Personal Access Token 생성:**

1. [GitHub Token Settings](https://github.com/settings/tokens) 방문
2. **Generate new token** → **Generate new token (classic)** 클릭
3. 토큰 이름 지정 (예: `CloudPaste Deployment Control`)
4. 권한 선택:
    - ✅ **repo** (전체 저장소 접근 권한)
    - ✅ **workflow** (워크플로 권한)
5. **Generate token** 클릭
6. 토큰을 복사하여 `ACTIONS_VAR_TOKEN` Secret으로 저장

**제어판 사용법:**

1. 저장소의 **Actions** 탭으로 이동
2. 왼쪽 워크플로 목록에서 **🎛️ Deployment Control Panel** 클릭
3. 오른쪽의 **Run workflow** → **Run workflow** 클릭
4. 팝업에서 활성화/비활성화할 배포 방식을 선택
5. **Run workflow**를 클릭해 설정 적용
6. 스위치 상태를 업데이트한 후 제어판이 해당 배포 워크플로를 자동으로 한 번 트리거합니다 (실제 배포 여부는 현재 스위치 상태에 따라 결정됨)

---

### 🔄 통합 배포 튜토리얼 (권장)

#### 배포 단계

1️⃣ **GitHub Secrets 구성** (위 구성 섹션 참고)

2️⃣ **배포 워크플로 트리거**

방법 1: 수동 트리거 (첫 배포 시 권장)

- 저장소의 **Actions** 탭으로 이동
- 왼쪽에서 **Deploy SPA CF Workers[一体化部署]** 클릭
- 오른쪽에서 **Run workflow** 클릭 → `main` 브랜치 선택 → **Run workflow**

방법 2: 자동 트리거

- 배포 제어판에서 **SPA Unified Auto Deploy** 활성화
- 이후 `main` 브랜치의 `frontend/` 또는 `backend/` 디렉터리에 코드를 푸시하면 자동으로 배포가 트리거됨

> 참고: Actions 페이지에서 **Deploy SPA CF Workers[一体化部署]** 를 수동 실행하면 **자동 배포 스위치와 무관하게 항상 한 번 배포됩니다**. 자동 동작(푸시 또는 제어판 트리거)은 여전히 `SPA_DEPLOY` 스위치로 제어됩니다.

3️⃣ **배포 완료 대기**

배포 과정은 약 3~5분 소요됩니다. 워크플로가 다음 단계를 자동으로 완료합니다:

- ✅ 프론트엔드 정적 자산 빌드
- ✅ 백엔드 의존성 설치
- ✅ D1 데이터베이스 생성/확인
- ✅ 데이터베이스 스키마 초기화
- ✅ 암호화 시크릿 설정
- ✅ Cloudflare Workers에 배포

4️⃣ **배포 URL 확인**

배포가 성공하면 Actions 로그에서 다음과 비슷한 출력을 확인할 수 있습니다:

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

CloudPaste가 성공적으로 배포되었습니다! 위 URL에 접속해 사용하세요.

#### 배포 완료

**애플리케이션 접속:** `https://cloudpaste-spa.your-account.workers.dev`

**배포 후 설정:**

1. 첫 방문 시 데이터베이스가 자동으로 초기화됩니다
2. 기본 관리자 계정으로 로그인:
    - 사용자 이름: `admin`
    - 비밀번호: `admin123`
3. **⚠️ 중요: 즉시 기본 관리자 비밀번호를 변경하세요!**
4. 관리자 패널에서 S3 호환 스토리지 서비스 구성
5. (선택 사항) Cloudflare Dashboard에서 사용자 지정 도메인 연결

**장점 요약:**
- ✅ 프론트엔드와 백엔드가 동일 출처여서 CORS 문제 없음
- ✅ 탐색 요청이 무료여서 비용 60% 이상 절감
- ✅ 한 번에 배포, 간편한 관리

---

### 🔀 분리 배포 튜토리얼

분리 배포를 선택할 경우 다음 단계를 따르세요:

#### 백엔드 배포

1️⃣ **GitHub Secrets 구성** (위 구성 섹션 참고)

2️⃣ **백엔드 배포 트리거**

방법 1: 수동 트리거

- 저장소의 **Actions** 탭으로 이동
- 왼쪽에서 **Deploy Backend CF Workers[Worker后端分离部署]** 클릭
- **Run workflow** → **Run workflow** 클릭

방법 2: 자동 트리거

- 배포 제어판에서 **Backend Separated Auto Deploy** 활성화
- `backend/` 디렉터리 코드를 푸시하면 자동으로 배포가 트리거됨

3️⃣ **배포 완료 대기**

워크플로가 다음을 자동으로 완료합니다:

- ✅ D1 데이터베이스 생성/확인
- ✅ 데이터베이스 스키마 초기화
- ✅ 암호화 시크릿 설정
- ✅ Cloudflare에 Worker 배포

4️⃣ **백엔드 URL 기록**

배포가 성공하면 백엔드 Worker URL을 기록해 두세요:
`https://cloudpaste-backend.your-account.workers.dev`

**<span style="color:red">⚠️ 중요: 백엔드 도메인을 기억해 두세요. 프론트엔드 배포 시 필요합니다!</span>**

#### 프론트엔드 배포

##### Cloudflare Pages

1️⃣ **프론트엔드 배포 트리거**

방법 1: 수동 트리거

- 저장소의 **Actions** 탭으로 이동
- 왼쪽에서 **Deploy Frontend CF Pages[Pages前端分离部署]** 클릭
- **Run workflow** → **Run workflow** 클릭

방법 2: 자동 트리거

- 배포 제어판에서 **Frontend Separated Auto Deploy** 활성화
- `frontend/` 디렉터리 코드를 푸시하면 자동으로 배포가 트리거됨

> 참고: Actions 페이지에서 **Backend** 또는 **Frontend** 배포 워크플로를 수동 실행하면 **자동 배포 스위치와 무관하게 항상 한 번 배포됩니다**. 자동 동작은 `BACKEND_DEPLOY` / `FRONTEND_DEPLOY` 스위치로 제어됩니다.

2️⃣ **환경 변수 구성**

**필수 단계: 프론트엔드 배포 후 반드시 백엔드 주소를 수동으로 구성해야 합니다!**

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) 에 로그인
2. **Pages** → **cloudpaste-frontend** 로 이동
3. **Settings** → **Environment variables** 클릭
4. 환경 변수 추가:
    - **Name**: `VITE_BACKEND_URL`
    - **Value**: 백엔드 Worker URL (예: `https://cloudpaste-backend.your-account.workers.dev`)
    - **참고**: 끝에 `/` 없이 입력, 사용자 지정 도메인 권장

**<span style="color:red">⚠️ 전체 백엔드 도메인을 입력해야 합니다. 형식: https://xxxx.com</span>**

3️⃣ **프론트엔드 재배포**

**중요: 환경 변수를 구성한 후 반드시 프론트엔드 워크플로를 다시 실행해야 합니다!**

- GitHub Actions로 돌아가기
- **Deploy Frontend CF Pages** 워크플로를 다시 수동 트리거
- 백엔드 도메인 설정을 불러오기 위해 반드시 필요합니다

![Frontend Redeploy](./images/test-1.png)

4️⃣ **애플리케이션 접속**

프론트엔드 배포 URL: `https://cloudpaste-frontend.pages.dev`

**<span style="color:red">⚠️ 단계를 정확히 따르세요. 그렇지 않으면 백엔드 도메인 로딩에 실패합니다!</span>**

##### Vercel (대안)

Vercel 배포 단계:

1. 포크 후 Vercel에서 GitHub 프로젝트 가져오기
2. 배포 매개변수 구성:

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

3. 환경 변수 구성:
    - Name: `VITE_BACKEND_URL`
    - Value: 백엔드 Worker URL
4. **Deploy** 버튼을 클릭하여 배포

**☝️ Cloudflare Pages 또는 Vercel 중 하나를 선택하세요**

**<span style="color:red">⚠️ 보안 안내: 시스템 초기화 후 즉시 기본 관리자 비밀번호(사용자 이름: admin, 비밀번호: admin123)를 변경하세요.</span>**

---

## 수동 배포

CloudPaste는 통합 배포(권장)와 분리 배포의 두 가지 수동 배포 방식을 지원합니다.

### 🔄 통합 수동 배포 (권장)

통합 배포는 프론트엔드와 백엔드를 모두 동일한 Cloudflare Worker에 배포하여 설정이 더 간단하고 비용이 저렴합니다.

#### 1단계: 저장소 클론

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste
```

#### 2단계: 프론트엔드 빌드

```bash
cd frontend
npm install
npm run build
cd ..
```

**빌드 결과 확인:** `frontend/dist` 디렉터리가 존재하고 `index.html` 이 포함되어 있는지 확인

#### 3단계: 백엔드 구성

```bash
cd backend
npm install
npx wrangler login
```

#### 4단계: D1 데이터베이스 생성

```bash
npx wrangler d1 create cloudpaste-db
```

출력에서 `database_id` 를 확인하세요 (예: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

#### 5단계: 데이터베이스 초기화

```bash
npx wrangler d1 execute cloudpaste-db --file=./schema.sql
```

#### 6단계: `wrangler.spa.toml` 구성

`backend/wrangler.spa.toml` 파일을 열어 데이터베이스 ID를 수정하세요:

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudpaste-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### 7단계: Cloudflare Workers에 배포

```bash
npx wrangler deploy --config wrangler.spa.toml
```

배포에 성공하면 애플리케이션 URL이 표시됩니다:

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

#### 배포 완료!

**애플리케이션 접속:** 위 URL을 열어 CloudPaste 사용

**배포 후 설정:**
1. 첫 방문 시 데이터베이스가 자동으로 초기화됩니다
2. 기본 관리자 계정으로 로그인 (사용자 이름: `admin`, 비밀번호: `admin123`)
3. **⚠️ 즉시 기본 관리자 비밀번호를 변경하세요!**
4. 관리자 패널에서 S3 호환 스토리지 서비스 구성
5. (선택 사항) Cloudflare Dashboard에서 사용자 지정 도메인 연결

**<span style="color:red">⚠️ 보안 안내: 시스템 초기화 후 즉시 기본 관리자 비밀번호를 변경하세요.</span>**

---

### 🔀 분리 수동 배포

프론트엔드와 백엔드를 독립적으로 배포하고 관리해야 하는 경우 분리 배포 방식을 선택할 수 있습니다.

#### 백엔드 수동 배포

1. 저장소 클론

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste/backend
```

2. 의존성 설치

   ```bash
   npm install
   ```

3. Cloudflare 로그인

   ```bash
   npx wrangler login
   ```

4. D1 데이터베이스 생성

   ```bash
   npx wrangler d1 create cloudpaste-db
   ```

   출력에서 데이터베이스 ID를 기록해 둡니다.

5. `wrangler.toml` 설정 수정

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudpaste-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. Worker 배포

   ```bash
   npx wrangler deploy
   ```

   출력의 URL을 기록해 두세요. 이것이 백엔드 API 주소입니다.

7. 데이터베이스 초기화 (자동)
   Worker URL에 접속하여 초기화를 트리거하세요:

   ```
   https://cloudpaste-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ 중요: 백엔드 도메인을 기억해 두세요. 프론트엔드 배포 시 필요합니다!</span>**

#### 프론트엔드 수동 배포

#### Cloudflare Pages

1. 프론트엔드 코드 준비

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. 환경 변수 구성
   `.env.production` 파일을 생성하거나 수정하세요:

   ```
   VITE_BACKEND_URL=https://cloudpaste-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. 프론트엔드 프로젝트 빌드

   ```bash
   npm run build
   ```

   [빌드 시 주의하세요!!](https://github.com/ling-drag0n/CloudPaste/issues/6#issuecomment-2818746354)

4. Cloudflare Pages에 배포

   **방법 1**: Wrangler CLI 사용

   ```bash
   npx wrangler pages deploy dist --project-name=cloudpaste-frontend
   ```

   **방법 2**: Cloudflare Dashboard 사용

    1. [Cloudflare Dashboard](https://dash.cloudflare.com/) 로그인
    2. "Pages" 선택
    3. "Create a project" → "Direct Upload" 클릭
    4. `dist` 디렉터리의 파일 업로드
    5. 프로젝트 이름 지정 (예: "cloudpaste-frontend")
    6. "Save and Deploy" 클릭

#### Vercel

1. 프론트엔드 코드 준비

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. Vercel CLI 설치 및 로그인

   ```bash
   npm install -g vercel
   vercel login
   ```

3. 환경 변수 구성 (Cloudflare Pages와 동일)
4. 빌드 및 배포

   ```bash
   vercel --prod
   ```

   안내에 따라 프로젝트를 구성하세요.

---

## ClawCloud CloudPaste 배포 튜토리얼

#### 월 10GB 무료 트래픽, 가벼운 사용에만 적합

###### 1단계:

가입 링크: [Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin) (#AFF 없음)
신용카드 불필요, GitHub 가입일이 180일을 넘으면 매달 $5 크레딧을 받을 수 있습니다.

###### 2단계:

가입 후 홈페이지에서 APP Launchpad를 클릭한 다음 오른쪽 상단의 create app을 클릭하세요

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### 3단계:

먼저 그림과 같이 백엔드를 배포하세요 (참고용):
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

백엔드 데이터 스토리지는 여기입니다:
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### 4단계:

그다음 그림과 같이 프론트엔드를 배포하세요 (참고용):
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### 배포가 완료되어 바로 사용할 수 있으며, 필요에 따라 사용자 지정 도메인 이름을 구성할 수 있습니다

</details>

<details>
<summary><b>👉 Docker 배포 가이드</b></summary>

### 📑 목차

- [Docker Command Line Deployment](#Docker-Command-Line-Deployment)
    - [Backend Docker Deployment](#Backend-Docker-Deployment)
    - [Frontend Docker Deployment](#Frontend-Docker-Deployment)
- [Docker Compose One-Click Deployment](#Docker-Compose-One-Click-Deployment)

---

## Docker 명령줄 배포

### 백엔드 Docker 배포

공식 Docker 이미지를 사용해 CloudPaste 백엔드를 빠르게 배포할 수 있습니다.

1. 데이터 저장 디렉터리 생성

   ```bash
   mkdir -p sql_data
   ```

2. 백엔드 컨테이너 실행

   ```bash
   docker run -d --name cloudpaste-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     dragon730/cloudpaste-backend:latest
   ```

   프론트엔드 배포에 필요하므로 배포 URL(예: `http://your-server-ip:8787`)을 기록해 두세요.

**<span style="color:red">⚠️ 보안 팁: ENCRYPTION_SECRET은 민감한 데이터를 암호화하는 데 사용되므로 반드시 사용자 지정 값으로 설정하고 안전하게 보관하세요.</span>**

### 프론트엔드 Docker 배포

프론트엔드는 Nginx로 서빙하며 시작 시 백엔드 API 주소를 구성합니다.

```bash
docker run -d --name cloudpaste-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  dragon730/cloudpaste-frontend:latest
```

**<span style="color:red">⚠️ 참고: BACKEND_URL에는 프로토콜(http:// 또는 https://)을 포함한 전체 URL을 입력해야 합니다</span>**
**<span style="color:red">⚠️ 보안 알림: 시스템 초기화 후 즉시 기본 관리자 비밀번호(사용자 이름: admin, 비밀번호: admin123)를 변경하세요.</span>**

### Docker 이미지 업데이트

프로젝트의 새 버전이 릴리스되면 다음 단계에 따라 Docker 배포를 업데이트할 수 있습니다:

1. 최신 이미지 풀

   ```bash
   docker pull dragon730/cloudpaste-backend:latest
   docker pull dragon730/cloudpaste-frontend:latest
   ```

2. 기존 컨테이너 중지 및 제거

   ```bash
   docker stop cloudpaste-backend cloudpaste-frontend
   docker rm cloudpaste-backend cloudpaste-frontend
   ```

3. 위와 동일한 run 명령으로 새 컨테이너 시작 (데이터 디렉터리와 설정 유지)

## Docker Compose 원클릭 배포

Docker Compose를 사용하면 프론트엔드와 백엔드 서비스를 한 번에 배포할 수 있으며, 가장 간단하고 권장되는 방법입니다.

1. `docker-compose.yml` 파일 생성

```yaml
version: "3.8"

services:
  frontend:
    image: dragon730/cloudpaste-frontend:latest
    environment:
      - BACKEND_URL=https://xxx.com # Fill in the backend service address
    ports:
      - "8080:80" #"127.0.0.1:8080:80"
    depends_on:
      - backend # Depends on backend service
    networks:
      - cloudpaste-network
    restart: unless-stopped

  backend:
    image: dragon730/cloudpaste-backend:latest
    environment:
      - NODE_ENV=production
      - PORT=8787
      - ENCRYPTION_SECRET=custom-key # Please modify this to your own security key
      - TASK_WORKER_POOL_SIZE=2
    volumes:
      - ./sql_data:/data # Data persistence
    ports:
      - "8787:8787" #"127.0.0.1:8787:8787"
    networks:
      - cloudpaste-network
    restart: unless-stopped

networks:
  cloudpaste-network:
    driver: bridge
```

2. 서비스 시작

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ 보안 알림: 시스템 초기화 후 즉시 기본 관리자 비밀번호(사용자 이름: admin, 비밀번호: admin123)를 변경하세요.</span>**

3. 서비스 접속

프론트엔드: `http://your-server-ip:80`
백엔드: `http://your-server-ip:8787`

### Docker Compose 업데이트

새 버전으로 업데이트해야 할 때:

1. 최신 이미지 풀

   ```bash
   docker-compose pull
   ```

2. 새 이미지로 컨테이너 재생성 (데이터 볼륨 유지)

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 팁: 설정 변경이 있는 경우 데이터를 백업하고 docker-compose.yml 파일을 수정해야 할 수 있습니다</span>**

### Nginx 리버스 프록시 예시

```nginx
server {
    listen 443 ssl;
    server_name paste.yourdomain.com;  # Replace with your domain name

    # SSL certificate configuration
    ssl_certificate     /path/to/cert.pem;  # Replace with certificate path
    ssl_certificate_key /path/to/key.pem;   # Replace with key path

    # Frontend proxy configuration
    location / {
        proxy_pass http://localhost:80;  # Docker frontend service address
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Backend API proxy configuration
    location /api {
        proxy_pass http://localhost:8787;  # Docker backend service address
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        client_max_body_size 0;

        # WebSocket support (if needed)
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }

    # WebDAV Configuration
    location /dav {
        proxy_pass http://localhost:8787/dav;  # Points to your backend service

        # WebDAV necessary headers
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        # WebDAV method support
        proxy_pass_request_headers on;

        # Support all WebDAV methods
        proxy_method $request_method;

        # Necessary header processing
        proxy_set_header Destination $http_destination;
        proxy_set_header Overwrite $http_overwrite;

        # Handle large files
        client_max_body_size 0;

        # Timeout settings
        proxy_connect_timeout 3600s;
        proxy_send_timeout 3600s;
        proxy_read_timeout 3600s;
    }
}
```

**<span style="color:red">⚠️ 보안 팁: 보안을 강화하기 위해 HTTPS와 리버스 프록시(예: Nginx)를 구성하는 것이 좋습니다.</span>**

</details>

<details>
<summary><b>👉 S3 교차 출처(Cross-Origin) 설정 가이드</b></summary>

## R2 API 발급 및 교차 출처 구성

1. Cloudflare Dashboard 로그인
2. R2 Storage를 클릭하고 버킷 생성.
3. API 토큰 생성
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. 생성 후 모든 데이터를 저장하세요. 나중에 필요합니다
5. 교차 출처 규칙 구성: 해당 버킷 클릭, Settings 클릭, 아래와 같이 CORS 정책 편집:

```json
[
  {
    "AllowedOrigins": ["http://localhost:3000", "https://replace-with-your-frontend-domain"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE", "HEAD"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

## B2 API 발급 및 교차 출처 구성

1. B2 계정이 없다면 먼저 [가입](https://www.backblaze.com/sign-up/cloud-storage?referrer=getstarted)한 뒤 버킷을 생성하세요.
   ![B2账号注册](./images/B2/B2-1.png)
2. 사이드바에서 Application Key를 클릭하고 Create Key를 클릭한 뒤 그림을 따르세요.
   ![B2key](./images/B2/B2-2.png)
3. B2 교차 출처 구성; B2 교차 출처 설정은 다소 복잡하므로 주의하세요
   ![B2cors](./images/B2/B2-3.png)
4. 먼저 옵션 1 또는 2를 시도해 업로드 페이지에서 업로드가 되는지 확인할 수 있습니다. F12 콘솔에 교차 출처 오류가 표시되면 옵션 3을 사용하세요. 영구적인 해결책을 위해서는 바로 옵션 3을 사용하세요.

   ![B21](./images/B2/B2-4.png)

옵션 3 설정은 패널에서 구성할 수 없으므로 [B2 CLI 다운로드](https://www.backblaze.com/docs/cloud-storage-command-line-tools) 도구를 통해 수동으로 구성해야 합니다. 자세한 내용은 "https://docs.cloudreve.org/zh/usage/storage/b2" 를 참조하세요.

다운로드 후 해당 다운로드 디렉터리의 CMD에서 다음 명령을 입력하세요:

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

Windows 구성 시 ".\b2-windows.exe xxx" 를 사용하며,
Python CLI도 유사합니다:

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudPaste\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

<bucketName> 을 버킷 이름으로 바꾸세요. 교차 출처 허용의 allowedOrigins는 필요에 따라 구성할 수 있으며, 여기서는 모두 허용합니다.

5. 교차 출처 구성 완료

## MinIO API 접근 및 교차 출처 구성

1. **MinIO 서버 배포**

   다음 Docker Compose 구성(참고용)을 사용하여 MinIO를 빠르게 배포하세요:

   ```yaml
   version: "3"

   services:
     minio:
       image: minio/minio:RELEASE.2025-02-18T16-25-55Z
       container_name: minio-server
       command: server /data --console-address :9001 --address :9000
       environment:
         - MINIO_ROOT_USER=minioadmin # Admin username
         - MINIO_ROOT_PASSWORD=minioadmin # Admin password
         - MINIO_BROWSER=on
         - MINIO_SERVER_URL=https://minio.example.com # S3 API access URL
         - MINIO_BROWSER_REDIRECT_URL=https://console.example.com # Console access URL
       ports:
         - "9000:9000" # S3 API port
         - "9001:9001" # Console port
       volumes:
         - ./data:/data
         - ./certs:/root/.minio/certs # SSL certificates (if needed)
       restart: always
   ```

   `docker-compose up -d` 를 실행하여 서비스를 시작하세요.

2. **리버스 프록시 구성 (참고용)**

   MinIO, 특히 파일 미리보기가 정상 동작하도록 리버스 프록시를 올바르게 구성하세요. 권장 OpenResty/Nginx 설정:

   **MinIO S3 API 리버스 프록시 (minio.example.com)**:

   ```nginx
   location / {
       proxy_pass http://127.0.0.1:9000;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;

       # HTTP optimization
       proxy_http_version 1.1;
       proxy_set_header Connection "";  # Enable HTTP/1.1 keepalive

       # Critical: Resolve 403 errors & preview issues
       proxy_cache off;
       proxy_buffering off;
       proxy_request_buffering off;

       # No file size limit
       client_max_body_size 0;
   }
   ```

   **MinIO 콘솔 리버스 프록시 (console.example.com)**:

   ```nginx
   location / {
       proxy_pass http://127.0.0.1:9001;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;

       # WebSocket support
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection "upgrade";

       # Critical settings
       proxy_cache off;
       proxy_buffering off;

       # No file size limit
       client_max_body_size 0;
   }
   ```

3. **콘솔에 접속해 버킷 및 Access Key 생성**

   자세한 구성은 공식 문서를 참고하세요:  
   https://min.io/docs/minio/container/index.html  
   CN: https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **추가 구성 (선택 사항)**

   Allowed origins에 프론트엔드 도메인을 포함해야 합니다.  
   ![minio-2](./images/minio-2.png)

5. **CloudPaste에서 MinIO 구성**

    - CloudPaste 관리자 패널에 로그인
    - "S3 Storage Settings" → "Add Storage Configuration" 으로 이동
    - 공급자로 "Other S3-compatible service" 선택
    - 세부 정보 입력:
        - Name: 사용자 지정 이름
        - Endpoint URL: MinIO 서비스 URL (예: `https://minio.example.com`)
        - Bucket Name: 미리 생성한 버킷
        - Access Key ID: Access Key
        - Secret Key: Secret Key
        - Region: 비워 두기
        - Path-Style Access: 반드시 활성화!
    - "Test Connection" 을 클릭해 확인
    - 설정 저장

6. **문제 해결**

    - **참고**: Cloudflare CDN을 사용하는 경우 `proxy_set_header Accept-Encoding "identity"` 를 추가해야 할 수 있으며 캐싱 문제도 고려해야 합니다. DNS 해석만 사용하는 것을 권장합니다.
    - **403 오류**: 리버스 프록시에 `proxy_cache off` 및 `proxy_buffering off` 가 포함되어 있는지 확인
    - **미리보기 문제**: `MINIO_SERVER_URL` 및 `MINIO_BROWSER_REDIRECT_URL` 이 올바르게 설정되어 있는지 확인
    - **업로드 실패**: CORS 설정 확인; allowed origins에 프론트엔드 도메인이 포함되어야 함
    - **콘솔 접속 불가**: WebSocket 설정, 특히 `Connection "upgrade"` 확인

## 더 많은 S3 관련 구성이 곧 추가될 예정입니다......

</details>

<details>
<summary><b>👉 WebDAV 설정 가이드</b></summary>

## WebDAV 구성 및 사용 가이드

CloudPaste는 간편한 WebDAV 프로토콜 지원을 제공하여 스토리지 공간을 네트워크 드라이브로 마운트해 파일 관리자에서 직접 편리하게 파일에 접근하고 관리할 수 있습니다.

### WebDAV 서비스 기본 정보

- **WebDAV 기본 URL**: `https://your-backend-domain/dav`
- **지원 인증 방식**:
    - 기본 인증 (사용자 이름+비밀번호)
- **지원 권한 유형**:
    - 관리자 계정 - 전체 작업 권한
    - API 키 - 마운트 권한(mount_permission) 활성화 필요

### 권한 구성

#### 1. 관리자 계정 접근

관리자 계정과 비밀번호를 사용해 WebDAV 서비스에 직접 접근합니다:

- **사용자 이름**: 관리자 사용자 이름
- **비밀번호**: 관리자 비밀번호

#### 2. API 키 접근 (권장)

더 안전한 접근 방식을 위해 전용 API 키를 생성하는 것을 권장합니다:

1. 관리 인터페이스에 로그인
2. "API Key Management" 로 이동
3. 새 API 키를 생성하고 **"Mount Permission"이 활성화되어 있는지 확인**
4. 사용 방법:
    - **사용자 이름**: API 키 값
    - **비밀번호**: 사용자 이름과 동일한 API 키 값

### NGINX 리버스 프록시 구성

NGINX를 리버스 프록시로 사용하는 경우 모든 WebDAV 메서드가 정상 작동하도록 특정 WebDAV 구성을 추가해야 합니다:

```nginx
# WebDAV Configuration
location /dav {
    proxy_pass http://localhost:8787;  # Points to your backend service

    # WebDAV necessary headers
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

    # WebDAV method support
    proxy_pass_request_headers on;

    # Support all WebDAV methods
    proxy_method $request_method;

    # Necessary header processing
    proxy_set_header Destination $http_destination;
    proxy_set_header Overwrite $http_overwrite;

    # Handle large files
    client_max_body_size 0;

    # Timeout settings
    proxy_connect_timeout 3600s;
    proxy_send_timeout 3600s;
    proxy_read_timeout 3600s;
}
```

### 일반적인 문제 및 해결 방법

1. **연결 문제**:

    - WebDAV URL 형식이 올바른지 확인
    - 인증 자격 증명이 유효한지 확인
    - API 키에 마운트 권한이 있는지 확인

2. **권한 오류**:

    - 계정에 필요한 권한이 있는지 확인
    - 관리자 계정은 전체 권한을 가져야 함
    - API 키는 마운트 권한이 명시적으로 활성화되어 있어야 함

3. **⚠️⚠️ WebDAV 업로드 문제**:

    - Workers로 배포된 WebDAV의 업로드 크기는 CF의 CDN 제한으로 인해 약 100MB로 제한될 수 있으며, 413 오류가 발생할 수 있습니다.
    - Docker 배포의 경우 nginx 프록시 설정만 주의하면 어떤 업로드 모드든 사용할 수 있습니다

</details>

## 🔧 기술 스택

### 프론트엔드

- **프레임워크**: Vue.js 3 + Vite
- **스타일링**: TailwindCSS
- **에디터**: Vditor
- **국제화**: Vue-i18n
- **차트**: Chart.js + Vue-chartjs

### 백엔드

- **런타임**: Cloudflare Workers
- **프레임워크**: Hono
- **데이터베이스**: Cloudflare D1 (SQLite)
- **스토리지**: 다양한 S3 호환 서비스 (R2, B2, AWS S3 지원)
- **인증**: JWT 토큰 + API 키

## 💻 개발

### API 문서

[API 문서](Api-doc.md)

[서버 직접 파일 업로드 API 문서](Api-s3_direct.md) - 서버 직접 파일 업로드 인터페이스에 대한 상세 설명

### 로컬 개발 환경 설정

1. **프로젝트 저장소 클론**

   ```bash
   git clone https://github.com/ling-drag0n/cloudpaste.git
   cd cloudpaste
   ```

2. **백엔드 설정**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudpaste-db
   wrangler d1 execute cloudpaste-db --file=./schema.sql
   ```

3. **프론트엔드 설정**

   ```bash
   cd frontend
   npm install
   ```

4. **환경 변수 구성**

    - `backend` 디렉터리에 `wrangler.toml` 파일을 생성하여 개발 환경 변수 설정
    - `frontend` 디렉터리에서 `.env.development` 파일을 구성하여 프론트엔드 환경 변수 설정

5. **개발 서버 시작**

   ```bash
   # Backend
   cd backend
   npm run dev

   # Frontend (in another terminal)
   cd frontend
   npm run dev
   ```

### 프로젝트 구조

```
CloudPaste/
├── frontend/                         # Frontend Vite + Vue 3 SPA
│   ├── src/
│   │   ├── api/                      # HTTP client & API services (no domain semantics)
│   │   ├── modules/                  # Domain modules layer (by business area)
│   │   │   ├── paste/                # Text sharing (editor / public view / admin)
│   │   │   ├── fileshare/            # File sharing (public page / admin)
│   │   │   ├── fs/                   # Mounted file system explorer (MountExplorer)
│   │   │   ├── upload/               # Upload controller & upload views
│   │   │   ├── storage-core/         # Storage drivers & Uppy wiring (low-level abstraction)
│   │   │   ├── security/             # Frontend auth bridge & Authorization header helpers
│   │   │   ├── pwa-offline/          # PWA offline queue & state
│   │   │   └── admin/                # Admin panel (dashboard / settings / key management, etc.)
│   │   ├── components/               # Reusable, cross-module UI components (no module imports)
│   │   ├── composables/              # Shared composition APIs (file-system / preview / upload, etc.)
│   │   ├── stores/                   # Pinia stores (auth / fileSystem / siteConfig, etc.)
│   │   ├── router/                   # Vue Router configuration (single entry for all views)
│   │   ├── pwa/                      # PWA state & installation prompts
│   │   ├── utils/                    # Utilities (clipboard / time / file icons, etc.)
│   │   ├── styles/                   # Global styles & Tailwind config entry
│   │   └── assets/                   # Static assets
│   ├── eslint.config.cjs             # Frontend ESLint config (including import boundaries)
│   ├── vite.config.js                # Vite build configuration
│   └── package.json
├── backend/                          # Backend (Cloudflare Workers / Docker runtime)
│   ├── src/
│   │   ├── routes/                   # HTTP routing layer (fs / files / pastes / admin / system, etc.)
│   │   │   ├── fs/                   # Mount FS APIs (list / read / write / search / share)
│   │   │   ├── files/                # File sharing APIs (public / protected)
│   │   │   ├── pastes/               # Text sharing APIs (public / protected)
│   │   │   ├── adminRoutes.js        # Generic admin routes
│   │   │   ├── apiKeyRoutes.js       # API key management routes
│   │   │   ├── mountRoutes.js        # Mount configuration routes
│   │   │   ├── systemRoutes.js       # System settings & dashboard stats
│   │   │   └── fsRoutes.js           # Unified FS entry aggregation
│   │   ├── services/                 # Domain services (pastes / files / system / apiKey, etc.)
│   │   ├── security/                 # Auth + authorization (AuthService / securityContext / authorize / policies)
│   │   ├── webdav/                   # WebDAV implementation & path handling
│   │   ├── storage/                  # Storage abstraction (S3 drivers, mount manager, file system ops)
│   │   ├── repositories/             # Data access layer (D1 + SQLite repositories)
│   │   ├── cache/                    # Cache & invalidation (mainly FS)
│   │   ├── constants/                # Constants (ApiStatus / Permission / DbTables / UserType, etc.)
│   │   ├── http/                     # Unified error types & response helpers
│   │   └── utils/                    # Utilities (common / crypto / environment, etc.)
│   ├── schema.sql                    # D1 / SQLite schema bootstrap
│   ├── wrangler.toml                 # Cloudflare Workers / D1 configuration
│   └── package.json
├── docs/                             # Architecture & design docs
│   ├── frontend-architecture-implementation.md    # Frontend layering & modules/* design
│   ├── frontend-architecture-optimization-plan.md # Frontend optimization plan (Phase 2/3)
│   ├── auth-permissions-design.md                # Auth & permissions system design
│   └── backend-error-handling-refactor.md        # Backend error handling refactor design
├── docker/                           # Docker & Compose deployment configs
├── images/                           # Screenshots used in README
├── Api-doc.md                        # API overview
├── Api-s3_direct.md                  # S3 direct upload API docs
└── README.md                         # Main project README
```

### 사용자 지정 Docker 빌드

개발 중 Docker 이미지를 커스터마이징하거나 디버깅하려면 다음 단계에 따라 수동으로 빌드할 수 있습니다:

1. **백엔드 이미지 빌드**

   ```bash
   # Execute in the project root directory
   docker build -t cloudpaste-backend:custom -f docker/backend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudpaste-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=development-test-key \
     cloudpaste-backend:custom
   ```

2. **프론트엔드 이미지 빌드**

   ```bash
   # Execute in the project root directory
   docker build -t cloudpaste-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudpaste-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudpaste-frontend:custom
   ```

3. **개발 환경 Docker Compose**

   `docker-compose.dev.yml` 파일을 생성하세요:

   ```yaml
   version: "3.8"

   services:
     frontend:
       build:
         context: .
         dockerfile: docker/frontend/Dockerfile
       environment:
         - BACKEND_URL=http://backend:8787
       ports:
         - "80:80"
       depends_on:
         - backend

     backend:
       build:
         context: .
         dockerfile: docker/backend/Dockerfile
       environment:
         - NODE_ENV=development
         - RUNTIME_ENV=docker
         - PORT=8787
         - ENCRYPTION_SECRET=dev_secret_key
       volumes:
         - ./sql_data:/data
       ports:
         - "8787:8787"
   ```

   개발 환경 시작:

   ```bash
   docker-compose -f docker-compose.yml up --build
   ```

## 📄 라이선스

Apache License 2.0

이 프로젝트는 Apache License 2.0에 따라 라이선스가 부여됩니다 - 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## ❤️ 기여하기
- **후원**: 프로젝트를 유지하는 것은 쉽지 않습니다. 이 프로젝트가 마음에 드신다면 작성자에게 작은 응원을 보내주세요. 여러분의 모든 응원이 앞으로 나아가는 원동력입니다~

  ![image.png](./images/PayQrcode.png)

  <a href="https://afdian.com/a/drag0n"><img width="200" src="https://pic1.afdiancdn.com/static/img/welcome/button-sponsorme.png" alt=""></a>

    - **스폰서**: 이 프로젝트를 지원해 주신 다음 스폰서분들께 진심으로 감사드립니다!!

      [![Sponsors](https://afdian.730888.xyz/image)](https://afdian.com/a/drag0n)

- **기여자**: 이 프로젝트에 아낌없이 기여해 주신 다음 기여자분들께 감사드립니다!

  [![Contributors](https://contrib.rocks/image?repo=ling-drag0n/CloudPaste)](https://github.com/ling-drag0n/CloudPaste/graphs/contributors)

**프로젝트가 좋다고 생각되시면 무료 스타 ✨✨ 하나 부탁드립니다. 정말 감사합니다!**
