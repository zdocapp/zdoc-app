# All-in-One-Pipeline für Digital-Human-Videos
<p align="center">
  <img src="https://raw.githubusercontent.com/mota-techlink/dh_pipeline/refs/heads/main/assets/images/cover.jpg" alt="MOTA dh_pipeline">
</p>

Eine modulare und hocheffiziente Pipeline zur lokalen Generierung realistischer Digital-Human-Videos. Sie integriert LivePortrait für die Bewegungssynchronisation und MuseTalk für präzises Lip-Sync, angetrieben von der Optimierungslogik von MOTA TECHLINK.


<div align="left">
  <!-- Keep these links. Translations will automatically update with the README. -->  
  <a href="https://zdoc.app/zh/mota-techlink/dh_pipeline">中文</a> | 
  <a href="https://zdoc.app/es/mota-techlink/dh_pipeline">Español</a> |  
  <a href="https://zdoc.app/de/mota-techlink/dh_pipeline">Deutsch</a> | 
  <a href="https://zdoc.app/fr/mota-techlink/dh_pipeline">Français</a> |      
  <a href="https://zdoc.app/pt/mota-techlink/dh_pipeline">Português</a> |   
  <a href="https://zdoc.app/ru/mota-techlink/dh_pipeline">Русский</a> |   
  <a href="https://zdoc.app/ko/mota-techlink/dh_pipeline">한국어</a> |   
  <a href="https://zdoc.app/ja/mota-techlink/dh_pipeline">日本語</a> |     
</div>

<br/>

> Der Mehrwert dieses Projekts:
>
> Im Gegensatz zu eigenständigen Einzeltools löst dh_pipeline den Versionskonflikt zwischen Torch 2.1.2 und MMCV und sorgt so für eine Ein-Klick-Bereitstellung. 
<br/>


## 1. Vorbereitung der Umgebung

> Es wird dringend empfohlen, conda zu verwenden
```bash
mkdir dh_pipeline
cd dh_pipeline
conda create -n dh_pipeline python=3.10 -y
conda activate dh_pipeline
```

## 2. Übersetzung und Sprachgenerierung
> Installieren Sie Google Deep Translator und Microsoft EdgeTTS, um Inhalte aus der Originalsprache in eine andere Sprache zu übersetzen und anschließend entsprechendes Audio zu erzeugen.

```bash
pip install deep-translator edge-tts
```

> Übersetzung und TTS-Generierung ausführen
```bash
python run_tts.py
```

## 3. Videokombination
> Lässt einen statischen Avatar entsprechend dem Beispielvideo bewegen, das die Bewegung einer beliebigen Person enthalten kann.

<p align="center">
  <img src="https://github.com/KlingTeam/LivePortrait/raw/main/assets/docs/showcase2.gif" alt="image">
</p>

### a. Quellcode von LivePortrait abrufen
```bash
git clone https://github.com/KwaiVGI/LivePortrait
cd LivePortrait
```
### b. Abhängigkeiten installieren

<details> 
 <summary>Überprüfen Sie Ihre CUDA-Versionen!!!</summary>

```
nvcc -V # example versions: 11.1, 11.8, 12.1, etc.
```
Installieren Sie anschließend die passende Torch-Version. Hier sind Beispiele für verschiedene CUDA-Versionen. Besuchen Sie die [offizielle PyTorch-Website](https://pytorch.org/get-started/previous-versions) für Installationsbefehle, falls Ihre CUDA-Version nicht aufgeführt ist:
  ```bash  
  # for CUDA 11.8
  pip install torch==2.1.2 torchvision==0.16.2 torchaudio==2.1.2 --index-url https://download.pytorch.org/whl/cu118

  # for CUDA 12.1
  pip install torch==2.1.2 torchvision==0.16.2 torchaudio==2.1.2 --index-url https://download.pytorch.org/whl/cu121
  # ...
  ```
  > Sie können Ihre CUDA-Version mit `nvidia-smi` prüfen. Wenn Ihre CUDA-Version 11.8 oder höher ist, verwenden Sie den Installationsbefehl für CUDA 11.8 oder höher und belassen Sie die Torch-Version immer bei 2.1.2, um Konflikte mit MuseTalk zu vermeiden.

  **NumPy prüfen – darf nicht größer als 2.0 sein, andernfalls herunterstufen**
  ```
  # check Numpy version
  pip show numpy

  pip install "numpy==1.26.4"
  ```
</details>

Installieren Sie die übrigen Abhängigkeiten:

```bash
pip install -r requirements.txt
```

### c. Vortrainierte Gewichte herunterladen 📥
Der einfachste Weg, die vortrainierten Gewichte herunterzuladen, ist über HuggingFace:

```bash
# !pip install -U "huggingface_hub[cli]"
huggingface-cli download KlingTeam/LivePortrait --local-dir pretrained_weights --exclude "*.git*" "README.md" "docs"
```

Wenn Sie nicht auf HuggingFace zugreifen können, können Sie `hf-mirror` zum Herunterladen verwenden:
```bash
# !pip install -U "huggingface_hub[cli]"
export HF_ENDPOINT=https://hf-mirror.com
huggingface-cli download KlingTeam/LivePortrait --local-dir pretrained_weights --exclude "*.git*" "README.md" "docs"
```

Alternativ können Sie alle vortrainierten Gewichte von [Google Drive](https://drive.google.com/drive/folders/1UtKgzKjFAOmZkhNK-OYT0caJ_w2XAnib) oder [Baidu Yun](https://pan.baidu.com/s/1MGctWmNla_vZxDbEp2Dtzw?pwd=z5cn) herunterladen. Entpacken Sie sie und legen Sie sie in `./pretrained_weights` ab.

Stellen Sie sicher, dass die Verzeichnisstruktur wie folgt aussieht oder diese Struktur enthält.

> Verzeichnisstruktur von `pretrained_weights`

```text
pretrained_weights
├── insightface
│   └── models
│       └── buffalo_l
│           ├── 2d106det.onnx
│           └── det_10g.onnx
├── liveportrait
│   ├── base_models
│   │   ├── appearance_feature_extractor.pth
│   │   ├── motion_extractor.pth
│   │   ├── spade_generator.pth
│   │   └── warping_module.pth
│   ├── landmark.onnx
│   └── retargeting_models
│       └── stitching_retargeting_module.pth
└── liveportrait_animals
    ├── base_models
    │   ├── appearance_feature_extractor.pth
    │   ├── motion_extractor.pth
    │   ├── spade_generator.pth
    │   └── warping_module.pth
    ├── retargeting_models
    │   └── stitching_retargeting_module.pth
    └── xpose.pth
```

**Los geht's**
> Standardmäßig wird das Ergebnis unter `LivePortrait/animations` gespeichert
```bash
 python inference.py
```

oder mit Bild- und Treibervideo-Pfad

```bash
python inference.py  --source "assets/examples/source/s12.jpg"   --driving "assets/examples/driving/d13.mp4" 
```

## 4. Lippen-Synchronisation

![Model Structure](https://github.com/user-attachments/assets/02f4a214-1bdd-4326-983c-e70b478accba)

## Beispiele

<table>
<tr>
<td width="33%">

### Eingabevideo
---
https://github.com/TMElyralab/MuseTalk/assets/163980830/37a3a666-7b90-4244-8d3a-058cb0e44107

---
https://github.com/user-attachments/assets/1ce3e850-90ac-4a31-a45f-8dfa4f2960ac

---
https://github.com/user-attachments/assets/fa3b13a1-ae26-4d1d-899e-87435f8d22b3

---
https://github.com/user-attachments/assets/15800692-39d1-4f4c-99f2-aef044dc3251

---
https://github.com/user-attachments/assets/a843f9c9-136d-4ed4-9303-4a7269787a60

---
https://github.com/user-attachments/assets/6eb4e70e-9e19-48e9-85a9-bbfa589c5fcb

</td>
<td width="33%">

### MuseTalk 1.0
---
https://github.com/user-attachments/assets/c04f3cd5-9f77-40e9-aafd-61978380d0ef

---
https://github.com/user-attachments/assets/2051a388-1cef-4c1d-b2a2-3c1ceee5dc99

---
https://github.com/user-attachments/assets/b5f56f71-5cdc-4e2e-a519-454242000d32

---
https://github.com/user-attachments/assets/a5843835-04ab-4c31-989f-0995cfc22f34

---
https://github.com/user-attachments/assets/3dc7f1d7-8747-4733-bbdd-97874af0c028

---
https://github.com/user-attachments/assets/3c78064e-faad-4637-83ae-28452a22b09a

</td>
<td width="33%">

### MuseTalk 1.5
---
https://github.com/user-attachments/assets/999a6f5b-61dd-48e1-b902-bb3f9cbc7247

---
https://github.com/user-attachments/assets/d26a5c9a-003c-489d-a043-c9a331456e75

---
https://github.com/user-attachments/assets/471290d7-b157-4cf6-8a6d-7e899afa302c

---
https://github.com/user-attachments/assets/1ee77c4c-8c70-4add-b6db-583a12faa7dc

---
https://github.com/user-attachments/assets/370510ea-624c-43b7-bbb0-ab5333e0fcc4

---
https://github.com/user-attachments/assets/b011ece9-a332-4bc1-b8b7-ef6e383d7bde

</td>
</tr>
</table>

### a. Code herunterladen
```bash
git clone https://github.com/TMElyralab/MuseTalk.git
cd MuseTalk
```

### b. Abhängigkeiten installieren

```bash
pip install -r requirements.txt

# Make sure numpy is lower than 2.0
# pip install "numpy==1.26.4"

# Make sure torch is 2.1.2, 
#pip install torch==2.1.2 torchvision==0.16.2 torchaudio==2.1.2 --index-url https://download.pytorch.org/whl/cu118

# make sure the version of mmcv is following:
wget https://download.openmmlab.com/mmcv/dist/cu118/torch2.1.0/mmcv-2.1.0-cp310-cp310-manylinux1_x86_64.whl

pip install mmcv-2.1.0-cp310-cp310-manylinux1_x86_64.whl

# Strictly limit the versions of the remaining dependencies
pip install "transformers==4.37.2" "diffusers==0.24.0" "accelerate==0.26.0" "huggingface-hub==0.23.5" "tokenizers==0.15.2" "opencv-python-headless==4.9.0.80" "omegaconf" "imageio-ffmpeg" "av" "scipy"

# Finally install OpenMMLab components
pip install "mmengine>=0.10.0" "mmpose>=1.1.0" "mmdet>=3.1.0"

# verify
python -c "import torch; import cv2; import numpy; from mmcv.ops import MultiScaleDeformableAttention; print(f'✅ Perfect enviroment: Torch={torch.__version__}, NumPy={numpy.__version__}, MMCV OK')"
```

> Wenn nicht `✅ Perfect enviroment: Torch=2.1.2+cu118, NumPy=1.26.4, MMCV O` angezeigt wird, beginnen Sie bitte von vorn!!!

### c. Gewichte herunterladen
Sie können die Gewichte auf zwei Arten herunterladen:

#### Option 1: Download-Skripte verwenden
Wir stellen zwei Skripte zum automatischen Herunterladen bereit:

Für Linux:
```bash
sh ./download_weights.sh
```

Für Windows:
```batch
# Run the script
download_weights.bat
```

Sie können die Gewichte auch manuell über folgende Links herunterladen:

1. Laden Sie unsere trainierten [Gewichte](https://huggingface.co/TMElyralab/MuseTalk/tree/main) herunter
2. Laden Sie die Gewichte der übrigen Komponenten herunter:
   - [sd-vae-ft-mse](https://huggingface.co/stabilityai/sd-vae-ft-mse/tree/main)
   - [whisper](https://huggingface.co/openai/whisper-tiny/tree/main)
   - [dwpose](https://huggingface.co/yzd-v/DWPose/tree/main)
   - [syncnet](https://huggingface.co/ByteDance/LatentSync/tree/main)
   - [face-parse-bisent](https://drive.google.com/file/d/154JgKpzCPW82qINcVieuPH3fZ2e0P812/view?pli=1)
   - [resnet18](https://download.pytorch.org/models/resnet18-5c106cde.pth)

Schließlich sollten diese Gewichte in `models` wie folgt organisiert sein:
```
./models/
├── musetalk
│   └── musetalk.json
│   └── pytorch_model.bin
├── musetalkV15
│   └── musetalk.json
│   └── unet.pth
├── syncnet
│   └── latentsync_syncnet.pt
├── dwpose
│   └── dw-ll_ucoco_384.pth
├── face-parse-bisent
│   ├── 79999_iter.pth
│   └── resnet18-5c106cde.pth
├── sd-vae
│   ├── config.json
│   └── diffusion_pytorch_model.bin
└── whisper
    ├── config.json
    ├── pytorch_model.bin
    └── preprocessor_config.json
    
```


### d. Inferenz ausführen
```bash
sh inference.sh v1.5 realtime
```

## ❓ Häufig gestellte Fragen (FAQ)

**F: Kann diese Pipeline auf einer Consumer-GPU laufen?**
A: Ja, sie ist für NVIDIA-GPUs mit mindestens 8 GB VRAM (z. B. RTX 3060 und höher) optimiert.

**F: Unterstützt sie Echtzeit-Generierung?**
A: Derzeit unterstützt sie schnelle Offline-Inferenz. Echtzeit-Unterstützung steht auf der Roadmap von MOTA TECHLINK.

**F: Warum wird Edge-TTS statt anderer Anbieter verwendet?**
A: Edge-TTS bietet das beste Gleichgewicht zwischen natürlicher Prosodie und kostenloser lokaler Integration.
