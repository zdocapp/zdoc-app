# AprilTag Standalone Detection Library

This is an AprilTag recognition toolkit based on the `pupil-apriltags` library for detecting and tracking AprilTags from a camera.

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/HexLoom/apriltag-standalone?lang=de) | 
[English](https://www.readme-i18n.com/HexLoom/apriltag-standalone?lang=en) | 
[Español](https://www.readme-i18n.com/HexLoom/apriltag-standalone?lang=es) | 
[français](https://www.readme-i18n.com/HexLoom/apriltag-standalone?lang=fr) | 
[日本語](https://www.readme-i18n.com/HexLoom/apriltag-standalone?lang=ja) | 
[한국어](https://www.readme-i18n.com/HexLoom/apriltag-standalone?lang=ko) | 
[Português](https://www.readme-i18n.com/HexLoom/apriltag-standalone?lang=pt) | 
[Русский](https://www.readme-i18n.com/HexLoom/apriltag-standalone?lang=ru) | 
[中文](https://www.readme-i18n.com/HexLoom/apriltag-standalone?lang=zh)

## Dependencies

- Python 3.6+
- OpenCV
- NumPy
- pupil-apriltags

## Installation

1. Make sure Python is installed
2. Install the required dependencies:

```bash
pip install opencv-python numpy pupil-apriltags
```

## Usage

### Basic Usage

```python
import cv2
from apriltag import Detector, DetectorOptions

# 创建检测器
options = DetectorOptions(
    families="tag36h11",  # 标签家族
    border=1,             # 标签边框大小
    nthreads=4,           # 线程数量
    quad_decimate=1.0,    # 图像下采样系数
    quad_blur=0.0,        # 高斯模糊系数
    refine_edges=True     # 是否精细化边缘
)
detector = Detector(options)

# 读取图像
img = cv2.imread("test_image.jpg")
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

# 检测AprilTag
detections = detector.detect(gray)

# 显示检测结果
for detection in detections:
    print(f"标签家族: {detection.tag_family}, ID: {detection.tag_id}")
    print(f"位置: {detection.center}")
    print(f"角点: {detection.corners}")
```

### Drawing Detection Results

```python
import numpy as np
from apriltag import draw_detection_results

# 相机内参矩阵和畸变系数
K = np.array([[800, 0, 320], [0, 800, 240], [0, 0, 1]], dtype=np.float32)
D = np.zeros((4, 1), dtype=np.float32)

# 绘制检测结果
result_img = draw_detection_results(img, detections, K, D, tag_size=0.1)

# 显示结果
cv2.imshow("AprilTag检测", result_img)
cv2.waitKey(0)
```

### Running the Test Script

A simple test script is provided to verify AprilTag detection functionality:

```bash
python test_apriltag.py
```

This will open the computer's default camera and detect AprilTags in real time. Press the "q" key to exit.

## Supported Tag Families

The `pupil-apriltags` library supports the following tag families:
- tag36h11 (default)
- tag25h9
- tag16h5
- tagCircle21h7
- tagCircle49h12
- tagStandard41h12
- tagStandard52h13
- tagCustom48h12

## Notes

- For better performance, you can tune the parameters in `DetectorOptions`
- For devices with limited compute resources, consider increasing `quad_decimate` to reduce computational complexity
- Make sure the physical size of the AprilTag marker matches the `tag_size` parameter in your code
- Drawing 3D coordinate axes requires accurate camera parameters

## Features

- Supports real-time AprilTag detection with USB cameras
- Computes and displays the 3D pose (position and orientation) of tags
- Supports saving raw and annotated images
- Customizable configuration and camera parameters
- Includes a complete camera calibration tool
- Does not depend on ROS; a pure Python standalone version of the original ROS package

## Installation Steps

### 1. Install the AprilTag C Library

The AprilTag C library is required. Follow these steps to install it:

#### Ubuntu/Debian:
```bash
sudo apt-get update
sudo apt-get install -y libapriltag-dev
```

#### Windows:
Windows users need to compile or download prebuilt binaries themselves and ensure `apriltag.dll` is in the system PATH or current directory.

### 2. Install Python Dependencies

```bash
pip install -r requirements.txt  -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
pip install pupil-apriltags -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
```

## Instructions

### Quick Start (Recommended)

The easiest way to get started is to run the integrated tool, which provides an interactive menu to guide you through every step:

```bash
python apriltag_tool.py
```

This tool provides the following menu options:
1. Generate chessboard calibration pattern
2. Camera calibration
3. AprilTag detection
4. View help documentation

Simply follow the menu prompts to complete the entire workflow.

### Camera Calibration

Before running AprilTag detection, it is recommended to calibrate your camera first to obtain accurate camera parameters:

```bash
# 首先生成棋盘格标定板
python create_chessboard.py --size 9x6 --square 100 --output chessboard.png --dpi 300

# 打印棋盘格并测量实际方格大小，然后进行标定
python camera_calibration.py --size 9x6 --square 0.025 --output config/camera/HSK_200W53_1080P.yaml
```

Parameter description:

**Chessboard Generator (`create_chessboard.py`):**
- `--size`: Number of inner corners of the chessboard, width x height (default: 9x6)
- `--square`: Square size in pixels (default: 100)
- `--output`: Output file path (default: `chessboard.png`)
- `--dpi`: Output image DPI (default: 300), affects print size

**Camera Calibration Program (`camera_calibration.py`):**
- `--size`: Number of inner corners of the chessboard, width x height (default: 9x6)
- `--square`: Chessboard square size in meters (default: 0.025)
- `--output`: Output file path (default: `config/camera/HSK_200W53_1080P.yaml`)
- `--camera`: Camera device ID (default: 0)
- `--width`: Camera capture width (default: 1280)
- `--height`: Camera capture height (default: 720)
- `--samples`: Number of samples required for calibration (default: 20)
- `--preview`: Preview undistortion results after calibration

Calibration process:
1. Generate and print the chessboard calibration pattern
2. Measure the actual square size (in meters)
3. Run the calibration program, hold the chessboard in front of the camera, and collect samples from different angles
4. The program automatically detects the chessboard and collects samples; you can also press `'s'` to manually save the current frame
5. Once enough samples are collected, the program automatically computes the camera parameters and saves them to the specified file

### AprilTag Detection

After calibration is complete, you can run the AprilTag detector:

```bash
python apriltag_detector.py
```

### Advanced Usage

```bash
python apriltag_detector.py [配置文件路径] --camera 相机ID --width 宽度 --height 高度 --camera_info 相机参数文件
```

Parameter description:
- `配置文件路径`: Path to the AprilTag config file (default: `config/vision/tags_36h11_all.json`)
- `--camera`: Camera device ID (default: 0)
- `--camera_info`: Path to the camera intrinsics file (default: `config/camera/HSK_200W53_1080P.yaml`)
- `--width`: Camera capture width (default: 1280)
- `--height`: Camera capture height (default: 720)

### Key Controls

- `q`: Quit the program

## Configuration File Reference

All system settings can be configured in `config/vision/table_setup.json`:

```json
{
    "AprilTagConfig": {
        "family": "tag36h11",      // 标签家族
        "size": 0.05,              // 标签物理尺寸（单位：米）
        "threads": 2,              // 处理线程数
        "max_hamming": 0,          // 最大汉明距离
        "z_up": true,              // Z轴朝上
        "decimate": 1.0,           // 图像下采样系数
        "blur": 0.8,               // 模糊系数
        "refine_edges": 1,         // 是否精细化边缘
        "debug": 0                 // 是否打开调试
    },

    "Camera": {
        "device_id": 0,            // 相机设备ID
        "width": 1280,             // 相机宽度分辨率
        "height": 720,             // 相机高度分辨率
        "camera_info_path": "config/camera/HSK_200W53_1080P.yaml"  // 相机标定参数文件
    },

    "Archive": {
        "enable": true,            // 是否启用数据存档
        "preview": true,           // 是否显示预览窗口
        "save_raw": false,         // 是否保存原始图像
        "save_pred": false,        // 是否保存预测图像
        "path": "./data/table_tracking"  // 数据保存路径
    },

    "TableConfig": {
        "reference_tags": [0, 1, 2, 3],      // 参考标签ID列表
        "moving_tags": [4, 5, 6],            // 移动标签ID列表
        "require_initialization": true,       // 是否需要初始化
        "tag_positions": {                    // 预设标签位置（如果有）
            "0": [0.0, 0.0, 0.0],
            "1": [0.5, 0.0, 0.0],
            "2": [0.5, 0.5, 0.0],
            "3": [0.0, 0.5, 0.0]
        }
    }
}
```

By modifying the configuration file, you can:
1. Configure AprilTag detector parameters
2. Set camera parameters (device ID, resolution, parameter file)
3. Configure data archiving options
4. Customize reference tag and moving tag IDs
5. Control whether initialization is required (set `require_initialization` to `false` to skip the initialization step)
6. Preset tag position information

### Usage

Very simple—just one command to start the system:

```
python table_tracking.py
```

If you need to use a custom configuration file:

```
python table_tracking.py --config 自定义配置文件路径
```

While the system is running, you can press `'i'` at any time to manually trigger the initialization process.

## FAQ

1. **Cannot find the `apriltag` library**
   
   Make sure the `apriltag` library is properly installed and that the library files can be found on your system.

2. **Cannot open the camera**
   
   Check whether the camera device ID is correct and whether the camera is being used by another program.

3. **Inaccurate detection results**
   
   Ensure your camera has been properly calibrated and that the tag size in the configuration file is accurate.


## File Structure

```
apriltag_standalone/
├── apriltag.py              # AprilTag检测库核心代码
├── apriltag_detector.py     # AprilTag检测主程序
├── apriltag_tool.py         # 集成工具启动菜单
├── camera_calibration.py    # 相机标定程序
├── create_chessboard.py     # 棋盘格生成工具
├── configs.py               # 配置文件处理
├── config/                  # 配置目录
│   ├── camera/              # 相机配置
│   │   └── HSK_200W53_1080P.yaml  # 相机参数
│   └── vision/              # 视觉配置
│       └── tags_36h11_all.json # AprilTag配置
├── README.md                # 说明文档
└── requirements.txt         # Python依赖
```

## Technical Notes

This project is a standalone version ported from the ROS AprilTag detection package, with ROS dependencies removed while preserving the core functionality.
It mainly uses the following technologies:

- OpenCV: image processing, camera calibration, and pose estimation
- AprilTag C library: tag detection
- SciPy: conversion between rotation matrices and quaternions

## License

This project is licensed under the MIT License.

## New Features

### Multi-Tag Tracking and Occlusion Handling

The system now supports the following new features:

1. **Photo Initialization**: After startup, the system automatically performs a photo initialization to record the positional relationships of the tags, including:
   - Positions of fixed reference tags (IDs 0–3)
   - Relative positional relationships among multiple moving tags (default IDs 4, 5, 6)

2. **Occlusion Handling**: After initialization, even if some tags are occluded:
   - If a reference tag is occluded, the system can estimate its position using other visible reference tags
   - If a moving tag is occluded, the system can estimate its position using other visible moving tags

3. **Multi-Tag Tracking**: Supports tracking multiple moving tags simultaneously (default IDs 4, 5, 6)
   - If the relative positions between moving tags are fixed, as long as one is visible, the positions of the others can be estimated
   - Moving tag IDs can be customized in the configuration file

### Configuration File Reference

All system settings can be configured in `config/vision/table_setup.json`:

```json
{
    "TableConfig": {
        "reference_tags": [0, 1, 2, 3],      // 参考标签ID列表
        "moving_tags": [4, 5, 6],            // 移动标签ID列表
        "require_initialization": true,       // 是否需要初始化
        "tag_positions": {                    // 预设标签位置（如果有）
            "0": [0.0, 0.0, 0.0],
            "1": [0.5, 0.0, 0.0],
            "2": [0.5, 0.5, 0.0],
            "3": [0.0, 0.5, 0.0]
        }
    }
}
```

By modifying the configuration file, you can:
1. Customize reference tag and moving tag IDs
2. Control whether initialization is required (set `require_initialization` to `false` to skip the initialization step)
3. Preset tag position information

### Usage

1. Start the system with the default configuration:
   ```
   python table_tracking.py
   ```

2. Start the system with a custom configuration file:
   ```
   python table_tracking.py --config 自定义配置文件路径
   ```

3. Manual initialization: press the `'i'` key while the system is running

### Operating Requirements

Make sure all tags are visible during initialization so the system can record the relative positional relationships between tags. After initialization, even if some tags are occluded, the system can still accurately estimate the positions of all tags.
