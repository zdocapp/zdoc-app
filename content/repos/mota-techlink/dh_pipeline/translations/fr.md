# Pipeline vidéo tout-en-un pour humain numérique
<p align="center">
  <img src="https://raw.githubusercontent.com/mota-techlink/dh_pipeline/refs/heads/main/assets/images/cover.jpg" alt="MOTA dh_pipeline">
</p>

Un pipeline modulaire et haute efficacité conçu pour générer localement des vidéos réalistes d'humain numérique. Il intègre LivePortrait pour la synchronisation des mouvements et MuseTalk pour une synchronisation labiale précise, propulsé par la logique d'optimisation de MOTA TECHLINK.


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

> La valeur de ce projet :
>
> Contrairement aux outils autonomes, dh_pipeline résout le conflit de versions entre Torch 2.1.2 et MMCV, garantissant une expérience de déploiement en un clic. 
<br/>


## 1. Préparation de l'environnement

> Il est fortement recommandé d'utiliser conda
```bash
mkdir dh_pipeline
cd dh_pipeline
conda create -n dh_pipeline python=3.10 -y
conda activate dh_pipeline
```

## 2. Traduction et génération vocale
> Installez Google Deep Translator et Microsoft EdgeTTS pour traduire le contenu de la langue d'origine vers une autre langue, puis générer l'audio correspondant.

```bash
pip install deep-translator edge-tts
```

> Exécuter la traduction et la génération TTS
```bash
python run_tts.py
```

## 3. Combinaison vidéo
> Permet à un avatar statique de s'animer en suivant la vidéo d'exemple, qui peut contenir les mouvements de n'importe qui.

<p align="center">
  <img src="https://github.com/KlingTeam/LivePortrait/raw/main/assets/docs/showcase2.gif" alt="image">
</p>

### a. Récupérer les sources de LivePortrait
```bash
git clone https://github.com/KwaiVGI/LivePortrait
cd LivePortrait
```
### b. Installer les dépendances

<details> 
 <summary>Vérifiez vos versions de CUDA !!!</summary>

```
nvcc -V # example versions: 11.1, 11.8, 12.1, etc.
```
Ensuite, installez la version de torch correspondante. Voici des exemples pour différentes versions de CUDA. Consultez le [site officiel de PyTorch](https://pytorch.org/get-started/previous-versions) pour obtenir les commandes d'installation si votre version de CUDA n'est pas listée :
  ```bash  
  # for CUDA 11.8
  pip install torch==2.1.2 torchvision==0.16.2 torchaudio==2.1.2 --index-url https://download.pytorch.org/whl/cu118

  # for CUDA 12.1
  pip install torch==2.1.2 torchvision==0.16.2 torchaudio==2.1.2 --index-url https://download.pytorch.org/whl/cu121
  # ...
  ```
  > Vous pouvez vérifier votre version de CUDA à l'aide de `nvidia-smi`. Si votre version de CUDA est 11.8 ou supérieure, utilisez la commande d'installation pour CUDA 11.8 ou supérieur, et conservez toujours la version 2.1.2 de torch pour éviter les conflits avec MuseTalk.

  **Vérifiez Numpy, il ne doit pas être supérieur à 2.0 ; le cas échéant, rétrogradez-le**
  ```
  # check Numpy version
  pip show numpy

  pip install "numpy==1.26.4"
  ```
</details>

installez les dépendances restantes :

```bash
pip install -r requirements.txt
```

### c. Télécharger les poids pré-entraînés 📥
Le moyen le plus simple de télécharger les poids pré-entraînés est via HuggingFace :

```bash
# !pip install -U "huggingface_hub[cli]"
huggingface-cli download KlingTeam/LivePortrait --local-dir pretrained_weights --exclude "*.git*" "README.md" "docs"
```

Si vous ne pouvez pas accéder à HuggingFace, vous pouvez utiliser `hf-mirror` pour télécharger :
```bash
# !pip install -U "huggingface_hub[cli]"
export HF_ENDPOINT=https://hf-mirror.com
huggingface-cli download KlingTeam/LivePortrait --local-dir pretrained_weights --exclude "*.git*" "README.md" "docs"
```

Vous pouvez également télécharger tous les poids pré-entraînés depuis [Google Drive](https://drive.google.com/drive/folders/1UtKgzKjFAOmZkhNK-OYT0caJ_w2XAnib) ou [Baidu Yun](https://pan.baidu.com/s/1MGctWmNla_vZxDbEp2Dtzw?pwd=z5cn). Décompressez-les et placez-les dans `./pretrained_weights`.

Assurez-vous que la structure des répertoires correspond à celle ci-dessous ou la contient.

> Structure des répertoires de `pretrained_weights`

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

**C'est parti**
> Le résultat est enregistré par défaut dans `LivePortrait/animations`
```bash
 python inference.py
```

ou avec les chemins de l'image et de la vidéo pilote

```bash
python inference.py  --source "assets/examples/source/s12.jpg"   --driving "assets/examples/driving/d13.mp4" 
```

## 4. Synchronisation labiale

![Model Structure](https://github.com/user-attachments/assets/02f4a214-1bdd-4326-983c-e70b478accba)

## Exemples

<table>
<tr>
<td width="33%">

### Vidéo d'entrée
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

### a. Télécharger le code
```bash
git clone https://github.com/TMElyralab/MuseTalk.git
cd MuseTalk
```

### b. Installer les dépendances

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

> Si cela n'affiche pas `✅ Perfect enviroment: Torch=2.1.2+cu118, NumPy=1.26.4, MMCV O`, veuillez tout recommencer !!!

### c. Télécharger les poids
Vous pouvez télécharger les poids de deux façons :

#### Option 1 : Utiliser les scripts de téléchargement
Nous fournissons deux scripts pour le téléchargement automatique :

Pour Linux :
```bash
sh ./download_weights.sh
```

Pour Windows :
```batch
# Run the script
download_weights.bat
```

Vous pouvez également télécharger les poids manuellement depuis les liens suivants :

1. Téléchargez nos [poids](https://huggingface.co/TMElyralab/MuseTalk/tree/main) entraînés
2. Téléchargez les poids des autres composants :
   - [sd-vae-ft-mse](https://huggingface.co/stabilityai/sd-vae-ft-mse/tree/main)
   - [whisper](https://huggingface.co/openai/whisper-tiny/tree/main)
   - [dwpose](https://huggingface.co/yzd-v/DWPose/tree/main)
   - [syncnet](https://huggingface.co/ByteDance/LatentSync/tree/main)
   - [face-parse-bisent](https://drive.google.com/file/d/154JgKpzCPW82qINcVieuPH3fZ2e0P812/view?pli=1)
   - [resnet18](https://download.pytorch.org/models/resnet18-5c106cde.pth)

Enfin, ces poids doivent être organisés dans `models` comme suit :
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


### d. Lancer l'inférence
```bash
sh inference.sh v1.5 realtime
```

## ❓ Foire aux questions (FAQ)

**Q : Ce pipeline peut-il fonctionner sur un GPU grand public ?**
R : Oui, il est optimisé pour les GPU NVIDIA dotés d'au moins 8 Go de VRAM (par exemple, RTX 3060 et supérieur).

**Q : Prend-il en charge la génération en temps réel ?**
R : Actuellement, il prend en charge l'inférence hors ligne à haute vitesse. La prise en charge du temps réel figure sur la feuille de route de MOTA TECHLINK.

**Q : Pourquoi utiliser Edge-TTS plutôt que d'autres fournisseurs ?**
R : Edge-TTS offre le meilleur équilibre entre prosodie naturelle et intégration locale sans coût.
