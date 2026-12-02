# AprilTag 독립형 감지 라이브러리

이 프로젝트는 `pupil-apriltags` 라이브러리를 기반으로 카메라에서 AprilTag를 감지하고 추적하기 위한 AprilTag 인식 툴킷입니다.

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

## 의존 라이브러리

- Python 3.6+
- OpenCV
- NumPy
- pupil-apriltags

## 설치

1. Python 환경이 설치되어 있는지 확인합니다
2. 필요한 의존성을 설치합니다:

```bash
pip install opencv-python numpy pupil-apriltags
```

## 사용 방법

### 기본 사용법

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

### 감지 결과 그리기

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

### 테스트 스크립트 실행

AprilTag 감지 기능을 검증할 수 있는 간단한 테스트 스크립트가 제공됩니다:

```bash
python test_apriltag.py
```

컴퓨터의 기본 카메라를 열어 실시간으로 AprilTag를 감지합니다. 종료하려면 "q" 키를 누르세요.

## 지원 태그 패밀리

`pupil-apriltags` 라이브러리는 다음 태그 패밀리를 지원합니다:
- tag36h11 (기본값)
- tag25h9
- tag16h5
- tagCircle21h7
- tagCircle49h12
- tagStandard41h12
- tagStandard52h13
- tagCustom48h12

## 주의사항

- 더 나은 성능을 위해 `DetectorOptions`의 매개변수를 조정할 수 있습니다
- 연산 리소스가 제한된 장치에서는 `quad_decimate` 매개변수를 높여 연산 복잡도를 줄이는 것을 고려하세요
- 사용하는 AprilTag 마커의 실제 크기가 코드의 `tag_size` 매개변수와 일치하는지 확인하세요
- 3D 좌표축을 그리려면 정확한 카메라 매개변수가 필요합니다

## 기능 특징

- USB 카메라를 통한 실시간 AprilTag 감지 지원
- 태그의 3D 포즈(위치 및 방향) 계산 및 표시
- 원본 이미지 및 마킹된 이미지 저장 지원
- 사용자 정의 설정 및 카메라 매개변수 지원
- 완전한 카메라 캘리브레이션 도구 포함
- ROS에 의존하지 않는 기존 ROS 패키지의 순수 Python 독립형 버전

## 설치 단계

### 1. AprilTag C 라이브러리 설치

AprilTag C 라이브러리가 필요합니다. 아래 단계에 따라 설치하세요:

#### Ubuntu/Debian:
```bash
sudo apt-get update
sudo apt-get install -y libapriltag-dev
```

#### Windows:
Windows 사용자는 직접 컴파일하거나 사전 빌드된 바이너리를 다운로드하여 `apriltag.dll`이 시스템 PATH 또는 현재 디렉터리에 있도록 해야 합니다.

### 2. Python 의존성 설치

```bash
pip install -r requirements.txt  -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
pip install pupil-apriltags -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
```

## 사용 안내

### 빠른 시작 (권장)

가장 간단한 방법은 모든 단계를 안내하는 대화형 메뉴를 제공하는 통합 도구를 실행하는 것입니다:

```bash
python apriltag_tool.py
```

이 도구는 다음 메뉴 옵션을 제공합니다:
1. 체스보드 캘리브레이션 보드 생성
2. 카메라 캘리브레이션
3. AprilTag 감지
4. 도움말 문서 보기

메뉴 안내에 따라 진행하면 전체 과정을 완료할 수 있습니다.

### 카메라 캘리브레이션

AprilTag 감지를 사용하기 전에 정확한 카메라 매개변수를 얻기 위해 먼저 카메라 캘리브레이션을 수행하는 것이 좋습니다:

```bash
# 首先生成棋盘格标定板
python create_chessboard.py --size 9x6 --square 100 --output chessboard.png --dpi 300

# 打印棋盘格并测量实际方格大小，然后进行标定
python camera_calibration.py --size 9x6 --square 0.025 --output config/camera/HSK_200W53_1080P.yaml
```

매개변수 설명:

**체스보드 생성 도구 (`create_chessboard.py`):**
- `--size`: 체스보드 내부 코너 수, 가로 x 세로 (기본값: 9x6)
- `--square`: 사각형 크기, 픽셀 단위 (기본값: 100)
- `--output`: 출력 파일 경로 (기본값: `chessboard.png`)
- `--dpi`: 출력 이미지 DPI (기본값: 300), 인쇄 크기에 영향

**카메라 캘리브레이션 프로그램 (`camera_calibration.py`):**
- `--size`: 체스보드 내부 코너 수, 가로 x 세로 (기본값: 9x6)
- `--square`: 체스보드 사각형 크기, 미터 단위 (기본값: 0.025)
- `--output`: 출력 파일 경로 (기본값: `config/camera/HSK_200W53_1080P.yaml`)
- `--camera`: 카메라 장치 ID (기본값: 0)
- `--width`: 카메라 캡처 가로 해상도 (기본값: 1280)
- `--height`: 카메라 캡처 세로 해상도 (기본값: 720)
- `--samples`: 캘리브레이션에 필요한 샘플 수 (기본값: 20)
- `--preview`: 캘리브레이션 완료 후 보정 결과 미리보기

캘리브레이션 절차:
1. 체스보드 캘리브레이션 보드를 생성하여 인쇄합니다
2. 실제 사각형 크기를 측정합니다(미터 단위)
3. 캘리브레이션 프로그램을 실행하고 카메라 앞에서 체스보드를 여러 각도로 움직이며 샘플을 수집합니다
4. 프로그램이 자동으로 체스보드를 감지하여 샘플을 수집하며, `'s'` 키를 눌러 현재 프레임을 수동으로 저장할 수도 있습니다
5. 충분한 샘플이 수집되면 프로그램이 자동으로 카메라 매개변수를 계산하여 지정된 파일에 저장합니다

### AprilTag 감지

캘리브레이션이 완료되면 AprilTag 감지 프로그램을 실행할 수 있습니다:

```bash
python apriltag_detector.py
```

### 고급 사용법

```bash
python apriltag_detector.py [配置文件路径] --camera 相机ID --width 宽度 --height 高度 --camera_info 相机参数文件
```

매개변수 설명:
- `配置文件路径`: AprilTag 설정 파일 경로 (기본값: `config/vision/tags_36h11_all.json`)
- `--camera`: 카메라 장치 ID (기본값: 0)
- `--camera_info`: 카메라 내부 매개변수 파일 경로 (기본값: `config/camera/HSK_200W53_1080P.yaml`)
- `--width`: 카메라 캡처 가로 해상도 (기본값: 1280)
- `--height`: 카메라 캡처 세로 해상도 (기본값: 720)

### 키 조작

- `q`: 프로그램 종료

## 설정 파일 설명

시스템의 모든 설정은 `config/vision/table_setup.json` 파일에서 구성할 수 있습니다:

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

설정 파일을 수정하여 다음을 수행할 수 있습니다:
1. AprilTag 감지기 매개변수 설정
2. 카메라 매개변수 설정(장치 ID, 해상도, 매개변수 파일)
3. 데이터 보관 옵션 설정
4. 기준 태그 및 이동 태그 ID 사용자 정의
5. 초기화 필요 여부 제어(`require_initialization`을 `false`로 설정하면 초기화 단계를 건너뛸 수 있음)
6. 태그 위치 정보 사전 설정

### 사용 방법

매우 간단합니다. 단 하나의 명령으로 시스템을 시작할 수 있습니다:

```
python table_tracking.py
```

사용자 정의 설정 파일을 사용해야 하는 경우:

```
python table_tracking.py --config 自定义配置文件路径
```

시스템 실행 후 언제든지 `'i'` 키를 눌러 수동으로 초기화 과정을 트리거할 수 있습니다.

## 자주 묻는 질문

1. **`apriltag` 라이브러리를 찾을 수 없음**
   
   `apriltag` 라이브러리가 올바르게 설치되었고 시스템에서 라이브러리 파일을 찾을 수 있는지 확인하세요.

2. **카메라를 열 수 없음**
   
   카메라 장치 ID가 올바른지, 다른 프로그램이 카메라를 점유하고 있지 않은지 확인하세요.

3. **감지 결과가 정확하지 않음**
   
   카메라가 올바르게 캘리브레이션되었는지, 설정 파일의 태그 크기가 정확한지 확인하세요.


## 파일 구조 설명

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

## 기술 설명

이 프로젝트는 ROS AprilTag 감지 패키지에서 포팅된 독립 실행형 버전으로, ROS 의존성을 제거하고 핵심 기능을 유지했습니다.
주로 다음 기술을 사용합니다:

- OpenCV: 이미지 처리, 카메라 캘리브레이션 및 포즈 추정
- AprilTag C 라이브러리: 태그 감지
- SciPy: 회전 행렬 및 쿼터니언 변환

## 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.

## 신규 기능 설명

### 다중 태그 추적 및 가림(Occlusion) 처리

이 시스템은 이제 다음 신규 기능을 지원합니다:

1. **촬영 초기화**: 시스템 시작 후 자동으로 촬영 초기화를 수행하여 다음을 포함한 태그 위치 관계를 기록합니다:
   - 고정 기준 태그(ID 0–3)의 위치
   - 여러 이동 태그(기본 ID 4, 5, 6) 간의 상대 위치 관계

2. **가림 처리**: 초기화 후 일부 태그가 가려지더라도:
   - 기준 태그가 가려진 경우, 시스템은 다른 보이는 기준 태그를 사용해 가려진 태그의 위치를 추정할 수 있습니다
   - 이동 태그가 가려진 경우, 시스템은 다른 보이는 이동 태그를 통해 가려진 이동 태그의 위치를 추정할 수 있습니다

3. **다중 태그 추적**: 여러 이동 태그를 동시에 추적하는 기능을 지원합니다(기본 ID 4, 5, 6 지원)
   - 이동 태그 간의 상대 위치가 고정되어 있다면, 하나만 보여도 다른 태그의 위치를 추정할 수 있습니다
   - 설정 파일에서 이동 태그 ID를 사용자 정의할 수 있습니다

### 설정 파일 설명

시스템의 모든 설정은 `config/vision/table_setup.json` 파일에서 구성할 수 있습니다:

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

설정 파일을 수정하여 다음을 수행할 수 있습니다:
1. 기준 태그 및 이동 태그 ID 사용자 정의
2. 초기화 필요 여부 제어(`require_initialization`을 `false`로 설정하면 초기화 단계를 건너뛸 수 있음)
3. 태그 위치 정보 사전 설정

### 사용 방법

1. 기본 설정으로 시스템 시작:
   ```
   python table_tracking.py
   ```

2. 사용자 정의 설정 파일로 시스템 시작:
   ```
   python table_tracking.py --config 自定义配置文件路径
   ```

3. 수동 초기화: 시스템 실행 중 `'i'` 키 누르기

### 실행 요구사항

시스템이 태그 간의 상대 위치 관계를 기록할 수 있도록 초기화 시 모든 태그가 보이도록 해 주세요. 초기화 후에는 일부 태그가 가려지더라도 모든 태그의 위치를 정확하게 추정할 수 있습니다.
