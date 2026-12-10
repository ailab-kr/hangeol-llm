# 한걸음 LLM

고등학생이 함수와 기울기에서 출발해, 언어 모델이 배우는 원리를 이해하고, 마지막에는 작은 모델을 직접 학습시키고 정직하게 평가하는 데까지 **한 걸음씩** 가는 한국어 학습 사이트입니다.

**사이트:** https://ailab-kr.github.io/hangeol-llm/

- 8개 노선(레벨), 42개 역(레슨). 레슨마다 먼저 예측하고 직접 움직여 보는 실험이 있어요.
- 설명은 그림(일상 비유) → 말(쉬운 개념) → 손(직접 실험) → 현장(실제 사례) → 깊게(수식·코드) 순서로 깊어집니다.
- 3D 나선 노선도, 3D 손실 지형, 브라우저 안에서 학습하는 신경망 놀이터 등은 three.js와 순수 JavaScript로 만들었습니다.
- 설치가 필요 없는 정적 사이트예요. 진도는 학생 브라우저에만 저장되고, 개인정보를 받지 않습니다.

기획·설계: [docs/PLAN.md](docs/PLAN.md)

## 로컬에서 보기
`index.html`을 브라우저로 열면 됩니다.

## 구조
```
index.html              사이트 틀
assets/site.css         디자인
assets/app.js           화면 전환, 레슨 틀, 진도
assets/curriculum.js    커리큘럼과 용어집
assets/three-hero.js    3D 장면(three.js)
assets/lessons/l-*.js   레슨 하나당 파일 하나 (내용 + 실험)
```

현장 노하우 상자의 출처 번호(R-, L-, C-, X-)는 우리 팀의 학습 기록(Training Ledger) 항목입니다.
