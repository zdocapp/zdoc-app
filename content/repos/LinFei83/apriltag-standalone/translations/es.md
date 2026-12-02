# Biblioteca independiente de detección de AprilTag

Este es un conjunto de herramientas de reconocimiento de AprilTag basado en la biblioteca `pupil-apriltags` para detectar y seguir AprilTags desde una cámara.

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

## Dependencias

- Python 3.6+
- OpenCV
- NumPy
- pupil-apriltags

## Instalación

1. Asegúrate de tener instalado un entorno de Python
2. Instala las dependencias necesarias:

```bash
pip install opencv-python numpy pupil-apriltags
```

## Uso

### Uso básico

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

### Dibujar los resultados de detección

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

### Ejecutar el script de prueba

Se proporciona un script de prueba sencillo para verificar la detección de AprilTags:

```bash
python test_apriltag.py
```

Esto abrirá la cámara predeterminada del equipo y detectará AprilTags en tiempo real. Pulsa la tecla "q" para salir.

## Familias de etiquetas compatibles

La biblioteca `pupil-apriltags` admite las siguientes familias de etiquetas:
- tag36h11 (predeterminada)
- tag25h9
- tag16h5
- tagCircle21h7
- tagCircle49h12
- tagStandard41h12
- tagStandard52h13
- tagCustom48h12

## Notas

- Para obtener un mejor rendimiento, puedes ajustar los parámetros en `DetectorOptions`
- En dispositivos con recursos de cómputo limitados, considera aumentar `quad_decimate` para reducir la complejidad computacional
- Asegúrate de que el tamaño físico del marcador AprilTag coincida con el parámetro `tag_size` en tu código
- Dibujar ejes de coordenadas 3D requiere parámetros de cámara precisos

## Características

- Admite detección de AprilTag en tiempo real mediante cámaras USB
- Calcula y muestra la pose 3D (posición y orientación) de las etiquetas
- Permite guardar imágenes originales y anotadas
- Configuración y parámetros de cámara personalizables
- Incluye una herramienta completa de calibración de cámara
- No depende de ROS; es una versión independiente en Python puro del paquete ROS original

## Pasos de instalación

### 1. Instalar la biblioteca C de AprilTag

La biblioteca C de AprilTag es obligatoria. Sigue estos pasos para instalarla:

#### Ubuntu/Debian:
```bash
sudo apt-get update
sudo apt-get install -y libapriltag-dev
```

#### Windows:
Los usuarios de Windows deben compilar o descargar los binarios precompilados por su cuenta y asegurarse de que `apriltag.dll` esté en el PATH del sistema o en el directorio actual.

### 2. Instalar dependencias de Python

```bash
pip install -r requirements.txt  -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
pip install pupil-apriltags -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
```

## Instrucciones de uso

### Inicio rápido (Recomendado)

La forma más sencilla de empezar es ejecutar la herramienta integrada, que ofrece un menú interactivo para guiarte por todos los pasos:

```bash
python apriltag_tool.py
```

Esta herramienta ofrece las siguientes opciones de menú:
1. Generar patrón de calibración de tablero de ajedrez
2. Calibración de cámara
3. Detección de AprilTag
4. Ver documentación de ayuda

Solo tienes que seguir las indicaciones del menú para completar todo el flujo.

### Calibración de cámara

Antes de usar la detección de AprilTag, se recomienda calibrar primero la cámara para obtener parámetros precisos:

```bash
# 首先生成棋盘格标定板
python create_chessboard.py --size 9x6 --square 100 --output chessboard.png --dpi 300

# 打印棋盘格并测量实际方格大小，然后进行标定
python camera_calibration.py --size 9x6 --square 0.025 --output config/camera/HSK_200W53_1080P.yaml
```

Descripción de parámetros:

**Generador de tablero de ajedrez (`create_chessboard.py`):**
- `--size`: Número de esquinas internas del tablero, ancho x alto (predeterminado: 9x6)
- `--square`: Tamaño del cuadrado en píxeles (predeterminado: 100)
- `--output`: Ruta del archivo de salida (predeterminado: `chessboard.png`)
- `--dpi`: DPI de la imagen de salida (predeterminado: 300), afecta al tamaño de impresión

**Programa de calibración de cámara (`camera_calibration.py`):**
- `--size`: Número de esquinas internas del tablero, ancho x alto (predeterminado: 9x6)
- `--square`: Tamaño del cuadrado del tablero en metros (predeterminado: 0.025)
- `--output`: Ruta del archivo de salida (predeterminado: `config/camera/HSK_200W53_1080P.yaml`)
- `--camera`: ID del dispositivo de cámara (predeterminado: 0)
- `--width`: Ancho de captura de la cámara (predeterminado: 1280)
- `--height`: Alto de captura de la cámara (predeterminado: 720)
- `--samples`: Número de muestras necesarias para la calibración (predeterminado: 20)
- `--preview`: Previsualizar el efecto de corrección tras completar la calibración

Proceso de calibración:
1. Generar e imprimir el patrón de calibración de tablero de ajedrez
2. Medir el tamaño real del cuadrado (en metros)
3. Ejecutar el programa de calibración, colocar el tablero frente a la cámara y capturar muestras desde distintos ángulos
4. El programa detecta automáticamente el tablero y recopila muestras; también puedes pulsar `'s'` para guardar manualmente el fotograma actual
5. Tras recopilar suficientes muestras, el programa calcula automáticamente los parámetros de la cámara y los guarda en el archivo especificado

### Detección de AprilTag

Una vez completada la calibración, puedes ejecutar el programa de detección de AprilTag:

```bash
python apriltag_detector.py
```

### Uso avanzado

```bash
python apriltag_detector.py [配置文件路径] --camera 相机ID --width 宽度 --height 高度 --camera_info 相机参数文件
```

Descripción de parámetros:
- `配置文件路径`: Ruta del archivo de configuración de AprilTag (predeterminado: `config/vision/tags_36h11_all.json`)
- `--camera`: ID del dispositivo de cámara (predeterminado: 0)
- `--camera_info`: Ruta del archivo de parámetros intrínsecos de la cámara (predeterminado: `config/camera/HSK_200W53_1080P.yaml`)
- `--width`: Ancho de captura de la cámara (predeterminado: 1280)
- `--height`: Alto de captura de la cámara (predeterminado: 720)

### Controles de teclado

- `q`: Salir del programa

## Descripción del archivo de configuración

Toda la configuración del sistema se puede definir en el archivo `config/vision/table_setup.json`:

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

Al modificar el archivo de configuración puedes:
1. Configurar los parámetros del detector AprilTag
2. Establecer los parámetros de la cámara (ID de dispositivo, resolución, archivo de parámetros)
3. Configurar las opciones de archivado de datos
4. Personalizar los IDs de las etiquetas de referencia y las etiquetas móviles
5. Controlar si se requiere inicialización (establece `require_initialization` en `false` para omitir el paso de inicialización)
6. Predefinir la información de posición de las etiquetas

### Uso

Muy sencillo: basta un solo comando para iniciar el sistema:

```
python table_tracking.py
```

Si necesitas usar un archivo de configuración personalizado:

```
python table_tracking.py --config 自定义配置文件路径
```

Una vez que el sistema esté en marcha, puedes pulsar la tecla `'i'` en cualquier momento para activar manualmente el proceso de inicialización.

## Preguntas frecuentes

1. **No se encuentra la biblioteca `apriltag`**
   
   Asegúrate de haber instalado correctamente la biblioteca `apriltag` y de que los archivos de la biblioteca sean accesibles en el sistema.

2. **No se puede abrir la cámara**
   
   Comprueba si el ID del dispositivo de cámara es correcto y si la cámara está siendo utilizada por otro programa.

3. **Resultados de detección imprecisos**
   
   Asegúrate de que tu cámara esté correctamente calibrada y de que el tamaño de la etiqueta en el archivo de configuración sea correcto.


## Estructura de archivos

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

## Notas técnicas

Este proyecto es una versión independiente portada del paquete de detección AprilTag de ROS, eliminando las dependencias de ROS y conservando la funcionalidad principal.
Utiliza principalmente las siguientes tecnologías:

- OpenCV: procesamiento de imágenes, calibración de cámara y estimación de pose
- Biblioteca C de AprilTag: detección de etiquetas
- SciPy: conversión entre matrices de rotación y cuaterniones

## Licencia

Este proyecto se distribuye bajo la licencia MIT.

## Descripción de nuevas funciones

### Seguimiento multietiqueta y manejo de oclusiones

El sistema ahora admite las siguientes funciones nuevas:

1. **Inicialización por foto**: Al iniciar, el sistema realiza automáticamente una inicialización por foto para registrar las relaciones de posición de las etiquetas, incluyendo:
   - Las posiciones de las etiquetas de referencia fijas (IDs 0–3)
   - Las relaciones de posición relativas entre varias etiquetas móviles (IDs predeterminados 4, 5, 6)

2. **Manejo de oclusiones**: Tras la inicialización, incluso si algunas etiquetas quedan ocultas:
   - Si una etiqueta de referencia está oculta, el sistema puede estimar su posición usando otras etiquetas de referencia visibles
   - Si una etiqueta móvil está oculta, el sistema puede estimar su posición usando otras etiquetas móviles visibles

3. **Seguimiento multietiqueta**: Admite el seguimiento simultáneo de múltiples etiquetas móviles (por defecto IDs 4, 5, 6)
   - Si la posición relativa entre las etiquetas móviles es fija, basta con que una sea visible para estimar la posición de las demás
   - Los IDs de las etiquetas móviles pueden personalizarse en el archivo de configuración

### Descripción del archivo de configuración

Toda la configuración del sistema se puede definir en el archivo `config/vision/table_setup.json`:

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

Al modificar el archivo de configuración puedes:
1. Personalizar los IDs de las etiquetas de referencia y las etiquetas móviles
2. Controlar si se requiere inicialización (establece `require_initialization` en `false` para omitir el paso de inicialización)
3. Predefinir la información de posición de las etiquetas

### Uso

1. Iniciar el sistema con la configuración predeterminada:
   ```
   python table_tracking.py
   ```

2. Iniciar el sistema con un archivo de configuración personalizado:
   ```
   python table_tracking.py --config 自定义配置文件路径
   ```

3. Inicialización manual: pulsa la tecla `'i'` mientras el sistema está en ejecución

### Requisitos de funcionamiento

Asegúrate de que todas las etiquetas sean visibles durante la inicialización, ya que el sistema registrará las relaciones de posición relativas entre ellas. Tras la inicialización, incluso si algunas etiquetas quedan ocultas, el sistema podrá estimar correctamente la posición de todas las etiquetas.
