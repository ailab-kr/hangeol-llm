# 한걸음 LLM 캡스톤 실습

레벨 7(캡스톤)에서 쓰는 실습 노트북이에요. 작은 언어 모델에게 **가상의 동아리 문서**를 LoRA로 가르치고, 기준선·대조 문서·신뢰구간으로 **정직하게 평가**한 뒤, 원장 스타일의 **실행 카드**를 만들어요.

| 파일 | 내용 |
|---|---|
| `capstone.ipynb` | 위에서 아래로 실행하는 노트북 (설치 → 자료 → 문항 → 검증 → 사전 등록 → 기준선 → LoRA 학습 → 체크포인트 → 평가 → 실행 카드) |

- 모델: `Qwen/Qwen2.5-0.5B-Instruct` (약 5억 파라미터, Hugging Face에서 자동으로 내려받아요)
- 고정한 패키지 버전: `transformers==4.57.6`, `peft==0.17.1`, `datasets==4.0.0`, `accelerate==1.10.1` (torch는 환경에 있는 것을 써요)
- 함께 보는 레슨: 7-1 실습 준비, 7-2 LoRA 학습 따라하기, 7-3 정직하게 평가하기, 7-4 원장 쓰고 발표하기

---

## 경로 1: Google Colab (추천, 설치 없음)

1. 아래 링크를 열어요. Google 계정으로 로그인해야 해요.
   https://colab.research.google.com/github/ailab-kr/hangeol-llm/blob/main/practice/capstone.ipynb
2. 메뉴 **런타임 → 런타임 유형 변경 → T4 GPU** 를 고르고 저장해요.
3. 메뉴 **런타임 → 모두 실행** 을 누르거나, 셀을 위에서부터 하나씩 `Shift + Enter` 로 실행해요.
4. 처음 실행하면 "이 노트북은 Google에서 작성하지 않았습니다" 같은 경고가 나와요. 내용을 읽고 **무시하고 계속** 을 눌러요.
5. 결과(어댑터 폴더 `capstone_lora/`, `run_card.md`)는 왼쪽 **파일** 창에서 내려받아요. 런타임이 끝나면 지워지니 꼭 받아 두세요.

**예상 시간(어림)**: 설치 1~3분, 모델 내려받기 1분 안팎, 기준선 1분, 학습 1~3분, 평가 1분. 모두 합쳐 10~20분 정도로 어림해요. 직접 잰 값이 아니라 어림이니, 여러분이 잰 시간을 실행 카드에 적어 주세요.

> 무료 Colab은 GPU를 늘 보장하지 않아요. "GPU를 사용할 수 없음"이 나오면 잠시 뒤에 다시 시도하거나 CPU로 그대로 진행해요(노트북이 알아서 '빠른 모드'로 단계를 줄여요. 학습이 약해서 결과가 작게 나올 수 있어요).

---

## 경로 2: 16GB GPU가 있는 PC (WSL 또는 Linux)

NVIDIA GPU(VRAM 8GB 이상, 16GB면 넉넉함)와 RAM 16GB 이상을 권해요. 이 노트북은 GPU 메모리를 수 GB만 써요.

### Windows라면 먼저 WSL

PowerShell(관리자)에서 한 번만:

```powershell
wsl --install -d Ubuntu
```

재부팅 뒤 Ubuntu 창을 열고 아래를 이어서 해요. NVIDIA 드라이버는 **Windows 쪽에만** 설치하면 WSL 안에서도 GPU가 보여요.

### 가상 환경 만들고 실행하기

```bash
sudo apt update && sudo apt install -y python3-venv git
git clone https://github.com/ailab-kr/hangeol-llm.git
cd hangeol-llm/practice

python3 -m venv ~/venv-capstone
source ~/venv-capstone/bin/activate
pip install --upgrade pip

# torch (CUDA 12.8 빌드. RTX 50 시리즈는 이 빌드가 필요해요)
pip install torch --index-url https://download.pytorch.org/whl/cu128
pip install "transformers==4.57.6" "peft==0.17.1" "datasets==4.0.0" "accelerate==1.10.1" jupyterlab matplotlib

# GPU 점검
nvidia-smi
python -c "import torch; print(torch.cuda.is_available(), torch.cuda.get_device_name(0))"

# 노트북 열기 (브라우저에서 capstone.ipynb를 위에서부터 실행)
jupyter lab
```

화면 없이 한 번에 돌리고 결과를 파일로 남기려면:

```bash
jupyter nbconvert --to notebook --execute capstone.ipynb --output capstone_run.ipynb
```

첫 셀의 `!pip install` 은 이미 깔린 버전이면 금방 지나가요.

**예상 시간(어림)**: 16GB GPU에서 모델 내려받기를 빼면 5~10분 정도로 어림해요.

---

## 문제 해결

| 증상 | 원인과 해결 |
|---|---|
| `torch.cuda.is_available()` 이 `False` | Colab: 런타임 유형이 T4 GPU인지 확인. PC: `nvidia-smi` 가 안 되면 드라이버부터. WSL은 Windows 드라이버가 최신이어야 해요. |
| `CUDA out of memory` | 다른 프로그램이 GPU를 쓰고 있지 않은지 확인. 6단계-1 셀에서 `BATCH = 4` 로 줄여요. |
| 설치 중 빨간 `dependency conflicts` 경고 | Colab에 미리 깔린 다른 패키지와 버전이 달라서 나와요. 이 노트북 실행에는 대부분 문제없어요. 이상하면 **런타임 → 세션 다시 시작** 후 처음부터. |
| `no kernel image is available` (PC) | GPU 세대에 맞지 않는 torch 빌드예요. RTX 50 시리즈는 위의 `cu128` 빌드로 다시 설치해요. |
| 드라이버가 오래돼 `cu128` 빌드가 안 돎 | 드라이버를 업데이트하거나 `--index-url https://download.pytorch.org/whl/cu126` 으로 설치해요(RTX 50 시리즈 제외). |
| 모델 내려받기가 멈춤 | 네트워크 문제일 때가 많아요. 셀을 다시 실행하면 이어서 받아요. |
| 기준선 거절 비율이 20%를 넘음 | 5단계 `SYSTEM` 문장을 고쳐 "추측해서 짧게 답하라"를 더 분명히 하고, **학습 전에** 기준선을 다시 재요. |
| 결과가 매번 조금씩 달라요 | GPU 연산의 작은 차이 때문일 수 있어요. 그래서 시드를 바꿔 여러 번 재고, 흔들림보다 큰 차이만 믿어요(7-3). |
| 판정이 "불확정"이나 "불합격" | 실패가 아니라 **결과**예요. 그대로 실행 카드에 적고, 한 번에 하나만 바꿔 다시 실험해요. |

---

## 약속

- 자료 속 동아리·학교·숫자는 모두 지어낸 것이에요. 내 문서로 바꿔 볼 때도 **실제 개인정보는 넣지 마세요.**
- 결과를 보기 전에 4단계(사전 등록)를 실행해요. 결과를 본 뒤 기준을 바꿨다면, 바꿨다는 사실도 카드에 적어요.
