<a name="readme-top"></a>

# TapMePlus1 Auto-Clearing Script

[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-%23FE5196?logo=conventionalcommits&logoColor=white)](https://conventionalcommits.org)

TapMePlus1 게임 클리어 과정을 자동화하는 강력한 Greasemonkey 유저스크립트입니다.

## 언어
<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/baimengshi/TapMePlus1) | 
[English](https://zdoc.app/en/baimengshi/TapMePlus1) | 
[Español](https://zdoc.app/es/baimengshi/TapMePlus1) | 
[français](https://zdoc.app/fr/baimengshi/TapMePlus1) | 
[日本語](https://zdoc.app/ja/baimengshi/TapMePlus1) | 
[한국어](https://zdoc.app/ko/baimengshi/TapMePlus1) | 
[Português](https://zdoc.app/pt/baimengshi/TapMePlus1) | 
[Русский](https://zdoc.app/ru/baimengshi/TapMePlus1) | 
[中文](https://zdoc.app/zh/baimengshi/TapMePlus1)

## 기능

- 🎮 **완전 자동 플레이**: 최적의 클릭 전략을 자동으로 결정
- ⚡ **지능형 의사결정**: 가치 함수를 기반으로 각 클릭의 잠재적 이점을 평가
- 🔁 **연쇄 반응 처리**: 연쇄 제거 효과를 완벽하게 시뮬레이션
- 🚀 **효율적인 알고리즘**: 다중 클릭 연속 작업 전략 지원
- 🛠 **돌파 모드**: 불리한 상황에서 최적의 돌파 지점 탐색
- 📊 **실시간 모니터링**: 백그라운드에서 게임 상태를 모니터링하고 자동으로 게임 재시작
- 🖥 **제어 패널**: 스크립트 동작을 제어하는 직관적인 GUI 인터페이스

## 설치 방법

1. [violentmonkey](https://violentmonkey.github.io/) 브라우저 확장 프로그램을 설치합니다
2. 클릭하여 [TapmePlus1 스크립트](https://github.com/baimengshi/tapmeplus1/raw/main/TapMePlus1-AI-Solver.user.js)를 설치합니다
3. [TapMePlus1](https://tapmeplus1.com/)에 접속하여 게임을 시작합니다

## 설정 옵션

스크립트에는 다음과 같은 조정 가능한 매개변수가 포함되어 있습니다 (코드에서 수정):

```javascript
// ====== Basic parameters ======
    const BOARD_SIZE = 5;
    const MAX_CLICKS = 5;
    const BEAM_WIDTH = 10;
    const SEARCH_DEPTH = 4;
    const MIN_CLICK_DELAY = 50;
    const BASE_CLICK_DELAY = 80;
    const MAX_CACHE_SIZE = 1000;

// ====== Optimized Positional Weights Matrix ======
    const POSITIONAL_WEIGHTS = [
        [1, 2, 3, 2, 1],
        [2, 4, 6, 4, 2],
        [3, 6, 8, 6, 3],
        [2, 4, 6, 4, 2],
        [1, 2, 3, 2, 1]
    ];

// ====== Dynamic weight  ======
    const getScoreWeight = score => {
    if (score >= 2500) return { score: 130, layout: 0.4 }; // 冲刺阶段：重得分轻布局
    if (score >= 1000) return { score: 90, layout: 1.3 };  // 中期：平衡发展
    return { score: 80, layout: 1.5 };                     // 前期：重布局
};

// ====== Phase strategy  ======
    const getCurrentPhase = score => {
    if (score >= 2500) return { 
        maxClicks: 1, 
        label: '2500+ 冲刺',
        searchDepth: 2,    // 冲刺阶段降低搜索深度
        beamWidth: 15      // 增加搜索宽度
    };
    if (score >= 1000) return { 
        maxClicks: 2, 
        label: '1000+ 中期',
        searchDepth: 3,
        beamWidth: 10
    };
    return { 
        maxClicks: 2, 
        label: '基础 前期',
        searchDepth: 2,
        beamWidth: 8
    };
};

```

## 라이선스

AGPL-3.0 라이선스.

<p align="right" style="font-size: 14px; color: #555; margin-top: 20px;">
    <a href="#readme-top" style="text-decoration: none; color: #007bff; font-weight: bold;">
        ⬆️맨 위로⬆️
    </a>
</p>
