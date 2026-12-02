# Biblioteca independente de detecção AprilTag

Este é um kit de ferramentas de reconhecimento AprilTag baseado na biblioteca `pupil-apriltags` para detecção e rastreamento de AprilTags por câmera.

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

## Dependências

- Python 3.6+
- OpenCV
- NumPy
- pupil-apriltags

## Instalação

1. Certifique-se de que o ambiente Python está instalado
2. Instale as dependências necessárias:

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

### Desenhar resultados de detecção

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

### Executar script de teste

Um script de teste simples é fornecido para verificar a detecção de AprilTag:

```bash
python test_apriltag.py
```

Isso abrirá a câmera padrão do computador e detectará AprilTags em tempo real. Pressione a tecla "q" para sair.

## Famílias de tags suportadas

A biblioteca `pupil-apriltags` oferece suporte às seguintes famílias de tags:
- tag36h11 (padrão)
- tag25h9
- tag16h5
- tagCircle21h7
- tagCircle49h12
- tagStandard41h12
- tagStandard52h13
- tagCustom48h12

## Observações

- Para obter melhor desempenho, ajuste os parâmetros em `DetectorOptions`
- Para dispositivos com recursos computacionais limitados, considere aumentar o parâmetro `quad_decimate` para reduzir a complexidade de cálculo
- Certifique-se de que o tamanho físico do marcador AprilTag corresponda ao parâmetro `tag_size` no código
- Desenhar eixos de coordenadas 3D requer parâmetros precisos da câmera

## Recursos

- Suporta detecção de AprilTag em tempo real via câmera USB
- Calcula e exibe a pose 3D (posição e orientação) da tag
- Suporta salvar imagens originais e anotadas
- Configuração e parâmetros de câmera personalizáveis
- Inclui ferramentas completas de calibração de câmera
- Sem dependência de ROS; versão independente em Python puro do pacote ROS original

## Etapas de instalação

### 1. Instalar a biblioteca C AprilTag

A biblioteca C do AprilTag é obrigatória. Siga estas etapas para instalá-la:

#### Ubuntu/Debian:
```bash
sudo apt-get update
sudo apt-get install -y libapriltag-dev
```

#### Windows:
Usuários do Windows precisam compilar por conta própria ou baixar binários pré-compilados e garantir que `apriltag.dll` esteja no PATH do sistema ou no diretório atual.

### 2. Instalar dependências Python

```bash
pip install -r requirements.txt  -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
pip install pupil-apriltags -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple
```

## Instruções de uso

### Início rápido (Recomendado)

A forma mais simples de usar é executar a ferramenta integrada, que fornece um menu interativo para guiá-lo por todas as etapas:

```bash
python apriltag_tool.py
```

Esta ferramenta oferece as seguintes opções de menu:
1. Gerar tabuleiro de calibração em xadrez
2. Calibração de câmera
3. Detecção de AprilTag
4. Visualizar documentação de ajuda

Basta seguir as instruções do menu para concluir todo o fluxo.

### Calibração de câmera

Antes de usar a detecção de AprilTag, recomenda-se realizar primeiro a calibração da câmera para obter parâmetros precisos:

```bash
# 首先生成棋盘格标定板
python create_chessboard.py --size 9x6 --square 100 --output chessboard.png --dpi 300

# 打印棋盘格并测量实际方格大小，然后进行标定
python camera_calibration.py --size 9x6 --square 0.025 --output config/camera/HSK_200W53_1080P.yaml
```

Descrição dos parâmetros:

**Gerador de tabuleiro de xadrez (`create_chessboard.py`):**
- `--size`: Número de cantos internos do tabuleiro, largura x altura (padrão: 9x6)
- `--square`: Tamanho do quadrado em pixels (padrão: 100)
- `--output`: Caminho do arquivo de saída (padrão: `chessboard.png`)
- `--dpi`: DPI da imagem de saída (padrão: 300), afeta o tamanho de impressão

**Programa de calibração de câmera (`camera_calibration.py`):**
- `--size`: Número de cantos internos do tabuleiro, largura x altura (padrão: 9x6)
- `--square`: Tamanho do quadrado do tabuleiro em metros (padrão: 0.025)
- `--output`: Caminho do arquivo de saída (padrão: `config/camera/HSK_200W53_1080P.yaml`)
- `--camera`: ID do dispositivo de câmera (padrão: 0)
- `--width`: Largura de captura da câmera (padrão: 1280)
- `--height`: Altura de captura da câmera (padrão: 720)
- `--samples`: Número de amostras necessárias para calibração (padrão: 20)
- `--preview`: Pré-visualizar o efeito de correção após a calibração

Processo de calibração:
1. Gerar e imprimir o tabuleiro de calibração em xadrez
2. Medir o tamanho real do quadrado (em metros)
3. Executar o programa de calibração, posicionar o tabuleiro em frente à câmera e coletar amostras de diferentes ângulos
4. O programa detecta automaticamente o tabuleiro e coleta amostras; você também pode pressionar `'s'` para salvar manualmente o quadro atual
5. Após coletar amostras suficientes, o programa calcula automaticamente os parâmetros da câmera e os salva no arquivo especificado

### Detecção de AprilTag

Após concluir a calibração, você pode executar o programa de detecção de AprilTag:

```bash
python apriltag_detector.py
```

### Uso avançado

```bash
python apriltag_detector.py [配置文件路径] --camera 相机ID --width 宽度 --height 高度 --camera_info 相机参数文件
```

Descrição dos parâmetros:
- `配置文件路径`: Caminho do arquivo de configuração AprilTag (padrão: `config/vision/tags_36h11_all.json`)
- `--camera`: ID do dispositivo de câmera (padrão: 0)
- `--camera_info`: Caminho do arquivo de parâmetros intrínsecos da câmera (padrão: `config/camera/HSK_200W53_1080P.yaml`)
- `--width`: Largura de captura da câmera (padrão: 1280)
- `--height`: Altura de captura da câmera (padrão: 720)

### Controles de tecla

- `q`: Sair do programa

## Descrição do arquivo de configuração

Todas as configurações do sistema podem ser definidas no arquivo `config/vision/table_setup.json`:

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

Ao modificar o arquivo de configuração, você pode:
1. Configurar parâmetros do detector AprilTag
2. Definir parâmetros da câmera (ID do dispositivo, resolução, arquivo de parâmetros)
3. Configurar opções de arquivamento de dados
4. Personalizar os IDs das tags de referência e das tags móveis
5. Controlar se a inicialização é necessária (defina `require_initialization` como `false` para pular a etapa de inicialização)
6. Predefinir informações de posição das tags

### Uso

Muito simples: basta um único comando para iniciar o sistema:

```
python table_tracking.py
```

Se precisar usar um arquivo de configuração personalizado:

```
python table_tracking.py --config 自定义配置文件路径
```

Após o sistema iniciar, você pode pressionar a tecla `'i'` a qualquer momento para acionar manualmente o processo de inicialização.

## Perguntas frequentes

1. **Não foi possível encontrar a biblioteca `apriltag`**
   
   Certifique-se de que a biblioteca `apriltag` esteja instalada corretamente e que os arquivos da biblioteca possam ser encontrados no sistema.

2. **Não é possível abrir a câmera**
   
   Verifique se o ID do dispositivo de câmera está correto e se a câmera não está ocupada por outro programa.

3. **Resultados de detecção imprecisos**
   
   Certifique-se de que sua câmera foi calibrada corretamente e que o tamanho da tag no arquivo de configuração está correto.


## Estrutura de arquivos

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

Este projeto é uma versão independente portada do pacote de detecção AprilTag do ROS, removendo a dependência do ROS e mantendo as funcionalidades principais.
Utiliza principalmente as seguintes tecnologias:

- OpenCV: processamento de imagens, calibração de câmera e estimativa de pose
- Biblioteca C AprilTag: detecção de tags
- SciPy: conversão entre matrizes de rotação e quatérnios

## Licença

Este projeto é licenciado sob a licença MIT.

## Descrição de novos recursos

### Rastreamento multitag e tratamento de oclusão

O sistema agora oferece suporte aos seguintes novos recursos:

1. **Inicialização por foto**: Após a inicialização do sistema, uma captura inicial é realizada automaticamente para registrar as relações de posição das tags, incluindo:
   - As posições das tags de referência fixas (IDs 0–3)
   - As relações de posição relativas entre várias tags móveis (IDs padrão 4, 5, 6)

2. **Tratamento de oclusão**: Após a inicialização, mesmo que algumas tags fiquem ocultas:
   - Se uma tag de referência estiver oculta, o sistema pode estimar sua posição usando outras tags de referência visíveis
   - Se uma tag móvel estiver oculta, o sistema pode estimar sua posição usando outras tags móveis visíveis

3. **Rastreamento multitag**: Suporta o rastreamento simultâneo de várias tags móveis (por padrão, IDs 4, 5, 6)
   - Se a posição relativa entre as tags móveis for fixa, basta que uma esteja visível para estimar a posição das demais
   - Os IDs das tags móveis podem ser personalizados no arquivo de configuração

### Descrição do arquivo de configuração

Todas as configurações do sistema podem ser definidas no arquivo `config/vision/table_setup.json`:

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

Ao modificar o arquivo de configuração, você pode:
1. Personalizar os IDs das tags de referência e das tags móveis
2. Controlar se a inicialização é necessária (defina `require_initialization` como `false` para pular a etapa de inicialização)
3. Predefinir informações de posição das tags

### Uso

1. Iniciar o sistema com a configuração padrão:
   ```
   python table_tracking.py
   ```

2. Iniciar o sistema com um arquivo de configuração personalizado:
   ```
   python table_tracking.py --config 自定义配置文件路径
   ```

3. Inicialização manual: pressione a tecla `'i'` enquanto o sistema estiver em execução

### Requisitos de execução

Certifique-se de que todas as tags estejam visíveis durante a inicialização para que o sistema registre as relações de posição relativas entre elas. Após a inicialização, mesmo que algumas tags fiquem ocultas, o sistema conseguirá estimar corretamente as posições de todas as tags.
