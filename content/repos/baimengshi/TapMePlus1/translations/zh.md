<a name="readme-top"></a>

# TapMePlus1 自动通关脚本

[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-%23FE5196?logo=conventionalcommits&logoColor=white)](https://conventionalcommits.org)

一个强大的 Greasemonkey 用户脚本，用于自动化完成 TapMePlus1 游戏通关过程。

## 语言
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

## 功能特性

- 🎮 **全自动游玩**：自动判断并选择最优点击策略
- ⚡ **智能决策**：基于价值函数评估每次点击的潜在收益
- 🔁 **连锁反应处理**：完整模拟连锁消除效果
- 🚀 **高效算法**：支持多步连续点击操作策略
- 🛠 **破局模式**：在不利局面下寻找最佳突破点
- 📊 **实时监控**：在后台监控游戏状态并自动重新开始游戏
- 🖥 **控制面板**：直观的 GUI 界面，方便控制脚本运行

## 安装说明

1. 安装 [violentmonkey](https://violentmonkey.github.io/) 浏览器扩展
2. 点击安装 [TapmePlus1 脚本](https://github.com/baimengshi/tapmeplus1/raw/main/TapMePlus1-AI-Solver.user.js)
3. 访问 [TapMePlus1](https://tapmeplus1.com/) 开始游戏

## 配置选项

脚本包含以下可调参数（在代码中修改）：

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

## 许可证

AGPL-3.0 许可证。

<p align="right" style="font-size: 14px; color: #555; margin-top: 20px;">
    <a href="#readme-top" style="text-decoration: none; color: #007bff; font-weight: bold;">
        ⬆️返回顶部⬆️
    </a>
</p>
