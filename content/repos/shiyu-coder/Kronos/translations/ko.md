<div align="center">
  <h2><b>Kronos: 금융 시장의 언어를 위한 파운데이션 모델</b></h2>
</div>


<div align="center">

</a> 
<a href="https://huggingface.co/NeoQuasar"> 
<img src="https://img.shields.io/badge/🤗-Hugging_Face-yellow" alt="Hugging Face"> 
</a> 
<a href="https://shiyu-coder.github.io/Kronos-demo/"> <img src="https://img.shields.io/badge/🚀-Live_Demo-brightgreen" alt="Live Demo"> </a>
<a href="https://github.com/shiyu-coder/Kronos/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/shiyu-coder/Kronos?color=blue" alt="Last Commit"> 
</a> 
<a href="https://github.com/shiyu-coder/Kronos/stargazers"> 
<img src="https://img.shields.io/github/stars/shiyu-coder/Kronos?color=lightblue" alt="GitHub Stars"> 
</a> 
<a href="https://github.com/shiyu-coder/Kronos/network/members"> 
<img src="https://img.shields.io/github/forks/shiyu-coder/Kronos?color=yellow" alt="GitHub Forks"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/shiyu-coder/Kronos?color=green" alt="License"> 
</a>

</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/shiyu-coder/Kronos">Deutsch</a> | 
  <a href="https://zdoc.app/es/shiyu-coder/Kronos">Español</a> | 
  <a href="https://zdoc.app/fr/shiyu-coder/Kronos">Français</a> | 
  <a href="https://zdoc.app/ja/shiyu-coder/Kronos">日本語</a> | 
  <a href="https://zdoc.app/ko/shiyu-coder/Kronos">한국어</a> | 
  <a href="https://zdoc.app/pt/shiyu-coder/Kronos">Português</a> | 
  <a href="https://zdoc.app/ru/shiyu-coder/Kronos">Русский</a> | 
  <a href="https://zdoc.app/zh/shiyu-coder/Kronos">中文</a>
</div>

<p align="center">

<img src="./figures/logo.png" width="100">

</p>

> Kronos는 전 세계 **45개 이상의 거래소** 데이터로 학습된, 
> 금융 캔들스틱(K-line)을 위한 **최초의 오픈소스 파운데이션 모델**입니다.


</div>

## 📰 소식
*   🚩 **[2025.11.10]** Kronos가 AAAI 2026에 채택되었습니다.
*   🚩 **[2025.08.17]** 파인튜닝 스크립트를 공개했습니다! Kronos를 여러분의 작업에 맞게 적용해 보세요.
*   🚩 **[2025.08.02]** 논문이 [arXiv](https://arxiv.org/abs/2508.02739)에 공개되었습니다!

<p align="center">

## 📜 소개

**Kronos**는 금융 시장의 "언어"인 K-line 시퀀스에 특화되어 사전 학습된 디코더 전용(decoder-only) 파운데이션 모델 계열입니다. 범용 TSFM과 달리 금융 데이터 특유의 높은 노이즈 특성을 다루도록 설계되었으며, 새로운 2단계 프레임워크를 사용합니다:
1. 전용 토크나이저가 연속적인 다차원 K-line 데이터(OHLCV)를 **계층적 이산 토큰(hierarchical discrete tokens)**으로 양자화합니다.
2. 이어서 대규모 자기회귀(autoregressive) Transformer를 이 토큰들로 사전 학습하여 다양한 퀀트 작업을 위한 통합 모델로 활용할 수 있게 합니다.

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ 라이브 데모
Kronos의 예측 결과를 시각화하는 라이브 데모를 마련했습니다. 웹페이지에서 **BTC/USDT** 거래 쌍의 향후 24시간 예측 결과를 확인할 수 있습니다.

**👉 [여기에서 라이브 데모 보기](https://shiyu-coder.github.io/Kronos-demo/)**

## 📦 Model Zoo
다양한 연산 환경과 활용 목적에 맞게 여러 규모의 사전 학습 모델 계열을 공개합니다. 모든 모델은 Hugging Face Hub에서 바로 이용할 수 있습니다.

| 모델         | 토크나이저                                                                       | 컨텍스트 길이 | 파라미터 수 | 오픈소스                                                                  |
|--------------|---------------------------------------------------------------------------------| ------------- | ----------- |---------------------------------------------------------------------------|
| Kronos-mini  | [Kronos-Tokenizer-2k](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-2k)     | 2048          | 4.1M        | ✅ [NeoQuasar/Kronos-mini](https://huggingface.co/NeoQuasar/Kronos-mini)  |
| Kronos-small | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512           | 24.7M       | ✅ [NeoQuasar/Kronos-small](https://huggingface.co/NeoQuasar/Kronos-small) |
| Kronos-base  | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512           | 102.3M      | ✅ [NeoQuasar/Kronos-base](https://huggingface.co/NeoQuasar/Kronos-base)   |
| Kronos-large | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512           | 499.2M      | ❌                                                                         |


## 🚀 시작하기

### 설치

1. Python 3.10+를 설치한 뒤 의존 패키지를 설치합니다:

```shell
pip install -r requirements.txt
```

### 📈 예측 수행하기

`KronosPredictor` 클래스를 사용하면 Kronos로 간편하게 예측할 수 있습니다. 데이터 전처리, 정규화, 예측, 역정규화를 모두 처리하므로 단 몇 줄의 코드만으로 원시 데이터에서 예측 결과를 얻을 수 있습니다.

**중요 안내**: `Kronos-small`과 `Kronos-base`의 `max_context`는 **512**입니다. 이는 모델이 처리할 수 있는 최대 시퀀스 길이입니다. 최적의 성능을 위해 입력 데이터 길이(`lookback`)가 이 한도를 넘지 않도록 권장합니다. 더 긴 컨텍스트는 `KronosPredictor`가 자동으로 잘라냅니다.

첫 예측을 실행하는 단계별 가이드는 다음과 같습니다.

#### 1. 토크나이저와 모델 불러오기

먼저 Hugging Face Hub에서 사전 학습된 Kronos 모델과 해당 토크나이저를 불러옵니다.

```python
from model import Kronos, KronosTokenizer, KronosPredictor

# Load from Hugging Face Hub
tokenizer = KronosTokenizer.from_pretrained("NeoQuasar/Kronos-Tokenizer-base")
model = Kronos.from_pretrained("NeoQuasar/Kronos-small")
```

#### 2. Predictor 인스턴스 생성

모델, 토크나이저, 원하는 디바이스를 전달해 `KronosPredictor` 인스턴스를 생성합니다.

```python
# Initialize the predictor
predictor = KronosPredictor(model, tokenizer, max_context=512)
```

#### 3. 입력 데이터 준비

`predict` 메서드는 세 가지 주요 입력을 필요로 합니다:
-   `df`: 과거 K-line 데이터가 담긴 pandas DataFrame. `['open', 'high', 'low', 'close']` 열이 필수이며 `volume`과 `amount`는 선택 사항입니다.
-   `x_timestamp`: `df`의 과거 데이터에 대응하는 타임스탬프 pandas Series.
-   `y_timestamp`: 예측하려는 미래 구간의 타임스탬프 pandas Series.

```python
import pandas as pd

# Load your data
df = pd.read_csv("./data/XSHG_5min_600977.csv")
df['timestamps'] = pd.to_datetime(df['timestamps'])

# Define context window and prediction length
lookback = 400
pred_len = 120

# Prepare inputs for the predictor
x_df = df.loc[:lookback-1, ['open', 'high', 'low', 'close', 'volume', 'amount']]
x_timestamp = df.loc[:lookback-1, 'timestamps']
y_timestamp = df.loc[lookback:lookback+pred_len-1, 'timestamps']
```

#### 4. 예측 생성

`predict` 메서드를 호출해 예측을 생성합니다. `T`, `top_p`, `sample_count` 같은 파라미터로 확률적 예측의 샘플링 과정을 제어할 수 있습니다.

```python
# Generate predictions
pred_df = predictor.predict(
    df=x_df,
    x_timestamp=x_timestamp,
    y_timestamp=y_timestamp,
    pred_len=pred_len,
    T=1.0,          # Temperature for sampling
    top_p=0.9,      # Nucleus sampling probability
    sample_count=1  # Number of forecast paths to generate and average
)

print("Forecasted Data Head:")
print(pred_df.head())
```

`predict` 메서드는 전달한 `y_timestamp`로 인덱싱된 `open`, `high`, `low`, `close`, `volume`, `amount` 예측값을 담은 pandas DataFrame을 반환합니다.

여러 시계열을 효율적으로 처리하기 위해 Kronos는 여러 데이터셋을 동시에 병렬 예측할 수 있는 `predict_batch` 메서드를 제공합니다. 여러 자산이나 기간을 한 번에 예측할 때 특히 유용합니다.

```python
# Prepare multiple datasets for batch prediction
df_list = [df1, df2, df3]  # List of DataFrames
x_timestamp_list = [x_ts1, x_ts2, x_ts3]  # List of historical timestamps
y_timestamp_list = [y_ts1, y_ts2, y_ts3]  # List of future timestamps

# Generate batch predictions
pred_df_list = predictor.predict_batch(
    df_list=df_list,
    x_timestamp_list=x_timestamp_list,
    y_timestamp_list=y_timestamp_list,
    pred_len=pred_len,
    T=1.0,
    top_p=0.9,
    sample_count=1,
    verbose=True
)

# pred_df_list contains prediction results in the same order as input
for i, pred_df in enumerate(pred_df_list):
    print(f"Predictions for series {i}:")
    print(pred_df.head())
```

**배치 예측의 주요 요구 사항:**
- 모든 시계열은 동일한 과거 길이(lookback 윈도우)를 가져야 합니다
- 모든 시계열은 동일한 예측 길이(`pred_len`)를 가져야 합니다
- 각 DataFrame에는 필수 열 `['open', 'high', 'low', 'close']`가 포함되어야 합니다
- `volume` 및 `amount` 열은 선택 사항이며 누락 시 0으로 채워집니다

`predict_batch` 메서드는 GPU 병렬 처리를 활용해 효율적으로 동작하며 각 시계열의 정규화 및 역정규화를 독립적으로 자동 처리합니다.

#### 5. 예제 및 시각화

데이터 로딩, 예측, 시각화를 모두 포함한 실행 가능한 전체 스크립트는 [`examples/prediction_example.py`](examples/prediction_example.py)를 참고하세요.

이 스크립트를 실행하면 아래와 같이 실제 데이터와 모델 예측을 비교하는 차트가 생성됩니다:

<p align="center">
    <img src="figures/prediction_example.png" alt="예측 예제" align="center" width="600px" />
</p>

또한 Volume 및 Amount 데이터 없이 예측을 수행하는 스크립트도 [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py)에서 제공합니다.


## 🔧 자체 데이터로 파인튜닝하기 (중국 A주 시장 예제)

자체 데이터셋으로 Kronos를 파인튜닝할 수 있는 전체 파이프라인을 제공합니다. 예제로 [Qlib](https://github.com/microsoft/qlib)을 사용해 중국 A주 시장 데이터를 준비하고 간단한 백테스트를 수행하는 방법을 소개합니다.

> **면책 조항:** 이 파이프라인은 파인튜닝 과정을 설명하기 위한 데모용입니다. 단순화된 예제이며 프로덕션용 퀀트 트레이딩 시스템이 아닙니다. 안정적인 알파를 얻는 견고한 퀀트 전략을 위해서는 포트폴리오 최적화, 리스크 팩터 중립화 등 더 정교한 기법이 필요합니다.

파인튜닝 과정은 네 가지 주요 단계로 나뉩니다:

1.  **설정**: 경로와 하이퍼파라미터를 설정합니다.
2.  **데이터 준비**: Qlib을 사용해 데이터를 처리하고 분할합니다.
3.  **모델 파인튜닝**: 토크나이저와 예측 모델을 파인튜닝합니다.
4.  **백테스팅**: 파인튜닝된 모델의 성능을 평가합니다.

### 사전 요구 사항

1.  먼저 `requirements.txt`의 모든 의존 패키지가 설치되어 있는지 확인합니다.
2.  이 파이프라인은 `qlib`에 의존합니다. 아래 명령으로 설치하세요:
    ```shell
      pip install pyqlib
    ```
3.  Qlib 데이터를 준비해야 합니다. [공식 Qlib 가이드](https://github.com/microsoft/qlib)에 따라 데이터를 로컬에 다운로드하고 설정하세요. 예제 스크립트는 일봉(daily) 데이터를 기준으로 작성되어 있습니다.

### 1단계: 실험 설정 구성

데이터, 학습, 모델 경로에 관한 모든 설정은 `finetune/config.py`에 모여 있습니다. 스크립트를 실행하기 전에 환경에 맞게 **다음 경로를 수정**하세요:

*   `qlib_data_path`: 로컬 Qlib 데이터 디렉터리 경로.
*   `dataset_path`: 처리된 학습/검증/테스트 pickle 파일이 저장될 디렉터리.
*   `save_path`: 모델 체크포인트를 저장할 기본 디렉터리.
*   `backtest_result_path`: 백테스팅 결과를 저장할 디렉터리.
*   `pretrained_tokenizer_path` 및 `pretrained_predictor_path`: 시작점으로 사용할 사전 학습 모델 경로(로컬 경로 또는 Hugging Face 모델 이름).

작업에 맞게 `instrument`, `train_time_range`, `epochs`, `batch_size` 같은 다른 파라미터도 조정할 수 있습니다. [Comet.ml](https://www.comet.com/)을 사용하지 않는다면 `use_comet = False`로 설정하세요.

### 2단계: 데이터셋 준비

데이터 전처리 스크립트를 실행합니다. 이 스크립트는 Qlib 디렉터리에서 원시 시장 데이터를 불러와 전처리하고 학습·검증·테스트 세트로 분할한 뒤 pickle 파일로 저장합니다.

```shell
python finetune/qlib_data_preprocess.py
```

실행 후 설정의 `dataset_path`에 지정한 디렉터리에서 `train_data.pkl`, `val_data.pkl`, `test_data.pkl`을 확인할 수 있습니다.

### 3단계: 파인튜닝 실행

파인튜닝은 토크나이저 파인튜닝과 예측 모델 파인튜닝의 두 단계로 이루어집니다. 두 학습 스크립트 모두 `torchrun`을 통한 멀티 GPU 학습을 지원합니다.

#### 3.1 토크나이저 파인튜닝

이 단계는 특정 도메인의 데이터 분포에 맞게 토크나이저를 조정합니다.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

최적의 토크나이저 체크포인트는 `config.py`에 설정된 경로(`save_path`와 `tokenizer_save_folder_name` 기반)에 저장됩니다.

#### 3.2 예측 모델 파인튜닝

이 단계는 예측 작업에 맞게 메인 Kronos 모델을 파인튜닝합니다.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

최적의 예측 모델 체크포인트는 `config.py`에 설정된 경로에 저장됩니다.

### 4단계: 백테스팅으로 평가

마지막으로 백테스팅 스크립트를 실행해 파인튜닝된 모델을 평가합니다. 이 스크립트는 모델을 불러와 테스트 세트에서 추론을 수행하고 예측 신호(예: 예상 가격 변동)를 생성한 뒤 간단한 top-K 전략 백테스트를 실행합니다.

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

스크립트는 콘솔에 상세한 성과 분석을 출력하고, 아래와 같이 벤치마크 대비 전략의 누적 수익률 곡선을 비교하는 차트를 생성합니다:

<p align="center">
    <img src="figures/backtest_result_example.png" alt="백테스트 예제" align="center" width="700px" />
</p>

### 💡 데모에서 프로덕션으로: 주요 고려 사항

*   **원시 신호 vs 순수 알파**: 이 데모에서 모델이 생성하는 신호는 원시 예측값입니다. 실제 퀀트 워크플로에서는 보통 이 신호를 포트폴리오 최적화 모델에 입력해 공통 리스크 팩터(예: 시장 베타, 규모·가치 같은 스타일 팩터)에 대한 노출을 중립화하는 제약 조건을 적용함으로써 **"순수 알파(pure alpha)"**를 분리하고 전략의 견고성을 높입니다.
*   **데이터 처리**: 제공된 `QlibDataset`은 예제 구현입니다. 다른 데이터 소스나 형식을 사용할 경우 데이터 로딩 및 전처리 로직을 맞게 수정해야 합니다.
*   **전략 및 백테스팅 복잡성**: 여기서 사용한 단순 top-K 전략은 기본 출발점일 뿐입니다. 프로덕션 수준의 전략은 포트폴리오 구성, 동적 포지션 사이징, 리스크 관리(예: 손절/익절 규칙)에 대한 더 정교한 로직을 포함합니다. 또한 고정밀 백테스트는 거래 비용, 슬리피지, 시장 충격을 정밀하게 모델링하여 실제 운용 성과를 더 정확히 추정해야 합니다.

> **📝 AI 생성 주석 안내**: `finetune/` 디렉터리 내 코드 주석 상당수는 설명을 돕기 위해 AI 어시스턴트(Gemini 2.5 Pro)로 생성되었습니다. 이해에 도움이 되도록 작성되었으나 부정확한 내용이 포함될 수 있으므로, 로직의 최종 기준은 코드 자체로 삼으시기 바랍니다.

## 📖 인용

연구에 Kronos를 사용하시는 경우 [논문](https://arxiv.org/abs/2508.02739)을 인용해 주시면 감사하겠습니다:

```
@misc{shi2025kronos,
      title={Kronos: A Foundation Model for the Language of Financial Markets}, 
      author={Yu Shi and Zongliang Fu and Shuo Chen and Bohan Zhao and Wei Xu and Changshui Zhang and Jian Li},
      year={2025},
      eprint={2508.02739},
      archivePrefix={arXiv},
      primaryClass={q-fin.ST},
      url={https://arxiv.org/abs/2508.02739}, 
}
```

## 📜 라이선스
이 프로젝트는 [MIT 라이선스](./LICENSE)에 따라 배포됩니다.
