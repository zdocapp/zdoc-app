# AprilTag Eigenständige Erkennungsbibliothek

Dies ist ein auf der Bibliothek `pupil-apriltags` basierendes AprilTag-Erkennungstoolkit zur Erkennung und Verfolgung von AprilTags über eine Kamera.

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

## Abhängigkeiten

- Python 3.6+
- OpenCV
- NumPy
- pupil-apriltags

## Installation

1. Stelle sicher, dass eine Python-Umgebung installiert ist
2. Installiere die erforderlichen Abhängigkeiten:

```bash
pip install opencv-python numpy pupil-apriltags
```

## Verwendung

### Grundlegende Verwendung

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

### Erkennungsergebnisse zeichnen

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

### Testskript ausführen

Es wird ein einfaches Testskript bereitgestellt, mit dem die AprilTag-Erkennungsfunktion überprüft werden kann:

```bash
python test_apriltag.py
```

Dadurch wird die Standardkamera des Computers geöffnet und AprilTags werden in Echtzeit erkannt. Drücke die Taste „q“, um das Programm zu beenden.

## Unterstützte Tag-Familien

Die Bibliothek `pupil-apriltags` unterstützt die folgenden Tag-Familien:
- tag36h11 (Standard)
- tag25h9
- tag16h5
- tagCircle21h7
- tagCircle49h12
- tagStandard41h12
- tagStandard52h13
- tagCustom48h12

## Hinweise

- Für eine bessere Leistung können die Parameter in `DetectorOptions` angepasst werden
- Bei Geräten mit begrenzten Rechenressourcen kann der Parameter `quad_decimate` erhöht werden, um die Rechenkomplexität zu verringern
- Stelle sicher, dass die Größe des verwendeten AprilTag-Markers mit dem Parameter `tag_size` im Code übereinstimmt
- Für das Zeichnen der 3D-Koordinatenachsen sind genaue Kameraparameter erforderlich

## Funktionsmerkmale

- Unterstützt Echtzeit-AprilTag-Erkennung über USB-Kameras
- Berechnet und zeigt die 3D-Pose (Position und Orientierung) des Tags an
- Unterstützt das Speichern von Original- und markierten Bildern
- Anpassbare Konfiguration und Kameraparameter
- Enthält vollständige Werkzeuge zur Kamerakalibrierung
- Keine ROS-Abhängigkeit, eine reine eigenständige Python-Version des ursprünglichen ROS-Pakets

## Installationsschritte

### 1. AprilTag-C-Bibliothek installieren

Die AprilTag-C-Bibliothek ist erforderlich. Bitte folge den nachstehenden Schritten zur Installation:

#### Ubuntu/Debian:
```bash
sudo apt-get update
sudo apt-get install -y libapriltag-dev
```

#### Windows:
Windows-Nutzer müssen die vorkompilierten Binärdateien selbst kompilieren oder herunterladen und sicherstellen, dass sich `apriltag.dll` im System-PATH oder im aktuellen Verzeichnis befindet.

### 2. Python-Abhängigkeiten installieren

```bash
pip install -r requirements.txt  -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
pip install pupil-apriltags -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
```

## Bedienungsanleitung

### Schnellstart (Empfohlen)

Die einfachste Möglichkeit ist das Ausführen des integrierten Werkzeugs, das ein interaktives Menü bietet, um dich durch alle Schritte zu führen:

```bash
python apriltag_tool.py
```

Dieses Werkzeug bietet folgende Menüoptionen:
1. Schachbrett-Kalibrierungsziel generieren
2. Kamerakalibrierung
3. AprilTag-Erkennung
4. Hilfedokumentation anzeigen

Folge einfach den Menüanweisungen, um den gesamten Ablauf abzuschließen.

### Kamerakalibrierung

Vor der Verwendung der AprilTag-Erkennung wird empfohlen, zunächst eine Kamerakalibrierung durchzuführen, um genaue Kameraparameter zu erhalten:

```bash
# 首先生成棋盘格标定板
python create_chessboard.py --size 9x6 --square 100 --output chessboard.png --dpi 300

# 打印棋盘格并测量实际方格大小，然后进行标定
python camera_calibration.py --size 9x6 --square 0.025 --output config/camera/HSK_200W53_1080P.yaml
```

Parameterbeschreibung:

**Schachbrett-Generator (`create_chessboard.py`):**
- `--size`: Anzahl der inneren Ecken des Schachbretts, Breite x Höhe (Standard: 9x6)
- `--square`: Quadratgröße in Pixeln (Standard: 100)
- `--output`: Ausgabedateipfad (Standard: `chessboard.png`)
- `--dpi`: DPI des Ausgabebildes (Standard: 300), beeinflusst die Druckgröße

**Kamerakalibrierungsprogramm (`camera_calibration.py`):**
- `--size`: Anzahl der inneren Ecken des Schachbretts, Breite x Höhe (Standard: 9x6)
- `--square`: Quadratgröße des Schachbretts in Metern (Standard: 0.025)
- `--output`: Ausgabedateipfad (Standard: `config/camera/HSK_200W53_1080P.yaml`)
- `--camera`: Kamera-Geräte-ID (Standard: 0)
- `--width`: Aufnahmebreite der Kamera (Standard: 1280)
- `--height`: Aufnahmehöhe der Kamera (Standard: 720)
- `--samples`: Anzahl der für die Kalibrierung erforderlichen Stichproben (Standard: 20)
- `--preview`: Korrektureffekt nach Abschluss der Kalibrierung in der Vorschau anzeigen

Kalibrierungsablauf:
1. Schachbrett-Kalibrierungsziel generieren und ausdrucken
2. Die tatsächliche Quadratgröße messen (in Metern)
3. Das Kalibrierungsprogramm ausführen, das Schachbrett vor die Kamera halten und Stichproben aus verschiedenen Winkeln erfassen
4. Das Programm erkennt das Schachbrett automatisch und sammelt Stichproben; du kannst auch die Taste `'s'` drücken, um das aktuelle Bild manuell zu speichern
5. Nachdem genügend Stichproben gesammelt wurden, berechnet das Programm automatisch die Kameraparameter und speichert sie in der angegebenen Datei

### AprilTag-Erkennung

Nach Abschluss der Kalibrierung kannst du das AprilTag-Erkennungsprogramm ausführen:

```bash
python apriltag_detector.py
```

### Erweiterte Verwendung

```bash
python apriltag_detector.py [配置文件路径] --camera 相机ID --width 宽度 --height 高度 --camera_info 相机参数文件
```

Parameterbeschreibung:
- `配置文件路径`: Pfad zur AprilTag-Konfigurationsdatei (Standard: `config/vision/tags_36h11_all.json`)
- `--camera`: Kamera-Geräte-ID (Standard: 0)
- `--camera_info`: Pfad zur Datei mit den intrinsischen Kameraparametern (Standard: `config/camera/HSK_200W53_1080P.yaml`)
- `--width`: Aufnahmebreite der Kamera (Standard: 1280)
- `--height`: Aufnahmehöhe der Kamera (Standard: 720)

### Tastensteuerung

- `q`: Programm beenden

## Beschreibung der Konfigurationsdatei

Alle Systemkonfigurationen können in der Datei `config/vision/table_setup.json` festgelegt werden:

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

Durch Ändern der Konfigurationsdatei kannst du:
1. Die Parameter des AprilTag-Detektors konfigurieren
2. Kameraparameter festlegen (Geräte-ID, Auflösung, Parameterdatei)
3. Optionen für die Datenarchivierung konfigurieren
4. Die IDs der Referenz-Tags und beweglichen Tags anpassen
5. Steuern, ob eine Initialisierung erforderlich ist (setze `require_initialization` auf `false`, um den Initialisierungsschritt zu überspringen)
6. Positionsinformationen für Tags voreinstellen

### Verwendung

Ganz einfach — ein einziger Befehl genügt, um das System zu starten:

```
python table_tracking.py
```

Wenn du eine benutzerdefinierte Konfigurationsdatei verwenden möchtest:

```
python table_tracking.py --config 自定义配置文件路径
```

Nachdem das System gestartet ist, kannst du jederzeit die Taste `'i'` drücken, um den Initialisierungsvorgang manuell auszulösen.

## Häufige Probleme

1. **Die `apriltag`-Bibliothek wird nicht gefunden**
   
   Stelle sicher, dass die `apriltag`-Bibliothek korrekt installiert wurde und die Bibliotheksdateien im System auffindbar sind.

2. **Die Kamera lässt sich nicht öffnen**
   
   Prüfe, ob die Kamera-Geräte-ID korrekt ist und ob die Kamera nicht von einem anderen Programm belegt wird.

3. **Ungenaues Erkennungsergebnis**
   
   Stelle sicher, dass deine Kamera ordnungsgemäß kalibriert wurde und die Tag-Größe in der Konfigurationsdatei korrekt ist.


## Dateistruktur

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

## Technische Hinweise

Dieses Projekt ist eine eigenständige Version, die vom ROS-AprilTag-Erkennungspaket portiert wurde; ROS-Abhängigkeiten wurden entfernt, während die Kernfunktionen erhalten blieben.
Hauptsächlich kommen folgende Technologien zum Einsatz:

- OpenCV: Bildverarbeitung, Kamerakalibrierung und Posenschätzung
- AprilTag C-Bibliothek: Tag-Erkennung
- SciPy: Umrechnung zwischen Rotationsmatrizen und Quaternionen

## Lizenz

Dieses Projekt steht unter der MIT-Lizenz.

## Beschreibung neuer Funktionen

### Verfolgung mehrerer Tags und Verdeckungsbehandlung

Das System unterstützt jetzt die folgenden neuen Funktionen:

1. **Foto-Initialisierung**: Nach dem Systemstart wird automatisch eine Foto-Initialisierung durchgeführt, um die Positionsbeziehungen der Tags aufzuzeichnen, einschließlich:
   - Den Positionen der festen Referenz-Tags (ID 0–3)
   - Den relativen Positionsbeziehungen zwischen mehreren beweglichen Tags (Standard-IDs 4, 5, 6)

2. **Verdeckungsbehandlung**: Nach der Initialisierung gilt, selbst wenn bestimmte Tags verdeckt sind:
   - Wenn ein Referenz-Tag verdeckt ist, kann das System die Position des verdeckten Tags mithilfe anderer sichtbarer Referenz-Tags schätzen
   - Wenn ein bewegliches Tag verdeckt ist, kann das System die Position des verdeckten beweglichen Tags mithilfe anderer sichtbarer beweglicher Tags schätzen

3. **Verfolgung mehrerer Tags**: Unterstützt die gleichzeitige Verfolgung mehrerer beweglicher Tags (standardmäßig IDs 4, 5, 6)
   - Wenn die relative Position zwischen den beweglichen Tags fest ist, lassen sich die Positionen der anderen Tags schätzen, solange mindestens eines sichtbar ist
   - Die IDs beweglicher Tags können in der Konfigurationsdatei angepasst werden

### Beschreibung der Konfigurationsdatei

Alle Systemkonfigurationen können in der Datei `config/vision/table_setup.json` festgelegt werden:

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

Durch Ändern der Konfigurationsdatei kannst du:
1. Die IDs der Referenz-Tags und beweglichen Tags anpassen
2. Steuern, ob eine Initialisierung erforderlich ist (setze `require_initialization` auf `false`, um den Initialisierungsschritt zu überspringen)
3. Positionsinformationen für Tags voreinstellen

### Verwendung

1. System mit der Standardkonfiguration starten:
   ```
   python table_tracking.py
   ```

2. System mit einer benutzerdefinierten Konfigurationsdatei starten:
   ```
   python table_tracking.py --config 自定义配置文件路径
   ```

3. Manuelle Initialisierung: Während das System läuft, die Taste `'i'` drücken

### Betriebsvoraussetzungen

Stelle sicher, dass alle Tags bei der Initialisierung sichtbar sind, da das System die relativen Positionsbeziehungen zwischen den Tags aufzeichnet. Nach der Initialisierung kann das System auch dann die Positionen aller Tags korrekt schätzen, wenn einige Tags verdeckt sind.
