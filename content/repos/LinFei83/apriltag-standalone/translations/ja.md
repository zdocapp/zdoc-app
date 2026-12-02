# AprilTag スタンドアロン検出ライブラリ

これは、`pupil-apriltags` ライブラリをベースにした、カメラ映像内の AprilTag を検出・追跡するための AprilTag 認識ツールキットです。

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

## 依存ライブラリ

- Python 3.6+
- OpenCV
- NumPy
- pupil-apriltags

## インストール

1. Python 環境がインストールされていることを確認します
2. 必要な依存関係をインストールします:

```bash
pip install opencv-python numpy pupil-apriltags
```

## 使い方

### 基本的な使い方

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

### 検出結果の描画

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

### テストスクリプトの実行

AprilTag 検出機能を検証するための簡単なテストスクリプトが用意されています:

```bash
python test_apriltag.py
```

これによりコンピューターのデフォルトカメラが開き、リアルタイムで AprilTag を検出します。「q」キーを押して終了します。

## 対応タグファミリー

`pupil-apriltags` ライブラリは以下のタグファミリーに対応しています:
- tag36h11 (デフォルト)
- tag25h9
- tag16h5
- tagCircle21h7
- tagCircle49h12
- tagStandard41h12
- tagStandard52h13
- tagCustom48h12

## 注意事項

- より良いパフォーマンスを得るために、`DetectorOptions` のパラメーターを調整できます
- 計算リソースが限られたデバイスでは、`quad_decimate` パラメーターを増やして計算量を下げることを検討してください
- 使用する AprilTag マーカーの物理サイズがコード内の `tag_size` パラメーターと一致していることを確認してください
- 3D 座標軸を描画するには正確なカメラパラメーターが必要です

## 機能特徴

- USB カメラによるリアルタイム AprilTag 検出に対応
- タグの 3D 姿勢（位置と向き）を計算して表示
- 元画像およびマーカー描画済み画像の保存に対応
- カスタマイズ可能な設定とカメラパラメーター
- 完全なカメラキャリブレーションツールを同梱
- ROS に依存しない、元の ROS パッケージの純粋な Python スタンドアロン版

## インストール手順

### 1. AprilTag C ライブラリのインストール

AprilTag の C ライブラリが必要です。以下の手順に従ってインストールしてください:

#### Ubuntu/Debian:
```bash
sudo apt-get update
sudo apt-get install -y libapriltag-dev
```

#### Windows:
Windows ユーザーは自分でコンパイルするかビルド済みバイナリをダウンロードし、`apriltag.dll` がシステム PATH または現在のディレクトリにあることを確認する必要があります。

### 2. Python 依存関係のインストール

```bash
pip install -r requirements.txt  -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
pip install pupil-apriltags -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
```

## 使用方法

### クイックスタート（推奨）

最も簡単な使い方は、すべての手順を案内する対話型メニューを備えた統合ツールを実行することです:

```bash
python apriltag_tool.py
```

このツールは以下のメニューオプションを提供します:
1. チェスボードキャリブレーションボードの生成
2. カメラキャリブレーション
3. AprilTag 検出
4. ヘルプドキュメントの表示

メニューの案内に従って操作するだけで、一連のフローを完了できます。

### カメラキャリブレーション

AprilTag 検出を使用する前に、正確なカメラパラメーターを取得するため、まずカメラキャリブレーションを行うことを推奨します:

```bash
# 首先生成棋盘格标定板
python create_chessboard.py --size 9x6 --square 100 --output chessboard.png --dpi 300

# 打印棋盘格并测量实际方格大小，然后进行标定
python camera_calibration.py --size 9x6 --square 0.025 --output config/camera/HSK_200W53_1080P.yaml
```

パラメーター説明:

**チェスボード生成ツール (`create_chessboard.py`):**
- `--size`: チェスボードの内側コーナー数、幅 x 高さ（デフォルト: 9x6）
- `--square`: マス目のサイズ、ピクセル単位（デフォルト: 100）
- `--output`: 出力ファイルパス（デフォルト: `chessboard.png`）
- `--dpi`: 出力画像の DPI（デフォルト: 300）、印刷サイズに影響します

**カメラキャリブレーションプログラム (`camera_calibration.py`):**
- `--size`: チェスボードの内側コーナー数、幅 x 高さ（デフォルト: 9x6）
- `--square`: チェスボードのマス目サイズ、メートル単位（デフォルト: 0.025）
- `--output`: 出力ファイルパス（デフォルト: `config/camera/HSK_200W53_1080P.yaml`）
- `--camera`: カメラデバイス ID（デフォルト: 0）
- `--width`: カメラのキャプチャ幅（デフォルト: 1280）
- `--height`: カメラのキャプチャ高さ（デフォルト: 720）
- `--samples`: キャリブレーションに必要なサンプル数（デフォルト: 20）
- `--preview`: キャリブレーション完了後に歪み補正結果をプレビュー表示

キャリブレーション手順:
1. チェスボードキャリブレーションボードを生成して印刷します
2. 実際のマス目のサイズを測定します（メートル単位）
3. キャリブレーションプログラムを実行し、カメラの前にチェスボードをかざしてさまざまな角度からサンプルを収集します
4. プログラムは自動的にチェスボードを検出してサンプルを収集します。`'s'` キーを押して現在のフレームを手動で保存することもできます
5. 十分なサンプルが収集されると、プログラムは自動的にカメラパラメーターを計算して指定ファイルに保存します

### AprilTag 検出

キャリブレーション完了後、AprilTag 検出プログラムを実行できます:

```bash
python apriltag_detector.py
```

### 高度な使い方

```bash
python apriltag_detector.py [配置文件路径] --camera 相机ID --width 宽度 --height 高度 --camera_info 相机参数文件
```

パラメーター説明:
- `配置文件路径`: AprilTag 設定ファイルのパス（デフォルト: `config/vision/tags_36h11_all.json`）
- `--camera`: カメラデバイス ID（デフォルト: 0）
- `--camera_info`: カメラ内部パラメーターファイルのパス（デフォルト: `config/camera/HSK_200W53_1080P.yaml`）
- `--width`: カメラのキャプチャ幅（デフォルト: 1280）
- `--height`: カメラのキャプチャ高さ（デフォルト: 720）

### キー操作

- `q`: プログラムを終了

## 設定ファイルの説明

システムのすべての設定は `config/vision/table_setup.json` ファイルで行うことができます:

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

設定ファイルを変更することで、次のことが可能です:
1. AprilTag 検出器パラメーターの設定
2. カメラパラメーターの設定（デバイス ID、解像度、パラメーターファイル）
3. データアーカイブオプションの設定
4. 基準タグおよび移動タグ ID のカスタマイズ
5. 初期化が必要かどうかの制御（`require_initialization` を `false` に設定すると初期化ステップをスキップできます）
6. タグの位置情報の事前設定

### 使い方

非常にシンプルで、1 つのコマンドだけでシステムを起動できます:

```
python table_tracking.py
```

カスタム設定ファイルを使用する必要がある場合:

```
python table_tracking.py --config 自定义配置文件路径
```

システム起動後は、いつでも `'i'` キーを押して初期化プロセスを手動でトリガーできます。

## よくある質問

1. **`apriltag` ライブラリが見つからない**
   
   `apriltag` ライブラリが正しくインストールされており、システム上でライブラリファイルが見つかることを確認してください。

2. **カメラを開けない**
   
   カメラデバイス ID が正しいか、カメラが他のプログラムに占有されていないかを確認してください。

3. **検出結果が不正確**
   
   カメラが正しくキャリブレーションされており、設定ファイル内のタグサイズが正確であることを確認してください。


## ファイル構成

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

## 技術説明

本プロジェクトは ROS の AprilTag 検出パッケージから移植したスタンドアロン版であり、ROS 依存を取り除きつつコア機能を維持しています。
主に以下の技術を使用しています:

- OpenCV: 画像処理、カメラキャリブレーション、姿勢推定
- AprilTag C ライブラリ: タグ検出
- SciPy: 回転行列とクォータニオンの変換

## ライセンス

本プロジェクトは MIT ライセンスに基づいています。

## 新機能の説明

### マルチタグ追跡とオクルージョン処理

本システムは以下の新機能に対応するようになりました:

1. **撮影による初期化**: システム起動後、自動的に撮影による初期化を実行し、以下を含むタグの位置関係を記録します:
   - 固定基準タグ（ID 0〜3）の位置
   - 複数の移動タグ（デフォルト ID 4, 5, 6）間の相対位置関係

2. **オクルージョン処理**: 初期化後、一部のタグが遮蔽されても:
   - 基準タグが遮蔽された場合、システムは他の可視な基準タグを使って遮蔽されたタグの位置を推定できます
   - 移動タグが遮蔽された場合、システムは他の可視な移動タグを使って遮蔽された移動タグの位置を推定できます

3. **マルチタグ追跡**: 複数の移動タグを同時に追跡可能（デフォルトで ID 4, 5, 6 をサポート）
   - 移動タグ間の相対位置が固定されていれば、いずれか 1 つが見えているだけで他のタグの位置を推定できます
   - 設定ファイルで移動タグの ID をカスタマイズできます

### 設定ファイルの説明

システムのすべての設定は `config/vision/table_setup.json` ファイルで行うことができます:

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

設定ファイルを変更することで、次のことが可能です:
1. 基準タグおよび移動タグ ID のカスタマイズ
2. 初期化が必要かどうかの制御（`require_initialization` を `false` に設定すると初期化ステップをスキップできます）
3. タグの位置情報の事前設定

### 使い方

1. デフォルト設定でシステムを起動:
   ```
   python table_tracking.py
   ```

2. カスタム設定ファイルでシステムを起動:
   ```
   python table_tracking.py --config 自定义配置文件路径
   ```

3. 手動初期化: システム実行中に `'i'` キーを押します

### 動作要件

初期化時にはすべてのタグが見える状態にしてください。システムがタグ間の相対位置関係を記録します。初期化後は、一部のタグが遮蔽されてもすべてのタグの位置を正確に推定できます。
