# Pipeline completo de vídeo para humano digital
<p align="center">
  <img src="https://raw.githubusercontent.com/mota-techlink/dh_pipeline/refs/heads/main/assets/images/cover.jpg" alt="MOTA dh_pipeline">
</p>

Um pipeline modular e de alta eficiência projetado para gerar vídeos realistas de humano digital localmente. Ele integra o LivePortrait para sincronização de movimento e o MuseTalk para sincronização labial precisa, impulsionado pela lógica de otimização da MOTA TECHLINK.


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

> O valor deste projeto:
>
> Diferentemente das ferramentas isoladas, o dh_pipeline resolve o conflito de versões entre Torch 2.1.2 e MMCV, garantindo uma experiência de implantação com um clique. 
<br/>


## 1. Preparação do ambiente

> É altamente recomendável usar o conda
```bash
mkdir dh_pipeline
cd dh_pipeline
conda create -n dh_pipeline python=3.10 -y
conda activate dh_pipeline
```

## 2. Tradução e geração de voz
> Instale o Google Deep Translator e o Microsoft EdgeTTS para traduzir o conteúdo do idioma original para outro idioma e gerar o áudio correspondente.

```bash
pip install deep-translator edge-tts
```

> Execute a tradução e a geração de TTS
```bash
python run_tts.py
```

## 3. Combinação de vídeo
> Faz um avatar estático se mover acompanhando o vídeo de exemplo, que pode conter o movimento de qualquer pessoa.

<p align="center">
  <img src="https://github.com/KlingTeam/LivePortrait/raw/main/assets/docs/showcase2.gif" alt="image">
</p>

### a. Obter o código-fonte do LivePortrait
```bash
git clone https://github.com/KwaiVGI/LivePortrait
cd LivePortrait
```
### b. Instalar dependências

<details> 
 <summary>Verifique suas versões do CUDA!!!</summary>

```
nvcc -V # example versions: 11.1, 11.8, 12.1, etc.
```
Em seguida, instale a versão correspondente do torch. Aqui estão exemplos para diferentes versões do CUDA. Visite o [site oficial do PyTorch](https://pytorch.org/get-started/previous-versions) para obter comandos de instalação caso sua versão do CUDA não esteja listada:
  ```bash  
  # for CUDA 11.8
  pip install torch==2.1.2 torchvision==0.16.2 torchaudio==2.1.2 --index-url https://download.pytorch.org/whl/cu118

  # for CUDA 12.1
  pip install torch==2.1.2 torchvision==0.16.2 torchaudio==2.1.2 --index-url https://download.pytorch.org/whl/cu121
  # ...
  ```
  > Você pode verificar sua versão do CUDA usando `nvidia-smi`. Se sua versão do CUDA for 11.8 ou superior, use o comando de instalação para CUDA 11.8 ou superior e mantenha sempre a versão do torch em 2.1.2 para evitar conflitos com o MuseTalk.

  **Verifique o Numpy; não deve ser maior que 2.0, caso contrário faça downgrade**
  ```
  # check Numpy version
  pip show numpy

  pip install "numpy==1.26.4"
  ```
</details>

instale as dependências restantes:

```bash
pip install -r requirements.txt
```

### c. Baixar pesos pré-treinados 📥
A maneira mais fácil de baixar os pesos pré-treinados é pelo HuggingFace:

```bash
# !pip install -U "huggingface_hub[cli]"
huggingface-cli download KlingTeam/LivePortrait --local-dir pretrained_weights --exclude "*.git*" "README.md" "docs"
```

Se você não conseguir acessar o HuggingFace, pode usar o `hf-mirror` para baixar:
```bash
# !pip install -U "huggingface_hub[cli]"
export HF_ENDPOINT=https://hf-mirror.com
huggingface-cli download KlingTeam/LivePortrait --local-dir pretrained_weights --exclude "*.git*" "README.md" "docs"
```

Como alternativa, você pode baixar todos os pesos pré-treinados pelo [Google Drive](https://drive.google.com/drive/folders/1UtKgzKjFAOmZkhNK-OYT0caJ_w2XAnib) ou [Baidu Yun](https://pan.baidu.com/s/1MGctWmNla_vZxDbEp2Dtzw?pwd=z5cn). Descompacte e coloque-os em `./pretrained_weights`.

Garanta que a estrutura de diretórios seja ou contenha a seguinte.

> Estrutura de diretórios de `pretrained_weights`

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

**Mãos à obra**
> O resultado padrão é salvo em `LivePortrait/animations`
```bash
 python inference.py
```

ou com o caminho da imagem e do vídeo condutor

```bash
python inference.py  --source "assets/examples/source/s12.jpg"   --driving "assets/examples/driving/d13.mp4" 
```

## 4. Sincronização labial

![Model Structure](https://github.com/user-attachments/assets/02f4a214-1bdd-4326-983c-e70b478accba)

## Casos

<table>
<tr>
<td width="33%">

### Vídeo de entrada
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

### a. Baixar o código
```bash
git clone https://github.com/TMElyralab/MuseTalk.git
cd MuseTalk
```

### b. Instalar dependências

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

> se não mostrar `✅ Perfect enviroment: Torch=2.1.2+cu118, NumPy=1.26.4, MMCV O`, comece tudo de novo!!!

### c. Baixar pesos
Você pode baixar os pesos de duas maneiras:

#### Opção 1: Usando scripts de download
Fornecemos dois scripts para download automático:

Para Linux:
```bash
sh ./download_weights.sh
```

Para Windows:
```batch
# Run the script
download_weights.bat
```

Você também pode baixar os pesos manualmente nos seguintes links:

1. Baixe nossos [pesos](https://huggingface.co/TMElyralab/MuseTalk/tree/main) treinados
2. Baixe os pesos dos outros componentes:
   - [sd-vae-ft-mse](https://huggingface.co/stabilityai/sd-vae-ft-mse/tree/main)
   - [whisper](https://huggingface.co/openai/whisper-tiny/tree/main)
   - [dwpose](https://huggingface.co/yzd-v/DWPose/tree/main)
   - [syncnet](https://huggingface.co/ByteDance/LatentSync/tree/main)
   - [face-parse-bisent](https://drive.google.com/file/d/154JgKpzCPW82qINcVieuPH3fZ2e0P812/view?pli=1)
   - [resnet18](https://download.pytorch.org/models/resnet18-5c106cde.pth)

Por fim, esses pesos devem ser organizados em `models` da seguinte forma:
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


### d. Executar a inferência
```bash
sh inference.sh v1.5 realtime
```

## ❓ Perguntas Frequentes (FAQ)

**P: Este pipeline pode ser executado em uma GPU doméstica?**
R: Sim, ele é otimizado para GPUs NVIDIA com pelo menos 8 GB de VRAM (por exemplo, RTX 3060 e superiores).

**P: Ele suporta geração em tempo real?**
R: Atualmente, suporta inferência offline de alta velocidade. O suporte em tempo real está no roadmap da MOTA TECHLINK.

**P: Por que usar o Edge-TTS em vez de outros provedores?**
R: O Edge-TTS oferece o melhor equilíbrio entre prosódia natural e integração local gratuita.
