# Bibliothèque autonome de détection AprilTag

Il s'agit d'une boîte à outils de reconnaissance AprilTag basée sur la bibliothèque `pupil-apriltags`, destinée à la détection et au suivi d'AprilTags depuis une caméra.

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

## Dépendances

- Python 3.6+
- OpenCV
- NumPy
- pupil-apriltags

## Installation

1. Assurez-vous qu'un environnement Python est installé
2. Installez les dépendances nécessaires :

```bash
pip install opencv-python numpy pupil-apriltags
```

## Utilisation

### Utilisation de base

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

### Dessiner les résultats de détection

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

### Exécuter le script de test

Un script de test simple est fourni pour vérifier la fonctionnalité de détection AprilTag :

```bash
python test_apriltag.py
```

Cela ouvrira la caméra par défaut de l'ordinateur et détectera les AprilTags en temps réel. Appuyez sur la touche « q » pour quitter.

## Familles de tags prises en charge

La bibliothèque `pupil-apriltags` prend en charge les familles de tags suivantes :
- tag36h11 (par défaut)
- tag25h9
- tag16h5
- tagCircle21h7
- tagCircle49h12
- tagStandard41h12
- tagStandard52h13
- tagCustom48h12

## Remarques

- Pour de meilleures performances, vous pouvez ajuster les paramètres dans `DetectorOptions`
- Sur les appareils disposant de ressources de calcul limitées, envisagez d'augmenter le paramètre `quad_decimate` pour réduire la complexité de calcul
- Assurez-vous que la taille réelle du marqueur AprilTag utilisé correspond au paramètre `tag_size` dans le code
- Le tracé des axes de coordonnées 3D nécessite des paramètres de caméra précis

## Fonctionnalités

- Prend en charge la détection AprilTag en temps réel avec une caméra USB
- Calcule et affiche la pose 3D (position et orientation) du tag
- Permet d'enregistrer les images brutes et annotées
- Configuration et paramètres de caméra personnalisables
- Inclut des outils complets de calibration de caméra
- Sans dépendance à ROS : version Python autonome et pure du paquet ROS d'origine

## Étapes d'installation

### 1. Installer la bibliothèque C AprilTag

La bibliothèque C d'AprilTag est requise. Suivez les étapes ci-dessous pour l'installer :

#### Ubuntu/Debian :
```bash
sudo apt-get update
sudo apt-get install -y libapriltag-dev
```

#### Windows :
Les utilisateurs Windows doivent compiler ou télécharger eux-mêmes les binaires précompilés et s'assurer que `apriltag.dll` se trouve dans le PATH système ou dans le répertoire courant.

### 2. Installer les dépendances Python

```bash
pip install -r requirements.txt  -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
pip install pupil-apriltags -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
```

## Guide d'utilisation

### Démarrage rapide (Recommandé)

La manière la plus simple consiste à exécuter l'outil intégré, qui propose un menu interactif pour vous guider à chaque étape :

```bash
python apriltag_tool.py
```

Cet outil propose les options de menu suivantes :
1. Générer une mire d'étalonnage en damier
2. Calibration de caméra
3. Détection AprilTag
4. Consulter la documentation d'aide

Suivez simplement les invites du menu pour terminer l'ensemble du processus.

### Calibration de caméra

Avant d'utiliser la détection AprilTag, il est recommandé de calibrer la caméra afin d'obtenir des paramètres précis :

```bash
# 首先生成棋盘格标定板
python create_chessboard.py --size 9x6 --square 100 --output chessboard.png --dpi 300

# 打印棋盘格并测量实际方格大小，然后进行标定
python camera_calibration.py --size 9x6 --square 0.025 --output config/camera/HSK_200W53_1080P.yaml
```

Description des paramètres :

**Outil de génération de damier (`create_chessboard.py`) :**
- `--size` : Nombre de coins internes du damier, largeur x hauteur (par défaut : 9x6)
- `--square` : Taille d'un carré en pixels (par défaut : 100)
- `--output` : Chemin du fichier de sortie (par défaut : `chessboard.png`)
- `--dpi` : Résolution DPI de l'image générée (par défaut : 300), affecte la taille d'impression

**Programme de calibration de caméra (`camera_calibration.py`) :**
- `--size` : Nombre de coins internes du damier, largeur x hauteur (par défaut : 9x6)
- `--square` : Taille d'un carré du damier en mètres (par défaut : 0.025)
- `--output` : Chemin du fichier de sortie (par défaut : `config/camera/HSK_200W53_1080P.yaml`)
- `--camera` : ID du périphérique caméra (par défaut : 0)
- `--width` : Largeur de capture de la caméra (par défaut : 1280)
- `--height` : Hauteur de capture de la caméra (par défaut : 720)
- `--samples` : Nombre d'échantillons requis pour la calibration (par défaut : 20)
- `--preview` : Prévisualiser l'effet de correction après la calibration

Processus de calibration :
1. Générer et imprimer la mire en damier
2. Mesurer la taille réelle d'un carré (en mètres)
3. Lancer le programme de calibration, placer le damier devant la caméra et capturer des échantillons sous différents angles
4. Le programme détecte automatiquement le damier et collecte les échantillons ; vous pouvez aussi appuyer sur `'s'` pour enregistrer manuellement l'image courante
5. Une fois suffisamment d'échantillons collectés, le programme calcule automatiquement les paramètres de la caméra et les enregistre dans le fichier spécifié

### Détection AprilTag

Une fois la calibration terminée, vous pouvez lancer le programme de détection AprilTag :

```bash
python apriltag_detector.py
```

### Utilisation avancée

```bash
python apriltag_detector.py [配置文件路径] --camera 相机ID --width 宽度 --height 高度 --camera_info 相机参数文件
```

Description des paramètres :
- `配置文件路径` : Chemin du fichier de configuration AprilTag (par défaut : `config/vision/tags_36h11_all.json`)
- `--camera` : ID du périphérique caméra (par défaut : 0)
- `--camera_info` : Chemin du fichier des paramètres intrinsèques de la caméra (par défaut : `config/camera/HSK_200W53_1080P.yaml`)
- `--width` : Largeur de capture de la caméra (par défaut : 1280)
- `--height` : Hauteur de capture de la caméra (par défaut : 720)

### Contrôles clavier

- `q` : Quitter le programme

## Description du fichier de configuration

Toute la configuration du système peut être définie dans le fichier `config/vision/table_setup.json` :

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

En modifiant le fichier de configuration, vous pouvez :
1. Configurer les paramètres du détecteur AprilTag
2. Définir les paramètres de la caméra (ID de périphérique, résolution, fichier de paramètres)
3. Configurer les options d'archivage des données
4. Personnaliser les IDs des tags de référence et des tags mobiles
5. Contrôler si l'initialisation est requise (définissez `require_initialization` sur `false` pour ignorer l'étape d'initialisation)
6. Prédéfinir les informations de position des tags

### Utilisation

Très simple : une seule commande suffit pour démarrer le système :

```
python table_tracking.py
```

Si vous devez utiliser un fichier de configuration personnalisé :

```
python table_tracking.py --config 自定义配置文件路径
```

Une fois le système démarré, vous pouvez appuyer sur la touche `'i'` à tout moment pour déclencher manuellement le processus d'initialisation.

## Foire aux questions

1. **Impossible de trouver la bibliothèque `apriltag`**
   
   Assurez-vous que la bibliothèque `apriltag` est correctement installée et que ses fichiers sont accessibles sur le système.

2. **Impossible d'ouvrir la caméra**
   
   Vérifiez que l'ID du périphérique caméra est correct et que la caméra n'est pas occupée par un autre programme.

3. **Résultats de détection imprécis**
   
   Assurez-vous que votre caméra est correctement calibrée et que la taille du tag dans le fichier de configuration est exacte.


## Structure des fichiers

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

## Notes techniques

Ce projet est une version autonome portée depuis le paquet de détection AprilTag de ROS, en supprimant la dépendance à ROS tout en conservant les fonctionnalités principales.
Il repose principalement sur les technologies suivantes :

- OpenCV : traitement d'image, calibration de caméra et estimation de pose
- Bibliothèque C AprilTag : détection des tags
- SciPy : conversion entre matrices de rotation et quaternions

## Licence

Ce projet est sous licence MIT.

## Description des nouvelles fonctionnalités

### Suivi multi-tags et gestion des occultations

Le système prend désormais en charge les nouvelles fonctionnalités suivantes :

1. **Initialisation par photo** : Au démarrage, le système effectue automatiquement une initialisation par photo pour enregistrer les relations de position des tags, notamment :
   - Les positions des tags de référence fixes (IDs 0–3)
   - Les relations de position relatives entre plusieurs tags mobiles (IDs par défaut 4, 5, 6)

2. **Gestion des occultations** : Après l'initialisation, même si certains tags sont occultés :
   - Si un tag de référence est occulté, le système peut estimer sa position à partir des autres tags de référence visibles
   - Si un tag mobile est occulté, le système peut estimer sa position à partir des autres tags mobiles visibles

3. **Suivi multi-tags** : Prend en charge le suivi simultané de plusieurs tags mobiles (IDs 4, 5, 6 par défaut)
   - Si la position relative entre les tags mobiles est fixe, il suffit qu'un seul soit visible pour estimer la position des autres
   - Les IDs des tags mobiles peuvent être personnalisés dans le fichier de configuration

### Description du fichier de configuration

Toute la configuration du système peut être définie dans le fichier `config/vision/table_setup.json` :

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

En modifiant le fichier de configuration, vous pouvez :
1. Personnaliser les IDs des tags de référence et des tags mobiles
2. Contrôler si l'initialisation est requise (définissez `require_initialization` sur `false` pour ignorer l'étape d'initialisation)
3. Prédéfinir les informations de position des tags

### Utilisation

1. Démarrer le système avec la configuration par défaut :
   ```
   python table_tracking.py
   ```

2. Démarrer le système avec un fichier de configuration personnalisé :
   ```
   python table_tracking.py --config 自定义配置文件路径
   ```

3. Initialisation manuelle : appuyez sur la touche `'i'` pendant l'exécution du système

### Conditions d'exécution

Assurez-vous que tous les tags sont visibles lors de l'initialisation afin que le système enregistre les relations de position relatives entre eux. Après l'initialisation, même si certains tags sont occultés, le système peut estimer correctement la position de tous les tags.
