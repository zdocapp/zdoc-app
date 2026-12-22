<h1 align="center">GNM：生成式人体测量模型与生态系统</h1>

<h3 align="center">
  [ <a href="https://google.github.io/GNM/">🌐 项目主页</a> ]
</h3>

![GNM 预览图](assets/readme/gnm_logo.png)

欢迎来到 **GNM 生态系统**仓库。GNM（发音同 genome，/ˈdʒiː.noʊm/，致敬人类基因组）致力于成为最精准、最完备的 3D 参数化人体模型。

3D 可变形模型（3D Morphable Models，3DMM）广泛应用于计算机视觉、计算机图形学和生成式 AI 领域，用于表征人体几何结构与外观。GNM 推出了一套前沿的参数化统计人体模型家族及其配套的感知技术栈。

我们的路线图涵盖一系列完整的统计模型，并辅以相应的感知与分析技术。当前开源版本包含 **GNM Shape**（涵盖高保真 3D 统计人头模型 **GNM Head**，以及统一涵盖全身、头部与手部的 3D 模型预览版 **GNM Body**）和 **GNM Head Prediction**（单目推理与拟合套件）。

本生态系统基于宽松的 Apache 2.0 许可证发布，适用于非商业及商业用途。

## 最新动态

  - [2026-12-21]：🧍🏃🧘 我们很高兴发布人体模型预览版！欢迎前往[项目页面](https://google.github.io/GNM/body/index.html)了解详情，并通过 [GNM Body 指南](gnm/shape/README_BODY.md)立即开始构建！
  - [2026-12-17]：❄️🎄 恰逢佳节，GNM 生态系统持续壮大！欢迎了解我们感知技术栈的首个发布组件 [GNM Prediction](gnm/prediction/README.md)——前往[项目主页](https://google.github.io/GNM/)探索更多内容！
  - [2026-07-28]：GNM Head 官方[技术报告](https://arxiv.org/abs/2607.23687)正式发布！🚀🚀🚀

## GNM 生态系统组件包

以下是目前可用的全部 GNM 组件包：

| 组件包 | 简介 | 状态 | 预览 |
| :---: | :--- | :---: | :---: |
| **[GNM Shape](gnm/shape/README.md)** | 参数化 3D 统计人体形态模型，涵盖 **[GNM Head](gnm/shape/README_HEAD.md)**（头部与面部几何模型，支持可控的皮肤、眼球、牙齿与舌头建模，以及语义参数采样）和 **[GNM Body（预览版）](gnm/shape/README_BODY.md)**（统一涵盖全身、头部与手部的几何模型，支持解耦的骨骼与软组织身份特征、面部表情及关节姿态控制）。支持 **NumPy**、**JAX**、**PyTorch** 和 **TensorFlow** 多框架后端。<br><br>*技术报告（GNM Head）*：[GNM Head: A Generative aNthropometric Model of the human head](https://arxiv.org/abs/2607.23687) | [![CI Linux](https://github.com/google/gnm/actions/workflows/ci-shape-linux.yml/badge.svg)](https://github.com/google/gnm/actions/workflows/ci-shape-linux.yml)<br>[![CI macOS](https://github.com/google/gnm/actions/workflows/ci-shape-macos.yml/badge.svg)](https://github.com/google/gnm/actions/workflows/ci-shape-macos.yml)<br>[![CI Windows](https://github.com/google/gnm/actions/workflows/ci-shape-windows.yml/badge.svg)](https://github.com/google/gnm/actions/workflows/ci-shape-windows.yml)<br>[![Lint](https://github.com/google/gnm/actions/workflows/lint.yml/badge.svg)](https://github.com/google/gnm/actions/workflows/lint.yml) | ![GNM Head 预览](gnm/shape/assets/readme/gnm_head_teaser.gif)<br>![GNM Body 预览](gnm/shape/assets/readme/gnm_body_demo.gif) |
| **[GNM Head Prediction](gnm/prediction/README.md)** | 面向 GNM 生态系统的推理与优化套件，可将无约束 RGB 图像和单目视频转换为富有表现力的 3D GNM Head 网格模型。 | [![CI Linux](https://github.com/google/gnm/actions/workflows/ci-prediction-linux.yml/badge.svg)](https://github.com/google/gnm/actions/workflows/ci-prediction-linux.yml)<br>[![CI macOS](https://github.com/google/gnm/actions/workflows/ci-prediction-macos.yml/badge.svg)](https://github.com/google/gnm/actions/workflows/ci-prediction-macos.yml)<br>[![CI Windows](https://github.com/google/gnm/actions/workflows/ci-prediction-windows.yml/badge.svg)](https://github.com/google/gnm/actions/workflows/ci-prediction-windows.yml)<br>[![Lint](https://github.com/google/gnm/actions/workflows/lint.yml/badge.svg)](https://github.com/google/gnm/actions/workflows/lint.yml) | ![GNM Prediction 预览：从输入视频到 2D 关键点、拟合 3D GNM Head 与 OpenXR 角色](gnm/prediction/assets/teaser.png) |

## 仓库结构

```text
gnm/
├── gnm/
│   ├── prediction/         # GNM Head Prediction inference and optimization suite
│   └── shape/              # GNM Shape parametric 3D human model library
├── assets/readme/          # Ecosystem documentation assets
├── docs/                   # Project website (GitHub Pages)
├── conftest.py             # Pytest configuration for parsing absl flags
├── CONTRIBUTING.md         # Contribution guidelines
├── LICENSE                 # Apache 2.0 license
├── pyproject.toml          # Root package build & optional dependency configuration
└── README.md               # Ecosystem overview & installation guide
```

## 安装指南

### 1. 环境准备

GNM 需要 **Python 3.12+**（已在 Python 3.12 和 3.13 上测试通过）。安装前，请使用你偏好的工具（如 mamba/conda、venv、uv 等）创建并激活一个干净的虚拟环境：

```bash
mamba create -n gnm python=3.12
mamba activate gnm
```

### 2. 运行时前置依赖（LLVM 与 `ffmpeg`）

GNM Prediction 使用 Mitsuba 进行 3D 网格与虚拟形象渲染（包括 `GNMMeshVisualizer`、`GNMStudioVisualizer`、`OpenXRAvatarVisualizer` 以及 GMR 和 Fitter 示例）。默认情况下，Mitsuba 运行在 Dr.Jit 的 `llvm_ad_rgb` CPU 后端上，因此需要 LLVM 环境（除非你在 NVIDIA CUDA GPU 上传入 `device=RenderDevice.GPU`）：

*   **Linux**：通常无需额外配置，系统自带的 LLVM（例如来自图形/Mesa 软件包）一般会被自动识别。在未安装 LLVM 的精简版或无头（headless）容器中，请安装打包版本的 LLVM >= 15（例如运行 `sudo apt-get install libllvm18`）。
*   **macOS**：通过 Homebrew 安装 LLVM，并将 `DRJIT_LIBLLVM_PATH` 指向 `libLLVM.dylib`：

    ```bash
    brew install llvm
    export DRJIT_LIBLLVM_PATH="$(brew --prefix llvm)/lib/libLLVM.dylib"
    ```

*   **Windows**：PyPI 上的 `drjit`/`mitsuba` wheel 包未内置 `LLVM-C.dll`。请通过 `mamba`/`conda` 安装 `libllvm-c19`（`conda-forge` 将 `LLVM-C.dll` 打包在 `libllvm-c19` 而非 `libllvm19` 中，并且默认会将其加入 `PATH`）：

    ```powershell
    mamba install -n gnm -c conda-forge libllvm-c19
    ```

    如有需要，请设置 `$env:DRJIT_LIBLLVM_PATH = "<env_path>\Library\bin\LLVM-C.dll"`。或者，也可以通过官方 Windows LLVM 安装程序（`winget install -e --id LLVM.LLVM`）进行安装，并将环境变量设置为 `$env:DRJIT_LIBLLVM_PATH = "C:\Program Files\LLVM\bin\LLVM-C.dll"`。
*   **视频 I/O**：视频示例使用 `mediapy`，需要确保 `PATH` 中已配置 `ffmpeg`（例如在 macOS 上运行 `brew install ffmpeg`，在 Ubuntu/Debian 上运行 `sudo apt-get install ffmpeg`，或在 Windows 上运行 `mamba install -n gnm -c conda-forge ffmpeg`）。
*   **Kaggle 下载（可选）**：使用 `GNMRemoteSource.KAGGLE` 加载模型权重需要运行 `pip install kagglehub`。

### 3. 安装 GNM

使用以下命令安装完整的生态系统。如果你更希望单独安装生态系统中的各个组件，请参见对应组件的 README 说明。

```bash
git clone https://github.com/google/gnm.git
cd gnm
pip install -e ".[all]"
```

## 引用
如果你在研究或工作中使用了 GNM 生态系统的任何部分，请考虑引用对应的组件包。相关的 BibTeX 引用条目如下，同时也提供在各独立组件包中。

**GNM Head**

```bibtex
@article{ploumpis2026gnmhead,
  title={GNM Head: A Generative aNthropometric Model of the human head},
  author={Ploumpis, S. and Bednarik, J. and Zoss, G. and Guseinov, R. and Prasso, L. and Chandran, P. and Boyne, O. and Choutas, V. and Bolkart, T. and Wang, D. and Chai, M. and Qiu, D. and Winberg, S. and Rainer, G. and Bridgeman, L. and Helminger, L. and Collins, E. and Vicini, D. and Riviere, J. and Boetzel, Y. and Koumis, A. and Moschoglou, S. and Busch, J. and Herrera, C. and Still, J. and Ysebert, S. and Lincoln, P. and Escolano, S. O. and Rhemann, C. and Wood, E. and Beeler, T. and Zafeiriou, S.},
  year={2026},
  eprint={2607.23687},
  archivePrefix={arXiv},
  url={https://arxiv.org/abs/2607.23687},
}
```

## 参与贡献
我们非常欢迎你为本项目提交补丁与贡献！请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)，了解如何开始参与以及我们处理外部贡献的流程。

## 许可证
本项目基于 Apache License, Version 2.0 许可证发布。详情请参阅 [LICENSE](LICENSE) 文件。
