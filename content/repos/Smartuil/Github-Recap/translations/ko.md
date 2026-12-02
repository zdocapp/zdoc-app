# GitHub Recap

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/Smartuil/Github-Recap) | 
[English](https://zdoc.app/en/Smartuil/Github-Recap) | 
[Español](https://zdoc.app/es/Smartuil/Github-Recap) | 
[français](https://zdoc.app/fr/Smartuil/Github-Recap) | 
[日本語](https://zdoc.app/ja/Smartuil/Github-Recap) | 
[한국어](https://zdoc.app/ko/Smartuil/Github-Recap) | 
[Português](https://zdoc.app/pt/Smartuil/Github-Recap) | 
[Русский](https://zdoc.app/ru/Smartuil/Github-Recap) | 
[中文](https://zdoc.app/zh/Smartuil/Github-Recap)

GitHub에서의 기여 여정을 되돌아볼 수 있도록 도와주는 사이버펑크 스타일의 GitHub 연간 요약 생성기입니다.

![GitHub Recap Preview](images/preview.jpg)

## ✨ 주요 기능

- 🎯 **연간 기여 통계** - Commits, Pull Requests, Issues, Reviews 등 핵심 지표 확인
- 📊 **기여 히트맵** - 연간/전체 기간의 기여 분포를 시각적으로 표시
- 🏆 **개발자 성향 매칭** - 기여 패턴에 따라 전용 개발자 성향 태그 매칭
- 📈 **연도별 비교** - 전년 데이터와 비교하여 성장 궤적 파악
- 🌐 **다중 언어 분석** - 가장 자주 사용한 프로그래밍 언어 분포 표시
- ⏰ **전체 타임라인 지원** - 계정 생성 시점부터 현재까지의 모든 기여 데이터 조회 가능
- 🎨 **사이버펑크 UI** - 세련된 터미널 스타일의 인터페이스 디자인

## 🚀 빠른 시작

### 요구 사항

- Node.js 18+
- npm, yarn 또는 pnpm

### 설치

```bash
# 克隆仓库
git clone https://github.com/Smartuil/Github-Recap.git
cd Github-Recap

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

http://localhost:3000 에 접속하여 애플리케이션을 확인하세요.

### GitHub Token 설정(선택 사항)

완전한 연간 기여 데이터(commit, PR, issue, review, 연속 기록 등)를 가져오려면 GitHub Token을 설정하는 것이 좋습니다:

1. [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)에 접속합니다
2. 새 Token(Classic)을 생성하고 `read:user` 권한을 선택합니다
3. `.env.local` 파일을 생성합니다:

```env
GITHUB_TOKEN=ghp_your_token_here
```

> 💡 Token을 설정하지 않아도 사용할 수 있지만, 공개 저장소의 개요 데이터만 가져올 수 있습니다.

## 📦 기술 스택

- **프레임워크**: [Next.js 16](https://nextjs.org/) + React 19
- **스타일링**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI 컴포넌트**: [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **애니메이션**: [Framer Motion](https://www.framer.com/motion/)
- **데이터 소스**: GitHub REST API + GraphQL API
- **언어**: TypeScript

## 🏗️ 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── api/recap/          # API 路由
│   ├── layout.tsx          # 根布局
│   └── page.tsx            # 首页
├── components/
│   ├── recap/              # Recap 核心组件
│   │   ├── pages/          # 各页面组件
│   │   │   ├── IntroPage.tsx       # 输入页
│   │   │   ├── StatsPage.tsx       # 统计页
│   │   │   ├── LanguagePage.tsx    # 语言页
│   │   │   ├── PersonalityPage.tsx # 人格页
│   │   │   ├── OutroPage.tsx       # 结束页
│   │   │   └── HeatmapCard.tsx     # 热力图组件
│   │   ├── fullpage.tsx    # 全屏滚动组件
│   │   └── recap-app.tsx   # 主应用组件
│   └── ui/                 # 通用 UI 组件
└── lib/
    └── recap/
        ├── api.ts          # 前端 API 调用
        ├── types.ts        # 类型定义
        ├── personality.ts  # 人格匹配逻辑
        └── server/         # 服务端逻辑
            ├── github.ts   # GitHub API 封装
            └── recap.ts    # 数据处理
```

## 🌍 배포

### Vercel(권장)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Smartuil/Github-Recap)

1. 이 저장소를 Fork합니다
2. Vercel에서 프로젝트를 가져옵니다
3. 환경 변수 `GITHUB_TOKEN`을 설정합니다(선택 사항)
4. 배포 완료

### EdgeOne Pages

1. EdgeOne Pages 콘솔에서 프로젝트를 생성합니다
2. GitHub 저장소를 연결합니다
3. 빌드 명령어: `npm run build`
4. 출력 디렉터리: `.next`
5. 환경 변수를 설정한 후 배포합니다

### 기타 플랫폼

Cloudflare Pages, Netlify, Railway 등 Node.js를 실행할 수 있는 모든 플랫폼을 지원합니다.

## 📝 사용 방법

1. **사용자 이름 입력** - 첫 화면에서 GitHub 사용자 이름을 입력합니다
2. **연도 선택** - 특정 연도 또는 "전체 기간"을 선택할 수 있습니다
3. **Token 입력**(선택 사항) - 더 완전한 데이터를 위해 GitHub Token을 입력합니다
4. **보고서 불러오기** - 버튼을 클릭하여 데이터를 불러옵니다
5. **보고서 탐색** - 위아래로 스크롤하거나 키보드를 사용하여 각 페이지를 탐색합니다

## 🤝 기여하기

Issue 및 Pull Request 제출을 환영합니다!

## 📄 라이선스

MIT License

## 🙏 감사의 말

- [GitHub API](https://docs.github.com/en/rest) - 데이터 소스
- [shadcn/ui](https://ui.shadcn.com/) - UI 컴포넌트 라이브러리
- [Vercel](https://vercel.com/) - 배포 플랫폼

---

Made with ❤️ by [Smartuil](https://github.com/Smartuil)
