<a name="readme-top"></a>

# TapMePlus1 Auto-Clearing Script

[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-%23FE5196?logo=conventionalcommits&logoColor=white)](https://conventionalcommits.org)

TapMePlus1 ゲームのクリアを自動化するための強力な Greasemonkey ユーザースクリプトです。

## 言語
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

## 主な機能

- 🎮 **完全自動プレイ**：最適なクリック戦略を自動で決定
- ⚡ **インテリジェントな判断**：評価関数に基づいて各クリックの潜在的利益を評価
- 🔁 **連鎖反応処理**：連鎖消去の効果を完全にシミュレーション
- 🚀 **効率的なアルゴリズム**：連続マルチクリック操作戦略をサポート
- 🛠 **突破モード**：不利な状況でも最適な突破ポイントを発見
- 📊 **リアルタイム監視**：バックグラウンドでゲーム状態を監視し、自動的にゲームを再開
- 🖥 **コントロールパネル**：スクリプトの動作を操作できる直感的な GUI インターフェース

## インストール手順

1. ブラウザ拡張機能 [violentmonkey](https://violentmonkey.github.io/) をインストールします
2. クリックして [TapmePlus1 スクリプト](https://github.com/baimengshi/tapmeplus1/raw/main/TapMePlus1-AI-Solver.user.js) をインストールします
3. [TapMePlus1](https://tapmeplus1.com/) にアクセスしてゲームを開始します

## 設定オプション

スクリプトには以下の調整可能なパラメータが含まれています（コード内で変更してください）：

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

## ライセンス

AGPL-3.0 ライセンス。

<p align="right" style="font-size: 14px; color: #555; margin-top: 20px;">
    <a href="#readme-top" style="text-decoration: none; color: #007bff; font-weight: bold;">
        ⬆️トップへ戻る⬆️
    </a>
</p>
